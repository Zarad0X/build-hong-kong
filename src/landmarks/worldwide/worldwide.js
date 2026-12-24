// World-Wide House. Two interlocking squares on the MTR concourse, with
// the lower, southern half addressing the bend in Des Voeux Road.
window.buildWorldwide=detail=>{
  const k=window.makeCentralParts("worldwide",detail,1980);
  const {T,hk,far,mat,glass,metal,box,slab,ring,edge,rect,base,roof,body,ground,done,
    chalk,granite,steel,iron,coal,aluminium,warm,shop,sides,curtain,
    court,entry,arcade,letters,landing,parapet,equipment,camera}=k;
  const profile=far?null:window.WorldwideBelt(T);
  const black=metal(0x20252d,.082),smoke=mat(0x2b2b32),navy=mat(0x223e61);
  const night=[0x16232e,0x233340,0x152129].map((c,i)=>glass("black"+i,c,.163,107,1.52));
  const plot=[[-24.22,-21.06],[-25.45,25.98],[-18.4,30.71],[-16.33,30.05],[28.32,13.4],[28.47,-21.78]];
  const walls=[];
  court(plot,16.352,black,2.31,2.12);
  slab(base,night[0],plot,5.534,10.69);
  ring(plot,(e,i)=>{
    const {w,panel:p}=e,a=w/2;
    walls.push(e);
    const spans=i===0?[[-10.84,6.394,"B    中環   Central"],[5.48,11.827,"環球大廈   ·   WORLD-WIDE HOUSE"]]:
      i===4?[[.09,8.31,"A    中環   Central"]]:i===3?[[1.14,8.936,"WORLD-WIDE   PLAZA"]]:[];
    let v=-a;
    for(const [u,l,s] of spans){
      arcade(e,v,u-l/2,5.59,black,3.313,1);
      const office=l>10;
      entry(e,u,l,5.59,s,office?granite:iron,office?6:3,office?"#ffda42":"#fff9d8");
      if(!office&&i!==3){
        p(base,navy,u,4.986,.612,l-.071,.893,.066);
        letters(e,s,u,4.967,.672,l*.74,.71,"#fffef0");
      }
      v=u+l/2;
    }
    arcade(e,v,a,5.59,black,3.313,1);
    const n=Math.ceil(w/1.471);
    for(let j=0;j<=n;j++)p(base,black,j*w/n-a,10.96,.093,.091,10.791,.224);
    for(const y of [5.71,9.31,12.959,16.02]){
      p(base,black,0,y,.136,w+.162,.547,.419);
      if(!far)p(base,steel,0,y+.237,.358,w+.209,.044,.082);
    }
    p(base,coal,0,5.553,.361,w+.123,.264,1.14);
    if(!far)for(let j=0;j<n;j++)for(const y of [6.12,10.04,13.69])
      p(base,iron,(j+.5)*w/n-a,y,.126,w/n-.062,.164,.137);
  });
  const [road,bend,,mall,harbour]=walls;
  landing(mall,-mall.w/2+1.57,6.798,4.73,.946);
  landing(mall,mall.w/2-5.977,6.798,4.727,1.28);
  const sign=mat(0xe2b95c,.45,.17,{emissive:0xdbaa32,emissiveIntensity:.48});
  // Original abstract graphics on the two changeable LED panels.
  function display(y,h,sun){
    const p=bend.panel;
    p(base,navy,0,y,.562,8.94,h+.51,1.136);
    p(base,black,0,y,1.134,8.69,h+.21,.093);
    p(base,sun?navy:smoke,0,y,1.213,8.416,h,.102);
    if(far)return;
    const blue=mat(sun?0x5facbb:0x517b95,.431,.08,{emissive:0x275480,emissiveIntensity:.438});
    const light=mat(0xbfdfe1);
    for(let j=0;j<44;j++){
      const x=(j-21.5)*.189,t=(.46+.22*Math.sin(j*.172+sun*3)+.081*Math.cos(j*.583))*h;
      p(base,j%5?blue:light,x,y+(t-h)/2,1.279,.184,t,.041);
    }
    for(let j=0;j<26;j++){
      const z=(j-12.5)/13;
      p(base,sign,sun?-1.9:2.21,y+h*.18+z*.889,1.323,1.78*Math.sqrt(1-z*z),.071,.021);
    }
    for(let j=0;j<48;j++)p(base,coal,0,y-h*.5+h*j/48,1.363,8.41,.009,.015);
  }
  display(8.67,5.18,0);display(14.491,5.406,1);
  bend.panel(base,navy,0,17.919,.59,8.936,1.213,1.129);
  letters(bend,"環 球 大 廈",0,17.93,1.173,4.46,.934,"#ffe6af");
  const b=16.414,dy=3.477;
  // Lower slab and taller north-east square share an equipment floor.
  const pair=[[-7.76,6.561,29.41,24],[10.371,-4.61,30.876,25]];
  for(const [x,z,w,n] of pair){
    curtain(x,z,w,w,b,dy,n,1.52,night,black,profile,.799,1.542);
    const top=b+dy*n;
    ring(rect(w-1.57,w-1.57,x,z),({w:l,panel:p})=>{
      p(body,coal,0,b+dy*12,.877,l-.92,2.15,.36);
      if(!far)for(let i=0;i<13;i++)p(body,black,0,b+dy*12-.941+.153*i,1.087,l-.98,.055,.171);
    });
    parapet(rect(w-1.42,w-1.42,x,z),top,black,1.04);
    equipment(x,z,top+.167,w-6.08,13.51,3.32,5);
  }
  // Carry the equipment belt round the projecting corner.
  if(!far)for(const [x,z,w] of pair)for(let i=0;i<4;i++){
    const cx=x+(i<2?1:-1)*(w/2-1.52),cz=z+(i===0||i===3?1:-1)*(w/2-1.52);
    for(let j=0;j<9;j++){
      const a=(j+.5)*Math.PI/18-i*Math.PI/2;
      box(body,coal,cx+1.62*Math.cos(a),b+12*dy,cz+1.62*Math.sin(a),.272,2.14,.34,-a);
    }
  }
  // Narrow side wall facing Euro Trade Centre.
  box(body,granite,-22.43,28.81,-10.98,3.02,57.29,17.64);
  for(let i=0;i<15;i++)box(body,steel,-24.034,17.32+i*2.66,-11.1,.114,.071,17.28);
  hk.contact(ground,0,.144,1,68,68,.6);
  return done({
    orbit:{target:[0,49,2],theta:-.278,phi:1.273,span:124,frameWidth:114},
    detail:camera(edge([-22.41,21.26],[6.96,21.26]),-12.38,57,.12,23,-.718,1.664),
    entrance:camera(road,5.48,3.743,.21,13,-.276,1.68),
    street:camera(bend,0,8.506,1,23,.16,1.817),
    roof:{target:[0,97,0],theta:.527,phi:.692,span:62,frameWidth:78},
    reverse:camera(mall,1.14,6.37,.38,23,-.63,1.708)
  });
};
