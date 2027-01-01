// Flat pictures for the close model of Mirador Mansion, painted here and laid on single panes: stalls full of goods, roller
// shutters with rust, stickers and spray paint, old shop boards with the ghost of their letters, paper notices, peeling paint
// and mould. All of them are made up in the manner of the photographs of 2020 to 2024; none copies a picture or a name.
window.miradorPrints=({T,F,parent})=>{
  const {dice,std}=F,made=new Map(),stack=new Map(),TAU=6.2832;
  const once=(key,make)=>{if(!made.has(key))made.set(key,make());return made.get(key);};
  // [canvas, context] with a run of fixed random numbers r(), one per key
  const sheet=(key,W,H)=>{const c=document.createElement("canvas");c.width=W;c.height=H;const g=c.getContext("2d");let n=0;return [c,g,()=>dice(key,n++),W,H];};
  const texture=c=>{const t=new T.CanvasTexture(c);t.anisotropy=8;t.colorSpace=T.SRGBColorSpace;return t;};
  const hex=c=>{const v=parseInt(c.slice(1),16);return [v>>16,v>>8&255,v&255];},mix=(c,d,k)=>{const p=hex(c),q=hex(d);return `rgb(${p.map((v,i)=>Math.round(v+(q[i]-v)*k)).join(",")})`;},tone=(c,k)=>k<0?mix(c,"#000000",-k):mix(c,"#ffffff",k);
  const soft=(g,x0,y0,x1,y1,stops,box)=>{const s=g.createLinearGradient(x0,y0,x1,y1);stops.forEach(([k,c])=>s.addColorStop(k,c));g.fillStyle=s;g.fillRect(...box);};
  const poly=(g,points)=>{g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();};
  // a blot with a ragged edge
  const blot=(g,r,x,y,s,wide=1.3)=>{const n=26,a=Array.from({length:n},()=>.55+.5*r());poly(g,a.map((v,i)=>{const k=i/n*TAU,q=(v+a[(i+1)%n])/2*s;return [x+Math.cos(k)*q*wide,y+Math.sin(k)*q];}));};

  // ---- stalls: 3 m wide, 2.5 m high --------------------------------------------------------------
  const CLOTH=["#b8443f","#d9d4c6","#2f3f63","#c9a24c","#4d7a63","#8a5f86","#23252c","#c97f93","#7fa0bf","#6d5642","#e6dfd0","#a84f2e","#3f6f86"],LEATHER=["#5b3626","#8a4d2f","#23201f","#a8763f","#7a2c2a","#c9a57a","#3c4a44","#b9b2a4"],PACK=["#d23b32","#f0c02c","#2f8a4b","#2a63b0","#ef7f2a","#e9e5da","#8f3f8a","#3fb0c4","#c2d64a","#f08fb0"];
  const back=(g,W,H,c="#ded8ca")=>{soft(g,0,0,0,H,[[0,tone(c,.35)],[.5,c],[1,tone(c,-.4)]],[0,0,W,H]);};
  const shelf=(g,W,y,c="#cfc6b2")=>{g.fillStyle="rgba(0,0,0,.34)";g.fillRect(0,y+7,W,9);g.fillStyle=c;g.fillRect(0,y,W,7);g.fillStyle=tone(c,.5);g.fillRect(0,y,W,2);};
  const lamps=(g,W)=>{soft(g,0,0,0,70,[[0,"rgba(255,253,240,.95)"],[1,"rgba(255,250,230,0)"]],[0,0,W,70]);g.fillStyle="#ffffff";g.fillRect(14,3,W-28,9);};
  const garment=(g,r,x,y,w,h,c)=>{g.fillStyle=c;poly(g,[[x+w*.38,y],[x+w*.62,y],[x+w,y+h*.12],[x+w*.96,y+h],[x+w*.04,y+h],[x,y+h*.12]]);g.fill();for(let i=0;i<4;i++){g.fillStyle=i%2?"rgba(255,255,255,.13)":"rgba(0,0,0,.2)";g.fillRect(x+w*(.12+.2*i+.08*r()),y+h*.12,w*.09,h*.87);}if(r()<.3){g.fillStyle="rgba(255,255,255,.5)";for(let k=.2;k<.95;k+=.14)g.fillRect(x+w*.06,y+h*k,w*.88,h*.03);}g.strokeStyle="#77736a";g.lineWidth=1.5;g.beginPath();g.moveTo(x+w/2,y);g.lineTo(x+w/2,y-8);g.stroke();};
  const rail=(g,r,W,y,h,tones=CLOTH)=>{g.fillStyle="#8d8b86";g.fillRect(0,y-9,W,4);for(let x=2;x<W-14;){const w=20+20*r();garment(g,r,x,y,w,h*(.78+.22*r()),tones[Math.floor(r()*tones.length)]);x+=w*(.55+.4*r());}};
  const folded=(g,r,W,y,h,tones=CLOTH)=>{for(let x=6;x<W-30;x+=46){const n=3+Math.floor(r()*4);for(let k=0;k<n;k++){g.fillStyle=tones[Math.floor(r()*tones.length)];g.fillRect(x+2*r(),y-(k+1)*h/7,40,h/7-1);g.fillStyle="rgba(0,0,0,.22)";g.fillRect(x,y-k*h/7-2,41,2);}}};
  const GOODS={
    clothes(g,r,W,H){back(g,W,H);folded(g,r,W,64,52);shelf(g,W,64);rail(g,r,W,92,132);rail(g,r,W,250,142);},
    tailor(g,r,W,H){back(g,W,H,"#b9a98c");for(let k=0;k<2;k++){for(let x=4;x<W-20;x+=17){const c=["#23262e","#3a3f4a","#5c5348","#2c3a55","#7a756a","#4a2f2c"][Math.floor(r()*6)];g.fillStyle=c;g.fillRect(x,16+k*56,15,46);g.fillStyle="rgba(255,255,255,.16)";g.fillRect(x+3,16+k*56,3,46);g.fillStyle="rgba(0,0,0,.4)";g.fillRect(x+13,16+k*56,2,46);}shelf(g,W,62+k*56,"#8a6a48");}
      rail(g,r,W,150,150,["#23262e","#3a3f4a","#5c5348","#2c3a55","#8a8578","#e6e2d8","#a9c0d6"]);soft(g,0,320,0,H,[[0,"#7a5a3c"],[1,"#4a3524"]],[0,320,W,H-320]);g.fillStyle="#c9b48f";g.fillRect(0,316,W,6);},
    bags(g,r,W,H){back(g,W,H,"#d9cfbb");for(let k=0;k<4;k++){const y=92+k*98;for(let x=6;x<W-50;){const w=44+34*r(),h=42+30*r(),c=LEATHER[Math.floor(r()*8)];g.strokeStyle=tone(c,-.25);g.lineWidth=4;g.beginPath();g.ellipse(x+w/2,y-h,w*.24,h*.34,0,Math.PI,TAU);g.stroke();g.fillStyle=c;poly(g,[[x+w*.08,y-h],[x+w*.92,y-h],[x+w,y],[x,y]]);g.fill();g.fillStyle="rgba(255,255,255,.18)";g.fillRect(x+w*.1,y-h,w*.8,h*.18);g.fillStyle="rgba(0,0,0,.26)";g.fillRect(x+2,y-h*.2,w-4,h*.2);g.fillStyle="#d9bd6a";g.fillRect(x+w*.46,y-h*.74,w*.08,h*.09);x+=w+5+9*r();}shelf(g,W,y);}},
    shoes(g,r,W,H){back(g,W,H,"#d8d5cc");for(let k=0;k<6;k++){const y=62+k*64;for(let x=8;x<W-44;x+=48){const c=[...LEATHER,"#e8e6e0","#d0564a","#3f5f8a"][Math.floor(r()*11)];for(const d of [10,0]){g.fillStyle=tone(c,d?-.3:.04);g.beginPath();g.moveTo(x+d,y);g.lineTo(x+d+36,y);g.quadraticCurveTo(x+d+36,y-11,x+d+22,y-14);g.lineTo(x+d+13,y-25);g.lineTo(x+d+1,y-24);g.closePath();g.fill();g.fillStyle="#1c1a19";g.fillRect(x+d,y-3,36,3);}}shelf(g,W,y,"#e4e1d8");}},
    phones(g,r,W,H){back(g,W,H,"#dfe6ea");for(let k=0;k<7;k++)for(let x=8;x<W-24;x+=30){const y=22+k*47,c=PACK[Math.floor(r()*10)];g.fillStyle="#f4f4f1";g.fillRect(x,y,24,40);g.fillStyle=c;g.fillRect(x,y,24,11);g.fillStyle=r()<.5?"#20242b":tone(c,.35);g.fillRect(x+5,y+15,14,20);g.fillStyle="rgba(0,0,0,.2)";g.fillRect(x,y+39,24,3);}soft(g,0,352,0,H,[[0,"#eef4f6"],[.2,"#9fb4bf"],[1,"#55636c"]],[0,352,W,H-352]);for(let x=10;x<W-20;x+=26){g.fillStyle="#1b1e24";g.fillRect(x,362,16,26);}},
    snacks(g,r,W,H){back(g,W,H,"#e8e6df");for(let k=0;k<7;k++){const y=62+k*54;for(let x=3;x<W-16;){const n=2+Math.floor(r()*4),w=13+13*r(),h=28+14*r(),c=PACK[Math.floor(r()*10)],can=r()<.35;for(let i=0;i<n&&x<W-10;i++){if(can){soft(g,x,0,x+w,0,[[0,tone(c,-.35)],[.4,tone(c,.35)],[1,tone(c,-.35)]],[x,y-h*.8,w-1,h*.8]);g.fillStyle="#d9dcdc";g.fillRect(x+1,y-h*.8-2,w-3,3);}else{g.fillStyle=c;g.fillRect(x,y-h,w-1,h);g.fillStyle="rgba(255,255,255,.75)";g.fillRect(x+2,y-h*.66,w-5,h*.2);g.fillStyle=tone(c,-.35);g.fillRect(x+2,y-h*.34,w-5,h*.1);}x+=w;}x+=3;}
      shelf(g,W,y,"#f3f3ee");for(let x=6;x<W-14;x+=34){g.fillStyle=r()<.3?"#e04b3a":"#f6f2c8";g.fillRect(x,y+1,16,6);}}},
    cosmetics(g,r,W,H){back(g,W,H,"#f0e6e4");for(let k=0;k<7;k++){const y=60+k*54;for(let x=5;x<W-14;){const w=10+16*r(),h=18+24*r(),c=["#f2c9d0","#e98fa8","#f7f3ee","#c9b6dc","#8fc4c0","#d9b36a","#b04a68","#ffffff"][Math.floor(r()*8)];g.fillStyle=c;g.fillRect(x,y-h,w,h);g.fillStyle=tone(c,-.35);g.fillRect(x+w*.25,y-h-5,w*.5,5);g.fillStyle="rgba(90,60,70,.4)";g.fillRect(x+2,y-h*.5,w-4,2);x+=w+3;}shelf(g,W,y,"#ffffff");}},
    optical(g,r,W,H){back(g,W,H,"#e4e8e6");for(let k=0;k<8;k++){const y=54+k*46;for(let x=12;x<W-46;x+=46){g.strokeStyle=["#23252a","#6b3b28","#8f8f8c","#a8322b","#2f4a7a"][Math.floor(r()*5)];g.lineWidth=3;for(const d of [0,19]){g.beginPath();g.ellipse(x+8+d,y-11,8,7,0,0,TAU);g.fillStyle="rgba(120,150,160,.35)";g.fill();g.stroke();}g.beginPath();g.moveTo(x+16,y-13);g.lineTo(x+19,y-13);g.stroke();}shelf(g,W,y,"#ffffff");}},
    exchange(g,r,W,H){back(g,W,H,"#e6dcc0");g.fillStyle="#14161a";g.fillRect(24,34,196,270);for(let k=0;k<13;k++){const y=62+k*18;g.fillStyle=["#c8332e","#2f5fb0","#e9e9e6","#2f8a4b","#e0b43a"][Math.floor(r()*5)];g.fillRect(34,y,18,10);g.fillStyle="#d9dad4";g.fillRect(60,y+3,34+20*r(),4);g.fillStyle="#f0a93a";g.fillRect(126,y+2,30,6);g.fillRect(172,y+2,30,6);}g.fillStyle="#c9a227";g.fillRect(24,34,196,14);
      soft(g,244,0,W,0,[[0,"#f7f5ea"],[1,"#cfd8d6"]],[244,34,W-268,210]);g.strokeStyle="#8d9496";g.lineWidth=5;g.strokeRect(244,34,W-268,210);for(let x=300;x<W-30;x+=56){g.fillStyle="#8d9496";g.fillRect(x,34,4,210);}g.font="700 60px Arial,sans-serif";g.textAlign="center";[["¥","#c8332e"],["$","#1f7a45"],["€","#2a4f9a"]].forEach(([q,c],i)=>{g.fillStyle=c;g.fillText(q,290+i*78,160);});soft(g,0,304,0,H,[[0,"#d9c79a"],[.1,"#a8302a"],[1,"#5a1c1a"]],[0,304,W,H-304]);g.fillStyle="#f0e9d8";g.fillRect(0,300,W,7);},
    // dark cabinets with small lit shelves: the shop on the corner of Mody Road, June 2022
    cabinet(g,r,W,H){soft(g,0,0,0,H,[[0,"#3a3f46"],[1,"#15171b"]],[0,0,W,H]);for(let i=0;i<4;i++){const x=16+i*124,w=108,lit=i%2===0;soft(g,0,20,0,300,lit?[[0,"#f2f0e6"],[1,"#a9adae"]]:[[0,"#6f8699"],[1,"#2f3f4e"]],[x,26,w,i%2?330:236]);if(lit)for(let k=0;k<4;k++){const y=78+k*56;g.fillStyle="#1d2024";g.fillRect(x,y,w,4);for(let j=0;j<5;j++){g.fillStyle=["#c9a55a","#d9dcdc","#23262b","#8a5a3a"][Math.floor(r()*4)];g.beginPath();g.ellipse(x+12+j*21,y-12,6,8,0,0,TAU);g.fill();}}else{g.strokeStyle="rgba(255,255,255,.45)";g.lineWidth=9;g.beginPath();g.ellipse(x+w*.5,170,26,40,0,0,TAU);g.stroke();g.fillStyle="rgba(230,238,242,.5)";g.fillRect(x+26,290,56,5);}}soft(g,0,330,0,H,[[0,"#2a2d32"],[1,"#0f1012"]],[0,356,W,H-356]);}
  };
  // ---- the stock on a rail stood out in the lane: nothing behind it
  const rack=v=>once("rack"+v,()=>{const [c,g,r,W,H]=sheet("rack"+v,384,320);g.fillStyle="#b9bbb9";for(const x of [8,W-13])g.fillRect(x,20,5,H-24);g.fillRect(0,H-9,W,5);rail(g,r,W,34,224);return new T.MeshBasicMaterial({map:texture(c),alphaTest:.5,side:T.DoubleSide,color:"#cfcbc2"});});
  const goods=(kind,v=0)=>once(kind+v,()=>{const [c,g,r,W,H]=sheet(kind+v,512,420);GOODS[kind](g,r,W,H);if(kind!=="cabinet")lamps(g,W);soft(g,0,0,W,0,[[0,"rgba(0,0,0,.3)"],[.08,"rgba(0,0,0,0)"],[.92,"rgba(0,0,0,0)"],[1,"rgba(0,0,0,.3)"]],[0,0,W,H]);return new T.MeshBasicMaterial({map:texture(c),color:"#dedad2"});});

  // ---- shutters: 4 m wide, 3 m high ----------------------------------------------------------------
  const slats=(g,W,H,step,paint)=>{for(let y=0;y<H;y+=step)paint(y);};
  const profile=once("profile",()=>{const [c,g,,W,H]=sheet("profile",64,512);slats(g,W,H,12.8,y=>soft(g,0,y,0,y+12.8,[[0,"#000"],[.16,"#555"],[.55,"#fff"],[.9,"#999"],[1,"#000"]],[0,y,W,12.8]));const t=new T.CanvasTexture(c);t.anisotropy=8;return t;});
  // Five made-up pieces of spray paint, none of them a word: round letters filled in, their outline alone, tall pointed ones, one line
  // written in a hurry, and one half hidden under a square of fresh grey. ways.js gives each to one shutter only.
  const line=(g,c,w,p)=>{g.strokeStyle=c;g.lineWidth=w;g.lineCap=g.lineJoin="round";g.beginPath();p.forEach(([x,y],i)=>i?g.quadraticCurveTo((p[i-1][0]*1.6+x*.4)/2,(p[i-1][1]*.4+y*1.6)/2,x,y):g.moveTo(x,y));g.stroke();};
  const bubble=(g,r,W,H,fill,ink)=>{const base=H*.62,n=3+Math.floor(r()*2);let x=W*.16;for(let i=0;i<n;i++){const w=W*(.15+.05*r()),h=H*(.26+.1*r()),k=()=>(r()-.5)*W*.05;g.beginPath();g.moveTo(x,base);g.bezierCurveTo(x-w*.35+k(),base-h*.5,x+k(),base-h*1.15,x+w*.5,base-h);g.bezierCurveTo(x+w*1.1,base-h*1.1+k(),x+w*1.3,base-h*.4,x+w*.95,base+k());g.bezierCurveTo(x+w*.7,base+h*.22,x+w*.2,base+h*.2,x,base);if(fill){g.fillStyle=fill;g.fill();}g.strokeStyle=ink;g.lineWidth=9;g.stroke();g.lineWidth=6;g.beginPath();g.moveTo(x+w*.35,base-h*.7);g.quadraticCurveTo(x+w*.8+k(),base-h*.5,x+w*.45,base-h*.22);g.stroke();x+=w*.98;}};
  const SPRAY={
    tag(g,r,W,H){bubble(g,r,W,H,"#9fb56a","#23262a");},line(g,r,W,H){bubble(g,r,W,H,null,"#1c1e22");},
    spike(g,r,W,H){const y=H*.74;for(let i=0;i<6;i++){const x=W*(.3+.09*i),h=H*(.26+.12*r()),l=(r()-.5)*50;for(const [d,c] of [[7,"#2d3f73"],[0,"#c7cfe0"]]){g.fillStyle=c;poly(g,[[x+l+d,y-h+d],[x+l+40+d,y-h+14+d],[x+30+d,y-h*.45+d],[x+56+d,y-h*.5+d],[x+22+d,y+16+d],[x+14+d,y-h*.3+d],[x-10+d,y-h*.2+d]]);g.fill();}}},
    scrawl(g,r,W,H){for(const [c,x0,y,k] of [["#7d2a2c",.08,.5,1],["#26282c",.6,.36,.62]]){const p=[];for(let i=0;i<15;i++)p.push([W*(x0+.026*i*k),H*(y+(i%2?-.13:.1)*k*(.4+.9*r()))]);line(g,c,7*k+1,p);line(g,c,5*k,[[W*x0,H*(y+.16*k)],[W*(x0+.2*k),H*(y+.13*k)],[W*(x0+.4*k),H*(y+.17*k)]]);}},
    hidden(g,r,W,H){bubble(g,r,W*.8,H*.86,"#b56a4a","#4a2430");g.fillStyle="rgba(158,162,160,.93)";g.fillRect(W*.06,H*.2,W*.42,H*.5);g.fillRect(W*.4,H*.27,W*.2,H*.36);}};
  const SHUTTERS={light:"#969a99",stain:"#8a8d8a",paper:"#9da09c",brown:"#6d5540",rusty:"#665040",holes:"#8b908f",green:"#6f7f74",tag:"#939794",line:"#8d9190",spike:"#85888a",scrawl:"#9a9b96",hidden:"#8c908f"};
  const shutter=(kind,lane=false)=>once("sh"+kind+lane,()=>{const [c,g,r,W,H]=sheet("sh"+kind,640,512),base=SHUTTERS[kind];g.fillStyle=base;g.fillRect(0,0,W,H);
    for(let i=0;i<40;i++){g.fillStyle=r()<.5?"rgba(255,255,255,.05)":"rgba(20,18,14,.06)";const w=20+90*r();g.fillRect(r()*W,0,w,H);}
    SPRAY[kind]?.(g,r,W,H);
    slats(g,W,H,12.8,y=>{g.fillStyle="rgba(0,0,0,.42)";g.fillRect(0,y,W,2.4);g.fillStyle="rgba(255,255,255,.16)";g.fillRect(0,y+4.5,W,2.5);});
    if(kind==="holes")for(let y=130;y<400;y+=25.6)for(let x=(y/25.6%2)*13;x<W;x+=26){g.fillStyle="#1d2022";g.fillRect(x+4,y+4,17,6);}
    const worn={light:.4,paper:.7,stain:1.2,brown:.7,rusty:2.4,holes:.6,green:2,tag:.7,line:1,spike:.8,scrawl:.5,hidden:.9}[kind];
    for(let i=0;i<46*worn;i++){const x=r()*W,y=H*(1-r()*r()),l=14+90*r()*worn/1.6,w=2+9*r();soft(g,0,y,0,y+l,[[0,`rgba(${r()<.7?"112,66,36":"40,36,32"},${.18+.4*r()})`],[1,"rgba(90,60,40,0)"]],[x,y,w,l]);}
    soft(g,0,H*.8,0,H,[[0,"rgba(60,42,28,0)"],[1,`rgba(60,42,28,${Math.min(.75,.35*worn)})`]],[0,H*.8,W,H*.2]);
    const papers={paper:9,stain:4,light:2,brown:3,rusty:5,green:3,holes:1}[kind]??2;for(let i=0;i<papers;i++){const x=W*(.03+.88*r()),y=H*(.14+.62*r()),w=14+44*r()*r(),h=w*(r()<.5?1.35:.7);g.fillStyle=["#e9e6d8","#f0d84a","#d9e4ea","#e8b0a8","#f4f3ee"][Math.floor(r()*5)];g.fillRect(x,y,w,h);g.fillStyle="rgba(40,40,50,.55)";for(let k=0;k<5;k++)g.fillRect(x+4,y+5+k*h/6,(w-8)*(.5+.5*r()),2);}
    g.fillStyle="#2a2b2a";g.fillRect(W/2-14,H-96,28,18);g.fillStyle="#c9c6b8";g.fillRect(W/2-5,H-91,10,8);
    const map=texture(c),m=std("#ffffff",.6,.2,{map,bumpMap:profile,bumpScale:1.6});if(lane){m.emissive.set("#fff3e2");m.emissiveMap=map;m.emissiveIntensity=.34;m.userData.dusk=[.34,.42];}return m;});

  // ---- boards: the colour of the photograph, bleached, scratched, with squares where letters have been ------------
  // `v` tells boards of one colour apart. What is left of a name is where its characters kept the sun off: crossed strokes in a square,
  // broken off here and there, a different count, size and place on every board, on some a line of small letters, on some nothing.
  const board=(colour,lane=false,v=0)=>once("bd"+colour+lane+v,()=>{const [c,g,r,W,H]=sheet("bd"+colour+v,512,128);g.fillStyle=colour;g.fillRect(0,0,W,H);
    soft(g,0,0,0,H,[[0,"rgba(255,255,255,.2)"],[.35,"rgba(255,255,255,.05)"],[1,"rgba(0,0,0,.22)"]],[0,0,W,H]);
    for(let i=0;i<30;i++){soft(g,0,0,0,H,[[0,`rgba(${r()<.5?"240,238,228":"50,46,40"},${.05+.14*r()})`],[1,"rgba(120,110,100,0)"]],[r()*W,0,2+16*r(),H*(.4+.6*r())]);}
    const light=hex(colour)[1]>120,ink=light?"66,58,48":"255,250,236",deep=.1+.13*r(),n=[0,2,3,4,4,5,6][Math.floor(r()*7)],s=Math.min(46+30*r(),(W-60)/(n*1.15||1)),gap=s*(1.08+.5*r()*(n<5)),x0=24+Math.max(0,W-48-n*gap)*r(),y0=8+(H-20-s)*r()*.8,bold=s*(.07+.05*r());
    const cell=(x,y,q)=>{const cut=r()<.55?.3+.14*r():0,part=(u,v)=>{const w=v-u,rows=2+Math.floor(3*r()),kind=r();for(let k=0;k<rows;k++){if(r()<.16)continue;const yy=y+q*(.08+.84*k/Math.max(1,rows-1)*(.8+.2*r())),a=r()<.3?w*.2:0;g.fillRect(x+q*(u+a*r()),yy,q*(w-a),bold);}
        for(const f of kind<.35?[.5]:kind<.7?[.12,.82]:[.3])g.fillRect(x+q*(u+w*f),y+q*(.04+.16*r()),bold,q*(.6+.34*r()));if(r()<.5){const d=r()<.5?-1:1;g.save();g.translate(x+q*(u+w*.5),y+q*.55);g.rotate(d*(.5+.3*r()));g.fillRect(-bold/2,0,bold,q*.46);g.restore();}};
      g.fillStyle=`rgba(${ink},${deep*(.6+.6*r())})`;if(cut){part(0,cut);part(cut+.08,1);}else part(.02,.98);};
    for(let i=0;i<n;i++){const x=x0+i*gap;if(r()<.12)continue;g.fillStyle=`rgba(255,255,255,${light?.14:.05})`;g.fillRect(x-3,y0-3,s+6,s+6);cell(x,y0,s);
      for(const [a,b] of [[0,0],[s,0],[0,s],[s,s]])if(r()<.6){g.fillStyle="rgba(70,46,30,.6)";g.fillRect(x+a-2,y0+b-2,4,4);soft(g,0,y0+b+2,0,y0+b+30,[[0,"rgba(100,60,36,.4)"],[1,"rgba(100,60,36,0)"]],[x+a-1,y0+b+2,3,28]);}}
    for(let i=0;i<26*(n>0);i++){blot(g,r,x0+n*gap*r(),y0+s*r(),2+7*r(),1.8);g.fillStyle=mix(colour,r()<.5?"#8a8478":"#d8d4c8",.25);g.globalAlpha=.55;g.fill();g.globalAlpha=1;}            // broken strokes
    if(n<3||r()<.4){const q=8+8*r(),m=6+Math.floor(12*r()),x1=20+(W-40-m*q*.9)*r(),y1=n?Math.min(H-q-8,y0+s+6):H*(.3+.3*r());g.fillStyle=`rgba(${ink},${deep*.8})`;for(let i=0;i<m;i++)if(r()>.15){const x=x1+i*q*.9;g.fillRect(x,y1,q*.16,q);g.fillRect(x,y1+q*[0,.45,.86][Math.floor(3*r())],q*.55,q*.16);}}
    if(r()<.4)for(let k=0;k<2;k++){g.fillStyle=`rgba(${r()<.5?"215,210,198":"70,64,56"},.3)`;g.fillRect(W*r(),0,30+70*r(),H);}              // a sheet replaced
    g.strokeStyle="rgba(20,20,20,.5)";g.lineWidth=5;g.strokeRect(0,0,W,H);const map=texture(c),m=std("#ffffff",.62,.05,{map});if(lane){m.emissive.set("#fff4e4");m.emissiveMap=map;m.emissiveIntensity=.4;m.userData.dusk=[.4,.5];}return m;});
  // A light box with a picture that says what is sold, and no words
  const ICONS={
    clothes(g){poly(g,[[-30,-36],[-12,-44],[12,-44],[30,-36],[44,-14],[28,-4],[24,-16],[24,44],[-24,44],[-24,-16],[-28,-4],[-44,-14]]);g.fill();},tailor(g){poly(g,[[-26,-42],[26,-42],[38,44],[-38,44]]);g.fill();g.fillStyle="#fff";poly(g,[[-10,-42],[10,-42],[0,6]]);g.fill();},
    bags(g){g.fillRect(-42,-16,84,58);g.lineWidth=9;g.beginPath();g.ellipse(0,-16,22,26,0,Math.PI,TAU);g.stroke();},shoes(g){poly(g,[[-46,28],[-46,-24],[-16,-24],[0,2],[42,12],[46,28]]);g.fill();},
    phones(g){g.fillRect(-24,-46,48,92);g.fillStyle="#fff";g.fillRect(-18,-36,36,66);},snacks(g){poly(g,[[-34,-28],[34,-28],[24,46],[-24,46]]);g.fill();g.fillRect(-40,-42,80,10);},cosmetics(g){g.fillRect(-16,-8,32,52);poly(g,[[-10,-10],[10,-10],[10,-46],[-10,-30]]);g.fill();},
    optical(g){g.lineWidth=9;for(const x of [-26,26]){g.beginPath();g.ellipse(x,4,20,18,0,0,TAU);g.stroke();}g.fillRect(-7,-4,14,7);},exchange(g){g.font="700 100px Arial,sans-serif";g.textAlign="center";g.fillText("$",-36,34);g.fillText("¥",38,34);}};
  const lightbox=(colour,icon)=>once("lb"+colour+icon,()=>{const [c,g,r,W,H]=sheet("lb"+colour+icon,512,128),light=hex(colour)[1]>120,ink=light?["#a8322b","#1f4f8a","#1f6b46"][Math.floor(r()*3)]:"#fdfbf2";soft(g,0,0,0,H,[[0,tone(colour,.12)],[.5,tone(colour,.42)],[1,colour]],[0,0,W,H]);g.fillStyle=ink;g.fillRect(0,H-14,W,7);g.fillRect(0,7,W,4);
    for(const x of [70,W-70]){g.save();g.translate(x,60);g.scale(.86,.86);g.fillStyle=g.strokeStyle=ink;ICONS[icon]?.(g);g.restore();}soft(g,130,0,W-130,0,[[0,"rgba(255,255,255,0)"],[.5,"rgba(255,255,255,.5)"],[1,"rgba(255,255,255,0)"]],[130,24,W-260,72]);return new T.MeshBasicMaterial({map:texture(c)});});

  // ---- paper: lines instead of words ------------------------------------------------------------------
  const paper=(colour,v=0,ink="#26262a")=>once("pp"+colour+v,()=>{const [c,g,r,W,H]=sheet("pp"+colour+v,128,180);g.fillStyle=colour;g.fillRect(0,0,W,H);g.fillStyle=ink;for(let y=14;y<H-26;y+=v%2?9:13)if(r()<.93)g.fillRect(10,y,(W-20)*(.55+.45*r()),v%2?3:5);g.fillRect(W*.45,H-14,W*.45,3);g.fillStyle="rgba(255,255,255,.35)";poly(g,[[0,0],[W*.5,0],[W*.1,H],[0,H]]);g.fill();return std("#ffffff",.35,0,{map:texture(c),emissive:"#ffffff",emissiveMap:null,emissiveIntensity:0});});
  // the blue-grey picture round the corner of Mody Road, June 2022: long soft curves, no name
  const picture=once("picture",()=>{const [c,g,r,W,H]=sheet("picture",1024,160);soft(g,0,0,W,H,[[0,"#5f7488"],[.45,"#a9b8c4"],[1,"#3f5468"]],[0,0,W,H]);for(let i=0;i<9;i++){g.fillStyle=`rgba(${i%2?"232,238,242":"40,58,78"},${.16+.2*r()})`;const y=H*r();g.beginPath();g.moveTo(0,y);g.bezierCurveTo(W*.3,y-90*r(),W*.55,y+110*r(),W,y-50*r());g.lineTo(W,y+34+40*r());g.bezierCurveTo(W*.6,y+130*r(),W*.3,y-40*r(),0,y+20);g.closePath();g.fill();}return new T.MeshBasicMaterial({map:texture(c),color:"#d9dde0"});});

  // ---- decay: sheets with a ragged alpha, laid on the wall one over the other ---------------------------
  const lay=(key,W,H,n,draw)=>once("ly"+key,()=>{const [c,g,r]=sheet(key,W,H);draw(g,r,W,H);return std("#ffffff",.95,0,{map:texture(c),transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-n,polygonOffsetUnits:-3*n});});
  // smooth noise, 0 to 1, that repeats after `n` cells sideways; each corner's number is worked out once, for a sheet asks for it a thousand times
  const grain=(key,n)=>{const known=new Map(),q=(x,y)=>{const a=((x%n)+n)%n,at=a+y*n;let v=known.get(at);if(v===undefined)known.set(at,v=dice(key,a,y));return v;},e=t=>t*t*(3-2*t),one=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),a=e(x-i),b=e(y-j);return (q(i,j)*(1-a)+q(i+1,j)*a)*(1-b)+(q(i,j+1)*(1-a)+q(i+1,j+1)*a)*b;};return (x,y,o=4)=>{let s=0,a=.5,t=0;for(let i=0,k=1;i<o;i++,k*=2){s+=a*one(x*k,y*k+k*17);t+=a;a*=.5;}return s/t;};};
  const pixels=(g,W,H,f)=>{const d=g.createImageData(W,H);for(let y=0,i=0;y<H;y++)for(let x=0;x<W;x++,i+=4){const c=f(x,y);if(c)[d.data[i],d.data[i+1],d.data[i+2],d.data[i+3]]=[c[0],c[1],c[2],c[3]*255];}g.putImageData(d,0,0);};
  // Paint gone in sheets half a metre to two metres across, June 2020: a hard ragged edge with a white lip above and a shadow below, grey
  // render inside and here and there the pale red of the wall under it; grey-blue chips strewn round about.
  const peel=v=>lay("peel"+v,512,256,1,(g,r,W,H)=>{
    const n=grain("pe"+v,16),spots=Array.from({length:3+v%2},(_,i)=>[W*(.14+.72*(i+.3+.4*r())/(3+v%2)),H*(.3+.4*r()),34+50*r(),.5+.5*r()]),f=(x,y)=>{let s=-.55;for(const [a,b,q,k] of spots){const dx=(x-a)/q,dy=(y-b)/(q*k);s=Math.max(s,1-Math.sqrt(dx*dx+dy*dy));}return s*.75+(n(x/32,y/32)-.5)*1.9;};
    const F0=new Float32Array(W*H);for(let y=0;y<H;y++)for(let x=0;x<W;x++)F0[y*W+x]=f(x,y);const at=(x,y)=>F0[Math.min(H-1,Math.max(0,y))*W+Math.min(W-1,Math.max(0,x))],m=grain("pf"+v,16);
    pixels(g,W,H,(x,y)=>{const e=Math.min(1,Math.min(x,W-1-x,y,H-1-y)/10),s=at(x,y)-(1-e)*.6,q=m(x/20+3,y/20,3);if(s<=.02){const chip=m(x/7,y/7+9,2)>.83&&m(x/64,y/64+2,2)>.52;if(chip&&e===1)return q>.5?[104,102,100,.8]:[138,145,152,.75];return at(x,y+3)>.02?[222,220,214,.7]:0;}
      const lip=at(x,y-3)<=.02,red=s>.2&&m(x/40+5,y/40+30,2)>.46,b=red?[206,176,160]:[158,153,145],k=(lip?.62:1)*(.86+.28*q);return [b[0]*k,b[1]*k,b[2]*k,.93];});
    for(const [a,b,q] of spots)for(let i=0;i<3;i++){const x=a+(r()-.5)*q*1.4;soft(g,0,b,0,H,[[0,"rgba(86,70,56,.3)"],[1,"rgba(86,70,56,0)"]],[x,b,2+5*r(),H-b]);}});
  // Black that never breaks off along an eave and thins out downwards in tongues; its two ends fit, so that it can run on.
  const mould=(()=>{let m;return ()=>m??=(m=lay("mould",1024,192,2,(g,r,W,H)=>{const n=grain("mo",32),l=grain("ml",32);pixels(g,W,H,(x,y)=>{const u=x/32,h=y/H,reach=.18+.8*Math.pow(l(u,3.5,3),1.7)*1.35,run=.72+.56*n(u*2%32,h*1.4+4,3),k=1-h/(reach*run),a=Math.max(0,Math.min(1,k*1.5))*(.62+.6*(n(u,h*6,4)-.3));return a>.01?[40,37,33,Math.min(.88,a)]:0;});}),m.map.wrapS=T.RepeatWrapping,m);})();
  // Rust from one spot at the top: a few long tongues, the rest short. "deep" is one dark band the whole way down, as on the end wall.
  const rust=v=>lay("rust"+v,128,512,3,(g,r,W,H)=>{
    if(v==="deep"){const n=grain("dr",16),q=grain("dq",8);pixels(g,W,H,(x,y)=>{const h=y/H,off=Math.abs(x/W-.5+.1*(n(3,h*7,2)-.5))*2,edge=.5+.6*n(x/40,h*9+3,3)-.2*h,st=n(x/8,h*2.2,3),k=Math.max(0,Math.min(1,(edge-off)*2))*(.35+1.1*st)*Math.min(1,(1-h)*3)*Math.min(1,h*9),t=q(x/16,h*14,3);return k>.02?[46+62*t,33+30*t,25+15*t,Math.min(.9,k)]:0;});return;}
    for(let i=0;i<9;i++){const w=4+22*r()*r()+3,x=W*.5+(r()-.5)*W*.62-w/2,l=H*(i<2?.75+.25*r():.1+.45*r()*r()),a=i<2?.75:.35+.4*r();for(let k=0;k<3;k++)soft(g,0,0,0,l,[[0,`rgba(${k?"122,66,32":"74,42,26"},${a*.45})`],[.6,`rgba(136,82,44,${a*.26})`],[1,"rgba(140,92,56,0)"]],[x+k*w*.14,0,w*(1-.28*k),l]);}});
  // packets of snacks behind the wires of a basket, March 2024; the packets are plain colours
  const basket=v=>once("basket"+v,()=>{const [c,g,r,W,H]=sheet("basket"+v,256,96);g.fillStyle="#1c1a18";g.fillRect(0,0,W,H);
    for(let k=0;k<2;k++)for(let x=-10;x<W;x+=15+12*r()){const w=26+12*r(),h=46+20*r(),c=[...PACK,"#c9a24c","#d8cfc0","#b8443f"][Math.floor(r()*13)];g.save();g.translate(x+w/2,H*(.42+.3*k)+6*r());g.rotate((r()-.5)*.5);soft(g,-w/2,0,w/2,0,[[0,tone(c,-.45)],[.3,tone(c,.1)],[.45,tone(c,.6)],[.55,c],[1,tone(c,-.5)]],[-w/2,-h/2,w,h]);g.fillStyle="rgba(255,255,255,.5)";g.fillRect(-w*.3,-h*.12,w*.5,h*.16);g.fillStyle="rgba(0,0,0,.35)";g.fillRect(-w/2,-h/2+3,w,2);g.restore();}
    g.fillStyle="rgba(214,216,212,.9)";for(let x=0;x<W;x+=21)g.fillRect(x,0,2,H);for(const y of [0,30,62,H-4])g.fillRect(0,y,W,y%30?4:3);return new T.MeshBasicMaterial({map:texture(c),color:"#c4c0b6",side:T.DoubleSide});});
  // concrete beams in the lanes: whitewash off in sheets, brown water marks from the top, soot along the lower edge
  const grime=once("grime",()=>{const [c,g,r,W,H]=sheet("grime",1024,64),n=grain("gr",16),q=grain("gq",32);pixels(g,W,H,(x,y)=>{const h=y/H,p=n(x/64,y/70,3),f=q(x/64,y/90+5,3),wet=Math.max(0,q(x/32,h*.35+9,2)-.56)*2*(1-h*.7),bare=Math.max(0,Math.min(1,(p-.56)*7)),b=[212+44*f-34*bare,208+42*f-38*bare,199+40*f-42*bare],k=(1-.45*wet)*(1-.8*Math.max(0,h-.7)*f);return [b[0]*k,b[1]*(k-.05*wet),b[2]*(k-.12*wet),1];});return texture(c);});
  // the light a tube throws on what is round it
  const halo=once("halo",()=>{const [c,g,,W,H]=sheet("halo",128,64);const s=g.createRadialGradient(64,32,2,64,32,62);s.addColorStop(0,"rgba(255,250,236,.75)");s.addColorStop(.4,"rgba(255,246,226,.24)");s.addColorStop(1,"rgba(255,244,220,0)");g.fillStyle=s;g.fillRect(0,0,W,H);return new T.MeshBasicMaterial({map:texture(c),transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide});});

  // ---- laying them out ------------------------------------------------------------------------------------
  const quad=(m,a,b,c,d,[u0,v0,u1,v1]=[0,0,1,1])=>{if(!stack.has(m))stack.set(m,{p:[],uv:[]});const s=stack.get(m);s.p.push(...a,...b,...c,...a,...c,...d);s.uv.push(u0,v0,u1,v0,u1,v1,u0,v0,u1,v1,u0,v1);};
  const pane=(w,m,a,b,y0,y1,d,uv)=>quad(m,w.at(a,y0,d),w.at(b,y0,d),w.at(b,y1,d),w.at(a,y1,d),uv);
  const side=(w,m,t,y0,y1,d0,d1,right,uv)=>right?quad(m,w.at(t,y0,d1),w.at(t,y0,d0),w.at(t,y1,d0),w.at(t,y1,d1),uv):quad(m,w.at(t,y0,d0),w.at(t,y0,d1),w.at(t,y1,d1),w.at(t,y1,d0),uv);
  const flat=(w,m,a,b,y,d0,d1,up,uv)=>up?quad(m,w.at(a,y,d1),w.at(b,y,d1),w.at(b,y,d0),w.at(a,y,d0),uv):quad(m,w.at(a,y,d0),w.at(b,y,d0),w.at(b,y,d1),w.at(a,y,d1),uv);
  const plain=c=>once("pl"+c,()=>new T.MeshBasicMaterial({color:c}));

  // The wall of the lane ends in cheeks 20 cm deep; the pictures begin where these stop, never in one plane with them.
  const JAMB=-.2;
  // An open stall `deep` metres in: goods on three walls, a lit ceiling, a counter in front on one side.
  function stall(w,a,b,y0,head,kind,{v=0,deep=1.1,counter=true}={}){
    const m=goods(kind,v),len=b-a,k=Math.min(1,len/3.2),u=.5*(1-k)*dice(kind,a);pane(w,m,a,b,y0,head,-deep,[u,0,u+k,1]);side(w,m,a,y0,head,-deep,JAMB,true,[0,0,.34,1]);side(w,m,b,y0,head,-deep,JAMB,false,[.6,0,.94,1]);
    flat(w,plain("#d9d5c9"),a,b,head,-deep,JAMB,false);flat(w,plain("#978e7d"),a,b,y0+.028,-deep,.02,true);
    if(counter){const q=dice("ct",kind,a)<.5,l=q?a+.06:b-.06-len*.42,r=l+len*.42,g=goods(kind==="clothes"||kind==="tailor"?"bags":kind==="snacks"?"snacks":"phones",0);pane(w,g,l,r,y0,y0+.82,-.12,[.1,.05,.6,.4]);flat(w,plain("#e6e2d6"),l,r,y0+.82,-.6,-.12,true);side(w,plain("#8a8478"),q?r:l,y0,y0+.82,-.6,-.12,!q);}
  }
  function finish(){
    for(const [m,{p,uv}] of stack){const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();const mesh=new T.Mesh(g,m);mesh.name="mirador_prints";mesh.receiveShadow=!!m.isMeshStandardMaterial;if(m.transparent)mesh.renderOrder=1;parent.add(mesh);}stack.clear();
  }
  return {goods,rack,shutter,board,lightbox,paper,picture,peel,mould,rust,basket,grime,halo,quad,pane,side,flat,stall,plain,finish};
};
