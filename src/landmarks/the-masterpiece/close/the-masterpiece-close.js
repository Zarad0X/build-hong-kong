// The Masterpiece and K11 Art Mall, near: every window with its frame, the crown's blades, the canopies' trusses, the court with its
// screen, shops, steps, beds and lamps, the flats' lobby, the pool deck. Lettering only as dated photographs show it (2020 to 2022).
window.TheMasterpieceClose=k=>{
  const {KERB,BIG,SPA,LEFT,frieze,T,hk,root,rooms,std,lit,face,block,strip,band,off,runs,wall,flat,beam,drum,M,P,clad,near,tower,podium,houses,canopy,roof,ground,quarters,spot,ROWS,rowOf,hangs,GRILLES,FL,WH,G0,END,SIDE,S,col,CURVE,SOUTH,NOSE,RW,MW,TI,TE,HE,hx,DOOR,WB,AW,AS,ax,BW,BS,CP,CD,CM,SW_,E3,W4,roofs,D0,D1,ST,mid,up,KP,DECK,HEX,CL,CT,studs,hang,paint,rnd,TREES}=k;
  const frame=M.white,dark=std("#24282a",.5,.3),lamp=lit("#fff2d8",1),tube=lit("#fbf8f2",1.1),steel=near.metal(std("#a9a8a5",.25,.7),{sky:"#dfe1e2",town:"#74706a",panel:[9,9],joint:0,finish:"brushed",matte:.15,vary:.03,uv:true}),see=std("#9fb5b0",.08,.1,{transparent:true,opacity:.2,depthWrite:false,side:T.DoubleSide}),rail=std("#bfd3cc",.08,.1,{transparent:true,opacity:.32,depthWrite:false,side:T.DoubleSide});
  const disc=(g,m,x,y,z,r,n=6)=>face(g,m,Array.from({length:n},(_,i)=>[x+r*Math.cos(i/n*6.2832),y,z+r*Math.sin(i/n*6.2832)]));
  const r=rnd(1049);
  // ---- windows of the tower, cell by cell
  const pane=(q,m,a,b,y0,y1,d)=>q.quad(tower,m,a,b,y0,y1,d);
  const post=(q,m,t,w,y0,y1,d0,d1)=>{pane(q,m,t-w/2,t+w/2,y0,y1,d1);for(const s of [-1,1]){const o=q.at(t+s*w/2,0,d0),n=q.at(t+s*w/2,0,d1),f=[[o[0],y0,o[2]],[n[0],y0,n[2]],[n[0],y1,n[2]],[o[0],y1,o[2]]];face(tower,m,(s>0)===q.fwd?f.reverse():f);}};
  // curtains and blinds as the photographs show them, pane by pane: white folds, half drawn, blue, yellow, wine
  const drape=(()=>{const map=hk.canvas(1280,256,(c,w,h)=>{const q=rnd(83);[["#dcdfdc","#aab0b1"],["#d6d9d6","#a2a9aa"],["#a9bccb","#71889f"],["#d9c893","#a68f55"],["#86596a","#573743"]].forEach(([a,b],i)=>{const x=i*256;c.fillStyle=a;c.fillRect(x,0,256,h);for(let u=0;u<256;){const p=7+q()*12,g=c.createLinearGradient(x+u,0,x+u+p,0);g.addColorStop(0,b);g.addColorStop(.45,a);g.addColorStop(1,b);c.globalAlpha=.75;c.fillStyle=g;c.fillRect(x+u,0,p,h);u+=p;}c.globalAlpha=1;
      if(i===1){c.fillStyle="#4a5259";c.fillRect(x+92,0,164,h);const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,"rgba(160,166,166,.8)");g.addColorStop(.35,"rgba(120,126,128,.15)");c.fillStyle=g;c.fillRect(x+92,0,164,h);}
      const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,"rgba(30,36,40,.42)");g.addColorStop(.22,"rgba(30,36,40,.06)");c.fillStyle=g;c.fillRect(x,0,256,h);});});map.anisotropy=8;return clad.glass(std("#ffffff",.25,0,{map}),{sky:"#dfe4e5",up:"#b9c1c4",town:"#8f9594",mirror:.05,pane:[1.6,9],joint:0,tilt:.2,bow:.15,uv:true});})(),CLOTH={c:0,h:1,b:2,y:3,r:4};
  const nook=std("#8f897c",.85),hole=std("#4c5459",.5);
  for(const q of quarters)for(const [y,kind,n] of FL){
    const y0=y-WH,glass=kind==="hotel"?M.inn:M.clear,L=hangs(q,kind,n);let t=0,i=0;
    for(const [c,w] of ROWS[rowOf(q,kind,n)]){
      const a=t,b=t+w;t=b;
      if(c==="P"||c==="S"||c==="N"){const g=CLOTH[L[i++]];
        if(g===undefined)pane(q,glass,a,b,y0,y,-.18);
        else{const f=(i+n)%2&&g===1,u=g/5+.004,v=(g+1)/5-.004,U=f===q.fwd?[v,u]:[u,v];q.quad(tower,drape,a,b,y0,y,-.18,[[U[0],0],[U[1],0],[U[1],1],[U[0],1]]);}
        if(c!=="P"){pane(q,frame,a,b,y0+.44,y0+.55,-.1);if(w>1.2)for(let e=1,m=Math.round(w/.66);e<m;e++)pane(q,frame,a+w*e/m-.06,a+w*e/m+.06,y0,y,-.09);
          if(kind!=="hotel"&&w<1&&r()<.03){const p=q.at(a+.06,y-.06,-.1),e=q.at(a+w*.9,y-.06,-.1),f=q.at(a+.06,y0+.58,.32),g=q.at(a+w*.9,y0+.58,.32),v=[p,e,g,f];face(tower,frame,v);face(tower,frame,v.slice().reverse());}}
      }else if(c==="b")pane(q,M.pale,a,b,y0,y,-.12);
      else if(c==="w"){pane(q,M.white,a,b,y0+(w>.7?.5:0),y,-.11);if(w>.7){pane(q,M.pale,a,b,y0+.08,y0+.5,-.12);const m=(a+b)/2;pane(q,hole,m+.08,m+.34,y-.42,y-.08,-.09);}}
      else if(c==="k"){pane(q,nook,a,b,y0,y,-.12);pane(q,hole,a+.05,b-.05,y0+.55,y-.55,-.08);}
      else{pane(q,M.white,a,b,y0+.4,y,-.11);pane(q,M.pale,a,b,y0,y0+.4,-.12);pane(q,hole,a+.14,b-.14,y0+.52,y-.06,-.06);pane(q,frame,a+.08,b-.08,y0+.44,y0+.53,-.02);if(w>.9)for(let e=1,m=w>1.5?4:2;e<m;e++)pane(q,frame,a+w*e/m-.05,a+w*e/m+.05,y0+.5,y,-.04);}
      if(b<END-.05&&(c!=="b"||w>1.05))post(q,frame,b,.14,y0,y,-.18,-.06);else if(b<END-.05)pane(q,hole,b-.012,b+.012,y0,y,-.1);
    }
    for(const [a,b] of [[y0,y0+.08],[y-.07,y]])strip(tower,frame,q.ring.P,a,b,{d:-.02,u:q.ring.u});
  }
  for(const q of quarters){
    // slots between the leaves of the grilles, on the band above the window
    FL.forEach(([y,kind,n],i)=>{if(kind!=="home"||n>59)return;const next=FL[i+1]?.[0]-WH,top=next-y<2?next:y+1.5;for(const [a,b,m] of GRILLES[rowOf(q,kind,n)])for(let f=1;f<m;f++)pane(q,M.black,a+(b-a)*f/m-.1,a+(b-a)*f/m+.1,y+.31,top-.29,.1);});
    // rails in front of the louvred storeys, mullions of the pale glass belt, posts between the curved panes of the top
    for(const [a,b] of [[103.45,106.2],[111.95,113.6],[180.45,182.9]])for(let i=1;i<5;i++)strip(tower,frame,q.ring.P,a+(b-a)*i/5-.045,a+(b-a)*i/5+.045,{d:-.04,u:q.ring.u});
    for(let t=1.6;t<END;t+=1.9)post(q,frame,t,.07,107,110.4,-.05,.06);
    const L=q.line([G0,...k.TIP.filter(t=>t>G0+.2)]);
    for(const [a,b] of [[231.5,237.15],[238.6,244.2]]){for(let t=G0+1.5;t<END+.1;t+=1.5)post(q,frame,Math.min(t,END-.04),.08,a,b,.1,.2);for(const y of [a+.05,(a+b)/2,b-.05])strip(tower,frame,L.P,y-.05,y+.05,{d:.17,u:L.u});}
  }
  // the bay towards the harbour, storey by storey
  FL.forEach(([y,kind])=>{if(y>99&&y<115)return;const light=y>229;for(const [a,b] of col(y,kind==="hotel")){S.pane(tower,kind==="hotel"?M.inn:M.clear,a,b,y-WH,y,-.1);const m=b-a>2?3:2;for(let i=1;i<m;i++)S.bar(tower,frame,a+(b-a)*i/m-.04,a+(b-a)*i/m+.04,y-WH,y,-.1,.02,true,false);S.pane(tower,frame,a,b,y-WH+.5,y-WH+.57,-.06);S.pane(tower,frame,a,b,y-WH,y-WH+.07,-.05);}
    if(light)for(let i=1;i<8;i++)S.bar(tower,frame,i*1.4875-.04,i*1.4875+.04,y-WH,y+1.2,-.1,.05,true,false);});
  for(let y=101.1;y<114;y+=1.42)S.pane(tower,frame,0,11.9,y-.04,y+.04,.2);for(const y of [178.4,180,181.6])S.pane(tower,frame,0,11.9,y-.04,y+.04,.1);
  for(let x=1.24;x<11.8;x+=1.24){S.bar(tower,frame,x-.03,x+.03,51.2,54.8,.05,.12,true,false);S.bar(tower,frame,x-.03,x+.03,DECK,47.3,.05,.12,true,false);}

  // ---- crown: the plant screen is open blades; fine lines run along the box beams; glass at the round ends of the roof
  for(let i=0;i<21;i++)band(roof,frame,HEX,246.9+i*.44,246.99+i*.44,0,.16,{closed:true,lids:"t"});
  for(const sx of [1,-1])for(const sz of [1,-1])for(const h of [.38,.76]){const a=[sx*7.4,248.4-h,sz*13.33],b=[sx*40.87,254.45-h,sz*7.02];beam(roof,M.ledge,a,b,.09,.07);}
  for(const s of [1,-1]){const A=Array.from({length:17},(_,i)=>{const a=(s>0?0:Math.PI)+Math.PI*i/16;return [s*30.3+9.55*Math.sin(a),9.55*Math.cos(a)];});const Q=s>0?A:A;strip(roof,rail,Q,245.5,246.75);strip(roof,frame,Q,246.72,246.8);strip(roof,frame,[...Q].reverse(),246.72,246.8);}
  for(const [x,y,z,dx] of [[-13.4,263.8,0,-1.6],[-.6,262.6,.4,1.4]]){block(roof,M.plant,Math.min(x,x+dx),Math.max(x,x+dx),y-.45,y+.3,z-.5,z+.5);beam(roof,dark,[x+dx*.7,y-.4,z],[x+dx*.9,y-1.6,z],.12);}
  beam(roof,frame,[.6,256,1],[.6,261.5,1],.08);
  // lights in the soffit over the clubhouse
  for(let x=-34;x<35;x+=4.2)for(const z of [-6,6.2])disc(tower,lamp,x,52.17,z,.16);

  // ---- podium: mullions on the curved glass, the brown band's joints are in its surface
  {const u=runs(SOUTH);let j=1;const walkd=[];for(let t=0;t<u.at(-1);t+=1.33){while(j<u.length-1&&u[j]<t)j++;const a=SOUTH[j-1],b=SOUTH[j],f=(t-u[j-1])/(u[j]-u[j-1]);walkd.push([a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,(b[0]-a[0])/(u[j]-u[j-1]),(b[1]-a[1])/(u[j]-u[j-1])]);}
    for(const [x,z,ux,uz] of walkd){const w=wall([x-ux*.035,z-uz*.035],[x+ux*.035,z+uz*.035]);w.bar(podium,M.sill,0,.05,17.75,35.7,0,.07,true,false);w.bar(podium,M.brown,0,.07,36.2,42.2,0,.05,true,false);}}

  // ---- shops one can look into: a real room behind the glass. What stands in them follows the kinds of shop seen through the glass in
  // September 2022 (clothes on rails, a cafe) and July 2020 (figures in a window); which shop stands where is not known, so none is named.
  const stock=hk.canvas(2048,1536,(c,w,h)=>{const S=512,q=rnd(61),pick=L=>L[q()*L.length|0],box=(x,y,a,b,k)=>{c.fillStyle=k;c.fillRect(x,y,a,b);},
      wall=(a,b)=>{const g=c.createLinearGradient(0,0,0,S);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,S,S);for(let x=60;x<S;x+=130){const l=c.createRadialGradient(x,20,5,x,60,170);l.addColorStop(0,"rgba(255,226,170,.75)");l.addColorStop(1,"rgba(255,214,150,0)");c.fillStyle=l;c.fillRect(0,0,S,S);}},
      shelf=(y,k)=>{box(16,y,480,8,k);box(16,y+8,480,12,"rgba(0,0,0,.35)");},cloth=["#d8d0c0","#4a4d52","#8a7a62","#b9b4a8","#2f3a48","#a65a44","#6e7a66","#ece6da"];
    const cells=[
      ()=>{wall("#6b4a30","#3b2718");for(let j=0;j<4;j++){for(let x=24;x<470;){const W=44+q()*20,n=2+q()*5|0;for(let i=0;i<n;i++)box(x,214+j*88-i*12,W,10,pick(cloth));x+=W+12+q()*16;}shelf(224+j*88,"#a9794c");}box(60,40,150,110,"#e9e1cf");box(74,54,122,82,"#7c8f8a");box(290,40,150,110,"#241a12");box(304,54,122,82,"#c8a46a");},
      ()=>{wall("#d9d2c4","#a79f90");for(const X of [20,270]){box(X,110,220,6,"#2a2622");for(let x=X+8;x<X+205;x+=15+q()*7){const k=pick(cloth),l=150+q()*110;c.fillStyle=k;c.beginPath();c.moveTo(x+6,116);c.lineTo(x+18,140);c.lineTo(x+20,130+l);c.lineTo(x-7,130+l);c.lineTo(x-5,140);c.fill();box(x+5,140,2,l-14,"rgba(0,0,0,.25)");}}for(let x=30;x<470;x+=54)box(x,462,34,22,pick(["#2b2724","#7a5638","#e7e2d8","#8d2f2a"]));shelf(486,"#5a4a3a");},
      ()=>{wall("#efeae0","#c9c2b4");for(let j=0;j<4;j++){for(let x=36;x<440;x+=92){const k=pick(["#7a4a2c","#2a2a2c","#b98a52","#8c2f33","#dcd3c1","#445a52"]);c.strokeStyle=k;c.lineWidth=5;c.beginPath();c.arc(x+26,166+j*100,15,3.14,0);c.stroke();box(x,166+j*100,52,42,k);box(x,166+j*100,52,8,"rgba(255,255,255,.18)");}shelf(210+j*100,"#f6e3b8");}},
      ()=>{wall("#5b3820","#2c1a0e");for(let j=0;j<5;j++){for(let x=22;x<486;x+=17+q()*5){const k=pick(["#243a22","#5a1a1a","#b98a3a","#1e1a18","#3e5a34"]);box(x,150+j*72,11,38,k);box(x+3,136+j*72,5,16,k);box(x,164+j*72,11,14,"#d9cfb4");}shelf(190+j*72,"#c98f4c");}},
      ()=>{wall("#e2c79a","#8f6a42");box(20,60,472,120,"#26221e");for(let i=0;i<4;i++){box(34+i*116,72,100,96,"#37312a");for(let k=0;k<5;k++)box(44+i*116,84+k*16,40+q()*38,4,"#d8cfb8");}for(let x=30;x<480;x+=46)box(x,232+q()*14,26,40,pick(["#c8c4bc","#a8551f","#e8e2d4","#5b5650"]));shelf(276,"#6a4526");box(0,330,512,182,"#5e3a22");for(let x=0;x<512;x+=32)box(x,330,3,182,"#3a2212");},
      ()=>{wall("#cfc8ba","#a29a8b");for(const [x,k] of [[40,"#b7563e"],[200,"#3f6f78"],[360,"#c99a43"]]){box(x,120,112,150,"#1f1d1b");box(x+8,128,96,134,k);box(x+22,150+q()*30,60,50,"#eee6d6");}box(0,420,512,92,"#8b8172");},
      ()=>{wall("#2b2521","#14110f");for(let x=0;x<512;x+=20){box(x,0,9,512,"rgba(255,255,255,.045)");box(x+10,0,6,512,"rgba(0,0,0,.35)");}},
      ()=>{wall("#6a2229","#30090e");for(const x of [36,196,356]){box(x,130,120,170,"#f3dfb4");box(x+8,138,104,154,"#54171d");for(let j=0;j<3;j++)for(let i=0;i<4;i++){c.fillStyle="#f2cf74";c.beginPath();c.arc(x+26+i*23,170+j*46,6,0,7);c.fill();}}box(0,380,512,10,"#d9b25c");},
      ()=>{wall("#b9b2a6","#857d70");box(70,70,372,280,"#23201d");box(78,78,356,264,"#8fa3a2");c.fillStyle="#d9cdb8";c.beginPath();c.ellipse(210,250,120,92,.3,0,7);c.fill();c.fillStyle="#3e5551";c.beginPath();c.ellipse(330,190,74,120,-.4,0,7);c.fill();box(0,430,512,82,"#6f675b");},
      ()=>{wall("#d8cdb9","#a5967e");for(const [x,y,a,b] of [[30,110,130,120],[180,110,300,120],[30,252,220,110],[270,252,210,110]]){box(x,y,a,b,"#4d3a2a");box(x+6,y+6,a-12,b-12,"#f3deb2");for(let u=x+26;u<x+a-50;u+=70+q()*26){const k=pick(["#2b2b2e","#7d3b34","#9c7446","#e4dccb"]),W=34+q()*24,H=26+q()*18;c.strokeStyle=k;c.lineWidth=4;c.beginPath();c.ellipse(u+W/2,y+b-10-H,W*.3,17,0,3.14,6.28);c.stroke();box(u,y+b-10-H,W,H,k);}}box(0,392,512,120,"#8a7354");},
      ()=>{wall("#e6e3dc","#b9b4aa");for(let j=0;j<3;j++){box(60,176+j*96,392,6,"#8b8f90");for(let x=74;x<430;x+=48+q()*18){const k=pick(["#26282b","#b5a58c","#8c2f33","#f4f1ea","#5d6b76"]);c.fillStyle=k;c.beginPath();c.ellipse(x+15,168+j*96,18,8,0,0,7);c.fill();box(x+22,150+j*96,8,20,k);}}box(196,40,120,86,"#3f5f6a");},
      ()=>{wall("#4b4641","#26221f");box(0,122,512,7,"#b9a071");for(let x=26;x<486;x+=30+q()*20){const k=pick(["#c9bfae","#1d1e21","#7a5b3f","#5d2a2d","#8d9498"]),l=190+q()*70,a=18+q()*8;c.fillStyle=k;c.beginPath();c.moveTo(x,130);c.lineTo(x+a,152);c.lineTo(x+a-4,130+l);c.lineTo(x-a+4,130+l);c.lineTo(x-a,152);c.fill();box(x-1,152,2,l-24,"rgba(0,0,0,.3)");}}
    ];cells.forEach((f,i)=>{c.save();c.translate(i%4*S,(i>>2)*S);c.beginPath();c.rect(0,0,S,S);c.clip();f();c.restore();});});
  const shown=std("#ffffff",.8,0,{map:stock,emissive:"#ffffff",emissiveMap:stock,emissiveIntensity:.5});
  const wear=hk.canvas(1024,512,(c,w,h)=>{c.clearRect(0,0,w,h);const q=rnd(67),K=["#e6dfd0","#a98a5e","#41474d","#c9c2b1","#6f7d6c","#f1ede4","#27303c","#9c4f3c"];for(let i=0;i<8;i++){c.save();c.translate(i%4*256+128,(i>>2)*256);const L=i%3===2?238:170+q()*40,W=i%3===1?64:52;c.fillStyle=K[i];c.beginPath();c.moveTo(-18,16);c.lineTo(-W,42);c.lineTo(-W-30,i%2?150:104);c.lineTo(-W-8,i%2?158:112);c.lineTo(-W+6,82);c.lineTo(-W+(i%3===2?-14:4),L);c.lineTo(W-(i%3===2?-14:4),L);c.lineTo(W-6,82);c.lineTo(W+8,i%2?158:112);c.lineTo(W+30,i%2?150:104);c.lineTo(W,42);c.lineTo(18,16);c.quadraticCurveTo(0,34,-18,16);c.fill();c.lineWidth=3;c.strokeStyle="rgba(0,0,0,.28)";for(const x of [-26,-6,20]){c.beginPath();c.moveTo(x,60);c.lineTo(x*1.25,L-8);c.stroke();}if(i%2){c.beginPath();c.moveTo(0,28);c.lineTo(0,L);c.stroke();}c.strokeStyle="#4a4038";c.beginPath();c.arc(0,9,6,2.5,7);c.stroke();c.restore();}});
  const cloth=std("#ffffff",.9,0,{map:wear,alphaTest:.5,side:T.DoubleSide,emissive:"#ffffff",emissiveMap:wear,emissiveIntensity:.3}),pane_=std("#6f807b",.06,.1,{transparent:true,opacity:.17,depthWrite:false});
  const S_=(c,g=.3)=>lit(c,g),SHOPS={ // back pictures, floor, side walls, ceiling, colour of the fittings, what stands there
    rails:{pics:[0,1,11,10],floor:S_("#6d5238",.25),side:S_("#5c4028"),ceil:S_("#4a3b2d",.35),fit:std("#2a2522",.5,.4),set:["rail","figure","table","rail"]},
    pale:{pics:[2,9,10],floor:S_("#b8b1a4",.25),side:S_("#d5cec0",.4),ceil:S_("#e9e4d8",.5),fit:std("#e3ddcf",.6),set:["plinth","table","plinth"]},
    cafe:{pics:[4,3,4],floor:S_("#6a4a30",.25),side:S_("#8d5f38",.35),ceil:S_("#3c2a1c",.3),fit:std("#4a2f1c",.6),set:["seat","seat","seat"]},
    window:{pics:[6,8,6,5],floor:S_("#8a7f70",.2),side:S_("#3a332d",.25),ceil:S_("#2b2724",.3),fit:std("#d8d0c0",.6),set:["figure","plinth","figure"],D:1.5},
    gold:{pics:[7],floor:S_("#7a6650",.25),side:S_("#4a141a",.35),ceil:S_("#7a5a3a",.4),fit:std("#4a141a",.5),set:["case","case"]},
    dusk:{pics:[6],floor:S_("#3a342e",.15),side:S_("#2a2521",.15),ceil:S_("#2a2521",.2),fit:dark,set:[]},
    bottles:{pics:[3,4,3],floor:S_("#7a5a3a",.3),side:S_("#a8713c",.4),ceil:S_("#6a4526",.4),fit:std("#5a3820",.6),set:["bar","seat"]}
  },spotlight=lit("#ffdca6",1.2),glowlamp=lit("#ffc985",1.1),goods=["#7a4a2c","#d8cfbe","#2c2c2e","#a5443a","#b98a52","#4d6a62"].map(c=>std(c,.7));
  const put={ // each: group, wall, middle t, half width, floor, ceiling, distance of the back, fittings, dice
    rail(g,w,t,a,y,Y,D,K,q){const d=-.75-q()*.5;w.bar(g,K.fit,t-a,t+a,y+1.62,y+1.65,d-.015,d+.015);for(const x of [t-a,t+a])w.bar(g,K.fit,x-.015,x+.015,y,y+1.65,d-.015,d+.015,true,false);for(let x=t-a+.1;x<t+a-.05;x+=.1+q()*.05){if(q()<.1)continue;const i=q()*8|0,e=.5+.35*q(),r=.27,p=[w.at(x-r*(1-e),y+.62,d-r*e),w.at(x+r*(1-e),y+.62,d+r*e),w.at(x+r*(1-e),y+1.66,d+r*e),w.at(x-r*(1-e),y+1.66,d-r*e)],u=i%4/4,v=1-(i>>2)/2;face(g,cloth,p,[[u,v-.5],[u+.25,v-.5],[u+.25,v],[u,v]]);}
      for(let x=t-a+.2;x<t+a;x+=.38)w.bar(g,goods[q()*6|0],x-.1,x+.1,y+.01,y+.12,d-.13,d+.13);},
    figure(g,w,t,a,y,Y,D,K,q){for(const x of a>1?[t-a*.45,t+a*.4]:[t]){const c=w.at(x,y,-.7-q()*.3),i=q()*8|0,m=goods[1];block(g,K.fit,c[0]-.28,c[0]+.28,y,y+.1,c[2]-.28,c[2]+.28);for(const s of [-.09,.09])beam(g,m,[c[0]+w.u[0]*s,y+.1,c[2]+w.u[1]*s],[c[0]+w.u[0]*s*.9,y+.95,c[2]+w.u[1]*s*.9],.11);drum(g,goods[i%6],c[0],c[2],.17,y+.85,y+1.2,8,.15);drum(g,m,c[0],c[2],.15,y+1.2,y+1.52,8,.12);drum(g,m,c[0],c[2],.05,y+1.5,y+1.62,6);drum(g,m,c[0],c[2],.085,y+1.6,y+1.82,8,.07);
      const p=(s,h,o)=>[c[0]+w.u[0]*s+w.n[0]*o,h,c[2]+w.u[1]*s+w.n[1]*o],u=i%4/4,v=1-(i>>2)/2;for(const o of [.19,-.19])face(g,cloth,[p(-.4,y+.72,o),p(.4,y+.72,o),p(.4,y+1.62,o*.7),p(-.4,y+1.62,o*.7)],[[u,v-.5],[u+.25,v-.5],[u+.25,v],[u,v]]);}},
    table(g,w,t,a,y,Y,D,K,q){a=Math.min(a,.85);w.bar(g,K.fit,t-a,t+a,y+.78,y+.83,-1.6,-.8);for(const x of [t-a+.04,t+a-.08])for(const d of [-1.58,-.88])w.bar(g,K.fit,x,x+.05,y,y+.78,d,d+.05,true,false);for(let x=t-a+.22;x<t+a-.1;x+=.36)for(const d of [-1.4,-1.02])for(let i=0,n=1+q()*4|0;i<n;i++)w.bar(g,goods[q()*6|0],x-.13,x+.13,y+.835+i*.04,y+.87+i*.04,d-.12,d+.12);},
    plinth(g,w,t,a,y,Y,D,K,q){for(let x=t-a+.35;x<t+a-.2;x+=.85){const h=.45+q()*.6,m=goods[q()*6|0],W=.1+q()*.1,H=.15+q()*.14,e=W*.6;w.bar(g,K.fit,x-.24,x+.24,y,y+h,-1.05,-.57);w.bar(g,m,x-W,x+W,y+h,y+h+H,-.88,-.74);if(q()<.75){for(const s of [-e,e])w.bar(g,m,x+s-.01,x+s+.01,y+h+H,y+h+H+.12,-.82,-.8,true,false);w.bar(g,m,x-e-.01,x+e+.01,y+h+H+.11,y+h+H+.13,-.82,-.8);}}},
    seat(g,w,t,a,y,Y,D,K,q){for(let x=t-a+.6;x<t+a-.3;x+=1.5){const c=w.at(x,y,-.95);drum(g,K.fit,c[0],c[2],.33,y+.72,y+.76,12);drum(g,dark,c[0],c[2],.03,y,y+.72,6);drum(g,dark,c[0],c[2],.2,y,y+.03,10);for(const s of [-.55,.55]){w.bar(g,goods[q()<.5?0:4],x+s-.2,x+s+.2,y+.42,y+.47,-1.15,-.75);const b=x+s+(s>0?.18:-.2);w.bar(g,goods[0],b,b+.03,y+.47,y+.88,-1.15,-.75);for(const d of [-1.13,-.8])for(const e of [-.18,.15])w.bar(g,dark,x+s+e,x+s+e+.03,y,y+.42,d,d+.03,true,false);}
      const p=w.at(x,0,-.95);beam(g,dark,[p[0],Y,p[2]],[p[0],y+2.25,p[2]],.02);drum(g,glowlamp,p[0],p[2],.17,y+2.02,y+2.26,10,.07);}},
    bar(g,w,t,a,y,Y,D,K,q){w.bar(g,K.fit,t-a+.2,t+a-.2,y,y+1.02,-1.75,-1.2);w.bar(g,goods[4],t-a+.15,t+a-.15,y+1.02,y+1.07,-1.8,-1.12);for(let x=t-a+.5;x<t+a-.3;x+=.7){w.bar(g,goods[q()*6|0],x-.12,x+.12,y+1.07,y+1.2+q()*.2,-1.6,-1.35);const p=w.at(x,0,-1.3);beam(g,dark,[p[0],Y,p[2]],[p[0],y+2.3,p[2]],.02);drum(g,glowlamp,p[0],p[2],.11,y+2.1,y+2.3,8,.06);}},
    case(g,w,t,a,y,Y,D,K,q){for(const d of [-1.1,-2]){w.bar(g,K.fit,t-a+.15,t+a-.15,y,y+.72,d,d+.5);w.bar(g,spotlight,t-a+.18,t+a-.18,y+.72,y+.75,d+.03,d+.47);w.bar(g,goods[4],t-a+.15,t+a-.15,y+.98,y+1.0,d,d+.5);w.pane(g,pane_,t-a+.15,t+a-.15,y+.75,y+.98,d+.5);}}
  };
  // P: the line of the glass, left to right from outside
  let hung=0; // back pictures run on from shop to shop, so neighbours of one kind do not hang the same
  const store=(g,P,y,Y,kind,seed,only)=>{const K=SHOPS[kind],D=only??K.D??2.7,B=off(P,-D),q=rnd("shop"+seed),I=[...P,...[...B].reverse()];flat(g,K.floor,I,y+.012);flat(g,K.ceil,I,Y,false);
    for(const [p,b] of [[P[0],B[0]],[P.at(-1),B.at(-1)]]){const f=[[p[0],y,p[1]],[b[0],y,b[1]],[b[0],Y,b[1]],[p[0],Y,p[1]]];face(g,K.side,f);face(g,K.side,f.slice().reverse());}
    for(let i=0;i<P.length-1;i++){const w=wall(P[i],P[i+1]),b=wall(B[i],B[i+1]),n=Math.max(1,Math.round(b.L/3)),m=Math.max(1,Math.round(w.L/2.3)),s=w.L/m;w.pane(g,pane_,0,w.L,y,Y,0);
      for(let j=0;j<n;j++){const c=K.pics[hung++%K.pics.length],u=c%4/4,v=1-(c>>2)/3;b.pane(g,shown,j*b.L/n,(j+1)*b.L/n,y,Y,0,[u+.004,u+.246,v-.33,v-.003]);}
      for(let j=0;j<m;j++){const k=K.set[(i+j+seed)%Math.max(1,K.set.length)];if(k&&(D>2||k!=="table"))put[k](g,w,(j+.5)*s,s/2-.12,y,Y,D,K,q);}
      for(let t=.5;t<w.L;t+=kind==="dusk"?2.6:1.15)for(const d of D>2?[-.45,-1.7]:[-.5]){const p=w.at(t,Y-.015,d);disc(g,spotlight,...p,.075,8);}}};
  const span=(w,a,b,d)=>[w.at(a,0,d),w.at(b,0,d)].map(p=>[p[0],p[2]]);

  // ---- low block on Mody Road: louvre and glass bays, beige strips, lamps under the stone, shops with frames
  const shop=(g,w,a,b,y0,y1,d,step=2.1,m=dark)=>{const n=Math.max(1,Math.round((b-a)/step)),s=(b-a)/n;for(let i=0;i<=n;i++)w.bar(g,m,a+i*s-.04,a+i*s+.04,y0,y1,d,d+.09,true,false);w.bar(g,m,a,b,y0,y0+.14,d,d+.09,false);w.bar(g,m,a,b,y0+2.55,y0+2.63,d,d+.07,false);w.bar(g,m,a,b,y1-.62,y1,d,d+.12,false);
    const e=a+(Math.floor(n/2)+.5)*s;for(const q of [-.12,.12])w.bar(g,steel,e+q-.02,e+q+.02,y0+.75,y0+1.75,d+.1,d+.15);};
  // A front is made in one piece: line P of the building, glass d behind it, frames f0 to f1, and the rooms cut out of that same line from end
  // to end. units: [where it ends along the line, kind, seed, floor]; the last always runs to the end. Every room has floor, ceiling, two
  // sides and a back (store), a unit without a kind is closed with a dark sheet: no length of frame can stand before nothing.
  const part=(P,s,e)=>{const U=runs(P),at=t=>{let i=1;while(i<P.length-1&&U[i]<t)i++;const f=(t-U[i-1])/(U[i]-U[i-1]);return [0,1].map(k=>P[i-1][k]+(P[i][k]-P[i-1][k])*f);};return [at(s),...P.filter((p,i)=>U[i]>s+.05&&U[i]<e-.05),at(e)];};
  const front=(g,P,d,Y,units,{f0,f1=Y,step,skip=0,depth,round=""}={})=>{const G=off(P,-d-.02),E=runs(G).at(-1);let s=0;
    // the reveal at either end, from the wall back to the glass; "a", "b" where the front turns the corner instead
    for(const [k,i] of [["a",0],["b",P.length-1]])if(!round.includes(k)){const p=P[i],q=G[i],y=f0??units[0][3]-.06,f=[[p[0],y,p[1]],[q[0],y,q[1]],[q[0],f1,q[1]],[p[0],f1,p[1]]];face(g,dark,f);face(g,dark,f.slice().reverse());}
    units.forEach(([to,kind,seed,y],i)=>{const last=i===units.length-1,e=last?E:Math.min(E,to),Q=part(G,s+(i?.05:0),e-(last?0:.05)),lo=f0??y-.06;
      if(kind)store(g,Q,y,Y,kind,seed,depth);else strip(g,M.night,Q,lo,f1);
      if(i>=skip){const R=part(G,s,e);for(let j=1;j<R.length;j++){const w=wall(R[j-1],R[j]);if(w.L>.3)shop(g,w,.0,w.L,lo,f1,.02,step??(w.L>3?1.8:w.L));}}
      if(!last){const [a,b]=part(G,e-.1,e+.1).filter((p,j,A)=>!j||j===A.length-1),w=wall(a,b);w.bar(g,dark,0,w.L,lo,f1,-.12,.15,true,false);}
      s=e;});};
  const lamps=(g,w,a,b,y,d,step=1.8)=>{for(let t=a+step/2;t<b;t+=step){const p=w.at(t,y,d);disc(g,lamp,p[0],p[1],p[2],.09);}};
  for(const w of [MW,TI,TE]){lamps(podium,w,0,w.L,5.03,.1);lamps(podium,w,0,w.L,5.03,-.5);
    for(let t=0;t<w.L-2;t+=5.2){w.pane(podium,M.grille,t,t+1.5,6.25,9.5,.02);for(const q of [1.7,2.05])w.bar(podium,M.lime,t+q,t+q+.2,6.25,9.5,-.05,.14,true,false);for(let q=3.1;q<5.1;q+=.95)if(t+q<w.L)w.bar(podium,dark,t+q-.03,t+q+.03,6.25,9.5,-.05,.05,true,false);}
    for(let t=0;t<w.L;t+=1.55)w.bar(podium,dark,t-.03,t+.03,14.2,16.4,.12,.2,true,false);w.bar(podium,dark,0,w.L,15.25,15.32,.12,.2,false);
    for(let t=8.6;t<w.L;t+=7.8)w.bar(podium,M.lime,t-.35,t+.35,0,5.05,-.9,.12,true,false);}
  front(podium,span(MW,0,MW.L,0),.9,4.9,[[1.2],...["gold","rails","cafe","pale","window","rails","pale","cafe"].map((k,i)=>[8.6+i*7.8,k,i+1,.08]).filter(q=>q[0]<MW.L+5)],{round:"b",f0:.02,f1:5.05,step:2.1});
  front(podium,span(TI,0,TI.L,0),.9,4.9,[[7.2,"window",9,.08],[0]],{round:"ab",f0:.02,f1:5.05,step:2.1});front(podium,span(TE,0,TE.L,0),.9,4.9,[[0]],{round:"ab",f0:.02,f1:5.05,step:2.1});
  MW.bar(podium,M.lime,-.05,1.25,0,5.05,-.9,.32,true,false);studs(podium,MW,.6,3.3,.32,.33,M.dot,.022);

  // ---- the dark red corner: narrow windows, white tubes, three characters in cream
  const text=(w,s,t,y,h,d,color,font='"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif',weight=700,glow=.7,g=podium,gap=0)=>{const N=[...s].length,W=Math.min(2048,Math.ceil(([...s].reduce((n,c)=>n+(c.charCodeAt(0)>255?1.08:c===" "?.4:.72),.3)+gap*(N-1))*128)),map=hk.canvas(W,160,(c,cw,ch)=>{c.clearRect(0,0,cw,ch);c.font=`${weight} 124px ${font}`;c.fillStyle=color;c.textAlign="center";c.textBaseline="middle";if(gap){const e=(cw-110)/(N-1);[...s].forEach((v,i)=>c.fillText(v,55+i*e,ch*.54));}else c.fillText(s,cw/2,ch*.54,cw*.985);}),m=new T.Mesh(new T.PlaneGeometry(h*W/160,h),std("#ffffff",.6,0,{map,emissive:"#ffffff",emissiveMap:map,emissiveIntensity:glow,transparent:true,depthWrite:false,alphaTest:.05}));
    m.position.set(...w.at(t,y,d));m.rotation.y=w.turn;m.userData.sign=true;g.add(m);return m;};
  ["周","大","福"].forEach((c,i)=>text(RW,c,RW.L/2-.25,8.75-i*1.6,1.3,.65,"#f1e3cf"));
  {const N=NOSE,seg=i=>wall(N[i],N[i+1]);for(const [i,a,b,y0,y1] of [[1,.5,1.05,5.4,8.2],[3,.4,1,5,8],[4,.6,1.2,4.7,7.9],[5,.7,1.4,5,8.1]]){const w=seg(i);w.bar(podium,M.wineflat,a-.12,b+.12,y0-.12,y1+.12,.3,.4);w.pane(podium,M.sea,a,b,y0,y1,.47,[0,.6,0,3]);}
    for(const [i,t,y0,y1] of [[1,1.35,3.2,8.6],[3,.18,2.6,7.4],[4,.3,3.4,8.8],[5,.35,2.8,7],[5,1.7,3.6,8.9]]){const w=seg(i);w.bar(podium,tube,t-.035,t+.035,y0,y1,.42,.5,true,false);}
    const w=seg(2);w.bar(podium,M.black,.05,w.L-.05,.7,3.3,.3,.42);
    // upright letters one under the other, as far as the photograph shows the word: a lorry hides the rest
    const sg=seg(1),map=hk.canvas(96,448,(c,W,H)=>{c.clearRect(0,0,W,H);c.font="600 96px Arial,Helvetica,sans-serif";c.fillStyle="#f1e3cf";c.textAlign="center";c.textBaseline="middle";[..."CHOW"].forEach((v,i)=>c.fillText(v,W/2,58+i*110,88));}),m=new T.Mesh(new T.PlaneGeometry(.26,1.22),std("#ffffff",.6,0,{map,emissive:"#ffffff",emissiveMap:map,emissiveIntensity:.7,transparent:true,depthWrite:false,alphaTest:.05}));m.position.set(...sg.at(.19,4.7,.42));m.rotation.y=sg.turn;m.userData.sign=true;podium.add(m);}

  // my own outline of the two characters after that photograph
  const NAME="M300 60L345 55L372 95L368 135L400 145L450 120L515 155L510 185L375 365L330 400L325 430L350 465L410 445L490 412L540 425L572 470L565 520L530 570L530 600L515 620L370 630L335 600L275 535L265 480L130 585L95 592L80 520L120 498L200 460L285 350L265 300L230 305L205 205L230 180L275 90ZM305 285L330 235L415 178L418 200L340 305L310 306ZM368 535L385 490L450 450L498 455L500 490L450 545L395 565Z"
    +"M765 105L800 97L830 130L884 166L878 188L840 190L800 180L757 248L800 228L850 240L862 265L828 305L900 285L908 270L885 235L950 205L900 180L895 165L945 145L950 75L985 42L1030 60L1030 105L1078 130L1070 165L1025 195L1062 203L1060 215L1030 235L1140 218L1155 245L1120 282L1095 262L1030 330L1100 318L1170 312L1188 330L1150 350L1100 355L1100 385L1165 380L1150 400L1098 420L1100 520L1118 620L1100 642L1000 625L950 590L918 540L950 535L1030 570L1062 560L1060 520L985 500L905 526L850 490L700 560L645 555L640 515L690 508L765 455L735 466L690 445L675 435L700 405L685 375L620 378L600 325L615 290ZM728 290L780 318L752 338L700 358ZM735 415L758 390L773 412L745 425ZM815 380L845 345L905 332L917 372L860 388ZM930 322L950 292L975 300L970 325L940 332ZM942 365L960 338L977 350L950 368ZM815 455L850 412L880 418L850 455ZM918 475L950 435L970 440L945 472ZM905 412L1060 370L1058 402L985 418L955 402ZM1000 460L1035 440L1060 470L1060 500Z";
  const sparkle=(()=>{const map=hk.canvas(256,256,(c,w,h)=>{c.fillStyle="#000";c.fillRect(0,0,w,h);const g=c.createRadialGradient(128,140,4,128,140,115);g.addColorStop(0,"rgba(255,244,214,.75)");g.addColorStop(.45,"rgba(255,226,160,.3)");g.addColorStop(1,"rgba(255,214,140,0)");c.fillStyle=g;c.fillRect(0,0,w,h);const q=rnd(33);c.fillStyle="#fffaf0";for(let i=0;i<260;i++){const a=q()*6.28,l=78*Math.sqrt(q());c.globalAlpha=.4+.6*q();c.fillRect(128+l*Math.cos(a),140+l*.95*Math.sin(a),1.6,3+4*q());}});return new T.MeshStandardMaterial({color:"#000000",emissive:"#ffffff",emissiveMap:map,emissiveIntensity:.5,blending:T.AdditiveBlending,transparent:true,depthWrite:false});})();
  // ---- Hanoi Road: shop frames, and the flats' lobby with its lit stone, dark wall, gold rings and chandelier
  const ROW=["pale","cafe","rails","window","gold","cafe","pale","window","rails","dusk","cafe","pale","dusk","window","rails","dusk","pale","cafe","dusk"];let door=0;
  const bays=(x1,x0)=>{const a=hx(x1),b=hx(x0),n=Math.max(1,Math.round((b-a)/4.6)),s=(b-a)/n;for(let i=0;i<n;i++){door++;front(podium,span(HE,a+i*s+.35,a+(i+1)*s-.35,0),.9,4.6,[[0,ROW[(door-1)%ROW.length],40+door,.08]],{f0:.02,f1:4.7,step:1.7,depth:door===1?1.4:undefined});for(let j=1;j<3;j++)HE.bar(podium,dark,a+(i+j/3)*s-.03,a+(i+j/3)*s+.03,5.9,10,-.35,-.25,true,false);HE.bar(podium,dark,a+i*s+.4,a+(i+1)*s-.4,8.3,8.38,-.35,-.25,false);}lamps(podium,HE,a,b,4.68,-.4,1.53);};
  bays(60.61,DOOR[1]+1.6);bays(DOOR[0]-1.6,-39.6);
  for(let t=hx(60.61)+.7;t<hx(DOOR[1]+1.6);t+=1.33)HE.bar(podium,dark,t-.03,t+.03,10.55,16.3,1.25,1.33,true,false);HE.bar(podium,dark,hx(60.61),hx(DOOR[1]+1.6),13.4,13.48,1.25,1.33,false);lamps(podium,HE,hx(60.61),hx(DOOR[1]+1.6),10.48,.7,2.3);
  {const a=hx(DOOR[1]),b=hx(DOOR[0]),W=b-a,Z=-6.4,g=podium,onyx=lit("#ffc24f",.62),seam=std("#5a4522",.6),wallm=lit("#a8792f",.34),fl=near.tile(lit("#a48555",.25,.3),{color:"#a48555",grout:"#6b5432",size:[900,900],joint:4,bond:0,vary:.06,gloss:.4,uv:true}),gold=std("#c19a45",.28,.75,{side:T.DoubleSide,emissive:"#6a4a14",emissiveIntensity:.5}),crystal=lit("#fff4dc",.95,.2);
    const box=(m,p,q,y0,y1,d0,d1)=>HE.bar(g,m,p,q,y0,y1,d0,d1);
    HE.pane(g,wallm,a,b,0,8.4,Z);face(g,fl,[HE.at(a,.03,0),HE.at(b,.03,0),HE.at(b,.03,Z),HE.at(a,.03,Z)],[[0,0],[W,0],[W,6.4],[0,6.4]]);face(g,lit("#e8cf98",.4),[HE.at(a,8.4,Z),HE.at(b,8.4,Z),HE.at(b,8.4,0),HE.at(a,8.4,0)]);
    for(const [t,s] of [[a,1],[b,-1]]){const f=[HE.at(t+s*.04,0,-.2),HE.at(t+s*.04,0,Z),HE.at(t+s*.04,8.4,Z),HE.at(t+s*.04,8.4,-.2)];face(g,wallm,s>0?f:f.reverse());}
    // lit pillars, cut by thin dark seams
    for(const [p,q,d] of [[a+.5,a+1.1,-1.6],[a+3.0,a+3.5,-3],[a+5.9,a+6.4,-3],[b-3.1,b-2.4,-3.4],[b-1.3,b-.7,-1.6]]){box(onyx,p,q,.03,8.2,d-.6,d);for(let y=.9;y<8;y+=.9)HE.pane(g,seam,p,q,y,y+.025,d+.012);HE.pane(g,seam,(p+q)/2-.012,(p+q)/2+.012,.03,8.2,d+.012);}
    box(M.black,a+3.55,a+5.85,.03,7.4,-4.4,-3.6);for(let i=0;i<46;i++){const y=.1+i*.158,x=a+3.6+r()*1.3;HE.pane(g,i%3?M.pit:dark,x,x+.5+r()*.45,y,y+.05,-3.58);}
    // the rings, scattered as in the pictures of 2009 and 2010: bent bands with a thickness
    for(const [x,y] of [[1.12,4.64],[1.02,4.24],[1.43,4.08],[1.79,3.93],[1.58,4.33],[.87,3.83],[1.12,3.67],[.66,3.47],[.51,2.96],[.77,2.81],[.41,2.6],[.7,2.58],[1.48,3.1],[.97,1.88],[1.15,3.38],[1.3,5.1],[1,5.5]]){const c=HE.at(a+3.6+x,y,-3.25-r()*.12),e=new T.Euler(r()*3,r()*3,r()),n=16,p=(u,h,R)=>{const k=u/n*6.2832,v=new T.Vector3(R*Math.cos(k),R*Math.sin(k)*.82,h).applyEuler(e);return [c[0]+v.x,c[1]+v.y,c[2]+v.z];};for(let j=0;j<n;j++){const w=.085+.03*Math.sin(j/n*6.28);for(const R of [.24,.215])face(g,gold,[p(j,-w,R),p(j+1,-w,R),p(j+1,w,R),p(j,w,R)]);for(const h of [-w,w])face(g,gold,[p(j,h,.24),p(j+1,h,.24),p(j+1,h,.215),p(j,h,.215)]);}}
    // chandelier: three tiers of lit drops
    for(const [t,d] of [[a+7.4,-2.8],[b-1.9,-4.4]]){const c=HE.at(t,4.9,d),H=5.6;beam(g,gold,[c[0],8.4,c[2]],[c[0],H,c[2]],.03);[[.28,.5],[.62,.2],[.88,-.15],[.92,-.45],[.74,-.75],[.5,-1.02],[.24,-1.25]].forEach(([R,h],l)=>{const n=Math.round(10+R*34);for(let i=0;i<n;i++){const e=(i+l*.5)/n*6.2832,x=c[0]+R*Math.cos(e),z=c[2]+R*Math.sin(e),y=H-.4+h+(r()-.5)*.08,s=.014+.016*r();beam(g,i%5?crystal:gold,[x,y,z],[x,y-.11-.06*r(),z],s);if(l>1&&l<4&&i%3===0)beam(g,tube,[x,y+.05,z],[x,y+.17,z],.03);}});for(const e of [0,1.05,2.1]){const u=[Math.cos(e)*1.5,Math.sin(e)*1.5];for(const s of [1,-1])face(g,sparkle,[[c[0]-s*u[0],H-2,c[2]-s*u[1]],[c[0]+s*u[0],H-2,c[2]+s*u[1]],[c[0]+s*u[0],H+1,c[2]+s*u[1]],[c[0]-s*u[0],H+1,c[2]-s*u[1]]],[[0,0],[1,0],[1,1],[0,1]]);}}
    box(onyx,a+1.3,a+3,.03,3.3,-3.5,-3.3);box(M.black,a+1.6,a+2.75,.03,3,-3.4,-3.1);for(let i=0;i<4;i++)for(let j=0;j<10;j++){const x=a+1.74+i*.29,y=.2+j*.29;for(const [e,h] of [[-.145,.145],[.145,.145]])beam(g,gold,HE.at(x+(j%2)*.145-.07,y,-3.08),HE.at(x+(j%2)*.145-.07+e,y+h,-3.08),.022);}box(M.black,a+6.5,a+9.2,.03,4.6,-6.4,-6.2);box(gold,a+7.3,a+8.4,1.1,3.4,-6.3,-6.12);box(onyx,a+7.45,a+8.25,1.25,3.25,-6.2,-6.08);box(M.lime,a+7,a+8.9,.03,1.05,-5.4,-4.8);for(let i=0;i<9;i++){const p=HE.at(a+1+i*W/10,8.37,-1.1-(i%3)*1.6);disc(g,lamp,...p,.1);}
    // seven bays of glass, doors at both ends, the band of ornament at door height, the canopy on its brackets
    HE.pane(g,see,a,b,.03,8.4,-.06);for(let i=0;i<=7;i++)HE.bar(g,dark,a+i*W/7-.07,a+i*W/7+.07,0,8.4,-.16,.14,true,false);HE.bar(g,dark,a,b,8.25,8.4,-.16,.1,false);for(const y of [3.05,6.1])HE.bar(g,dark,a,b,y-.04,y+.04,-.12,.02,false);
    for(const i of [0,6]){for(const s of [-.1,.1])HE.bar(g,steel,a+(i+.5)*W/7+s-.02,a+(i+.5)*W/7+s+.02,.4,2.5,.02,.08);HE.bar(g,dark,a+(i+.5)*W/7-.02,a+(i+.5)*W/7+.02,.03,3.05,-.1,0,true,false);}
    for(let t=a+.2;t<b;t+=.32)HE.pane(g,gold,t,t+.18,1.2,1.32,-.04);
    // a thin sheet of glass, all but level, on two rails along it and flat fins; small clips on top hold the panes
    const C=(t,d,y)=>HE.at(t,y,d);face(g,std("#a9c2bf",.06,.1,{transparent:true,opacity:.42,depthWrite:false,side:T.DoubleSide}),[C(a-.6,.1,4.98),C(b+.6,.1,4.98),C(b+.6,2.35,4.9),C(a-.6,2.35,4.9)]);beam(g,steel,C(a-.6,2.35,4.88),C(b+.6,2.35,4.88),.06,.09);beam(g,steel,C(a-.4,.55,4.86),C(b+.4,.55,4.86),.1,.16);for(let i=0;i<=7;i++){const t=a+i*W/7;beam(g,steel,C(t,.1,4.94),C(t,2.3,4.86),.025,.07);for(const d of [.5,2.25])HE.bar(g,steel,t-.07,t+.07,4.9,5.0,d-.07,d+.07);}
    // the name on the dark strip beside the door, lit from behind. Photograph of 2 January 2010: THE, the two characters in brush strokes, MASTERPIECE
    const map=hk.canvas(1024,512,(c,cw,ch)=>{c.fillStyle="#3a2f28";c.fillRect(0,0,cw,ch);const q=rnd(23);for(let i=0;i<90;i++){c.strokeStyle=q()<.5?"rgba(98,80,66,.35)":"rgba(20,15,12,.4)";c.lineWidth=1+3*q();const y=ch*q();c.beginPath();c.moveTo(0,y);c.bezierCurveTo(cw*.3,y+24*(q()-.5),cw*.6,y+24*(q()-.5),cw,y+10*(q()-.5));c.stroke();}
      const N=new Path2D(NAME),serif="Georgia,'Times New Roman',serif",all=(k,blur)=>{c.save();c.shadowColor=k;c.shadowBlur=blur;c.fillStyle=k;c.textBaseline="alphabetic";c.textAlign="left";c.font=`400 128px ${serif}`;c.fillText("THE",138,322,300);c.font=`400 150px ${serif}`;c.fillText("MASTERPIECE",54,456,916);c.translate(452,58);c.scale(.44,.44);c.fill(N,"evenodd");c.restore();};
      all("#ffd9b0",40);all("#ffe6c8",16);const g=c.createLinearGradient(0,60,0,460);g.addColorStop(0,"#5d5344");g.addColorStop(.45,"#c9c0ae");g.addColorStop(.6,"#6d6353");g.addColorStop(1,"#b4b0a8");c.fillStyle=g;c.textAlign="left";c.font=`400 128px ${serif}`;c.fillText("THE",138,322,300);c.font=`400 150px ${serif}`;c.fillText("MASTERPIECE",54,456,916);c.translate(452,58);c.scale(.44,.44);c.fill(N,"evenodd");}),m=new T.Mesh(new T.PlaneGeometry(1.6,.8),std("#ffffff",.45,.1,{map,emissive:"#ffffff",emissiveMap:map,emissiveIntensity:.4}));m.position.set(...HE.at(a-.8,2.5,.35));m.rotation.y=HE.turn;m.userData.sign=true;g.add(m);}
  // the covered way at the west end: round lamps on a pale wall, spots in the soffit, a restaurant's name over the glass
  const bronze=std("#3a2c20",.5,.4),halo=(()=>{const map=hk.canvas(128,128,(c,w,h)=>{c.fillStyle="#000";c.fillRect(0,0,w,h);c.save();c.translate(64,64);c.scale(1,.72);const g=c.createRadialGradient(0,0,3,0,0,62);g.addColorStop(0,"rgba(255,190,110,1)");g.addColorStop(.22,"rgba(255,150,72,.62)");g.addColorStop(.55,"rgba(226,104,40,.2)");g.addColorStop(1,"rgba(200,90,30,0)");c.fillStyle=g;c.fillRect(-63,-86,126,172);c.restore();});return new T.MeshStandardMaterial({color:"#000000",emissive:"#ffffff",emissiveMap:map,emissiveIntensity:.42,blending:T.AdditiveBlending,transparent:true,depthWrite:false});})();
  // a wall lamp: a flat bar that throws light up and down
  const sconce=(w,t,d,y=2.62)=>{w.bar(podium,bronze,t-.19,t+.19,y-.035,y+.035,d,d+.11);for(const s of [-1,1])w.bar(podium,glowlamp,t-.17,t+.17,y+s*.055-.018,y+s*.055+.018,d+.01,d+.09);w.pane(podium,halo,t-.62,t+.62,y-.7,y+.7,d+.012,[0,1,0,1]);};
  for(const t of [14.6,16.2,19.6,21.3,23])sconce(WB,t,-6.2);
  for(const x of [9.2,17.2])for(const t of [x+.4,x+1.1])sconce(WB,t,-.2,2.55);
  // the food shop at the left, open to the way, its lit panel, and the trough of plants along the wall
  store(podium,span(WB,.3,12.4,-6.2),.03,3.5,"bottles",3,2.1);WB.bar(podium,M.pearl,0,13.6,3.5,5,-8.35,-6.2,true,false);WB.pane(podium,M.pearl,12.4,13.6,0,3.5,-6.2);WB.pane(podium,M.pearl,0,.3,0,3.5,-6.2);WB.bar(podium,M.grille,0,13.4,3.62,4.2,-6.2,-6.12);
  WB.bar(podium,glowlamp,12.55,13.4,.35,3.1,-6.2,-6.1);WB.pane(podium,P.b3,12.6,13.35,.4,3.05,-6.04,[0,1,0,1]);for(let t=.6;t<12;t+=.26)drum(podium,glowlamp,WB.at(t,0,-6)[0],WB.at(t,0,-6)[2],.05,3.3,3.42,6);
  for(const [a,b] of [[13.9,16.9],[18.9,WB.L-.7]])WB.bar(podium,M.granite,a,b,0,.42,-6.2,-5.5);
  for(let t=1.2;t<WB.L;t+=2.1)for(const d of [-.9,-3.6]){const p=WB.at(t,4.98,d);disc(podium,lamp,...p,.1);}
  // broad panes in dark frames, the cross bars at different heights
  {const n=8,a=9.6,s=(WB.L-.35-a)/n;for(let i=0;i<=n;i++)WB.bar(podium,dark,a+i*s-.04,a+i*s+.04,7.1,11.2,.62,.73,true,false);for(const y of [7.14,11.16])WB.bar(podium,dark,a,a+n*s,y-.04,y+.04,.62,.73,false);[[9.4],[],[9.7,8.1],[],[9.5,8.0],[8.6],[9.6],[8.2]].forEach((L,i)=>L.forEach(y=>WB.bar(podium,dark,a+i*s,a+(i+1)*s,y-.035,y+.035,.62,.7,false)));
    const lampat=[[.7,9.3],[1.9,8.9],[3.1,9.1],[4.2,8.6],[5.2,9.0],[6.4,8.7],[7.5,9.2]];for(const [i,y] of lampat){const p=WB.at(a+i*s,y,.64);face(podium,spotlight,Array.from({length:8},(_,k)=>WB.at(a+i*s+.045*Math.cos(k*.785),y+.045*Math.sin(k*.785),.635)));}}
  // frosted glass: posts, cross bars and a belt of blades between the storeys
  const frosted=(w,a,b,y0,y1,d,belts)=>{const n=Math.round((b-a)/1.33);for(let i=0;i<=n;i++)w.bar(podium,M.mull,a+(b-a)*i/n-.03,a+(b-a)*i/n+.03,y0,y1,d,d+.08,true,false);for(const [p,q] of belts){for(const y of [p,q])w.bar(podium,M.mull,a,b,y-.035,y+.035,d,d+.07,false);for(let y=p+.12;y<q-.06;y+=.125)w.pane(podium,blade,a,b,y,y+.062,d+.03);}};
  const blade=std("#8fa698",.6,.1);frosted(WB,0,9.6,7.1,15.1,.6,[[10.1,10.95],[13.3,14.1]]);frosted(WB,9.6,WB.L,11.2,15.1,.6,[[13.3,14.1]]);frosted(HE,hx(DOOR[0]-1.6),hx(-39.6),10.5,16.3,0,[[12.4,13.2]]);
  {const h=wall([40.8,-17.2],[-48,-17.2]);for(let y=17.2;y<26;y+=3.1)h.bar(podium,M.mull,0,h.L,y,y+.07,0,.08,false);for(let t=1.33;t<h.L;t+=1.33)h.bar(podium,M.mull,t-.03,t+.03,16.5,26.4,0,.07,true,false);}
  text(WB,"ATUM",13.75,10.3,.98,.76,"#f2f2ee","Arial,Helvetica,sans-serif",700,1.3,podium,.36);text(WB,"RESTAURANT",17.1,10.4,.42,.76,"#f2f2ee","Arial,Helvetica,sans-serif",700,1.3);text(WB,"DESSERT",19.75,10.42,.42,.76,"#f2f2ee","Arial,Helvetica,sans-serif",700,1.3);

  // ---- glass houses: mullions, ribs along the steel ledges, frames of the shop floors, plants on the roof edge
  const mull=(w,a,b,y0,y1,step=1.33,d=.0,m=M.mull)=>{const n=Math.max(1,Math.round((b-a)/step));for(let i=0;i<=n;i++)w.bar(houses,m,a+(b-a)*i/n-.024,a+(b-a)*i/n+.024,y0,y1,d,d+.07,true,false);};
  mull(AW,0,AW.L,9.55,21.75);mull(AS,0,ax(-61.5),9.55,21.2);mull(AS,ax(-61.5),AS.L,14.2,21.2);mull(AW,0,AW.L,5.1,9,1.9);mull(AS,0,ax(-48),5.1,9,1.9);mull(BW,0,BW.L,5.35,8.9,1.9);mull(BS,0,BS.L,5.35,8.9,1.9);mull(BW,0,BW.L,19.7,32.7);mull(BW,0,BW.L,9.4,19.3);
  for(let y=10.6;y<19;y+=.95)BS.bar(houses,M.bar,0,BS.L,y,y+.05,0,.1,false);mull(BS,0,BS.L,9.4,32.7,2.6);for(const y of [25.8,28.3,30.6])for(const w of [BW,BS])w.bar(houses,M.mull,0,w.L,y,y+.05,0,.07,false);
  for(const y of [12,14.5,17,19.4])for(const [w,a,b] of [[AW,y===14.5?17.2:0,AW.L],[AS,ax(-68.7),ax(-48)]])w.bar(houses,y===14.5?M.chrome:frame,a,b,y,y+(y===14.5?.25:.05),0,y===14.5?.28:.06,false);
  for(const [w,a,b,y] of [[AW,-.2,AW.L+.2,9],[AS,-.2,ax(-48),9],[BW,-.2,BW.L+.2,8.9],[BS,-.2,BS.L+.2,8.9],[AS,-.2,AS.L,21.2],[BW,5.2,BW.L+.2,19.3],[BS,-.1,BS.L+.2,19.3],[BW,5.2,BW.L+.2,22.9],[BS,-.1,BS.L+.2,22.9]])for(let i=0;i<3;i++)w.bar(houses,steel,a,b,y+.06+i*.16,y+.13+i*.16,.35,.46,false);
  front(houses,span(AW,.1,AW.L,0),1,4.4,[[7.9,"window",11,.75],[16.1,"rails",12,.75],[AW.L-1.7,"pale",13,.75],[0]],{round:"b",f0:.72,step:2.1});
  front(houses,span(AS,0,ax(-48),0),1,4.4,[[4.6],[14.5,"cafe",14,.78],[0,"rails",15,.78]],{round:"a",f0:.75,step:2.1});
  front(houses,span(BW,.1,BW.L,0),.8,4.6,[[8.2,"cafe",16,.72],[BW.L-3.4,"window",17,.72],[0]],{round:"b",f0:.7,step:2.1});
  front(houses,span(BS,0,BS.L-.1,0),.8,4.6,[[9.8,"rails",18,.62],[0,"pale",19,.62]],{round:"a",f0:.6,step:2.1});
  AW.bar(houses,M.chrome,AW.L-1.75,AW.L-.65,.7,4.45,-1.02,-.9,true,false);
  // a front painted blue at the end of the row, July 2020
  {const blue=std("#22407e",.5,.1);AS.bar(houses,blue,14.5,ax(-48),3.55,4.42,-.98,-.55);for(const [a,b] of [[14.5,15.4],[17.6,18.1],[20.4,20.9],[23.2,ax(-48)]])AS.bar(houses,blue,a,b,.76,3.55,-.98,-.55,true,false);}
  for(const [w,b,y,d] of [[AW,AW.L,4.38,-.5],[AS,ax(-48),4.38,-.5],[BW,BW.L,4.58,-.4],[BS,BS.L,4.58,-.4]])lamps(houses,w,0,b,y,d,1.7);
  for(const t of [.3,8,16.2,AW.L-.4])AW.bar(houses,M.chrome,t-.3,t+.3,.7,4.45,-1,-.1,true,false);
  // split units and pipes on the roofs, tables and parasols on the terrace
  const unit=(g,x,y,z,a=0)=>{const c=Math.cos(a)*.5,s=Math.sin(a)*.5;block(g,M.plant,x-.55,x+.55,y,y+1.1,z-.35,z+.35);disc(g,M.black,x,y+1.115,z,.28,8);};
  for(let i=0;i<7;i++){unit(houses,-59.2+i*1.7,30.1,26.6);unit(houses,-50.5+i*1.6,32,63.2-(i%2)*2.4);}for(let i=0;i<5;i++)unit(podium,21+i*2.2,15.1,30.5-i*2.5);
  for(const [a,b] of [[[-60.6,30.5,15.2],[-46.4,30.5,15.2]],[[-49,30.5,16],[-49,30.5,36]],[[-52,32.3,57],[-36,32.3,57]]])beam(houses,M.plant,a,b,.22);
  // fans and louvres on the plant rooms, ducts between them
  for(const [x0,x1,y,h,z0,z1] of [[-60,-54,30.1,3.2,16,24],[-53,-50.5,30.1,2.2,17,35],[-49.5,-46.5,30.1,1.6,27,36],[-52,-46,32,2.4,58,64],[-44,-38,32,1.8,61,66],[-40,-34,32,2,53,58]]){
    for(let x=x0+1;x<x1-.6;x+=1.7)for(let z=z0+1;z<z1-.6;z+=2.1){drum(houses,M.steel,x,z,.62,y+h,y+h+.22,10);disc(houses,M.black,x,y+h+.235,z,.5,10);}
    for(const w of [wall([x0,z1],[x1,z1]),wall([x0,z0],[x0,z1])])for(let t=.4;t<w.L-1.3;t+=1.9)w.pane(houses,M.tide,t,t+1.4,y+.45,y+h-.3,.03);}
  const parasol=(g,x,y,z,R,m)=>{beam(g,frame,[x,y,z],[x,y+2.5,z],.06);const n=8;for(let i=0;i<n;i++){const p=q=>[x+R*Math.cos(q/n*6.2832),y+2.15,z+R*Math.sin(q/n*6.2832)];face(g,m,[p(i+1),p(i),[x,y+2.75,z]]);face(g,m,[p(i),p(i+1),[x,y+2.72,z]]);}};
  const cream=std("#e9e3d3",.85);for(const [x,z] of [[-24,57],[-19,55],[-14,54],[-19,61],[-13,60],[-8,58],[-17,67],[-11,65]]){parasol(houses,x,14.6,z,1.35,cream);drum(houses,M.plank,x+.9,z+.5,.4,15.25,15.32,8);}

  // ---- canopies: the truss behind the blades, bars under the glass, spots
  const cut=(poly,i,c)=>{const o=1-i,h=[];poly.forEach((a,n)=>{const b=poly[(n+1)%poly.length];if((a[i]<c)!==(b[i]<c))h.push(a[o]+(b[o]-a[o])*(c-a[i])/(b[i]-a[i]));});return h.sort((a,b)=>a-b);};
  for(const o of roofs){
    const e=off(o.edge,-.5);for(let i=0;i<e.length-1;i++){const w=wall(e[i],e[i+1]),n=Math.max(1,Math.round(w.L/1.5)),s=w.L/n;for(let j=0;j<n;j++){beam(canopy,frame,w.at(j*s,o.b+.25,0),w.at((j+.5)*s,o.t-.25,0),.11);beam(canopy,frame,w.at((j+.5)*s,o.t-.25,0),w.at((j+1)*s,o.b+.25,0),.11);}beam(canopy,frame,w.at(0,o.t-.2,0),w.at(w.L,o.t-.2,0),.16);beam(canopy,frame,w.at(0,o.b+.2,0),w.at(w.L,o.b+.2,0),.16);
      const g=wall(o.edge[i],o.edge[i+1]);lamps(canopy,g,.6,g.L-.6,o.b+.01,-.7,2.6);for(let t=2;t<g.L;t+=2.6)g.pane(canopy,M.black,t-.012,t+.012,o.b+.02,o.b+.03,.055);}
    const xs=o.plan.map(p=>p[0]),zs=o.plan.map(p=>p[1]);
    for(let x=Math.ceil(Math.min(...xs)/2.2)*2.2,i=0;x<Math.max(...xs);x+=2.2,i++){const h=cut(o.plan,0,x);for(let j=0;j+1<h.length;j+=2)if(h[j+1]-h[j]>.4)beam(canopy,M.rib,[x,o.y-.09,h[j]],[x,o.y-.09,h[j+1]],i%3?.1:.2,i%3?.2:.42);}
    for(let z=Math.ceil(Math.min(...zs)/1.42)*1.42,i=0;z<Math.max(...zs);z+=1.42,i++){const h=cut(o.plan,1,z);for(let j=0;j+1<h.length;j+=2)if(h[j+1]-h[j]>.4)beam(canopy,M.rib,[h[j],o.y-.08,z],[h[j+1],o.y-.08,z],i%4?.09:.18,i%4?.16:.36);}
  }
  for(const [x,z] of [[-34,40.5],[-30,46.5],[-25,41],[-21,47.5],[-16,38.5],[-14,46],[-8,40],[-5,47.5],[0,42.5],[4,46]]){beam(canopy,M.black,[x,14.1,z],[x,13.5,z],.05);beam(canopy,M.black,[x-.12,13.5,z],[x+.16,13.18,z+.1],.19);}

  // ---- screen wall: battens in front of a dark back, deeper black fins at either side; light strips in the soffit
  for(let t=2.05;t<9.6;t+=.2)SW_.bar(canopy,M.plank,t,t+.115,4.6,t>1.7&&t<9.9?5.12:13.2,.12,.2,true,false);for(let t=2.05;t<9.6;t+=.2)SW_.bar(canopy,M.plank,t,t+.115,10.88,13.2,.12,.2,true,false);
  for(const [a,b,m] of [[.1,1.8,M.plank],[9.75,11.2,dark]])for(let t=a;t<b;t+=.3)SW_.bar(canopy,m,t,t+.13,4.6,13.2,0,.32,true,false);
  for(let i=0;i<5;i++)beam(canopy,lamp,[-46.6+i*1.7,4.58,40],[-45+i*1.7,4.58,43.2],.09,.03);for(let i=0;i<10;i++)disc(canopy,lamp,-47+(i%5)*1.8,4.585,45.4+(i>4?2.4:0),.09);
  // cafe front in pale marble beside the way through; the lift tower with its framed boards
  wall([-34.63,63],[-45.14,74.92]).pane(houses,M.dim,0,15.8,0,31.9,.06);wall([-49.72,49.24],[-34.63,63]).pane(houses,M.dim,.1,20.45,5,31.9,.02);flat(houses,M.dim,[[-49.72,49.24],[-60.14,60.31],[-45.14,74.92],[-34.63,63]],5.9);
  const MB=wall([-32.73,49.28],[-49.72,49.24]);for(const [a,b,y0,y1] of [[0,7.6,0,14.2],[14.4,MB.L,0,14.2],[7.6,14.4,0,1.9],[7.6,14.4,4.2,14.2]])MB.pane(houses,M.marble,a,b,y0,y1);store(houses,span(MB,7.6,14.4,-.01),1.9,4.2,"cafe",5);MB.frame(houses,M.black,7.5,14.5,1.8,4.3,.12,0,.12);for(let i=1;i<5;i++)MB.bar(houses,M.black,7.6+i*1.36-.04,7.6+i*1.36+.04,1.9,4.2,.03,.1,true,false);
  {const L=CP.L,b1=paint(256,512,(c,w,h)=>{const q=rnd(31);c.fillStyle="#2b2d31";c.fillRect(0,0,w,h);for(let i=0;i<5;i++){c.fillStyle=["#c9452f","#d7b25a","#6b8f4e"][i%3];c.beginPath();c.ellipse(w*(.3+.4*q()),h*(.15+i*.17),w*.24,h*.055,q(),0,7);c.fill();}},.35),b2=paint(128,512,(c,w,h)=>{c.fillStyle="#2342a0";c.fillRect(0,0,w,h);c.strokeStyle="#e8ecf6";c.lineWidth=5;c.beginPath();c.arc(w/2,h*.83,w*.3,0,7);c.moveTo(w/2,h*.89);c.lineTo(w/2,h*.77);c.moveTo(w*.36,h*.81);c.lineTo(w/2,h*.77);c.lineTo(w*.64,h*.81);c.stroke();for(let i=0;i<4;i++){c.beginPath();c.arc(w/2,h*(.12+i*.16),w*.17,0,7);c.stroke();}},.35);
    MB.bar(houses,M.chrome,0,6.3,D1,10.95,-.1,.3);hang(houses,b1,MB,.25,3.05,4.9,10.6,.36,.1);hang(houses,b2,MB,3.4,4.5,4.4,10.7,.4,.1);hang(houses,b1,MB,4.85,6.1,5.2,10.4,.36,.1);MB.pane(houses,M.black,3.45,4.45,D1,3.9,.37);for(const t of [3.93,3.97])MB.bar(houses,steel,t,t+.02,D1,3.9,.37,.42,true,false);MB.pane(houses,lamp,3.2,3.3,2.6,2.75,.37);MB.bar(houses,M.soffit,0,6.35,11,14.2,0,.28);frieze(houses,[[-32.73,49.28],[-39.08,49.265]],11,13.1,.3,LEFT);MB.pane(houses,M.pale,.3,3,D1,4.4,.37);}
  // shops round the curve: black frames, a louvre band above; white piers opposite
  // clothes on rails at the near end of the curve and warm light in the shops beside it: September 2022
  {const C=[[-48,38],[-39,38],...CURVE.slice(0,-1),[2.31,36.44]],U=runs(off(C,-.92)),n=C.length-1;for(let i=1;i<n;i++){const w=wall(C[i],C[i+1]);lamps(podium,w,0,w.L,4.88,-.45,1.5);}
    front(podium,C,.9,4.9,[[U[1],"window",21,D1],[U[2],"pale",22,D1],[U[4],"rails",23,D0],[U[6],"rails",24,D0],[U[8],"cafe",25,D0],[U[10],"pale",26,D0],[0,"window",27,D0]],{skip:1});}
  front(houses,span(CP,0,CP.L,0),.5,4.6,[[1.4],[7.1,"pale",31,D0],[14.3,"cafe",32,D0],[0,"rails",33,D0]],{round:"b",f0:D0,step:2.1});front(houses,span(CD,0,CD.L,0),.5,4.6,[[7.1,"window",34,D0],[0,"rails",35,D0]],{round:"a",f0:D0,step:2.1});
  CP.bar(houses,M.milk,.3,1.55,D0,4.6,-.6,-.4,true,false);CD.bar(houses,M.milk,CD.L-1.55,CD.L-.3,D0,4.6,-.6,-.4,true,false);
  for(const [w,a,b] of [[CP,0,CP.L],[CD,0,CD.L]]){for(let t=a;t<=b;t+=4.8)w.bar(houses,M.milk,t-.35,Math.min(b,t)+.35,D0,6.1,-.5,.22,true,false);lamps(houses,w,a,b,4.58,-.25,1.6);w.bar(houses,steel,a,b,8.3,8.36,.02,.1,false);for(let t=a+.6;t<b;t+=1.7)w.bar(houses,steel,t-.02,t+.02,7.3,8.3,.06,.1,true,false);shop(houses,w,a+.2,b-.2,6.2,10.9,-2);}
  // ---- shops of the block on Mody Road and the car park's mouth
  front(houses,span(CM,0,CM.L,0),.6,4.6,[...["rails","cafe","window","pale"].map((k,i)=>[(i+1)*CM.L/5,k,71+i,.08]),[0]],{f0:.02,f1:4.7,step:1.8});
  {const t=(CM.L)*.2*4+.5,b=CM.L-.5;CM.bar(houses,M.black,t,b,0,4.2,-.62,-.45);CM.bar(houses,std("#d8b53a",.6),t,b,3.7,3.86,-.45,-.38);CM.bar(houses,M.steel,t,b,4.2,4.7,-.6,-.2);}

  // ---- the court: rows of steel studs at the top of the steps, handrails, beds with ferns, round planters with benches
  const E0=wall(ST[1],mid),E1=wall(mid,ST[0]);
  for(const w of [E0,E1]){for(let i=0;i<4;i++)for(let t=.2;t<w.L-.1;t+=.16){const p=w.at(t,D0+.02,-2.55-i*.14);face(ground,steel,[[p[0]-.03,p[1],p[2]+.03],[p[0]+.03,p[1],p[2]+.03],[p[0]+.03,p[1],p[2]-.03],[p[0]-.03,p[1],p[2]-.03]]);}for(let i=1;i<=5;i++)w.bar(ground,steel,0,w.L,i*.15-.03,i*.15+.05,-(i-1)*.48-.06,-(i-1)*.48+.06,false);}
  const hand=(a,b,ya,yb)=>{const d=[b[0]-a[0],b[1]-a[1]];for(const h of [.62,.95])beam(ground,steel,[a[0],ya+h,a[1]],[b[0],yb+h,b[1]],.045);for(const f of [0,.5,1]){const x=a[0]+d[0]*f,z=a[1]+d[1]*f,y=ya+(yb-ya)*f;beam(ground,steel,[x,y,z],[x,y+.95,z],.045);}};
  for(const p of [[1.1,58.1],[3.9,55.1],[7.2,51.6],[10.4,48.1],[14.4,43.8]])hand(p,up(p,2.7),0,D0);for(const z of [39.2,43.6,48.2])hand([-31.2,z],[-34.1,z],D0,D1);
  const g=window.HK_PROPS.grove({group:ground,seed:"the-masterpiece"});
  for(const [x,y,z,h,s] of TREES)g.tree(x,y,z,h,x<-40?{kind:"camphor",spread:s,seed:Math.round(x+99)}:{kind:"flame",spread:s,thin:.42,lean:.02,tint:[.95,.92,.9],seed:Math.round(x+99)});
  for(const [x,y,z,h,s] of KERB)g.tree(x,y,z,h,{kind:"flame",spread:s,thin:.55,tint:[1.05,.95,.9],seed:Math.round(x+99)});g.tree(...BIG.slice(0,4),{kind:"camphor",spread:BIG[4],tint:[.8,.85,.8],seed:7});
  {const map=hk.canvas(128,128,(c,w,h)=>{c.clearRect(0,0,w,h);const q=rnd(9);for(let i=0;i<70;i++){const a=q()*6.28,l=50*Math.sqrt(q());c.fillStyle=["#e8b21c","#f3c93a","#c98f14","#ffdc5c"][i%4];c.beginPath();c.ellipse(64+l*Math.cos(a),64+l*Math.sin(a),7,5,a,0,7);c.fill();}}),gold=std("#ffffff",.9,0,{map,alphaTest:.5,side:T.DoubleSide}),q=rnd(41);
    for(const [x,y,z,h,s] of KERB)for(let i=0;i<90;i++){const a=q()*6.283,l=s*.46*Math.sqrt(q()),Y=y+h*(1.02-.24*(l/s*2)**2-.12*q()),k=.12+.1*q(),b=q()*3,u=[Math.cos(b)*k,Math.sin(b)*k];const X=x+l*Math.cos(a),Z=z+l*Math.sin(a);face(ground,gold,[[X-u[0],Y-k,Z-u[1]],[X+u[0],Y-k,Z+u[1]],[X+u[0],Y+k,Z+u[1]],[X-u[0],Y+k,Z-u[1]]],[[0,0],[1,0],[1,1],[0,1]]);}}
  for(const [a,b] of [[14.1,16.7],[19.1,WB.L-.9]])g.shrubs([WB.at(a,.42,-5.85),WB.at(b,.42,-5.85)],{height:.85,width:.7,kind:"dark",seed:Math.round(a)});
  {const inner=off(CURVE.slice(2,-1),2.1),outer=off(CURVE.slice(2,-1),4.4),bed=[...outer,...inner.slice().reverse()];strip(ground,M.granite,outer,D0,D0+.32);strip(ground,M.granite,inner.slice().reverse(),D0,D0+.32);band(ground,M.granite,outer,D0+.3,D0+.38,-.25,.03);flat(ground,M.pit,bed,D0+.28);g.cover(bed,{y:D0+.28,height:.5,kind:"light",seed:4});g.shrubs(off(CURVE.slice(2,-1),3.2).map(p=>[p[0],D0+.28,p[1]]),{height:.75,width:.8,kind:"green",seed:6});}
  for(const [x,y,z,R] of [[-60.5,1.1,45.6,1.5],[-56.4,1.2,47.2,1.5],[-52,1.4,47.4,1.4]]){drum(ground,M.granite,x,z,R,y-.35,y+.42,24);drum(ground,M.plank,x,z,R+.42,y+.42,y+.49,24);drum(ground,M.pit,x,z,R-.25,y+.5,y+.52,20);const c=Array.from({length:10},(_,i)=>[x+(R-.35)*Math.cos(-i*.628),z+(R-.35)*Math.sin(-i*.628)]);g.cover(c,{y:y+.5,height:.45,kind:"green",seed:Math.round(-x)});}
  // hedges: roofs of the glass houses, the club terrace, the pool deck, the terrace over the court
  // the roof of the glass house, July 2020: clumps and small trees of all heights behind the edge, something orange at the corner
  {const q=rnd(52),edge=t=>[-69.35-1.75*t,21.5,15.2+21.6*t];for(let t=0;t<.985;){const e=Math.min(1,t+.03+.05*q()),k=["dark","green","light","green"][q()*4|0],a=edge(t),b=edge(e),o=q()*.8;if(q()<.88)g.shrubs([[a[0]+o,a[1],a[2]],[b[0]+o,b[1],b[2]]],{height:.6+1.3*q(),width:.8+.6*q(),kind:k,seed:Math.round(t*90)});if(q()<.55)g.tree(a[0]+.7,21.5,a[2],1.9+1.9*q(),{kind:q()<.5?"camphor":"acacia",spread:1.5+1.2*q(),thin:.2,seed:Math.round(t*70)});t=e+.012*q();}
    for(let x=-70.2;x<-62.8;){const l=.8+1.1*q();g.shrubs([[x,21.5,36.5],[x+l,21.5,36.4]],{height:.6+.8*q(),width:.9,kind:"green",...(x<-66.6?{tint:[2.1,.75,.35]}:{}),seed:Math.round(-x*3)});x+=l+.25*q();}}
  for(const x of [-1,1])g.shrubs([[x*9.5,48.3,10],[x*37,48.3,10]],{height:.8,kind:"green",seed:3+x});
  {const P=(t,R)=>[SPA[0]+R*Math.sin(t),43,SPA[1]+R*Math.cos(t)];for(const [R,k,h] of [[6.75,"green",.9],[7.25,"dark",1.4]])g.shrubs(Array.from({length:9},(_,i)=>P(-.4+i*.31,R)),{height:h,width:.8,kind:k,seed:Math.round(R*5)});}
  {const L=off([...CURVE.slice(1),[8.5,38.1]],-1.4);g.shrubs(L.map(p=>[p[0],43.6,p[1]]),{height:.9,kind:"green",seed:9});g.shrubs(L.slice(0,7).map(p=>[p[0]*.985-.3,43,p[1]-1.3]),{height:1.2,width:1.5,kind:"light",seed:19});g.shrubs([[-44.4,43.6,14.5],[-44.4,43.6,36.6],[-31,43.6,36.6]],{height:1,kind:"dark",seed:10});g.shrubs([[11,43.6,34.6],[27,43.6,15]],{height:.9,kind:"green",seed:11});}
  // two rows of hanging green over the shops, dark and light mixed, none of it even
  {const q=rnd(57);for(const [w,b] of [[CP,CP.L-.4],[CD,CD.L-.4]])for(const [y,d] of [[5.45,.5],[6.3,.36]])for(let t=.4;t<b;){const l=Math.min(b-t,.6+1.3*q()),k=q();g.shrubs([w.at(t,y-.08*q(),d+.1*q()),w.at(t+l,y-.08*q(),d+.1*q())],{height:.55+.5*q(),width:.45+.25*q(),kind:k<.34?"dark":k<.7?"green":"light",seed:Math.round(t*9+y)});t+=l;}}
    g.plant("plants");
  // low lamp columns
  for(const [x,z] of [[-27,48.3],[-13.5,48.4]]){const y=x<-40?1.1:D0;beam(ground,M.black,[x,y,z],[x,y+3.4,z],.14);beam(ground,lamp,[x,y+2.7,z],[x,y+3.25,z],.155);}

  // seen alone, the pavement round the block, let go after a few metres; on the map the street belongs to the quarter
  if(k.detail!=="mapExterior"){const way=window.HK_PROPS.roadside({hk,group:ground,seed:"the-masterpiece"}),slab=way.bricks({patch:0,size:[.6,.3],mix:[[.262,.226,.205,.5],[.225,.196,.180,.34],[.190,.170,.160,.16]],joint:{color:[.11,.10,.09],width:.006}});
    way.fade([[15.29,42.73],[56.72,-4.06],[63.19,-11.44],[60.61,-17.3],[-64.95,-17.3],[-64.4,-6.1],[-48,-6.1],[-48,13.8],[-70.2,13.8],[-72.2,38.1],[-74.2,38.2],[-73.5,51],[-60.6,60.4],[-45.14,75],[-34.6,63.3],[-16.43,78],[.27,59.06]],{surface:slab,width:1.4,out:3,side:1,y:.02,closed:true});way.finish("pavement");}

  // ---- pavilion over the escalators to the basements
  {const n=KP.length;for(let i=0;i<n;i++){const w=wall(KP[i],KP[(i+1)%n]);for(let t=0;t<w.L;t+=1.25)w.bar(ground,steel,t-.03,t+.03,.9,3.6,0,.09,true,false);w.bar(ground,steel,0,w.L,2.5,2.56,0,.08,false);lamps(ground,w,.3,w.L,3.58,.5,1.5);}
    // two white blades hang from the edge of its roof, narrower at the foot, each with its floor: July 2020
    const card=lit("#e6e6e0",.25);[["B1",-69.45,50.75],["B2",-66.75,47.1]].forEach(([s,x,z])=>{const w=wall([x,z],[x,z+.46]);for(const f of [1,-1]){const v=[w.at(.07,1.75,.02*f),w.at(.41,1.75,.02*f),w.at(.48,3.58,.02*f),w.at(-.02,3.58,.02*f)];face(ground,card,f>0?v:v.reverse());}w.bar(ground,steel,-.04,.5,3.56,3.6,-.03,.03);text(w,s,.17,3.32,.24,.035,"#23282b","Arial,Helvetica,sans-serif",700,0,ground);const q=[[.3,3.4],[.4,3.24]];beam(ground,dark,w.at(q[0][0],q[0][1],.03),w.at(q[1][0],q[1][1],.03),.014);beam(ground,dark,w.at(.31,3.24,.03),w.at(.4,3.24,.03),.014);beam(ground,dark,w.at(.4,3.33,.03),w.at(.4,3.24,.03),.014);});}

  // ---- pool deck: loungers under parasols, coping, steps, mosaic rings, the glass wall of the club
  const cope=(x0,x1,z0,z1)=>{for(const [a,b,c,d] of [[x0-.35,x1+.35,z0-.35,z0],[x0-.35,x1+.35,z1,z1+.35],[x0-.35,x0,z0,z1],[x1,x1+.35,z0,z1]])block(roof,M.white,a,b,DECK,DECK+.09,c,d,"u");};cope(-37,-12.6,18.2,27);
  {const o=.75,ring=(e,n=6)=>[[-41.6+e-o-e,1-e+o+e,-1.5708],[-41.6-o,6-o,0],[-44.6+o,6-o,1.5708],[-44.6+o,1+o,3.1416]].flatMap(([x,z,a])=>Array.from({length:n},(_,i)=>{const t=a+i/(n-1)*1.5708;return [x+(o+e)*Math.cos(t),z+(o+e)*Math.sin(t)];})),A=ring(0),B=ring(.4);flat(roof,M.water,A,DECK+.1);A.forEach((p,i)=>{const n=(i+1)%A.length;flat(roof,M.white,[p,A[n],B[n],B[i]],DECK+.12);face(roof,M.white,[[B[i][0],DECK,B[i][1]],[B[n][0],DECK,B[n][1]],[B[n][0],DECK+.12,B[n][1]],[B[i][0],DECK+.12,B[i][1]]]);face(roof,M.white,[[B[n][0],DECK,B[n][1]],[B[i][0],DECK,B[i][1]],[B[i][0],DECK+.12,B[i][1]],[B[n][0],DECK+.12,B[n][1]]]);});}
  {const map=hk.canvas(512,256,(c,w,h)=>{const G=c.createLinearGradient(0,0,w,0);G.addColorStop(0,"#5fc0cf");G.addColorStop(.3,"#2f9bd2");G.addColorStop(.55,"#1a66bd");G.addColorStop(1,"#1450a4");c.fillStyle=G;c.fillRect(0,0,w,h);const q=rnd(8);for(let i=0;i<900;i++){c.fillStyle=q()<.5?"#5fb4e4":"#0f4a94";c.globalAlpha=.16;c.fillRect(q()*w,q()*h,9,7);}c.globalAlpha=.8;c.strokeStyle="#c8d264";c.lineCap="round";for(let i=0;i<17;i++){const x=w*(.02+.46*Math.pow(q(),1.3)),y=h*q(),R=12+30*q(),e=q()*6;c.lineWidth=2.5+3*q();c.beginPath();for(let j=0;j<26;j++){const f=j/26,a=e+f*8,l=R*(1-f*.85);c.lineTo(x+l*Math.cos(a),y+l*Math.sin(a));}c.stroke();c.beginPath();c.moveTo(x+R*Math.cos(e),y+R*Math.sin(e));c.quadraticCurveTo(x+R*2*Math.cos(e+.5),y+R*2*Math.sin(e+.5),x+R*3*Math.cos(e+.2),y+R*2.4*Math.sin(e+.2));c.stroke();}}),m=std("#ffffff",.1,.05,{map});face(roof,m,[[-37,DECK+.075,27],[-12.6,DECK+.075,27],[-12.6,DECK+.075,18.2],[-37,DECK+.075,18.2]],[[0,0],[1,0],[1,1],[0,1]]);}
  for(let i=0;i<16;i++){const x=i<9?-20+i*1.15:-9.5+(i-9)*1.9,z=i<9?13.4:20.5+(i%2)*2.6;beam(roof,cream,[x,43.22,z],[x,43.22,z+1.35],.58,.1);beam(roof,cream,[x,43.24,z+1.3],[x,43.62,z+1.85],.58,.1);for(const q of [.15,1.2])beam(roof,frame,[x,42.9,z+q],[x,43.2,z+q],.5,.05);}
  for(let i=0;i<20;i++){const e=i/20*6.2832,p=(R,a)=>[SPA[0]+R*Math.sin(a),SPA[1]+R*Math.cos(a)];const [a0,a1]=[e,e+.2],q=[p(2.75,a0),p(2.75,a1),p(3.9,a1),p(3.9,a0)];face(roof,i%2?M.sill:M.gold,q.map(v=>[v[0],DECK+.115,v[1]]).reverse().map((v,j,A)=>A[A.length-1-j]));}
  {const W=wall([-40.4,11.1],[40.8,11.1]);for(let t=.1;t<W.L;t+=1.5)if(t<20||t>37.4)W.bar(podium,frame,t-.03,t+.03,DECK,47.3,0,.08,true,false);}
  // the children's frame at the north-west corner
  for(const [x,z] of [[-44.6,9],[-42.4,9],[-44.6,11],[-42.4,11]])beam(roof,M.gold,[x,42.9,z],[x,45,z],.12);block(roof,M.wineflat,-44.6,-42.4,43.9,44,9,11);beam(roof,M.blue,[-42.4,44,10],[-39.8,43,10],.7,.08);

  // ---- night: the preview's own switch
  const glow=[[shown,.5,.75],[cloth,.3,.4],[spotlight,1.2,2.4],[glowlamp,1.1,2],[halo,.42,.7],...Object.values(SHOPS).flatMap(K=>[K.floor,K.side,K.ceil].map(m=>[m,m.emissiveIntensity,m.emissiveIntensity*1.6])),[M.warm,.4,.8],[lamp,1,2.4],[tube,1.1,2.6],[M.dot,.55,1.7],[P.screen,.75,1.5],[P.web,.34,.22]];
  root.userData.setPreviewView=view=>{const night=view==="night";rooms.night.value=night?1:0;hk.strength.value=night?.13:1;for(const [m,a,b] of glow)m.emissiveIntensity=night?b:a;};
  root.userData.afterFinish=()=>{
    rooms.finish(root);const aged=window.HK_PROPS.weather({hk});
    aged(M.stone,"stone",{runs:.2,foot:0,broad:.05,patch:0,salt:0});aged(M.sheet,"paint",{runs:.32,broad:.1});aged(M.lime,"stone",{runs:.38,foot:.42,broad:.12,patch:.03,salt:0});aged(M.grey,"paint",{runs:.32,broad:.1});aged(M.fin,"stone",{runs:.24,foot:.1,broad:.09,patch:0,salt:0});aged(M.deck,"concrete",{runs:0,broad:.14,patch:.1,foot:0});aged(M.terrace,"concrete",{runs:0,broad:.08,patch:.03,foot:0});aged(M.plant,"paint",{runs:.35,broad:.07});aged(M.soffit,"paint",{runs:.05,broad:.05});
    aged.finish(root);
  };
};
