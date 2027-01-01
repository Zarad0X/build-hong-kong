// What one sees through the shop windows of Mirador Mansion when standing in front of them: jewellery cases, the dressed
// torsos upstairs, light boxes, the yellow stair of the household shop, speckled granite. Drawn after photographs of
// June 2020 (Luk Fook, TSL), June 2022 (JHC, 7-Eleven) and November 2022 (Lee's). Posters are made up for this model.
// Everything behind glass is lit by its own lamps, so it is drawn at one brightness; its shading lies in the shapes.
window.miradorCases=({T,hk,F,parent,coat,film,say,steel,prints})=>{
  const {dice}=F,paints=new Map(),lamp=(c,n=0)=>{const k=c+n;if(!paints.has(k))paints.set(k,new T.MeshBasicMaterial(n?{color:c,polygonOffset:true,polygonOffsetFactor:-n,polygonOffsetUnits:-4*n}:{color:c}));return paints.get(k);};
  const glass=F.std("#dfe8e8",.08,.3,{transparent:true,opacity:.1,depthWrite:false});
  const L=(w,a,b,y0,y1,d0,d1,c,rx=0)=>w.put("lit",(a+b)/2,(y0+y1)/2,(d0+d1)/2,c,[b-a,y1-y0,d1-d0],rx);
  const disc=(w,t,y,r,d,c,layer=1,n=28)=>{const P=i=>[t+r*Math.cos(i*6.2832/n),y+r*Math.sin(i*6.2832/n)];for(let i=0;i<n;i+=2)w.quad(lamp(c,layer),[[t,y],P(i),P(i+1),P(i+2)],d);};

  // The jewellery case, one part for three shops. A plinth; under the counter a deck of trays before a (chequered) lining;
  // on the counter low steps with ring stands, then a row of white necklace busts; lamps along the top; glass in front.
  function jewel(w,{a,b,plinth=.3,counter=.95,top=2.45,deep=.75,out=0,ends=[0,0],key="j",plinthTone="#d9d6cf",shelf="#efeee9",back="#4a4d4c",strip="#b9c2bf",lining="#d8d9d2",checks=null,step=["#26262a","#e9e7e0"],goods=["#f3f1ea","#f3f1ea","#d9b45a"],deck=true,lampTone="#fffdf4"}){
    const len=b-a,B=out-deep,G=out-.02;
    w.bar(coat(plinthTone),a,b,0,plinth,B,out);w.bar(coat("#24221f"),a,b,plinth,top+.25,B-.06,B-.035);      // lit panels cast no shadow: this board does
    if(deck&&counter-plinth>.35){
      if(checks){const s=.075,ny=Math.floor((counter-.07-plinth)/s),nx=Math.round(len/s);for(let i=0;i<nx;i++)for(let j=0;j<ny;j++)w.pane(lamp(checks[(i+j)%2]),a+i*len/nx,a+(i+1)*len/nx,plinth+j*(counter-.07-plinth)/ny,plinth+(j+1)*(counter-.07-plinth)/ny,B);}
      else w.pane(lamp(lining),a,b,plinth,counter-.07,B);
      L(w,a,b,plinth,plinth+.03,B,G-.02,shelf);
      const n=Math.max(1,Math.floor(len/.5));for(let i=0;i<n;i++){const t=a+len*(i+.5)/n,dark=dice(key,"tray",i)<.6;w.put("lit",t,plinth+.12,out-.33,dark?"#1e1e20":"#8f2a2a",[.42,.025,.34],.35);w.put("lit",t,plinth+.128,out-.327,"#eceae2",[.37,.025,.29],.35);
        for(let k=0;k<4;k++)w.put("lit",t,plinth+.142+(k-1.5)*-.024,out-.327+(k-1.5)*.066,k%2?"#a9a89f":"#c9b27a",[.33,.014,.018],.35);}
    }
    L(w,a,b,counter-.08,counter,B,out-.005,shelf);
    w.pane(lamp(back),a,b,counter,top,B);
    for(let t=a+.07,i=0;t<b-.06;t+=.16,i++)L(w,t,t+.045,counter+.02,top-.04,B+.004,B+.012,strip);
    const z=Math.min(1,(deep-.08)/.67),steps=[[.10,.17,.06],[.27,.15,.13],[.42,.2,.2]].map(([d,e,h])=>[d*z,e*z,h]),m=Math.max(1,Math.round(len/.62));
    steps.forEach(([d,wide,h],k)=>{for(let i=0;i<m;i++){const u=a+.05+(len-.1)*i/m,v=a+.05+(len-.1)*(i+1)/m-.02;L(w,u,v,counter,counter+h,out-d-wide,out-d,step[(i+k)%step.length]);}});
    for(let k=0;k<2;k++)for(let t=a+.12,i=0;t<b-.08;t+=.115,i++)if(dice(key,"r",k,i)<.9)w.put("bust",t,counter+steps[k][2],out-steps[k][0]-.08,goods[Math.floor(dice(key,"g",k,Math.floor(i/4))*goods.length)],[.36,.24+.16*dice(key,"h",k,Math.floor(i/5)),.36]);
    const n=Math.max(1,Math.round(len/.31));for(let i=0;i<n;i++){const t=a+len*(i+.5)/n+.03*(dice(key,i)-.5),s=.9+.35*dice(key,"s",i);w.put("bust",t,counter+.2,out-.52*z,"#f4f3ee",s);w.put("lit",t,counter+.2+.12*s,out-.52*z+.066*s,i%3?"#c9a24a":"#7fa58e",[.022,.05,.012]);}
    L(w,a+.03,b-.03,top-.03,top,B,out-.06,"#cfd6d3");
    for(let t=a+.18;t<b-.1;t+=.3)L(w,t-.05,t+.05,top-.05,top-.03,out-.3*z-.05,out-.3*z+.05,lampTone);
    w.pane(glass,a,b,plinth,top,G);
    if(ends[0])w.cheek(glass,a,plinth,top,B,G,false);if(ends[1])w.cheek(glass,b,plinth,top,B,G,true);
  }

  // A brilliant seen from the side: crown and pavilion as flat facets, a gap between each two.
  const TOP=[[-.55,1],[-.2,1],[.2,1],[.55,1]],GIRDLE=[[-1,.6],[-.5,.6],[0,.6],[.5,.6],[1,.6]],CREAM=["#f6efd8","#dcd2b4","#fffaf0","#c9bd9c","#efe6cc"];
  function gem(w,t,y,s,d,tones=CREAM){
    const f=(...p)=>{const cx=p.reduce((v,q)=>v+q[0],0)/p.length,cy=p.reduce((v,q)=>v+q[1],0)/p.length,k=.93,m=p.map(q=>[t+s*(cx+(q[0]-cx)*k),y+s*(cy+(q[1]-cy)*k)]);w.quad(lamp(tones[f.n++%tones.length],4),m.length===3?[...m,m[2]]:m,d);};f.n=0;
    f(GIRDLE[0],GIRDLE[1],TOP[0]);f(GIRDLE[1],TOP[1],TOP[0]);f(GIRDLE[1],GIRDLE[2],TOP[1]);f(GIRDLE[2],TOP[2],TOP[1]);f(GIRDLE[2],GIRDLE[3],TOP[2]);f(GIRDLE[3],TOP[3],TOP[2]);f(GIRDLE[3],GIRDLE[4],TOP[3]);
    for(let i=0;i<4;i++)f([(-1+i*.5)*.06,-.62],GIRDLE[i+1],GIRDLE[i]);
  }
  // A framed light box with a picture of our own: bands of one hue, a brilliant and its ring, two lines that stand for print.
  function poster(w,a,b,y0,y1,d,[c0,c1,c2],key="p"){
    const W=b-a,H=y1-y0;w.bar(coat("#1c1a19"),a-.05,b+.05,y0-.05,y1+.05,0,d);
    const mix=(p,q,k)=>"#"+new T.Color(p).lerp(new T.Color(q),k).getHexString(),n=9;for(let i=0;i<n;i++)w.pane(lamp(mix(c0,c1,i/(n-1)),1),a,b,y0+H*i/n,y0+H*(i+1)/n,d+.004);
    const s=Math.min(W,H),cx=a+W*(.36+.2*dice(key)),cy=y0+H*.5;disc(w,cx,cy-s*.1,s*.3,d+.008,c2,2);disc(w,cx,cy-s*.1,s*.25,d+.012,mix(c0,c1,.4),3);gem(w,cx,cy+s*.17,s*.17,d+.016);
    for(const [y,l] of [[.12,.5],[.07,.3]])w.pane(lamp("#f4f1e8",2),a+W*.08,a+W*(.08+l),y0+H*y,y0+H*(y+.022),d+.008);
  }

  // Dressed torsos on stands in a window over the street, lit from above.
  function torsos(w,a,b,y0,y1){
    const B=-.3,cloth=["#34363f","#6b5d49","#23262e","#6a3f35","#4d5056","#85734f","#2b3448","#55404a"];
    L(w,a,b,y0,y1,B-.02,B,"#33261d");L(w,a,b,y0,y0+.04,B,-.12,"#4a3526");L(w,a,b,y1-.04,y1,B,-.12,"#2a1e17");for(const t of [a+.015,b-.015])L(w,t-.015,t+.015,y0,y1,B,-.12,"#3a2a20");
    const n=Math.round((b-a)/.5);for(let i=0;i<n;i++){const t=a+(b-a)*(i+.5)/n,d=-.19,y=y0+.52,c=cloth[i%8];w.put("torso",t,y,d,c,[1,1,.85]);L(w,t-.015,t+.015,y0+.04,y,d-.015,d+.015,"#8d7a5c");
      w.quad(lamp(i%3?"#efe9dc":"#c9d4dc",1),[[t,y+.28],[t+.075,y+.6],[t-.075,y+.6],[t-.075,y+.6]],d+.11);if(i%2)L(w,t-.014,t+.014,y+.34,y+.58,d+.111,d+.12,"#7d2b2f");}
    for(let i=0;i<6;i++){const t=a+(b-a)*(i+.5)/6;L(w,t-.05,t+.05,y1-.1,y1-.05,-.25,-.15,"#ffe9bd");}
    for(let i=0;i<16;i++){const t=a+.15+(b-a-.3)*i/15;L(w,t-.07,t+.07,y0+.05,y0+.22,-.1,-.085,F.pick(["#cfc4ae","#8d7f6c","#d8d2c6","#5d5348"],"card",i));}
    w.pane(glass,a,b,y0,y1,-.06);for(const t of [a,a+(b-a)/3,b-(b-a)/3,b])w.bar(coat("#1c1512"),Math.max(a,t-.035),Math.min(b,t+.035),y0,y1,-.08,-.02);w.bar(coat("#1c1512"),a,b,y0,y0+.05,-.08,-.01);w.bar(coat("#1c1512"),a,b,y1-.07,y1,-.08,-.01);
  }

  const SCRIPT='"Snell Roundhand","Brush Script MT",cursive',KAI='"Kaiti TC","BiauKai","DFKai-SB","Noto Serif TC",serif',HEI='"PingFang HK","Noto Sans TC","Microsoft JhengHei",sans-serif',ARIAL="Arial,Helvetica,sans-serif";
  const LEE={plinth:.3,counter:.98,plinthTone:"#cfccc6",back:"#6f7a77",strip:"#d5ddda",checks:["#2b2d2f","#dfe2dd"]};
  // Lee's: case, doorway, case; behind the door a tan floor, a counter with chairs, the name in gold on black.
  function lees(w,a,b,h){
    const p=a+1.18,q=a+2.12,e=b-.14;w.bar(steel,e,b,0,h,-.8,.02);w.bar(steel,a,a+.07,0,h,-.8,.02);
    jewel(w,{...LEE,a:a+.07,b:p,ends:[0,1],key:"lee1",strip:"#a9988a",back:"#4c433d",goods:["#f3e6c4","#dfe8d8"]});jewel(w,{...LEE,a:q,b:e,ends:[1,0],key:"lee2"});
    for(const [u,v] of [[a+.07,p],[q,e]])L(w,u,v,2.46,h,-.75,-.03,"#a3b0ab");
    L(w,p,q,0,.16,-.75,-.02,"#dcdad3");L(w,p,q,h-.04,h-.01,-.8,-.01,"#cbb892");L(w,a+.1,e,.1,.14,-3.1,-.77,"#a8803f");w.bar(coat("#17130f"),a+.1,e,.14,h,-3.2,-3.16);L(w,a+.1,e,.14,h,-3.15,-3.1,"#17130f");L(w,a+.1,e,h-.04,h,-3.1,-.75,"#d9c8a6");for(const t of [a+.1,e])L(w,t-.02,t+.02,.14,h-.04,-3.1,-.77,"#5b4633");
    for(let i=0;i<4;i++)for(const t of [p+.1,q-.15])L(w,t-.06,t+.06,h-.06,h-.04,-2.9+i*.6,-2.78+i*.6,"#fff3d6");
    L(w,a+.3,p+.12,.14,.95,-2.7,-1.1,"#241a14");L(w,a+.3,p+.12,.95,.99,-2.7,-1.1,"#dfe4e0");
    for(let i=0;i<3;i++){const d=-1.35-i*.55,t=p+.42;L(w,t-.2,t+.2,.5,.58,d-.2,d+.2,"#d9cdb8");L(w,t+.15,t+.2,.58,1.05,d-.18,d+.18,"#cbbda5");for(const [x,z] of [[-.17,-.17],[.17,-.17],[-.17,.17],[.17,.17]])L(w,t+x-.018,t+x+.018,.14,.5,d+z-.018,d+z+.018,"#2a201a");}
    say(w,q-.12,1.95,-3.08,{text:"Lee's",font:SCRIPT,weight:700,height:.42,colour:"#c9a75c",light:"face",depth:.01});say(w,q-.1,1.5,-3.08,{text:"多福珠寶",font:KAI,weight:700,height:.2,colour:"#c9a75c",light:"face",depth:.01});
    L(w,p+.1,p+.125,.5,1.75,-.02,.02,"#1a1a1b");w.pane(glass,p+.02,q-.3,.16,2.4,-.03);
    say(w,q+1.32,1.93,-.012,{text:"SALE",font:ARIAL,weight:900,height:.27,width:1.02,colour:"#dd7430",depth:0});
    for(let i=0;i<7;i++){const t=a+.3+(b-a-.6)*i/6;L(w,t-.07,t+.07,2.785,2.8,.1,.24,i===2||i===3?"#ffe2b0":"#fffaf0");}
  }
  // Luk Fook: dark wood below, one low warm case, a wood lintel with a raised pattern over it.
  function lukfook(w,a,b,h){
    const wood=coat("#4a3227");w.bar(wood,a,a+.09,0,h,-.8,.03);w.bar(wood,b-.09,b,0,h,-.8,.03);
    jewel(w,{a:a+.09,b:b-.09,plinth:.7,counter:.82,top:2.12,deep:.95,deck:false,key:"luk",plinthTone:"#4a382e",shelf:"#f5ead2",back:"#a87a55",strip:"#d9b187",step:["#9c1f28","#f7ecd6","#6e2320"],goods:["#f0c25a","#fff4dc","#c22b33","#fff4dc"],lampTone:"#ffe7b8"});
    for(let i=0;i<7;i++)L(w,b-1.35+i*.17,b-1.25+i*.17,1.02,1.22+.22*dice("luk",i),-.75,-.65,"#fff3d8");
    L(w,a+.09,b-.09,2.2,h,-.3,-.2,"#b98760");for(let t=a+.2;t<b-.2;t+=.19)L(w,t,t+.03,2.24,h-.04,-.2,-.185,"#d6a67a");for(const y of [2.36,2.62])L(w,a+.12,b-.12,y,y+.03,-.185,-.175,"#8d5f3f");w.bar(coat("#3a3735"),a+.09,b-.09,2.12,2.2,-.3,.03);
  }
  // TSL on Nathan Road: the same case in the brown of its walls.
  const tsl=(w,a,b,h)=>{jewel(w,{a,b,plinth:.45,counter:.9,top:2.3,key:"tsl",plinthTone:"#8a8377",shelf:"#e9dcc6",back:"#8a4a2c",strip:"#b56d45",step:["#e8dcc8","#7a3f27"],lampTone:"#ffeccb",lining:"#b9744b"});L(w,a,b,2.32,h,-.3,-.04,"#a5562f");for(const t of [a+.03,b-.03])w.bar(steel,t-.03,t+.03,0,h,-.75,.02);};

  // The yellow mouth of the JHC stair: striped jambs, glowing walls, steps up to a poster.
  function mouth(w,a,b,h){
    const Y="#f2c61c",B=-2.3;L(w,a,b,0,3,B-.03,B,Y);for(const [s,t] of [[1,a+.015],[-1,b-.015]]){L(w,t-.015,t+.015,0,3,B,0,"#e3b013");for(let i=0;i<3;i++)w.put("lit",t+s*.03,1.35+i*.45,-1.1,"#fff6cf",[.03,.05,1.9],.42);w.put("lit",t+s*.13,1.1,-1.05,"#a9843a",[.05,.05,2],.42);}
    for(let i=0;i<6;i++)L(w,a+.03,b-.03,0,.16*(i+1),B,-.25-i*.3,i%2?"#a98f55":"#bfa364");
    L(w,a+.16,b-.16,.98,2.3,B,B+.04,"#f8d52e");const m=(a+b)/2,s=(t,y,hh,f,c="#1c4f73")=>say(w,m,y,B+.05,{text:t,font:f,weight:700,height:hh,colour:c,depth:0});
    s("welcome to",2.18,.07,ARIAL,"#2b3a33");s("日本城",1.98,.17,HEI);s("JHC",1.77,.13,ARIAL);L(w,a+.2,b-.2,1.05,1.6,B+.04,B+.05,"#e8a878");disc(w,m-.15,1.32,.15,B+.055,"#f6e3c8");disc(w,m+.17,1.27,.12,B+.055,"#b35a45");
    L(w,a,b,h,h+.03,B,0,"#f7dd6a");L(w,a+.15,b-.15,h-.03,h,-1.6,-1.5,"#fffbe0");
  }
  // The mark over the convenience store as it stands in June 2022: orange bar, red leg, green word across it.
  function seven(w,t,y,s,d){
    const q=(c,p,z)=>w.quad(film(c,1),p.map(([u,v])=>[t+u*s,y+v*s]),d+z);
    q("#e8682c",[[-.42,.24],[.42,.24],[.42,.5],[-.42,.5]],.006);q("#c8302f",[[-.2,-.5],[.12,-.5],[.42,.24],[.08,.24]],.006);q("#eef0ec",[[-.5,-.17],[.5,-.17],[.5,.05],[-.5,.05]],.02);
    say(w,t,y-.06*s,d+.04,{text:"ELEVEN",font:ARIAL,weight:900,height:.19*s,width:.9*s,colour:"#1f7a45",depth:0});
  }

  // The convenience store, June 2022: a white room under rows of strip lights, packets and drinks piled up to the glass, shelves behind.
  function store(w,a,b,h){
    const y=.96,B=-2.9,white=c=>prints.plain(c);prints.pane(w,white("#e3e8e3"),a,b,y,h,B);prints.side(w,white("#d5dcd8"),a,y,h,B,-.2,true);prints.side(w,white("#dbe1dc"),b,y,h,B,-.2,false);prints.flat(w,white("#f3f5f0"),a,b,h,B,-.2,false);prints.flat(w,white("#b9bcb6"),a,b,y,B,-.02,true);
    for(let i=0;i<5;i++)for(const [u,v] of [[.06,.32],[.37,.63],[.68,.94]])L(w,a+(b-a)*u,a+(b-a)*v,h-.03,h-.012,-.4-i*.5,-.32-i*.5,"#ffffff");
    const m=prints.goods("snacks",1);prints.pane(w,m,a+.05,b-1.1,y,y+.72,-.3,[0,0,1,.36]);prints.pane(w,prints.goods("snacks",0),a+.3,b-.4,y,y+1.05,-1.7,[0,.1,1,.6]);prints.side(w,m,b-1.1,y,y+.72,-.9,-.3,true,[0,0,.25,.36]);prints.flat(w,white("#cfd4cf"),a+.05,b-1.1,y+.72,-.9,-.3,true);
    for(const t of [a+.2,b-.75])L(w,t,t+.05,y,h,-1.3,-1.26,"#c8c23a");for(let t=a+.1;t<b;t+=.21)L(w,t,t+.05,y+.86,y+.885,-.03,-.028,["#c8612f","#2f7a4c","#b8423f"][Math.round(t*5)%3]);
    w.pane(glass,a,b,y,h,-.02);for(const t of [a+.03,(a+b)/2,b-.03])w.bar(steel,t-.025,t+.025,y,h,-.06,0);w.bar(steel,a,b,h-.06,h,-.06,0);
  }
  // The round sign of the coffee counter: ring, a paper cup, the word across it.
  function cafe(w,t,y,r){disc(w,t,y,r,.006,"#26282a",1);disc(w,t,y,r*.93,.016,"#f3f2ee",1);const q=(c,p,d=.026)=>w.quad(lamp(c,1),p.map(([u,v])=>[t+u*r,y+v*r]),d);q("#d9793a",[[-.26,-.7],[.26,-.7],[.4,.46],[-.4,.46]]);q("#f3f2ee",[[-.2,-.63],[.2,-.63],[.33,.4],[-.33,.4]],.036);q("#d9793a",[[-.46,.46],[.46,.46],[.4,.62],[-.4,.62]]);q("#f3f2ee",[[-.86,-.27],[.86,-.27],[.86,.27],[-.86,.27]],.046);
    say(w,t+.2*r,y,.06,{text:"CAFÉ",font:ARIAL,weight:900,height:.4*r,width:1.2*r,colour:"#26282a",depth:0});say(w,t-.66*r,y,.06,{text:"7",font:ARIAL,weight:900,height:.52*r,colour:"#cf3a24",depth:0});}

  // Polished stone: bands that drift across it, fine grains between them, a picture 1.2 m across.
  const stone=(base,grains,seed)=>{const cv=document.createElement("canvas");cv.width=cv.height=512;const g=cv.getContext("2d");g.fillStyle=base;g.fillRect(0,0,512,512);
    for(let i=0;i<150;i++){const y=dice(seed,i,"by")*512,x=dice(seed,i,"bx")*512,l=90+260*dice(seed,i,"bl"),h=2+13*dice(seed,i,"bh")**2;g.fillStyle=grains[Math.floor(dice(seed,i,"bc")*grains.length)];g.globalAlpha=.12+.3*dice(seed,i,"ba");for(let k=0;k<l;k+=6)for(const u of [0,-512])g.fillRect(x+k+u,y+7*Math.sin(k/46+i)+3*Math.sin(k/13+i*2),7,h*Math.sin(Math.PI*(k+3)/(l+6)));}
    for(let i=0;i<7000;i++){const k=1+2.2*dice(seed,i,"k")**2;g.fillStyle=grains[Math.floor(dice(seed,i,"c")*grains.length)];g.globalAlpha=.15+.35*dice(seed,i,"a");g.fillRect(dice(seed,i,"x")*512,dice(seed,"y",i)*512,k*(1+2.6*dice(seed,i,"q")),k);}
    const map=new T.CanvasTexture(cv);map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=8;map.colorSpace=T.SRGBColorSpace;return new T.MeshStandardMaterial({map,roughness:.24});};
  const RED=stone("#5b3d32",["#76564a","#44302a","#8a6a5c","#33241f","#694a3e"],"red"),BLACK=stone("#1d1e20",["#3c3e41","#0f1011","#55585b","#2a2b2e"],"black");
  function clad(w,m,a,b,y0,y1,d0,d1){
    const p=[],uv=[],f=(A,B,C,D,u,v)=>{p.push(...A,...B,...C,...A,...C,...D);uv.push(0,0,u,0,u,v,0,0,u,v,0,v);},h=(y1-y0)/1.2,W=(b-a)/1.2,Z=(d1-d0)/1.2;
    f(w.at(a,y0,d1),w.at(b,y0,d1),w.at(b,y1,d1),w.at(a,y1,d1),W,h);f(w.at(a,y0,d0),w.at(a,y0,d1),w.at(a,y1,d1),w.at(a,y1,d0),Z,h);f(w.at(b,y0,d1),w.at(b,y0,d0),w.at(b,y1,d0),w.at(b,y1,d1),Z,h);
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();const mesh=new T.Mesh(g,m);mesh.castShadow=mesh.receiveShadow=true;mesh.name="mirador_granite";parent.add(mesh);
  }
  const pier=(w,a,b,split,top,d0,d1)=>{clad(w,BLACK,a,b,0,split,d0,d1);clad(w,RED,a,b,split+.015,top,d0,d1);w.bar(coat("#141414"),a,b,split,split+.015,d0,d1-.005);};

  return {L,lamp,disc,jewel,gem,poster,torsos,lees,lukfook,tsl,mouth,seven,store,cafe,pier,glass,LEE};
};
