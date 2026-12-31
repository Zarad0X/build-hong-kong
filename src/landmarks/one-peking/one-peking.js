// One Peking · 1 Peking Road, Tsim Sha Tsui
//
// Metres; y = 0 is the pavement (4.6 m above datum). +Z looks at the harbour, -Z is Peking Road, +X Kowloon Park Drive,
// -X Canton Road. Outlines and tops of podium and north frame: building records 3551217446 and 3553717452. The section of
// the curved south front, the storeys, the crown and the podium's levels were measured on three photographs whose cameras
// were solved: studio/landmarks/one-peking.md. The tower is symmetrical about x = 9.5: one half is drawn and mirrored.
window.buildOnePeking=detail=>{
  const T=window.THREE,far=detail==="map",root=new T.Group(),hk=window.makeHKFinishes(root,detail);
  const group=name=>{const g=new T.Group();g.name="one-peking_"+name;root.add(g);return g;};
  const tower=group("tower"),crown=group("crown"),podium=group("podium"),shops=group("shops"),roof=group("roof"),ground=group("ground");
  const std=(color,roughness=.8,metalness=0,more={})=>new T.MeshStandardMaterial({color,roughness,metalness,...more});
  const MID=9.5;

  // ---- one mesh per material: polygons are gathered here and built at the end
  const sheets=new Map();let mir=false;
  function face(parent,material,points,uv){
    if(mir){points=points.map(([x,y,z])=>[2*MID-x,y,z]).reverse();uv=uv&&[...uv].reverse();}
    const key=parent.name+material.uuid;
    if(!sheets.has(key))sheets.set(key,{parent,material,p:[],uv:[]});
    const s=sheets.get(key),[a,b]=points,d=[b[0]-a[0],b[2]-a[2]],l=Math.hypot(...d)||1;
    for(let i=1;i<points.length-1;i++)for(const n of [0,i,i+1]){const q=points[n];s.p.push(...q);s.uv.push(...(uv?uv[n]:[((q[0]-a[0])*d[0]+(q[2]-a[2])*d[1])/l,q[1]]));}
  }
  function block(parent,m,x0,x1,y0,y1,z0,z1,skip=""){
    const f=(k,...q)=>skip.includes(k)||face(parent,m,q);
    f("f",[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]);f("b",[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]);
    f("w",[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]);f("e",[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]);
    f("t",[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]);f("u",[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]);
  }
  // A wall from p to q, left to right as seen from outside: at(t,y,d) is t metres from the left, d metres out.
  // `lean(y)` moves it outwards with height: the south front and the photovoltaic screen.
  function wall(p,q,lean=()=>0){
    const L=Math.hypot(q[0]-p[0],q[1]-p[1]),u=[(q[0]-p[0])/L,(q[1]-p[1])/L],n=[-u[1],u[0]];
    const at=(t,y,d=0)=>{const e=d+lean(y);return [p[0]+u[0]*t+n[0]*e,y,p[1]+u[1]*t+n[1]*e];};
    return {L,u,n,at,turn:Math.atan2(n[0],n[1]),
      pane(g,m,a,b,y0,y1,d=0,uv){face(g,m,[at(a,y0,d),at(b,y0,d),at(b,y1,d),at(a,y1,d)],uv&&[uv(a,y0),uv(b,y0),uv(b,y1),uv(a,y1)]);},
      // a bar on the wall from d0 out to d1; ends: its two ends, lids: top and underside
      bar(g,m,a,b,y0,y1,d0,d1,ends=true,lids=true){
        this.pane(g,m,a,b,y0,y1,d1);
        if(ends){face(g,m,[at(a,y0,d0),at(a,y0,d1),at(a,y1,d1),at(a,y1,d0)]);face(g,m,[at(b,y0,d1),at(b,y0,d0),at(b,y1,d0),at(b,y1,d1)]);}
        if(lids){face(g,m,[at(a,y1,d1),at(b,y1,d1),at(b,y1,d0),at(a,y1,d0)]);face(g,m,[at(a,y0,d0),at(b,y0,d0),at(b,y0,d1),at(a,y0,d1)]);}
      },
      // a sun shade: flat on top, its underside rising towards the thin edge
      shade(g,m,a,b,y,D,h=.34,e=.1,ends=true){
        face(g,m,[at(a,y,D),at(b,y,D),at(b,y,0),at(a,y,0)]);face(g,m,[at(a,y-e,D),at(b,y-e,D),at(b,y,D),at(a,y,D)]);
        face(g,m,[at(a,y-h,0),at(b,y-h,0),at(b,y-e,D),at(a,y-e,D)]);
        if(ends){face(g,m,[at(a,y-h,0),at(a,y-e,D),at(a,y,D),at(a,y,0)]);face(g,m,[at(b,y-e,D),at(b,y-h,0),at(b,y,0),at(b,y,D)]);}
      }};
  }
  // A flat polygon of [x,z] corners, whichever way round they are given.
  const flat=(g,m,pts,y,up=true)=>{for(const t of T.ShapeUtils.triangulateShape(pts.map(p=>new T.Vector2(p[0],-p[1])),[])){const q=t.map(i=>[pts[i][0],y,pts[i][1]]),v=(q[1][0]-q[0][0])*(q[2][2]-q[0][2])-(q[1][2]-q[0][2])*(q[2][0]-q[0][0]);face(g,m,(v<0)===up?q:q.reverse());}};
  // A bar from a to b: n corners, radius r0 at a and r1 at b.
  function rod(g,m,a,b,r0,r1=r0,n=4){
    const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),x=new T.Vector3().crossVectors(d,Math.abs(d.y)>.9*d.length()?new T.Vector3(1,0,0):new T.Vector3(0,1,0)).normalize(),y=new T.Vector3().crossVectors(d,x).normalize();
    const c=(P,r)=>Array.from({length:n},(_,i)=>{const e=(i+.5)/n*Math.PI*2;return P.clone().addScaledVector(x,r*Math.cos(e)).addScaledVector(y,r*Math.sin(e)).toArray();}),p=c(A,r0),q=c(B,r1);
    for(let i=0;i<n;i++){const j=(i+1)%n;face(g,m,[p[i],p[j],q[j],q[i]]);}
  }

  // ---- materials: colours read on 01.jpg (December 2022, overcast), the blue on 02.jpg (November 2020)
  const clad=window.HK_PROPS.cladding({hk,across:60,roofs:45,seed:"one-peking"});
  const rooms=far?null:window.HK_PROPS.rooms({hk,seed:"one-peking"});
  // office glass: blinds at different heights, rows of ceiling lamps, a few of them on in the daytime (01.jpg, 03.jpg)
  const office=(m,pitch,more={})=>{rooms?.(m,"office",{cell:[pitch*3,4.1],lit:.22,hang:[0,.05,.38,.04],slats:.3,mirror:.3,...more});return m;};
  const E_={across:60,roofs:35},S_={across:130,roofs:12},N_={across:26,roofs:62};
  const pane=(face_,pitch,at,more={})=>clad.glass(office(std("#33474b",.1,.1),pitch),{sky:"#d2dfe0",up:"#bccfd2",town:"#6f8080",mirror:far?.58:.56,pane:[pitch,30],at:[at,-5],joint:far?52:0,line:"#4b5357",tilt:.06,bow:.04,...face_,...more});
  const metal=(color,sky,town,panel,more={})=>clad.metal(std(color,.5,.25),{sky,town,panel,joint:14,line:"#5c6063",matte:.55,vary:.05,...more});
  const EP=12.86/9,SP=37.1/26,WP=6.4/4,NP=14.46/12;
  const skirt=(face_,pitch,at)=>clad.glass(std("#a3aaa8",.2,.1,{emissive:"#a9b2b0",emissiveIntensity:face_===E_?.34:.1}),{sky:"#c3cdcc",up:"#b3bebe",town:"#98a3a2",mirror:.5,pane:[pitch,30],at:[at,-5],joint:28,line:"#535c60",tilt:.05,bow:.03,...face_});
  const M={
    south:pane(S_,SP,-9.05,{sky:"#a9c6d8",up:"#7fa6c2"}),mid:pane(S_,.95,8.55,{sky:"#8fa39f",up:"#7d958f",town:"#43534f"}),wing:pane(S_,WP,28.05,{sky:"#a9c6d8",up:"#7fa6c2"}),east:pane(E_,EP,.3,{sky:"#c6d3d4",up:"#b3c3c6",town:"#aebbbc"}),side:pane(E_,1.44,13.16,{sky:"#a3adac",up:"#8f9b9b",town:"#66716f"}),flank:clad.glass(std("#1f2a2a",.15,.15),{sky:"#7f8d8b",up:"#637270",town:"#38423f",mirror:.55,pane:[1.44,4.1],at:[13.16,0],joint:far?55:40,line:"#3a4544",...E_}),north:pane(N_,NP,16.2,{line:"#7b8385",sky:"#8ea5ae",up:"#738f9c",town:"#3d5059"}),core:pane(N_,1.05,4.25,{line:"#7b8385",sky:"#8ea5ae",up:"#738f9c",town:"#3d5059"}),
    // grey glass with a panel behind it: the lower office floors to the east, most of the north side
    blindE:clad.glass(std("#8d9697",.3,.1),{sky:"#c0cacb",up:"#aab7ba",town:"#9ba8a9",mirror:.5,pane:[EP,30],at:[.3,-5],joint:far?52:22,line:"#4b5357",tilt:.06,bow:.05,...E_}),
    blindN:clad.glass(std("#8f9a9c",.3,.1),{sky:"#b9c3c7",up:"#a8b2b6",town:"#949ea0",mirror:.6,pane:[NP*2,30],at:[16.2,-5],joint:22,line:"#5c6568",tilt:.06,bow:.05,...N_}),
    navy:clad.glass(std("#20242e",.2,.2),{sky:"#3b4252",up:"#2b3140",town:"#1d212b",mirror:.55,pane:[1.6,4.1],at:[.15,0],joint:40,line:"#5f6670",tilt:.05,bow:.05,...E_}),
    deep:clad.glass(std("#24393a",.12,.1),{sky:"#86a7aa",up:"#6a9094",town:"#365053",mirror:.45,pane:[1.49,4.1],at:[4.25,0],joint:far?60:45,line:"#46585a",tilt:.1,bow:.1,...N_}),
    frame:metal("#9b9fa1","#b6bbbe","#989ca0",[1.04,2.1],{up:"#a6abaf",line:"#62676a",joint:20,matte:.85,vary:.15,tilt:.06,bow:.08}),plinth:metal("#8b8d8d","#adb0b1","#8d9090",[1.8,2.15],{up:"#9fa2a3",line:"#6f7374",matte:.85,vary:.05,tilt:.06,bow:.08}),
    // frosted panels under the windows: the glass grid runs through them (01.jpg at full size)
    spand:skirt(E_,EP,.3),spandS:skirt(S_,SP,-9.05),spandW:skirt(S_,WP,28.05),fin:std("#7b8589",.5,.3,{emissive:"#7b8589",emissiveIntensity:.18}),eave:std("#979a98",.6,.1,{emissive:"#a3a7a6",emissiveIntensity:.12}),shade:std("#a4a9aa",.55,.2,{emissive:"#8f9697",emissiveIntensity:.13}),rail:std("#c2c8ca",.4,.4),dark:std("#3c4347",.6,.3,{emissive:"#4a5154",emissiveIntensity:.12}),white:std("#c3c7c8",.5,.2),edge:std("#6d767a",.5,.3),
    brown:clad.metal(std("#a5a096",.6,.2),{sky:"#c4beb3",town:"#9c968c",ribs:{pitch:120,width:74,depth:50,run:"across",behind:.55},matte:.6,vary:.05,panel:[EP,30],at:[.3,0],joint:18,line:"#4b4a46"}),
    grille:clad.metal(std("#8d9294",.55,.25),{sky:"#a9afb2",town:"#767b7d",ribs:{pitch:140,width:80,depth:70,run:"across",behind:.35},matte:.6,vary:.04}),
    slat:std("#b9bbbb",.5,.2,{emissive:"#8f9292",emissiveIntensity:.1}),slat2:std("#a6a9a9",.5,.2,{emissive:"#8f9292",emissiveIntensity:.08}),silver:clad.metal(std("#8f9292",.45,.35),{sky:"#b9bdbd",town:"#7b7f7f",ribs:{pitch:430,width:190,depth:380,run:"across",behind:.06},matte:.5,vary:.03}),
    back:clad.metal(std("#6a6f72",.6,.2),{sky:"#868c90",town:"#5a6064",ribs:{pitch:360,width:190,depth:240,run:"across",behind:.12},matte:.5,vary:.03}),
    mesh:clad.metal(std("#9aa1a5",.55,.25),{sky:"#b3babf",town:"#858c90",ribs:{pitch:180,width:110,depth:60,run:"across",behind:.5},matte:.6,vary:.05,panel:[2.9,4],joint:30,line:"#c3c9cc"}),
    sheetback:std("#6d7274",.7,.1),pv:clad.glass(std("#4b535b",.3,.2),{sky:"#8294a4",up:"#66788b",town:"#444b52",mirror:.45,pane:[SP*2,1.6],at:[-9.05,134.7],joint:far?60:0,line:"#aab3b8",tilt:.05,bow:.05,...S_}),
    grey:metal("#8d9091","#b3b7b8","#777b7c",[2.4,1.2]),deck:std("#9b9c98",.95),canopy:metal("#3a393d","#55565a","#2f2e32",[1.5,3],{matte:.4,line:"#232326"}),
    louvre:clad.metal(std("#4d4a47",.6,.2),{sky:"#6a6661",town:"#3f3c39",ribs:{pitch:130,width:70,depth:70,run:"across",behind:.2},matte:.6,vary:.05,panel:[1.5,3],joint:20,line:"#33312f"}),
    ribbon:clad.glass(std("#1c262c",.12,.15),{sky:"#8296a2",up:"#5f7584",town:"#2c363c",mirror:.5,pane:[1.5,3],joint:far?50:35,line:"#30383c",tilt:.12,bow:.12,across:26,roofs:40}),
    pinstripe:std("#b4bbc0",.5,.2),hall:clad.glass(std("#7f7a6c",.12,.1,{emissive:"#a48a62",emissiveIntensity:.22}),{sky:"#a9bcb8",up:"#8fa5a0",town:"#5d6a62",mirror:.32,pane:[1.22,30],at:[-.45,3.7],joint:60,line:"#4d5a55",tilt:.1,bow:.1,across:60,roofs:25}),
    green:clad.glass(std("#3f5a54",.08,.1),{sky:"#94aea7",up:"#7d9992",town:"#4c645e",mirror:.3,pane:[1.75,30],at:[-.45,3.7],joint:26,line:"#5f7a73",tilt:.12,bow:.15,across:60,roofs:25}),
    zegna:clad.glass(std("#1b2734",.08,.15),{sky:"#70859a",up:"#4c6277",town:"#22303e",mirror:.55,pane:[1.7,2.4],joint:30,line:"#3a414b",tilt:.12,bow:.12,across:40,roofs:50}),
    plain:clad.tile(std("#8b8984",.85),{color:"#8b8984",grout:"#5e5c58",size:[1200,600],joint:9,bond:0,vary:.05,gloss:.02}),lawn:std("#46532f",1),timber:std("#75604a",.9),
    tiffany:metal("#9b9890","#b9b6ae","#7f7c75",[2.4,2.4]),cartier:metal("#949494","#cfe0ee","#a88c68",[1.15,1.2],{up:"#9dbbd6",matte:.2,vary:.2,line:"#7d5a34",joint:45}),dior:null,marble:null,black:std("#17181a",.4,.1),stone:std("#8d8175",.8),asphalt:std("#6f6f6c",.95),hedge:std("#33412a",1),awning:std("#dcdcd9",.8),scale:std("#b3b0a7",.4,.4),tif:metal("#64747f","#7f909b","#4f5d67",[1.4,1.2],{up:"#6f808b",matte:.6}),pleat:null,
    clear:clad.glass(std("#26302f",.08,.1),{sky:"#b7c4c4",up:"#8b9b9d",town:"#4c4e49",mirror:.3,pane:[2.4,3.6],joint:far?35:0,line:"#6c6f6c",tilt:.12,bow:.1,across:26,roofs:50})
  };

  // Dior's sheets carry a fine woven cane pattern (07-2021); Cartier's stone is white with brown and grey veins. Both 2.04 m a picture.
  // Colours of both read off 11.jpg at full size: the metal weave #a9a9a1 on average, the marble grey-white with soft clouds, a sheet to a tone.
  const cane=hk.canvas(256,256,(c,w,h)=>{const r=hk.rng(31),n=20,q=w/n;c.fillStyle="#a3a399";c.fillRect(0,0,w,h);for(let i=0;i<n;i++)for(let j=0;j<n;j++){const v=172+Math.round(r()*46);c.fillStyle=`rgb(${v},${v},${v-9})`;(i+j)%2?c.fillRect(i*q+.8,j*q+3,q-1.6,q-6):c.fillRect(i*q+3,j*q+.8,q-6,q-1.6);c.fillStyle="#7f8078";c.fillRect(i*q,j*q,2,2);}}),
    vein=hk.canvas(1024,1024,(c,w,h)=>{const r=hk.rng(77);for(let i=0;i<2;i++)for(let j=0;j<2;j++){c.save();c.beginPath();c.rect(i*w/2,j*h/2,w/2,h/2);c.clip();const v=190+Math.round(r()*18);c.fillStyle=`rgb(${v},${v},${v+1})`;c.fillRect(0,0,w,h);
        for(let k=0;k<9;k++){const x=(i+r())*w/2,y=(j+r())*h/2,g=c.createRadialGradient(x,y,4,x,y,60+r()*120);g.addColorStop(0,k%2?"rgba(238,238,236,.5)":"rgba(140,143,146,.28)");g.addColorStop(1,"rgba(190,190,190,0)");c.fillStyle=g;c.fillRect(0,0,w,h);}
        for(let k=0;k<5;k++){let x=(i+r())*w/2,y=j*h/2-20,d=(r()-.5)*70;const pts=[[x,y]];while(y<(j+1)*h/2+20){x+=d*.5+(r()-.5)*46;y+=28+r()*30;pts.push([x,y]);}
          for(const [l,a] of [[26,.05],[13,.08],[5,.12],[1.6,.3]]){c.strokeStyle=`rgba(${k%3?"112,113,116":"134,116,96"},${a})`;c.lineWidth=l*(.6+r()*.7);c.beginPath();c.moveTo(...pts[0]);for(let m=1;m<pts.length-1;m++)c.quadraticCurveTo(...pts[m],(pts[m][0]+pts[m+1][0])/2,(pts[m][1]+pts[m+1][1])/2);c.stroke();}}
        c.restore();c.fillStyle="#8d8e8f";c.fillRect(i*w/2,0,2,h);c.fillRect(0,j*h/2,w,2);}});
  for(const [t,m] of [[cane,.6],[vein,2.9]]){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1/m,1/m);t.anisotropy=8;}
  M.dior=std("#dacbb8",.5,0,{map:cane,bumpMap:far?null:cane,bumpScale:1.4,emissive:"#f3f1e2",emissiveMap:cane,emissiveIntensity:.08});M.marble=std("#fff",.32,0,{map:vein});

  // ---- heights. Shade levels from the top of the wings down; the south front has four more above, the last under the sail.
  const WL=[107.8,103.7,99.7,95.7,91.7,87.5,83.4,79.4,75.2,71.1,66.9,62.8,58.7,54.3,49.9,45.5,41.2,36.9,33.2,29.8,24.1,20],BL=[132.9,124.3,120.2,115.8,111.6,...WL.slice(0,17)],
    NL=[120.2,115.8,111.6,...WL.slice(0,17)].map(y=>y-2.6);
  const lerp=(tab,v)=>{let i=1;while(i<tab.length-1&&tab[i][0]<v)i++;const [a,p]=tab[i-1],[b,q]=tab[i];return p+(q-p)*(v-a)/(b-a);};
  // the belly of the south front: where the tips of its shades stand (z over y)
  const TIP=[[41.2,16.7],[45.5,17.4],[49.9,17.85],[54.3,18.1],[58.7,18.25],[62.8,18.4],[66.9,18.6],[71.1,18.62],[75.2,18.6],[79.4,18.5],[83.4,18.4],[87.5,18.3],[91.7,18.05],[95.7,17.7],[99.7,17.25],[103.7,16.7],[107.8,16.15],[111.6,15.45],[115.8,14.65],[120.2,13.75],[124.3,12.8],[132.9,10.3],[139,8.15],[145,5.75],[150.5,3.4],[155.2,1.3]];
  const tip=y=>lerp(TIP,y),D=.72,ZW=13.16,XB=28.05,XE=34.45;
  const zf=x=>{const d=x-MID;return -6.75+.00172*d*d+3.39e-6*d**4;};          // the shallow arc of the north frame

  // One storey between two shades: glass, sill, metal, a thin rail, a strip of glass. `mats` cuts the window into [from,to,glass].
  function storey(g,w,a,b,s,n,depth,mats,{ends=true,strip=mats[0][2],sp=M.spand,shade=true,thin=false}={}){
    const y0=n+.4+.82,y1=s-(thin?.02:.3);
    for(const [p,q,m] of mats)w.pane(g,m,p,q,y0,y1);
    w.pane(g,sp,a,b,n+.4,y0,.03);w.pane(g,strip,a,b,n-.02,n+.4);
    if(far)w.bar(g,M.rail,a,b,y0-.07,y0+.05,0,.1,false);
    else{w.bar(g,M.fin,a,b,y0-.025,y0+.025,0,Math.min(.14,depth*.45),ends);w.bar(g,M.rail,a,b,n+.385,n+.43,0,.1,ends);}
    if(shade)thin?w.bar(g,M.fin,a,b,s-.03,s+.035,0,.16,ends):w.shade(g,M.shade,a,b,s,depth,.34,.1,ends);
  }

  // big silver louvres: a dark back and blades every 43 centimetres
  function louvres(g,w,a,b,y0,y1,d,ends=false){w.pane(g,M.back,a,b,y0,y1,d-.3);let i=0;for(let y=y0+.05;y<y1-.12;y+=.43)w.bar(g,(i++*7)%5<3?M.slat:M.slat2,a,b,y,y+.2,d-.3,d,ends);}
  // ---- one half of the tower
  function half(){
    const S=wall([XB,ZW],[XE,ZW]),E=wall([XE,ZW],[XE,.3]),R=wall([32.9,.1],[32.9,-3.1]);
    WL.forEach((s,i)=>{
      const n=WL[i+1]??17.4;
      const eastM=i<12?[[0,E.L,M.east]]:i<17?[[0,3*EP,M.east],[3*EP,E.L,M.blindE]]:i<19?[[0,EP,M.blindE],[EP,E.L,M.brown]]:[[0,E.L,M.blindE]];
      storey(tower,E,0,E.L,s,n,.3,eastM,{ends:false,strip:M.east,thin:true});
      if(i===17||i===18)E.pane(tower,M.brown,EP,E.L,n+.42,n+1.24,.06);
      if(i===19||i===20)E.pane(tower,M.brown,EP,E.L,n+.42,n+1.2,.06);
      storey(tower,S,0,S.L+.3,s,n,D,[[0,S.L,i<17||i>18?M.wing:M.wing]],{ends:true,strip:M.wing,sp:M.spandW});
      // the recess behind the fin: windows in the upper floors, dark sheets below
      if(i<12){R.pane(tower,M.east,0,R.L,n+1.3,s-.55);R.pane(tower,M.navy,0,R.L,s-.55,s+.35);R.pane(tower,M.spand,0,R.L,n+.35,n+1.3,.02);R.bar(tower,M.dark,0,R.L,n+1.24,n+1.34,0,.16,false);R.bar(tower,M.dark,0,R.L,n+.3,n+.4,0,.16,false);}
    });
    R.pane(tower,M.navy,0,R.L,14,WL[12]+.35);R.pane(tower,M.spand,0,R.L,WL[0]+.35,109.3);
    // parapet, its rail, the roof of the wing
    E.pane(tower,M.spand,0,E.L,107.8,109.3,.02);S.pane(tower,M.spand,0,S.L,107.8,109.3,.02);
    E.bar(tower,M.rail,-.05,E.L,109.22,109.34,-.3,.14);S.bar(tower,M.rail,0,S.L+.14,109.22,109.34,-.3,.14);
    E.pane(tower,M.grey,0,E.L,14,17.4);S.pane(tower,M.grey,0,S.L,14,17.4);
    flat(tower,M.deck,[[XB,ZW],[XE,ZW],[XE,.3],[32.9,.3],[32.9,-3.1],[XB,-3.1]],108.5);
    // the fin that ends the glass
    block(tower,M.frame,32.7,34.9,14.4,111.1,.1,.44,"u");
    // ---- the side of the belly and the thin blade that closes its edge
    for(let i=0;i<BL.length-1;i++){
      const s=BL[i],n=BL[i+1],back=n>=107.7?-3.1:ZW-.05,p=(y,z)=>[XB,y,z],f0=y=>tip(y)-D;
      const y0=n+1.22,z=(y)=>f0(n)+(f0(s)-f0(n))*(y-n)/(s-n);
      const low=n<107;face(tower,low?M.flank:M.side,[p(y0,z(y0)),p(y0,back),p(s,back),p(s,z(s))]);face(tower,low?M.edge:i?M.spand:M.side,[p(n,z(n)),p(n,back),p(y0,back),p(y0,z(y0))]);
    }
    const lean=wall([XB,0],[XB+.32,0],y=>tip(y)-D);
    for(let i=0;i<TIP.length-1;i++)lean.bar(tower,M.edge,0,.32,TIP[i][0],TIP[i+1][0],-.12,TIP[i][0]>=132?.55:.2,true,i===0);
    // ---- north: the frame's flange, its upper field, the window bay that stands out of it
    const IN=mir?2*MID-4.25:16.2;                                       // the slot stands 0.7 m east of the middle (04.jpg)
    const F=(m,x1,x0,y0,y1,n=1,d=0)=>{for(let i=0;i<n;i++){const a=x1+(x0-x1)*i/n,b=x1+(x0-x1)*(i+1)/n,w=wall([a,zf(a)],[b,zf(b)]);w.pane(tower,m,0,w.L,y0,y1,d,(t,y)=>[34.81-a+t,y]);}};
    F(M.frame,34.81,30.66,8,138.8,2);F(M.frame,30.66,IN,124,138.8,4);F(M.frame,IN,MID,138.35,138.8,2);
    face(tower,M.frame,[[34.81,8,-3.1],[34.81,8,zf(34.81)],[34.81,138.8,zf(34.81)],[34.81,138.8,-3.1]]);
    face(tower,M.frame,[[32.9,14,-3.1],[34.81,14,-3.1],[34.81,109.3,-3.1],[32.9,109.3,-3.1]]);
    face(tower,M.frame,[[32.6,109.3,-3.1],[34.81,109.3,-3.1],[34.81,138.8,-3.1],[32.6,138.8,-3.1]]);face(tower,M.back,[[MID,108.4,-3.1],[32.6,108.4,-3.1],[32.6,138.8,-3.1],[MID,138.8,-3.1]]);
    for(const y of [zf(34.81)+.12,-3.32])block(tower,M.white,34.8,34.9,14,138.8,y-.06,y+.06,"wu");
    {const xs=[34.81,30.66,25.8,21,16.2,MID];face(tower,M.frame,[...xs.map(x=>[x,138.8,zf(x)]),[MID,138.8,-3.1],[34.81,138.8,-3.1]]);}
    const near=2;                                                       // panes to a facet
    for(let k=0;k<(mir?14:12);k+=near){
      const a=30.66-k*NP,b=Math.max(IN,a-near*NP),w=wall([a,zf(a)-.5],[b,zf(b)-.5]),J=w.L/near,all=[0,w.L],end=[k===0,k===12-near];
      NL.forEach((s,i)=>{
        const n=NL[i+1]??38.6;if(i===NL.length-1)return;
        const kinds=[0,1].map(j=>{const c=k+j;return c<5||c===10?M.north:M.blindN;});
        if(kinds[0]===kinds[1])w.pane(tower,kinds[0],...all,n+.12,s-1.2);else kinds.forEach((m,j)=>w.pane(tower,m,j*J,(j+1)*J,n+.12,s-1.2));
        w.pane(tower,M.blindN,...all,s-1.2,s,0);
        // photographed from below: a pale edge, a grey-brown underside rising to it
        const u=(t,y,d)=>w.at(t,y,d),L=w.L;face(tower,M.eave,[u(0,s-.2,0),u(L,s-.2,0),u(L,s-.04,.36),u(0,s-.04,.36)].reverse());face(tower,M.eave,[u(0,s-.2,0),u(L,s-.2,0),u(L,s-.04,.36),u(0,s-.04,.36)]);
        face(tower,M.shade,[u(0,s-.04,.36),u(L,s-.04,.36),u(L,s+.12,.36),u(0,s+.12,.36)]);face(tower,M.shade,[u(0,s+.12,.36),u(L,s+.12,.36),u(L,s+.12,0),u(0,s+.12,0)]);
      });
      w.pane(tower,M.blindN,...all,38.6,NL[NL.length-2]-1.2>38.6?38.7:38.7);
      w.pane(tower,M.grille,...all,NL[0],123.9,.02);w.bar(tower,M.shade,...all,123.85,124.05,-.5,.3,false);
      louvres(tower,w,...all,21.95,38.4,.72);w.bar(tower,M.white,...all,38.4,38.62,0,.78,false);w.bar(tower,M.white,...all,21.7,21.95,-.5,.7,false);
      w.pane(tower,M.plinth,...all,14,21.7,.55,(t,y)=>[30.66-a+t,y-14.2]);w.bar(tower,M.plinth,...all,14,14.05,-.5,.55,false);
    }
    // the returns of the bay, the tie rods at its ends
    for(const [x,out] of [[30.66,1],[IN,-1]]){
      const z=zf(x),q=(y0,y1,d0,d1,m)=>{const p=[[x,y0,z+d0],[x,y0,z-d1],[x,y1,z-d1],[x,y1,z+d0]];face(tower,m,out>0?p:p.reverse());};
      if(out>0){q(38.6,NL[0],0,.5,M.blindN);q(NL[0],124,0,.5,M.grille);if(far)q(21.8,38.6,0,1.1,M.grille);else louvres(tower,wall([30.66,z+.3],[30.66,z-1.12]),0,1.42,21.95,38.4,.06);q(14,21.8,0,1.05,M.plinth);}
      const px=x-out*.1;for(let i=0;i<NL.length;i++)rod(tower,M.white,[px,NL[i+1]??38.6,z-1.2],[px,NL[i],z-1.2],.075,.075,far?3:6);
    }
    // the deep slot in the middle: metal jambs, white posts, a slab to every floor
    for(const [m,y0,y1,d] of [[M.plinth,11,124,mir?1.95:1.45],[M.frame,124,138.4,0]]){const p=[[IN,y0,-4.4],[IN,y0,zf(IN)-d],[IN,y1,zf(IN)-d],[IN,y1,-4.4]],u=[[0,y0],[1.8,y0],[1.8,y1],[0,y1]];face(tower,m,p,u);face(tower,m,p.slice().reverse(),u.slice().reverse());}
    block(tower,M.frame,IN-.25,IN+.05,11.15,124,zf(IN)-(mir?1.97:1.47),zf(IN)-.75);
  }
  half();mir=true;half();mir=false;

  // ---- the south front, storey by storey; the shades of its two halves do not quite meet at the middle bay
  for(let i=0;i<BL.length-1;i++){
    const s=BL[i],n=BL[i+1],z=y=>tip(n)-D+(tip(s)-tip(n))*(y-n)/(s-n),w=wall([-9.05,0],[XB,0],z),a=17.6,b=19.5;
    storey(tower,w,0,a,s,n,D,[[0,a,M.south]],{ends:false,strip:M.south,sp:M.spandS});storey(tower,w,b,w.L,s,n,D,[[b,w.L,M.south]],{ends:false,strip:M.south,sp:M.spandS});
    storey(tower,w,a,b,s,n,D*.72,[[a,b,M.mid]],{ends:false,strip:M.mid,sp:M.spandS});
    if(i===0){w.bar(tower,M.rail,0,w.L,128.3,128.4,0,.05,false);if(!far)w.bar(tower,M.rail,0,w.L,129.6,129.68,0,.05,false);}
  }
  {const w=wall([-9.05,0],[XB,0],()=>tip(41.2)-D);w.shade(tower,M.shade,0,w.L,41.2,D);}
  // its underside, and the recessed floors between it and the plant below
  face(tower,M.dark,[[-9.05,41.1,ZW-1.2],[XB,41.1,ZW-1.2],[XB,40.95,tip(41.2)-D],[-9.05,40.95,tip(41.2)-D]]);
  {const w=wall([-9.05,ZW-.6],[XB,ZW-.6]);w.pane(tower,M.south,0,w.L,37.3,41.1);w.pane(tower,M.spand,0,w.L,36.4,37.3,.02);w.bar(tower,M.rail,0,w.L,36.9,37,0,.2,false);w.pane(tower,M.brown,0,w.L,32.9,36.4,.05);
    for(const x of [-9.05,XB])block(tower,M.spand,x-.05,x+.05,14,41.2,ZW-.7,ZW);}
  for(const w of [wall([-9.4,18.75],[28.5,18.75]),wall([28.5,18.75],[28.5,12.6]),wall([-9.4,12.6],[-9.4,18.75])])louvres(tower,w,0,w.L,23.8,33,0);block(tower,M.white,-9.5,28.6,33,33.12,12.6,18.85);block(tower,M.white,-9.5,28.6,23.6,23.8,12.9,18.85);
  block(tower,M.plain,-9.2,28.3,14,23.6,12.8,18.3,"u");

  const sheetGlass=std("#a4b5a3",.6);
  // ---- the slot: dark glass at its head, a louvred floor, slabs, the green sheet with the building's name at its foot
  {const w=wall([16.2,-4.4],[4.25,-4.4]),L=w.L;
    w.pane(tower,M.deep,0,L,122.4,138.4);w.pane(tower,M.grille,0,L,NL[0]+.4,122.4);
    for(const y of [127.4,132.9])w.bar(tower,M.dark,0,L,y,y+.35,0,.2,false);
    NL.forEach((s,i)=>{const n=NL[i+1]??23;if(i===NL.length-1){w.pane(tower,M.blindN,0,L,23,s+.4);return;}
      for(const [a,b,m] of [[0,2.9,M.blindN],[2.9,6.6,M.core],[6.6,L,M.blindN]])w.pane(tower,m,a,b,n+.4,s+.4);
      if(!far)w.bar(tower,M.rail,0,L,n+1.3,n+1.38,0,.06,false);});
    for(const s of NL)block(tower,M.white,4.25,16.2,s+.4,s+.75,zf(MID)-.55,-4.4,"we");
    block(tower,M.white,4.25,16.2,122.3,122.55,zf(MID)-.2,-4.4,"we");
    w.pane(tower,M.blindN,0,L,11,23);for(const y of [15.2,18.6])block(tower,M.white,4.25,16.2,y,y+.35,zf(MID)-.55,-4.4,"we");
    // a free sheet of green glass on the western half, a little behind the jambs (measured in 01.jpg)
    const g=wall([10.8,-7.5],[4.3,-7.5]);g.pane(podium,sheetGlass,0,g.L,11.15,24);wall([4.3,-7.52],[10.8,-7.52]).pane(podium,sheetGlass,0,g.L,11.15,24);block(podium,M.edge,10.78,10.84,11.15,24,-7.56,-7.46);}

  // ---- the crown: the photovoltaic sail in two sheets, an open track between them, its white frame behind
  {
    const w=wall([-9.4,0],[28.4,0],tip),a=17.95,b=19.85,Y0=134.7,Y1=155.2,rows=13,h=(Y1-Y0)/rows;
    w.pane(crown,M.side,0,w.L,132.9,Y0,-.25);
    for(const [p,q] of [[0,a],[b,w.L]])for(let i=0;i<rows;i++){
      const y=Y0+i*h;
      w.pane(crown,M.pv,p,q,y+.06,y+h-.12,0);w.bar(crown,M.dark,p,q,y+h-.14,y+h+.06,-.16,.05,false);
      face(crown,M.sheetback,[w.at(q,y+.3,-.18),w.at(p,y+.3,-.18),w.at(p,y+h,-.18),w.at(q,y+h,-.18)]);
    }
    for(const t of [a,b,.08,w.L-.08])for(let i=0;i<rows;i++)w.bar(crown,M.rail,t-.08,t+.08,Y0+i*h,Y0+(i+1)*h,-.3,.1,true,i===rows-1);
    for(let i=0;i<=rows;i++)w.bar(crown,M.white,a,b,Y0+i*h-.12,Y0+i*h+.05,-.5,-.25,false);
    // posts and rails of the back
    const posts=[0,2.6,7.5,12.6,a-.4,b+.4,25.2,30.3,35.2,w.L];
    for(const t of posts)for(const [y0,y1] of [[133,139],[139,145],[145,150.5],[150.5,155]])w.bar(crown,M.white,t-.13,t+.13,y0,y1,-.75,-.45,true,false);
    for(let i=0;i<=rows;i+=far?3:1)w.bar(crown,M.white,0,w.L,Y0+i*h-.1,Y0+i*h+.04,-.6,-.45,false);
    for(const [t0,t1] of [[7.5,2.2],[7.5,12.8],[30.3,25],[30.3,35.4]])rod(crown,M.white,w.at(t0,154,-.9),[w.at(t1,147,0)[0],146.5,-1.2],.11);
    // plant behind it, in a louvred box whose front leans with the sail
    const f=y=>tip(y)-1.6,X0=-5,X1=24.8,B=-2.4,Yt=147.5,Yb=132.6;
    face(crown,M.mesh,[[X1,Yb,B],[X0,Yb,B],[X0,Yt,B],[X1,Yt,B]]);
    for(const [x,s] of [[X0,-1],[X1,1]]){const q=[[x,Yb,f(Yb)],[x,Yb,B],[x,Yt,B],[x,Yt,f(Yt)]];face(crown,M.mesh,s>0?q:q.reverse());}
    face(crown,M.deck,[[X0,Yt,f(Yt)],[X1,Yt,f(Yt)],[X1,Yt,B],[X0,Yt,B]]);face(crown,M.dark,[[X0,Yb,f(Yb)],[X1,Yb,f(Yb)],[X1,Yt,f(Yt)],[X0,Yt,f(Yt)]]);
    face(crown,M.deck,[[-9.05,132.8,tip(132.9)-D],[XB,132.8,tip(132.9)-D],[XB,132.8,-3.1],[-9.05,132.8,-3.1]]);
    // mast and its struts (east wing only)
    const mx=29.6,mz=1.85,n=far?6:14;for(const [y0,y1,r0,r1] of [[117,137,.42,.4],[137,149.5,.33,.3],[149.5,157,.2,.16],[157,163.4,.08,.04]])rod(crown,M.white,[mx,y0,mz],[mx-.02,y1,mz],r0,r1,n);
    for(const y of [139.5,144.2]){const p=w.at(w.L,y,-.6);rod(crown,M.white,p,[mx,y+.4,mz],.09);rod(crown,M.white,[p[0],y+2.2,w.at(0,y+2.2,-.6)[2]],[mx,y+.4,mz],.05);}
    // window-cleaning crane parked along the crest
    block(crown,M.dark,13.2,14.1,147.5,157.2,-1.2,-.3,"u");rod(crown,M.dark,[20.5,158.4,-.6],[2,157.5,1.2],.42,.34);rod(crown,M.dark,[2,157.5,1.2],[-4,157.2,1.8],.24,.2);block(crown,M.dark,20,21.3,157.2,159.2,-1.3,.2);
  }
  // glazed lift-lobby box on the wing roofs
  for(const m of [false,true]){mir=m;const w=[wall([XB,3.7],[32.4,3.7]),wall([32.4,3.7],[32.4,-3.1])];
    for(const v of w){v.pane(roof,M.side,0,v.L,113.2,116.9);v.pane(roof,M.spand,0,v.L,109,113,-.6);v.bar(roof,M.dark,0,v.L+.05,113,113.2,-.6,.12);v.bar(roof,M.rail,0,v.L+.05,115.5,115.56,0,.04,false);v.bar(roof,M.dark,0,v.L+.05,116.85,117,-.3,.1);}
    face(roof,M.deck,[[XB,116.95,3.7],[32.4,116.95,3.7],[32.4,116.95,-3.1],[XB,116.95,-3.1]]);face(roof,M.dark,[[32.4,113,3.7],[33.9,113,3.7],[32.4,113,6.2]].reverse());face(roof,M.dark,[[32.4,113.05,3.7],[33.9,113.05,3.7],[32.4,113.05,6.2]]);
  }mir=false;

  // ---- podium
  const POD=14.7,RIB=[12.1,13.6],LOU=[10.9,12.1];
  const P={C:[-38.98,-3.84],D:[-35.96,-7.65],S0:[-37.45,19.87]};
  const canton=wall(P.C,[-37.51,18.95]),chamfer=wall(P.D,P.C),W1=wall([4.2,-7.9],P.D),W2=wall([34.2,-7.95],[16.2,-7.92]),NE=wall([34.2,-5.2],[34.2,-7.95]);
  // t0, t1: tangent of half the angle at each end, so that the eaves of two walls meet
  function crest(w,a=0,b=w.L,t0=0,t1=0){
    const A=d=>a-d*t0,B=d=>b+d*t1;
    w.pane(podium,M.louvre,A(-.08),B(-.08),...LOU,-.08);w.pane(podium,M.ribbon,A(-.12),B(-.12),...RIB,-.12);w.bar(podium,M.edge,A(.04),B(.04),LOU[1]-.05,LOU[1]+.05,-.12,.04,false);w.bar(podium,M.rail,A(.04),B(.04),LOU[0]-.06,LOU[0]+.04,-.12,.04,false);
    // the long eaves: dark, sloping up and out
    const row=(y,d)=>[w.at(A(d),y,d),w.at(B(d),y,d)],[p0,p1]=row(13.5,-.15),[q0,q1]=row(14.45,1.05),[r0,r1]=row(14.62,1.05),[s0,s1]=row(POD-.1,-1.2);
    face(podium,M.canopy,[p0,p1,q1,q0]);face(podium,M.canopy,[q0,q1,r1,r0]);face(podium,M.canopy,[r0,r1,s1,s0]);
    if(!t0)face(podium,M.white,[p0,q0,r0,s0]);if(!t1)face(podium,M.white,[q1,p1,s1,r1]);
  }
  const TC=.384,TD=.483;crest(canton,0,canton.L,TC,0);crest(chamfer,0,chamfer.L,TD,TC);crest(W1,0,W1.L,0,TD);crest(W2,1.6,W2.L);
  NE.pane(podium,M.louvre,0,NE.L,...LOU,-.02);NE.pane(podium,M.ribbon,0,NE.L,LOU[1],13.6,-.02);block(podium,M.white,32.6,34.3,13.6,14.35,-7.95,-5.3);
  // shop fronts, from the east: Zegna, Tiffany, Cartier, Dior and its black neighbour, the car park. Flat ones for the map only.
  const TI=wall([16.2,-7.92],[-6,-7.88]),CA=wall([-6,-7.88],[-25.5,-7.8]),DI=wall([-25.5,-7.8],P.D),PARK=[15.2,20.9];
  if(far){
    W2.pane(shops,M.zegna,0,W2.L,0,LOU[0]);NE.pane(shops,M.zegna,0,NE.L,0,LOU[0]);
    TI.pane(shops,M.tiffany,0,TI.L,0,11.1);CA.pane(shops,M.cartier,0,CA.L,3.9,LOU[0]);CA.pane(shops,M.marble,0,CA.L,0,3.9);
    for(const t of [1.6,4.2,8.6,13.4,17.8])TI.bar(shops,M.black,t,t+1.5,.1,t===8.6?3.4:6.9,0,.06,false);
    for(const t of [2.2,6,9.9,14.2])CA.bar(shops,M.black,t,t+2.6,.2,3.1,0,.06,false);
    for(const [w,L] of [[DI,DI.L],[chamfer,chamfer.L],[canton,7.1]]){w.pane(shops,M.dior,0,L,.35,LOU[0]);w.pane(shops,M.black,0,L,0,.35);}
    DI.bar(shops,M.black,1.5,DI.L-.6,.5,3.2,0,.06,false);chamfer.bar(shops,M.black,.7,4,.3,3.2,0,.06,false);canton.bar(shops,M.black,4.9,7,.4,3.2,0,.06,false);
    canton.pane(shops,M.black,7.1,PARK[0],0,LOU[0]);canton.pane(shops,M.plain,PARK[0],PARK[1],4.2,LOU[0]);canton.pane(shops,M.dark,PARK[0],PARK[1],0,4.2);canton.pane(shops,M.plain,PARK[1],canton.L,0,LOU[0]);
    TI.pane(shops,M.white,7.4,15.6,9.95,10.8,.14);TI.bar(shops,M.tif,7.65,12.25,3.4,7,0,.1,false);TI.pane(shops,std("#22b9c6",.4,0,{emissive:"#12b4c4",emissiveIntensity:.4}),7.95,11.95,4.5,6.9,.2);
    for(const w of [W2,NE])for(let y=3.7;y<LOU[0]-.3;y+=.62)w.bar(shops,M.pinstripe,.1,Math.min(16.9,w.L-.1),y,y+.16,0,.08,false);for(const w of [W2])w.pane(shops,M.white,12.6,16.2,10.05,10.6,.4);
  }
  // back walls towards 1881
  const back=[wall([-37.51,18.95],P.S0),wall(P.S0,[-4.05,21.02]),wall([-4.05,21.02],[-3.83,18.77]),wall([-3.83,18.77],[43.5,19.35])];
  for(const w of back)w.pane(podium,M.plain,0,w.L,0,POD);
  wall([43.5,19.37],[43.5,19.18]).pane(podium,M.plain,0,.19,0,POD);
  flat(podium,M.deck,[P.C,P.D,[34.2,-7.95],[34.2,-.45],[41.13,-.45],[42.71,12.62],[43.5,19.35],[-3.83,18.77],[-4.05,21.02],P.S0,[-37.51,18.95]],13.9);
  // ---- the sign tower over the entrance, and the glass box to Kowloon Park Drive
  const SX=36.4,SZ=[-.45,-5.6],ZT=[wall([SX,-.45],[SX,-2.85]),wall([SX,-2.85],[SX,SZ[1]]),wall([SX,SZ[1]],[31.5,SZ[1]])];
  ZT[0].pane(podium,M.ribbon,0,2.4,3.4,17.6);for(const w of ZT.slice(1))w.pane(podium,M.zegna,0,w.L,3.4,17.6);
  block(podium,M.dark,31.5,36.42,17.5,17.65,SZ[1],-.45);wall([31.5,-.45],[SX,-.45]).pane(podium,M.grey,0,4.9,13.6,17.6);wall([31.5,SZ[1]],[31.5,-.45]).pane(podium,M.grey,0,5.1,13.6,17.6);
  for(const [x,z] of [[SX,-.45],[SX,-2.85],[SX,SZ[1]]])block(podium,M.edge,x-.05,x+.05,3.4,17.6,z-.05,z+.05,"tu");
  block(podium,M.black,33.6,38.2,2.45,3.55,-7.9,-.9);                      // the block over the passage, its underside lower down
  const GB=wall([42.45,10.5],[41.13,-.45]),GN=wall([41.13,-.45],[SX,-.45]),RP=wall([42.62,11.9],[42.45,10.5]),BB=wall([43.5,19.2],[42.7,12.1]);
  if(far){for(const w of [GB,GN])w.pane(podium,M.hall,0,w.L,3.2,12.3);for(const w of ZT.slice(1))for(let y=3.9;y<17.3;y+=.62)w.bar(podium,M.pinstripe,.1,w.L-.1,y,y+.16,0,.08,false);
    // the ground floor behind its line: doors, the way in, the shop at the corner
    GB.pane(podium,M.hall,0,GB.L,0,2.6,-.5);for(const w of [wall([41.3,10.51],[42.6,10.51]),wall([42.6,10.49],[41.3,10.49])])w.pane(podium,M.grille,0,1.3,0,3.2);wall([41.1,-.6],[33.4,-.6]).pane(podium,M.hall,0,7.7,0,3.2);wall([33.4,-.6],[33.4,-7.7]).pane(podium,M.hall,0,7.1,0,2.6);
  }
  for(const w of [GB,GN]){w.pane(podium,M.frame,-.02,w.L+.02,12.3,13.6,.1);w.bar(podium,M.edge,0,w.L,2.55,3.2,-.3,.05,false);}
  GB.bar(podium,M.frame,0,.3,2.55,12.3,-.1,.12);RP.pane(podium,M.grille,0,RP.L,0,12.3,.02);{const e=wall([42.72,12.12],[42.62,11.88]);e.pane(podium,M.frame,0,e.L,0,13.6,.01);}RP.pane(podium,M.frame,0,RP.L,12.3,13.6,.1);RP.bar(podium,M.frame,-.06,0,0,13.6,-.2,.12);
  {const o=[[43.75,12.05],[43.5,10.3],[42.15,-1.6],[36.45,-1.5]],q=[[42.6,12.05],[42.4,10.5],[41.1,-.45],[36.45,-.45]],r=[[37,12.05],[37,10.5],[37,3],[36.45,3]];
    for(let k=0;k<3;k++){const v=(a,y)=>[a[0],y,a[1]];
      face(podium,M.canopy,[v(q[k],13.6),v(q[k+1],13.6),v(o[k+1],14.5),v(o[k],14.5)]);face(podium,M.canopy,[v(o[k],14.5),v(o[k+1],14.5),v(o[k+1],14.68),v(o[k],14.68)]);face(podium,M.canopy,[v(o[k],14.68),v(o[k+1],14.68),v(r[k+1],14.7),v(r[k],14.7)]);}
    face(podium,M.canopy,[[37,13.6,12.05],[42.6,13.6,12.05],[43.75,14.5,12.05],[43.75,14.68,12.05],[37,14.7,12.05]]);}
  // the hoarding beside it carries a picture that changes: ours has no words. Behind and above it, ribbed metal.
  BB.pane(podium,M.plain,0,BB.L,0,1.5);block(podium,M.grille,37.5,42.9,13.6,16.9,12.4,19.1,"u");BB.bar(podium,M.edge,0,BB.L,1.4,14.1,-.1,.18);
  {const pic=hk.canvas(256,512,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,"#5f8fb8");g.addColorStop(.55,"#b7c3c4");g.addColorStop(1,"#c98f55");c.fillStyle=g;c.fillRect(0,0,w,h);
      for(let i=0;i<7;i++){c.fillStyle=["#d8a25f88","#e8d9b888","#47698a66"][i%3];c.beginPath();c.moveTo(0,h*(.5+i*.07));c.bezierCurveTo(w*.3,h*(.38+i*.08),w*.6,h*(.7+i*.05),w,h*(.48+i*.08));c.lineTo(w,h);c.lineTo(0,h);c.fill();}});
    const m=new T.Mesh(new T.PlaneGeometry(BB.L-.3,12.4),std("#fff",.6,0,{map:pic}));m.position.set(...BB.at(BB.L/2,7.75,.21));m.rotation.y=BB.turn;m.name="one-peking_hoarding";podium.add(m);}
  // lettering: dark blue-green glass with the building's name (01.jpg, 2022), and the sheet in the north slot
  const sheet=(g,w,t0,t1,y0,y1,d,W,H,paint,more={})=>{const map=hk.canvas(W,H,paint),m=new T.Mesh(new T.PlaneGeometry(t1-t0,y1-y0),std("#fff",.5,0,{map,transparent:true,depthWrite:false,alphaTest:.04,...more}));if(more.emissive)m.material.emissiveMap=map;m.position.set(...w.at((t0+t1)/2,(y0+y1)/2,d));m.rotation.y=w.turn;m.userData.sign=true;g.add(m);return m;};
  const hei='"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif',thin='"Helvetica Neue","Avenir Next",Arial,sans-serif',serif='"Bodoni 72","Didot","Playfair Display","Times New Roman",serif',old='"Baskerville","Libre Baskerville","Times New Roman",serif';
  // the upright name: Chinese one below the other, the English turned to read downwards
  const upright=(c,x,y,size,ink,blue)=>{c.textAlign="center";c.textBaseline="middle";c.fillStyle=ink;c.font=`400 ${size}px ${hei}`;[..."北京道一號"].forEach((t,i)=>{c.fillText(t,x,y+(i<3?i:i===3?2.78:3.55)*size*1.1);});
    c.save();c.translate(x-size*.02,y+size*4.75);c.rotate(Math.PI/2);c.textAlign="left";c.font=`300 ${size*1.18}px ${thin}`;c.fillStyle=blue;c.fillText("one",0,0);const l=c.measureText("one").width;c.fillStyle=ink;c.fillText("peking",l,0);c.restore();};
  const one=(c,x,y,h,ink)=>{c.fillStyle=ink;const t=h*.085;c.fillRect(x,y,t,h);c.beginPath();c.moveTo(x+t,y);c.lineTo(x+t*.2,y);c.quadraticCurveTo(x-t*.2,y+h*.13,x-h*.2,y+h*.16);c.lineTo(x-h*.2,y+h*.235);c.lineTo(x+t,y+h*.235);c.fill();};
  sheet(podium,ZT[0],.05,2.35,6.7,17.4,.03,256,1191,(c,w,h)=>{one(c,w*.46,h*.035,h*.31,"#eef1f0");upright(c,w*.76,h*.255,w*.29,"#eef1f0","#5f9fd2");},{emissive:"#ffffff",emissiveIntensity:.25});
  sheet(podium,wall([10.8,-7.5],[4.3,-7.5]),1.6,5.6,13.4,23.7,.05,512,1318,(c,w,h)=>{one(c,w*.36,h*.02,h*.36,"#23302f");upright(c,w*.7,h*.3,w*.172,"#23302f","#23302f");});
  const word=(g,w,text,t0,t1,y0,y1,d,ink,font,weight,more={})=>sheet(g,w,t0,t1,y0,y1,d,1024,Math.round(1024*(y1-y0)/(t1-t0)),(c,W,H)=>{c.font=`${weight} ${Math.round(H*1.3)}px ${font}`;c.textAlign="left";c.textBaseline="alphabetic";c.fillStyle=ink;const m=c.measureText(text),u=m.actualBoundingBoxAscent,v=m.actualBoundingBoxDescent,l=m.actualBoundingBoxLeft,W0=l+m.actualBoundingBoxRight;c.setTransform((W-8)/W0,0,0,(H-6)/(u+v),4,3);c.fillText(text,l,u);},more);
  const caps=(g,w,t0,t1,y0,y1,d,ink,more={})=>sheet(g,w,t0,t1,y0,y1,d,1024,Math.round(1024*(y1-y0)/(t1-t0)),(c,W,H)=>{const S=100,f=k=>{c.font=`500 ${S*k}px ${old}`;},run=[["T",1.3],["IFFANY",1],["\u2009&\u2009",1.12],["C",1.3],["O.",1]];let l=0;for(const [t,k] of run){f(k);l+=c.measureText(t).width+4;}
    f(1.3);const m=c.measureText("C"),u=m.actualBoundingBoxAscent,v=m.actualBoundingBoxDescent;c.setTransform((W-8)/l,0,0,(H-6)/(u+v),4,3);c.fillStyle=ink;c.textAlign="left";c.textBaseline="alphabetic";let x=0;for(const [t,k] of run){f(k);c.fillText(t,x,u);x+=c.measureText(t).width+4;}},more);
  const glow={emissive:"#fff1e2",emissiveIntensity:.55},FA=wall([38.2,-.9],[38.2,-7.9]);
  word(shops,FA,"ZEGNA",2,5.2,2.6,3.34,.1,"#fff3ea",serif,700,glow);word(shops,ZT[2],"ZEGNA",.5,2.3,16.2,16.75,.12,"#f6f2ec",serif,700,glow);word(shops,ZT[2],"ZEGNA",.4,1.9,8.7,9.15,.12,"#f6f2ec",serif,700,glow);
  W2.bar(shops,M.dark,12.2,16.6,9.75,10.88,-.1,.36);word(shops,W2,"ZEGNA",12.7,16.1,9.98,10.65,.42,"#f6f2ec",serif,700,glow);
  if(!far)caps(shops,TI,7.46,15.66,9.9,10.75,.05,"#5d5a53");caps(shops,TI,7.4,15.6,9.95,10.8,.16,"#e4e1d8");
  word(shops,DI,"Dior",3.4,5.5,3.75,4.75,.12,"#1c1d1e",old,500);word(shops,chamfer,"Dior",.75,3.45,8.2,9.6,.12,"#1c1d1e",old,500);word(shops,canton,"Dior",2.05,4.95,8.3,9.55,.12,"#1c1d1e",old,500);
  word(shops,chamfer,"Dior",1.75,2.95,3.4,3.9,.12,"#1c1d1e",old,500);word(shops,canton,"Dior",5.3,6.45,3.42,3.88,.12,"#1c1d1e",old,500);word(shops,canton,"Dior",7.6,11.2,8.2,9.6,.12,"#f4f3ef",old,500,glow);

  if(!far&&window.OnePekingClose)window.OnePekingClose({T,hk,clad,M,std,face,block,wall,flat,rod,root,groups:{tower,crown,podium,shops,roof,ground},mirror:v=>{mir=v;},rooms,sheet,word,caps,upright,fonts:{hei,thin,serif,old},W:{canton,chamfer,W1,W2,NE,TI,CA,DI,GB,GN,FA,ZT,BB,RP},P,LOU,RIB,PARK,SX,SZ,K:{WL,BL,NL,tip,zf,D,ZW,XB,XE,EP,SP,NP,WP,MID}});

  // ---- build the gathered polygons
  for(const {parent,material,p,uv} of sheets.values()){
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
    const m=new T.Mesh(g,material);m.castShadow=m.receiveShadow=true;m.name=parent.name+"_"+(Object.keys(M).find(k=>M[k]===material)??"part");parent.add(m);
  }
  root.userData.detailViews={
    harbour:{target:[9.5,82,10],theta:.12,phi:1.5,distance:260,fieldOfView:38},
    corner:{target:[14,62,0],theta:1.78,phi:1.83,distance:95,fieldOfView:78},
    north:{target:[9.5,80,-8],theta:3.1,phi:1.45,distance:210,fieldOfView:42},
    crown:{target:[10,138,4],theta:.65,phi:1.35,distance:75,fieldOfView:50},
    entrance:{target:[36,7,-2],theta:1.75,phi:1.6,distance:26,fieldOfView:60},
    peking:{target:[-6,6,-8],theta:2.75,phi:1.62,distance:26,fieldOfView:75},
    dior:{target:[-37,6,-3],theta:-2.2,phi:1.62,distance:22,fieldOfView:70},
    roof:{target:[4,60,4],theta:-.7,phi:.75,distance:190,fieldOfView:45}
  };
  rooms?.finish(root);hk.finish();
  if(!far&&window.OnePekingAge)window.OnePekingAge(root,hk,M);
  return root;
};
