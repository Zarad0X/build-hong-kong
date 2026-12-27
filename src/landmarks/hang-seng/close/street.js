// 恒生銀行總行大廈 · close range only: the open ground floor and lobby, the cash machines behind
// the glass screen, and Des Voeux Road with its tram wires, markings, bus stops, news stand and
// traffic. Positions come from photographs of December 2025 and March 2026 and the street map;
// the vehicles are the shared kits and stand for traffic, not for particular vehicles.
window.hangSengRoadKit=({hk,ground})=>{
  const r=window.HK_PROPS.roadside({hk,group:ground,seed:"hang-seng"});
  return {r,asphalt:r.asphalt({along:"x"}),side:r.asphalt({along:"z"}),
    pave:r.bricks({from:[.25,.125,.095],to:[.36,.21,.165],size:[.2,.1]})};
};
window.buildHangSengStreet=C=>{
  const {P,S,kit,ground,base,along,skin,turn,mid,stone,steel,black,white,joint,soffit,greyWall,plate,words,badge,kai,grotesk,din,arc,sweep,clad,detail}=C;
  const {T,hk,root,pi,mat,box,beam,tube,face,slab}=P,{r}=kit,K=S.kerb,F=S.front,floor=S.floor;
  const glow=mat("#fff3d8",.5,0,{emissive:"#ffe9c2",emissiveIntensity:1.1}),red=mat("#b92b2c",.5,.1),
    bronze=mat("#b8b3aa",.3,.55),lobby=mat("#3d362e",.5,.1),shade=mat("#6b5237",.8,0,{emissive:"#5a3d20",emissiveIntensity:.35}),beige=mat("#cdbfa9",.8,0),tread=mat("#3a3a3b",.6,.3),
    clear=mat("#a9c4c2",.12,.1,{transparent:true,opacity:.24,depthWrite:false,side:T.DoubleSide}),
    grey=mat("#8f9394",.5,.35);
  hk.glass("hang-seng_lobby",clear,.18,8,1.6);hk.masonry(lobby,1.2,1.2,0);
  const warm=mat("#ffd9a0",.5,0,{emissive:"#ffb860",emissiveIntensity:1.3});
  const sign=(g,w,h,x,y,z,turn,paint,px=256,lit=0)=>{
    const map=hk.canvas(px,Math.round(px*h/w),paint);map.anisotropy=8;
    const o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map,roughness:.6,...(lit?{emissive:"#ffffff",emissiveMap:map,emissiveIntensity:lit}:{})}));
    o.position.set(x,y,z);o.rotation.y=turn;g.add(o);return o;
  };

  // --- Glass screen: patch fittings at the pane corners, and its horizontal joints ------------
  const bolts=(line,rows)=>along(line,1.5,(x,z,t,nx,nz)=>{
    for(const y of rows){
      box(base,steel,x+nx*.03,y,z+nz*.03,.2,.05,.07,t);
      box(base,steel,x-nx*.1,y,z-nz*.1,.04,.04,.22,t);
    }
  });
  bolts(mid,[8.65,10.15,12,13.8,15.4]);bolts([[13.5,F],...turn],[8.65,10.15,12,13.8,15.4]);
  bolts(skin,[11.35,13.7,15.4]);
  // Leaning struts carry the screen over the Jubilee Street corner.
  along(skin,1.5,(x,z,t,nx,nz)=>beam(base,white,[x-nx*.4,15.4,z-nz*.4],[x-nx*2.9,11.3,z-nz*2.9],.16,.34));

  // --- First-floor gallery (photographed from inside, December 2025) ---------------------------
  const shell=mat("#c4c2bb",.55,.1),panel=mat("#4a4c4c",.5,.2),lime=mat("#dff0b0",.5,0,{emissive:"#c9e88a",emissiveIntensity:.9});
  const cream=mat("#dcdbd6",.5,.1),front=hk.canvas(384,512,(c,w,q)=>{
    c.fillStyle="#8d8b88";c.fillRect(0,0,w,q);
    c.fillStyle="#efefec";c.fillRect(w*.1,q*.05,w*.8,q*.17);c.fillStyle="#3f9a5a";c.fillRect(w*.5,q*.05,w*.4,q*.07);c.fillStyle="#b9463f";c.fillRect(w*.1,q*.14,w*.34,q*.02);
    c.fillStyle="#e8e9ea";c.fillRect(w*.08,q*.25,w*.84,q*.035);
    c.fillStyle="#1d1e20";c.fillRect(w*.07,q*.33,w*.86,q*.42);c.fillStyle="#3b67a8";c.fillRect(w*.13,q*.38,w*.44,q*.3);c.fillStyle="#a8c6e6";c.fillRect(w*.17,q*.42,w*.36,q*.07);c.fillRect(w*.17,q*.53,w*.2,q*.1);
    c.fillStyle="#c9ccce";for(let i=0;i<4;i++)c.fillRect(w*.09,q*(.4+i*.07),w*.025,q*.03);
    c.fillStyle="#55585b";for(let i=0;i<12;i++)c.fillRect(w*(.64+i%3*.085),q*(.4+Math.floor(i/3)*.062),w*.06,q*.042);
    c.fillStyle="#b9bcbf";c.fillRect(w*.1,q*.79,w*.8,q*.07);c.fillStyle="#2b2c2e";c.fillRect(w*.16,q*.815,w*.68,q*.018);
  });
  front.anisotropy=8;
  const face0=new T.MeshStandardMaterial({map:front,roughness:.45,emissive:"#ffffff",emissiveMap:front,emissiveIntensity:.12}),pane0=new T.PlaneGeometry(.6,.8);
  for(let i=0;i<8;i++){
    const x=-7.2+i*1.72,z=F-4.3,y=S.deck;
    box(base,cream,x,y+.36,z,.64,.72,.56);box(base,panel,x,y+.04,z+.285,.6,.06,.02);
    // The head leans back: grey casing with screen, keypad and slots.
    beam(base,shell,[x,y+.7,z+.13],[x,y+1.46,z-.14],.67,.27);
    const o=new T.Mesh(pane0,face0);o.position.set(x,y+1.125,z+.135);o.rotation.x=-.34;base.add(o);
  }
  // Over the machines the green wall carries a row of arcs with what each one does.
  sign(base,17.4,1.9,0,S.deck+1.52,F-4.66,0,(c,w,q)=>{
    c.fillStyle="#2a5547";c.fillRect(0,0,w,q);
    for(let i=0;i<8;i++){
      const x=w*(1.5+i*1.72)/17.4,y=q*.32,r=q*.26,g=c.createLinearGradient(x-r,y+r,x+r,y-r);
      g.addColorStop(0,"rgba(160,205,120,.05)");g.addColorStop(1,"#c3dd62");c.strokeStyle=g;c.lineWidth=q*.035;
      c.beginPath();c.arc(x,y,r,-Math.PI*1.02,Math.PI*.42);c.stroke();
      c.fillStyle="#eef3ec";c.font=`600 ${q*.12}px ${din}`;c.fillText(i<2?"ATM":"FX",x-r*.45,y-q*.02);
      c.font=`${q*.05}px "PingFang TC",sans-serif`;if(i>1)c.fillText("Withdrawal",x-r*.45,y+q*.07);c.fillText(i<2?"自動櫃員機":"外幣提款",x-r*.45,y+q*(i<2?.07:.14));
    }
  },2048,.16);
  box(base,lime,0,S.deck+2.52,F-4.62,17.4,.06,.16);
  for(const z of [F-.95,F-2.45,F-3.95])box(base,glow,0,13.66,z,30,.04,.14);
  box(base,steel,0,S.deck+1.01,F-.95,16.8,.03,.03);
  for(let x=-14.4;x<15;x+=2.4)box(base,joint,x,13.672,F-2.6,.02,.012,4.5);
  face(base,clear,[-8.4,S.deck+.36,F-.95],[8.4,S.deck+.36,F-.95],[8.4,S.deck+1,F-.95],[-8.4,S.deck+1,F-.95]);
  box(base,panel,0,13.67,F-2,30,.03,.09);
  // The far end: a white wall with one wide low opening, and planting outside it.
  box(base,cream,14.4,12.9,F-2.7,.3,1.9,4);box(base,cream,14.4,10.6,F-4.35,.3,2.7,.8);box(base,cream,14.4,S.deck+.25,F-2.7,.3,.5,3.6);
  // White posts carry the grey handrail along the glass.
  for(let x=-8;x<8.4;x+=1.5)box(base,white,x,11.5,F-.7,.09,4.6,.3);
  box(base,grey,0,S.deck+1.05,F-.95,17,.09,.09);box(base,white,0,S.deck+.18,F-.72,17,.36,.34);

  // --- Ground floor ---------------------------------------------------------------------------
  // Three bays of tall glass doors in bronze-coloured frames, set 19 m from the tower's middle.
  const top=S.soffit,dz=19.8,h=top-floor,bays=[-4.05,-1.35,1.35,4.05];
  const sheet=(a,b,y0=floor,y1=top)=>face(base,clear,[a[0],y0,a[1]],[b[0],y0,b[1]],[b[0],y1,b[1]],[a[0],y1,a[1]]);
  for(const x of bays){
    box(base,bronze,x,floor+h/2,dz,.22,h,.34);
    // The leaves stand open at right angles, each with long upright pulls on both faces.
    for(const s of [-1,1])if(Math.abs(x+s)<4){
      const q=x+s*.24,t=5.15-floor,at=[q,floor+t/2];
      for(const e of [.2,1.28])box(base,bronze,at[0],at[1],dz+e,.07,t,.09);
      for(const y of [floor+.09,floor+t-.06])box(base,bronze,q,y,dz+.74,.07,.18,1.1);
      face(base,clear,[q,floor+.15,dz+.24],[q,floor+.15,dz+1.24],[q,floor+t,dz+1.24],[q,floor+t,dz+.24]);
      for(const e of [-1,1])for(const w of [.72,1.08])tube(base,steel,q+e*.11,floor+2.1,dz+w,.034,3.5);
    }
  }
  box(base,bronze,0,top-.28,dz,8.3,.5,.4);
  // The glazing is held in slim channels at floor and ceiling; panes meet edge to edge.
  for(const [x0,x1] of [[-11,-4.05],[4.05,5.6]]){
    for(const y of [floor+.03,top-.05])box(base,bronze,(x0+x1)/2,y,dz,x1-x0,.08,.12);
    for(let x=x0;x<x1-.3;x+=1.74)box(base,steel,x,floor+h/2,dz,.03,h,.03);
  }
  sheet([-11,dz],[-7,dz]);
  // Inside: darker floor and ceiling, a lit slot across the back, closed walls.
  box(base,lobby,0,floor+.012,4.7,14,.024,30);box(base,shade,0,top-.02,4.7,13.8,.04,29.8);
  box(base,shade,0,floor+h/2,-10,14,h,.3);for(const x of [-7.3,7.3])box(base,shade,x,floor+h/2,x<0?1:-1.5,.2,h,x<0?22:17);
  for(const z of [16.5,12,7.5])box(base,warm,0,top-.06,z,11,.05,.32);box(base,warm,0,top-.7,-9.8,12,.22,.08);
  sheet([-7,dz],[-4.05,dz]);sheet([4.05,dz],[5.6,dz]);sheet([-7,dz],[-7,-10]);
  const bend=Array.from({length:9},(_,i)=>{const a=pi/2*(1-i/8);return [5.6+Math.cos(a)*1.4,dz-1.4+Math.sin(a)*1.4]});
  for(let i=1;i<bend.length;i++)sheet(bend[i-1],bend[i]);sheet([7,dz-1.4],[7,-10]);
  for(const y of [floor+.03,top-.05])for(let i=1;i<bend.length;i++)beam(base,steel,[bend[i-1][0],y,bend[i-1][1]],[bend[i][0],y,bend[i][1]],.1,.09);
  for(const [x,z] of [bend[0],bend[8]])box(base,steel,x,floor+h/2,z,.05,h,.05);
  for(let z=-7;z<dz-1.5;z+=2.6)for(const x of [-7,7])box(base,steel,x,floor+h/2,z,.05,h,.1);
  
  // Over the doors a beam and a glass panel with the bank's name; behind it hangs the light:
  // two rings side by side, an eight on its side when seen from below.
  box(base,bronze,0,5.35,dz,8.3,.34,.36);
  plate(.86,.86,-3.3,6.3,dz+.16,false,.1,badge,256);
  plate(2.35,.62,-1.45,6.25,dz+.16,false,.08,words("恒生銀行",kai,"#f2f0ec"),512,"#cfcac2");
  plate(3.5,.46,1.7,6.25,dz+.16,false,.08,words("HANG SENG BANK",'"DIN Alternate","Helvetica Neue",Arial,sans-serif',"#f2f0ec","700"),512,"#cfcac2");
  {
    const rod=mat("#4a3f35",.5,.5),tip=mat("#ffdf8a",.4,0,{emissive:"#ffc94a",emissiveIntensity:1.4});
    for(const s of [-1,1])for(const [rx,rz,n] of [[1.85,1.75,60],[1.3,1.2,42]])for(let i=0;i<n;i++){
      const t=i/n*pi*2,x=s*1.95+Math.cos(t)*rx,z=14.6+Math.sin(t)*rz,l=.55+1.05*(.5+.5*Math.sin(i*2.4+s))*(.6+.4*Math.sin(t+s));
      box(base,rod,x,top-l/2,z,.022,l,.022);box(base,tip,x,top-l-.13,z,.06,.34,.06);
    }
  }
  // Soffit panels, their thin lines of light, and the dark ring where each column meets them.
  const seam=mat("#b3aa9e",.8,0);
  for(let z=21.4;z<31;z+=1.6)box(base,z%3.2<1.5?glow:seam,2.4,top-.012,z,34,.02,.035);
  for(let x=-13.2;x<20;x+=2.4)box(base,seam,x,top-.01,25.6,.025,.018,9.6);
  
  // The index board, on a grey wall behind the round planter. Figures as photographed on 30 June 2025.
  box(base,clad("#8f8478",[1.7,2.2],{joint:.4,sheen:.15}),18.1,floor+h/2,12.1,6.8,h,.3);for(const x of [15.2,20.3])box(base,steel,x,top-.6,12.5,.08,1.4,.08);box(base,black,17.7,4.75,12.36,5.5,3.25,.22);
  sign(base,5.3,3.05,17.7,4.75,12.48,0,(c,w,q)=>{
    c.fillStyle="#12705c";c.fillRect(0,0,w,q);c.fillStyle="#fff";c.textBaseline="middle";
    c.save();c.translate(w*.02,q*.03);c.scale(.36,.36);badge(c,q*.26);c.restore();
    c.font=`600 ${q*.075}px "PingFang TC",sans-serif`;c.fillText("恒生銀行 HANG SENG BANK",w*.09,q*.085);
    const cell=(x,y,zh,en,value,k)=>{
      c.fillRect(x-w*.012,y,w*.004,q*.16);
      c.font=`600 ${q*.066*k}px "PingFang TC",sans-serif`;c.fillText(zh,x,y+q*.04);
      c.font=`${q*.05*k}px Arial,sans-serif`;c.fillText(en,x,y+q*.115,w*.27);
      c.font=`bold ${q*.13*k}px Arial,sans-serif`;c.fillText(value,x,y+q*.27*k);
    };
    cell(w*.04,q*.24,"恒生指數","Hang Seng Index","24,226",1.15);
    cell(w*.4,q*.17,"恒生中國企業指數","Hang Seng China Enterprises Index","8,734",.9);
    cell(w*.4,q*.58,"恒生科技指數","Hang Seng TECH Index","5,346",.9);
  },1024,.3);
  // On the terrace a polished eight on its side, seen through the lounge window.
  {
    const curve=new (class extends T.Curve{getPoint(k,v=new T.Vector3()){const a=k*pi*2;return v.set(2*Math.sin(a),.82*Math.sin(2*a),.32*Math.cos(a))}})();
    const o=new T.Mesh(new T.TubeGeometry(curve,96,.27,12,true),mat("#dfe3e5",.22,.45));o.position.set(0,S.terrace+1.25,25.5);base.add(o);
    box(base,steel,0,S.terrace+.1,25.5,2.6,.2,.9);
  }
  // Escalators inside, and the one beside the stair to the footbridge level.
  function escalator(x,z0,z1,rise,w=1.3){
    const n=Math.round(Math.abs(z1-z0)/.42),a=[x,floor,z0],b=[x,floor+rise,z1];
    beam(base,tread,[x,a[1]-.32,z0],[x,b[1]-.32,z1],w,.5);
    for(let i=0;i<n;i++)box(base,black,x,floor+rise*(i+.5)/n+.02,z0+(z1-z0)*(i+.5)/n,w*.8,.16,.4);
    for(const s of [-1,1]){
      const q=x+s*w/2;
      face(base,clear,[q,a[1],z0],[q,b[1],z1],[q,b[1]+.92,z1],[q,a[1]+.92,z0]);
      beam(base,black,[q,a[1]+.95,z0],[q,b[1]+.95,z1],.08,.07);
      beam(base,steel,[q,a[1]-.08,z0],[q,b[1]-.08,z1],.2,.46);
    }
  }
  for(const x of [-3.3,-1.5,1.5,3.3])escalator(x,8.5,-3,6.3);
  escalator(-16.6,25,14.8,6.4);
  face(base,clear,[-18.9,K,29.1],[-15.6,K,30.2],[-15.6,floor+1,30.2],[-18.9,floor+1,29.1]);beam(base,steel,[-18.9,floor+1.02,29.1],[-15.6,floor+1.02,30.2],.06);
  // Granite stair at the Jubilee Street end.
  for(let i=0;i<30;i++)box(base,stone,-20.95,floor+(i+1)*.15-.15,25-i*.33,1.3,.3,.36);
  for(const x of [-21.5,-20.35])beam(base,black,[x,floor+.95,25.2],[x,floor+5.4,15.3],.05);
  sign(base,1.5,.55,-19.2,3.4,23.52,0,(c,w,q)=>{c.fillStyle="#cdbfa9";c.fillRect(0,0,w,q);c.fillStyle="#5d5348";for(const [i,l] of [.6,.42,.5].entries())c.fillRect(w*.1,q*(.2+i*.24),w*l,q*.08)});
  // Connaught Road side: the dark open passage has a glass wall and a lit fascia.
  box(base,mat("#233a35",.5,.1),0,top-.45,-12.9,12,.9,.12);
  face(base,clear,[-11.3,floor,-12.9],[19.6,floor,-12.9],[19.6,top,-12.9],[-11.3,top,-12.9]);
  for(let x=-11.2;x<20;x+=3.08)box(base,steel,x,floor+h/2,-12.9,.09,h,.12);box(base,steel,4.2,floor+1.05,-12.8,30.8,.07,.07);
  for(const x of [-6,3,12,17])box(base,warm,x,top-.5,-11.6,.9,.05,.1);
  for(let x=-10;x<=10;x+=5)box(base,glow,x,top-.04,-14,1.2,.04,.12);

  // --- Forecourt ------------------------------------------------------------------------------
  // Ramp behind a clipped hedge, handrails, the pot tree and the two-tier round planter.
  const g0=[-15.4,K],g1=[-3.6,floor];
  face(base,stone,[g0[0],g0[1]+.02,30.32],[g0[0],g0[1]+.02,31.5],[g1[0],g1[1],31.5],[g1[0],g1[1],30.32]);
  face(base,stone,[g0[0],0,31.5],[g1[0],0,31.5],[g1[0],g1[1],31.5],[g0[0],g0[1]+.02,31.5]);
  for(const z of [30.36,31.46]){
    beam(base,black,[g0[0],g0[1]+.95,z],[g1[0]+1,g1[1]+.95,z],.055);
    face(base,clear,[g0[0],g0[1]+.05,z],[g1[0],g1[1]+.05,z],[g1[0],g1[1]+.85,z],[g0[0],g0[1]+.85,z]);
    for(let i=0;i<=5;i++){const k=i/5,x=g0[0]+(g1[0]-g0[0])*k,y=g0[1]+(g1[1]-g0[1])*k;box(base,black,x,y+.47,z,.045,.95,.045)}
  }
  box(base,stone,-6.6,.47,32,7.4,.68,.85);
  for(const x of [-2.5,8.2,11.8]){
    const z=30.4;
    beam(base,black,[x,floor+.95,z-.35],[x,K+.9,z+2.3],.055);
    box(base,black,x,floor+.47,z-.3,.05,.95,.05);box(base,black,x,K+.45,z+2.25,.05,.9,.05);
  }
  const lathe=(g,m,pts,x,y,z,n=28)=>{const o=new T.Mesh(new T.LatheGeometry(pts.map(([a,b])=>new T.Vector2(a,b)),n),m);o.position.set(x,y,z);g.add(o)};
  lathe(base,mat("#dedad2",.7,0),[[.02,0],[.42,0],[.6,.25],[.66,.6],[.56,.98],[.48,1],[.46,.86],[.02,.86]],-12.3,floor,25.6);
  lathe(base,beige,[[.02,0],[1.75,0],[1.8,.75],[1.5,.78],[1.5,.74],[1.2,.74],[1.2,1.45],[1,1.48],[1,1.4],[.02,1.4]],16.8,floor,14.4,40);
  const plants=window.HK_PROPS.grove({group:ground,seed:"hang-seng"},detail),spray=hk.rng("hang-seng-hedge"),leafy=mat("#3d5227",.95,0);
  // A clipped hedge of small leaves: a flat-topped core dressed with sprays on its faces.
  function clipped(line,h,w,shade){
    for(let i=1;i<line.length;i++){
      const [a,y,b]=line[i-1],[c,,d]=line[i],l=Math.hypot(c-a,d-b),t=Math.atan2(b-d,c-a),nx=-(d-b)/l,nz=(c-a)/l;
      box(ground,leafy,(a+c)/2,y+h/2,(b+d)/2,l+.1,h-.08,w-.1,t);
      for(let n=Math.round(l*(h*2+w)*15);n>0;n--){
        const k=spray(),e=spray()*(h*2+w),side=e<h?1:e<h*2?-1:0,out=side?side*w/2:(spray()-.5)*w,up=side?(e%h):h;
        const lit=shade*(.72+.4*up/h+.2*spray());
        plants.clip(new T.Vector3(a+(c-a)*k+nx*out,y+up,b+(d-b)*k+nz*out),new T.Vector3(nx*side,side?.15:1,nz*side).normalize(),.34,[.44*lit,.62*lit,.27*lit],spray);
      }
    }
  }
  plants.tree(-12.3,floor+.85,25.6,3.5,{kind:"slender",spread:2.3,thin:.5,tint:[.6,.62,.6],seed:4});
  clipped([[-10.2,.78,32],[-3,.78,32]],.5,.75,.85);
  plants.shrubs([[16,S.deck,F-3.9],[16,S.deck,F-2]],{height:1.1,width:.8,kind:"green",seed:9});
  plants.shrubs([[15.5,floor+.7,13.6],[15.7,floor+.7,15.3],[17.7,floor+.7,15.5],[18.1,floor+.7,13.6]],{height:.5,kind:"dark",seed:6});
  // The terrace hedge: young leaf, taller toward both ends where bamboo and small trees rise over it.
  const hedgeLine=[[-20.3,S.terrace,17],[-20.3,S.terrace,24.5],...Array.from({length:7},(_,i)=>{const a=pi-pi/2*i/6;return [-14.75+Math.cos(a)*5.5,S.terrace,24.5+Math.sin(a)*5.5]}),
    [0,S.terrace,30],[15.2,S.terrace,30],...Array.from({length:7},(_,i)=>{const a=pi/2*(1-i/6);return [15.25+Math.cos(a)*5,S.terrace,25+Math.sin(a)*5]}),[20.2,S.terrace,17]];
  clipped(hedgeLine,.95,.85,.68);
  for(const [x,z,tall] of [[-8,28.6,2.3],[8.5,28.7,2],[13.5,28.4,2.9],[17.4,26.4,2.7]])plants.tree(x,S.terrace,z,tall,{kind:"slender",spread:.8,thin:.6,tint:[1.1,1.05,.75],seed:Math.round(x*7+90)});
  plants.tree(17.9,.14,-20.4,10,{kind:"camphor",spread:6.6,tint:[.55,.6,.55],seed:15});
  plants.shrubs([[15.2,.14,-22.6],[20.8,.14,-22.9]],{height:.6,width:1.1,kind:"dark",seed:16});
  plants.plant("hang-seng");
  // News stand at the kerb with its umbrella. The advertisement on it is left blank.
  {
    const x=-11.8,z=34.9;
    box(ground,black,x,K+1.05,z,2.6,2.1,1.35);box(ground,black,x+.1,K+2.25,z-.05,2.4,.35,1.1);
    beam(ground,grey,[x-1.5,K+2.75,z-.55],[x+1.6,K+2.75,z-.55],.08,.9);
    for(let i=0;i<13;i++)beam(ground,grey,[x-1.45+i*.25,K+2.7,z+.75],[x-1.45+i*.25,K+2.95,z-1],.06,.05);
    box(ground,beige,x+.3,K+1.15,z+.69,.75,.7,.02);
    box(ground,mat("#3c6c9d",.8,0),x+2.6,K+.4,z+.1,1.2,.75,.8);
    const ux=x+2.7,uz=z-.1;tube(ground,steel,ux,K+1.25,uz,.03,2.5);
    const navy=mat("#2e3147",.85,0,{side:T.DoubleSide}),o=new T.Mesh(new T.ConeGeometry(1.45,.55,8,1,true),navy);
    o.position.set(ux,K+2.6,uz);ground.add(o);
    const hem=new T.Mesh(new T.CylinderGeometry(1.45,1.47,.2,8,1,true),mat("#d9d3bd",.85,0,{side:T.DoubleSide}));
    hem.position.set(ux,K+2.24,uz);ground.add(hem);
  }

  // --- Road -----------------------------------------------------------------------------------
  const [a,b]=S.road,[jw,je]=S.jubilee,[vw,ve]=S.victoria,[t0,t1]=S.tracks,yellow={color:"yellow"};
  // Slots beside the rails, wires overhead, and the frames under the footbridges that carry them.
  for(const z of S.tracks){
    for(const s of [-1,1])box(ground,black,0,.052,z+s*(S.gauge/2-.065),124,.004,.045);
    box(ground,black,0,S.wire,z,124,.016,.016);
    for(const x of S.bridges){const s=x<0?-1:1;
      const q=S.deck-1.9+(z-F)*(S.market[1]-S.deck)/(S.market[0]-F);
      for(const e of [-.55,.55])box(ground,black,x+s,(q+S.wire)/2+.1,z+e,.05,q-S.wire-.2,.05);
      box(ground,black,x+s,S.wire+.2,z,.05,.05,1.1);
    }
  }
  // The track bed is poured in lengths, with darker wheel paths beside the rails.
  const crack=mat("#6d6256",.95,0);
  for(let x=-60;x<62;x+=3.05)box(ground,crack,x,.043,(t0+t1)/2,.03,.004,5.4);
  box(ground,crack,0,.043,(t0+t1)/2,124,.004,.03);
  // Kerbside double yellow lines, broken at the side streets.
  for(const [x0,x1] of [[-61,-34],[-20.5,20.5],[34.5,61]])for(const z of [a+.25,a+.5])r.line([[x0,z],[x1,z]],{...yellow,width:.1});
  for(const [x0,x1] of [[-61,-33.5],[-21.5,21.5],[33.5,61]])for(const z of [b-.25,b-.5])r.line([[x0,z],[x1,z]],{...yellow,width:.1});
  const lanes=(x0,x1)=>{
    r.line([[x0,39],[x1,39]],{width:.1,dash:2,gap:4});
    r.line([[x0,t0-1.45],[x1,t0-1.45]],{width:.1,dash:3,gap:3});
    r.line([[x0,t1+1.45],[x1,t1+1.45]],{width:.1,dash:3,gap:3});
  };
  lanes(-61,-41);lanes(-15,13.2);lanes(35.5,61);
  // Yellow-barred crossings on the lines the map records, and white stop lines before them.
  const bars=(x,z0,z1,w=2.6)=>{for(let z=z0;z<z1;z+=1.02)r.line([[x-w/2,z],[x+w/2,z]],{...yellow,width:.42})};
  const barsAcross=(z,x0,x1,w=2.4)=>{for(let x=x0;x<x1;x+=1.02)r.line([[x,z-w/2],[x,z+w/2]],{...yellow,width:.42})};
  bars(17.3,a+.9,b-.4);bars(-19,a+.9,b-.4);bars(-37.8,a+.9,b-.4);
  barsAcross(32,jw+.6,je-.2);barsAcross(31.9,vw+.6,ve-.2);
  for(const [x,z0,z1] of [[13.2,a+.6,t0+1.3],[-15.2,t1-1.3,b-.6],[34.6,t1-1.3,b-.6],[-41.4,a+.6,t0+1.3]])r.line([[x,z0],[x,z1]],{width:.25});
  // Box junctions at Jubilee Street and Queen Victoria Street.
  for(const [x0,x1] of [[jw-1.6,je+2],[vw-3,ve]]){
    const z0=a+.4,z1=b-.4,w=x1-x0,d=z1-z0;
    r.line([[x0,z0],[x1,z0],[x1,z1],[x0,z1],[x0,z0]],{...yellow,width:.16});
    for(const s of [1,-1])for(let k=-w+2.6;k<d;k+=2.6){
      // z = z0 + k + (x - x0), clipped to the box; mirrored for the other diagonal.
      const u0=Math.max(0,-k),u1=Math.min(w,d-k);if(u1-u0<.5)continue;
      const at=u=>[s>0?x0+u:x1-u,z0+k+u];r.line([at(u0),at(u1)],{...yellow,width:.12});
    }
  }
  // BUS STOP lettering, read by drivers heading for Queen Victoria Street.
  const painted=(text,x,z)=>{
    const map=hk.canvas(256,512,(c,w,q)=>{
      c.fillStyle="#d9d8cf";c.textAlign="center";c.textBaseline="middle";c.font='bold 118px Arial,sans-serif';
      c.translate(w/2,q/2);c.scale(.92,4.1);c.fillText(text,0,6);
    });map.anisotropy=8;
    const o=new T.Mesh(new T.PlaneGeometry(2,3.3),new T.MeshStandardMaterial({map,transparent:true,roughness:.9,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));
    o.rotation.set(-pi/2,0,-pi/2,"YXZ");o.rotation.set(-pi/2,0,-pi/2);o.position.set(x,.045,z);ground.add(o);
  };
  for(const x of [-7.4,3.4]){painted("STOP",x,37.5);painted("BUS",x+3.8,37.5)}
  for(const [x,z] of [[-4,40.4],[9.5,52],[25.6,48.5],[-30,39.2]])r.cover(x,z,{size:.7,turn:.1});
  // Signals, guard rails and refuse bins where the photographs show them.
  r.signal(14.9,35.4,-pi/2,{y:K,show:"green",pedestrian:true});
  r.signal(-22.8,34.6,-pi/2,{y:K,show:"red",pedestrian:true});
  r.signal(-21.2,35.3,0,{y:K,show:"red",pedestrian:true});
  r.signal(-32.9,35.2,-pi/2,{y:K,show:"red",pedestrian:true});
  r.signal(33.6,54.4,pi/2,{y:K,show:"green",pedestrian:true});
  r.rail([[12.6,35.6],[15,35.6]],{y:K});r.rail([[-24.4,24],[-24.4,33.4]],{y:K,bars:true});
  r.rail([[-18.4,35.6],[-14,35.6]],{y:K,bars:true});
  r.rail([[-60,35.6],[-40,35.6]],{y:K});r.rail([[36,54],[60,54]],{y:K});
  r.tactile(-19,35.3,{count:5});r.tactile(17.3,35.3,{count:5});
  // The street goes on beyond the model: its edges dissolve into the map instead of stopping.
  for(const [x,side] of [[62,-1],[-62,1]])r.fade([[x,a],[x,b]],{surface:"asphalt",width:9,ends:0,side});
  // Connaught Road lies under the walkways: its near carriageway follows the street map.
  const tar=(tone="#3d3c3a")=>{
    const m=mat(tone,.96,0);
    hk.shader(m,"hang-seng-grit",`
      vec2 g=hkWorld.xz*38.;float calm=smoothstep(.4,1.2,max(fwidth(g.x),fwidth(g.y)));
      outgoingLight*=mix(.84+.32*hkNoise(floor(g)),1.,calm)*(.95+.1*hkNoise(floor(hkWorld.xz*vec2(.09,.3))));
    `);
    return m;
  };
  // On the map the street surface of the district (src/districts) already draws this road.
  const own=detail!=="mapExterior";
  kit.far=tar("#4b4a48");if(own)box(ground,kit.far,1,.01,-43.2,88,.04,37.6);
  const lane=(k,look)=>r.line([[-42,-27.6-k],[-13.4,-27.7-k],[3.5,-28.1-k],[18.7,-28-k],[44,-27.4-k]],look);
  if(own){for(const k of [0,3.4,6.8])lane(k,{dash:2,gap:4,width:.1});for(const k of [10.3,10.55])lane(k,{width:.12});}
  if(own)for(const z of [-24.75,-25])r.line([[-20,z],[12,z]],{...yellow,width:.1});
  // A white hatched island splits the turn into Queen Victoria Street.
  if(own)r.line([[24.4,-24.7],[29.2,-26.2],[28.6,-20.6],[24.4,-24.7]],{width:.16});
  if(own)for(let i=1;i<5;i++)r.line([[24.4+i*.9,-24.7+i*.86],[24.4+i*.95,-24.7-i*.3]],{width:.22});
  r.line([[29,-19.6],[29,-14]],{width:.12,dash:2,gap:2});
  // Lane arrows, read by drivers heading west under the walkways.
  const arrow=(x,z)=>{
    const map=hk.canvas(256,128,(c,w,q)=>{c.fillStyle="#d9d8cf";c.fillRect(w*.3,q*.44,w*.66,q*.12);c.beginPath();c.moveTo(w*.04,q*.5);c.lineTo(w*.34,q*.18);c.lineTo(w*.34,q*.82);c.fill()});
    const o=new T.Mesh(new T.PlaneGeometry(4.4,1.3),new T.MeshStandardMaterial({map,transparent:true,roughness:.9,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}));
    o.rotation.x=-pi/2;o.position.set(x,.045,z);ground.add(o);
  };
  if(own)for(const [x,z] of [[-1,-26.3],[-1,-29.8],[-26,-29.7]])arrow(x,z);
  if(own)r.fade([[-43,-62],[45,-62]],{surface:tar(),width:9,ends:0,side:-1});
  if(own)r.fade([[45,-62],[45,-24.4]],{surface:tar(),width:9,ends:0,side:-1});
  if(own)r.fade([[-43,-24.4],[-43,-62]],{surface:tar(),width:9,ends:0,side:-1});
  const thin={surface:"bricks",width:3,ends:0,y:K-.01,from:[.25,.125,.095],to:[.36,.21,.165],size:[.2,.1]};
  r.fade([[S.victoria[1]+3,-14],[S.victoria[1]+3,33.3]],{...thin,side:-1});r.fade([[S.jubilee[0]-3,-24.5],[S.jubilee[0]-3,32]],{...thin,side:1});
  r.fade([[44,-14],[S.victoria[1]+3,-14]],{...thin,side:-1});
  // The neighbours are not modelled yet: the pavement in front of them fades out.
  r.fade([[-62,32],[-31.6,32]],{surface:"bricks",width:6,ends:3,side:-1,y:K-.01,from:[.25,.125,.095],to:[.36,.21,.165],size:[.2,.1]});
  r.fade([[32.2,33.3],[62,33.3]],{surface:"bricks",width:6,ends:3,side:-1,y:K-.01,from:[.25,.125,.095],to:[.36,.21,.165],size:[.2,.1]});
  r.lamp(23.6,34.2,pi/2,{y:K});
  r.hydrant(18.6,-23.8,{color:"yellow"});r.rail([[25.2,-19.6],[22.6,-22.4],[19.6,-23.9],[13.6,-24]],{y:K,bars:true});
  tube(ground,mat("#1f6b4a",.5,.1),14.6,K+.7,-19.7,.24,1.4);
  r.finish("street");

  // Direction sign on the walkway over Connaught Road, read off a photograph of April 2021.
  sign(base,16,2.6,13.12,8.9,-30,pi/2,(c,w,q)=>{
    c.fillStyle="#2456b8";c.fillRect(0,0,w,q);c.strokeStyle="#eef1f4";c.lineWidth=q*.022;
    const cut=w*.42;c.strokeRect(q*.03,q*.03,cut-q*.05,q*.94);c.strokeRect(cut+q*.02,q*.03,w-cut-q*.05,q*.94);
    c.fillStyle="#eef1f4";c.fillRect(0,q*.64,w,q*.02);
    const line=(t,x,y,size,max)=>{c.font=`600 ${q*size}px "PingFang TC","Helvetica Neue",Arial,sans-serif`;c.fillText(t,x,q*y,max)};
    line("Sheung Wan, Wan Chai(N) & North Point",w*.012,.24,.15,w*.33);line("上環，灣仔(北)及北角",w*.08,.51,.2,w*.25);
    line("Western District & Kowloon(W)",cut+w*.02,.26,.19,w*.42);line("西區及九龍(西)",cut+w*.09,.55,.24,w*.28);
    const tunnel=(x,y,k)=>{c.lineWidth=q*.03;c.beginPath();c.moveTo(x-k,y+k);c.lineTo(x-k,y);c.arc(x,y,k,Math.PI,0);c.lineTo(x+k,y+k);c.stroke();c.lineWidth=q*.022};
    tunnel(w*.375,q*.3,q*.13);c.strokeRect(w*.765,q*.36,w*.062,q*.3);tunnel(w*.792,q*.5,q*.07);line("西",w*.768,.62,.1,w*.02);line("W",w*.811,.62,.1,w*.02);
    const arrow=x=>{c.beginPath();for(const [a,b] of [[-.05,.7],[.05,.7],[.05,.8],[.11,.8],[0,.94],[-.11,.8],[-.05,.8]])c.lineTo(x+a*q,b*q);c.fill()};
    for(const x of [.12,.31,.53,.8])arrow(w*x);
    for(const x of [.58,.85]){c.fillStyle="#f0a429";c.beginPath();for(const [a,b] of [[-.07,.7],[.07,.7],[.075,.84],[0,.95],[-.075,.84]])c.lineTo(w*x+a*q,b*q);c.fill();c.fillStyle="#1d1d1f";line("4",w*x-q*.045,.89,.19,q*.1);c.fillStyle="#eef1f4"}
  },1400);
  box(base,steel,13.05,8.9,-30,.1,2.66,16.06);

  // --- Bus stops: Citybus and KMB poles with the routes read off the March 2026 photograph ----
  const flag=(x,z,w,q,y,rows,turn=pi/2)=>{for(const s of [0,pi])sign(ground,w,q,x+(turn?(s?-.03:.03):0),y,z,turn+s,rows,256)};
  {
    const x=9.2,z=35.4;tube(ground,grey,x,K+1.75,z,.045,3.5);
    box(ground,mat("#2f62a8",.5,.1),x,K+3.05,z,.05,1.3,.62);
    flag(x,z,.56,1.22,K+3.05,(c,w,q)=>{
      c.fillStyle="#f3de2f";c.fillRect(0,0,w,q);c.fillStyle="#23407c";c.textAlign="center";
      c.font="bold 27px Arial,'PingFang TC',sans-serif";c.fillText("恒生銀行總行大廈",w/2,q*.13,w*.94);
      c.font="bold 19px Arial";c.fillText("Hang Seng Bank Headquarters",w/2,q*.19,w*.94);
      for(const [i,n] of ["1","10","18"].entries()){c.fillStyle="#2f62a8";c.fillRect(0,q*(.24+i*.14),w*.36,q*.13);c.fillStyle="#fff";c.font="bold 54px Arial";c.fillText(n,w*.18,q*(.34+i*.14))}
      c.fillStyle="#1d1d1f";c.fillRect(0,q*.67,w,q*.12);c.fillStyle="#f3de2f";c.font="bold 32px Arial";c.fillText("N307 N680 N691",w/2,q*.75,w*.94);
      c.fillStyle="#2f62a8";c.fillRect(0,q*.84,w,q*.16);c.fillStyle="#fff";c.font="bold 50px Arial";c.fillText("5B 11 25",w/2,q*.96,w*.92);
    });
    box(ground,mat("#2f62a8",.5,.1),x,K+1.25,z,.3,1.1,.34);
  }
  {
    const x=7.4,z=35.4;tube(ground,grey,x,K+1.45,z,.045,2.9);
    const disc=new T.Mesh(new T.CylinderGeometry(.34,.34,.05,28),red);disc.rotation.z=pi/2;disc.position.set(x,K+2.75,z);ground.add(disc);
    flag(x,z,.5,.24,K+2.72,(c,w,q)=>{
      c.fillStyle="#17251f";c.fillRect(0,0,w,q);c.fillStyle="#fff";c.textAlign="center";c.font="bold 46px Arial";
      c.fillText("961P 961S",w/2,q*.42,w*.92);c.fillText("N368 N373",w/2,q*.88,w*.92);
    });
    box(ground,red,x,K+1.2,z,.26,1.3,.3);
  }
  // Street plate at the Jubilee Street corner, seen in March 2026.
  tube(ground,grey,-23.4,K+1.2,31.4,.04,2.4);
  for(const s of [0,pi])sign(ground,1.2,.3,-23.4+(s?-.06:.06),K+2.25,31.4,pi/2+s,(c,w,q)=>{
    c.fillStyle="#efeee8";c.fillRect(0,0,w,q);c.fillStyle="#1c1c1c";c.textAlign="center";
    c.fillRect(0,0,w,q);c.fillStyle="#efeee8";c.beginPath();
    for(const [a,b] of [[.03,.5],[.1,.05],[.9,.05],[.97,.5],[.9,.95],[.1,.95]])c.lineTo(w*a,q*b);c.fill();c.fillStyle="#1c1c1c";
    c.font="bold 40px Arial";c.fillText("Jubilee Street",w/2,q*.42,w*.6);c.font="bold 46px 'PingFang TC','Noto Sans TC',sans-serif";c.fillText("租庇利街",w/2,q*.86);
    c.font="bold 26px Arial";c.fillText("19-17",w*.2,q*.82);c.fillText("13-1",w*.8,q*.82);
  },512);

  // --- Traffic --------------------------------------------------------------------------------
  const H=window.HK_PROPS,cars=new T.Group();cars.name="hang-seng_traffic";root.add(cars);
  const put=(o,x,z,back=false,y=.03)=>{o.position.set(x,y,z);if(back)o.rotation.y=pi;cars.add(o)};
  put(H.tram({number:59,to:["筲箕灣","Shau Kei Wan"],wrap:["#e9eef2","#dcc6cb"],wire:S.wire-.05,seed:11},detail),47,t0,false,.052);
  put(H.tram({number:128,to:["石塘咀","Shek Tong Tsui"],wrap:null,wire:S.wire-.05,seed:23},detail),-46,t1,true,.052);
  put(H.bus({livery:"citybus",routeNumber:"10",destination:["北角碼頭","North Point Ferry Pier"],seed:8},detail),54,37.6);
  put(H.bus({livery:"citybus",routeNumber:"948",destination:["青衣","Tsing Yi"],seed:21},detail),49,51.8,true);
  put(H.bus({livery:"kmb",routeNumber:"101X",destination:["堅尼地城","Kennedy Town"],seed:31},detail),0,-33.2,true);
  put(H.taxi({livery:"red",seed:5},detail),-30.5,40.2);
  put(H.taxi({livery:"red",seed:9},detail),6,49.2,true);

  // Opened on its own the model still shows what the two footbridges reach: the glass end of
  // Central Market, in outline. On the map that landmark stands there itself.
  if(!detail){
    const g=new T.Group();g.name="hang-seng_context";root.add(g);
    const frame=mat("#43494c",.45,.3),band=mat("#62686d",.5,.25),glaze=mat("#39423f",.25,.2),pale=mat("#8fa19e",.3,.1),brick=clad("#a78468",[.6,.3],{joint:.3,sheen:.05}),
      cream=clad("#d9cfba",[6,40],{joint:.15,sheen:.05}),dim=mat("#23272a",.4,.2),z=57.35,l=-20,q=18.6,back=z+99,turn=z+11;
    box(g,kit.pave,-.5,K/2,b+53,65,K,106);
    const end=[...arc(q-3,z+3,3,0,-pi/2),...arc(l+3,z+3,3,-pi/2,-pi)],line=[[q,turn],...end,[l,turn]];
    // The glass end: dark panes, a pale band at each floor, a grey parapet.
    sweep(g,glaze,line,[[-.1,0],[-.1,14.6]]);for(const y of [4.6,8.3,12])sweep(g,pale,line,[[-.04,y],[-.04,y+1]]);
    sweep(g,band,line,[[0,14.6],[0,17.4],[-.4,17.6]]);
    along(line,1.9,(x,zz,t)=>box(g,frame,x,7.3,zz,.07,14.6,.14,t));
    for(const y of [3.1,6.9,10.4,13.2])sweep(g,frame,line,[[0,y],[.05,y],[.05,y+.1],[0,y+.1]]);
    // Behind it the long market of 1939: cream bands, strips of black steel windows, thin eaves.
    const map=hk.canvas(512,128,(c,w,h)=>{c.fillStyle="#5d6a69";c.fillRect(0,0,w,h);c.fillStyle="#191b1c";for(let i=0;i<=16;i++)c.fillRect(i*w/16-2,0,i%4?3:7,h);for(let j=0;j<=4;j++)c.fillRect(0,j*h/4-2,w,j%2?3:5)});
    map.wrapS=T.RepeatWrapping;map.repeat.set(1/9,1/2.2);map.wrapT=T.RepeatWrapping;
    const strip=mat("#ffffff",.35,.15,{map}),body=[[l,turn],[l,back-2],[l+2,back],[q-2,back],[q,back-2],[q,turn]];
    sweep(g,dim,body,[[-.5,0],[-.5,4.4]]);
    for(const [y0,y1] of [[4.3,6.9],[9.1,11.3],[13.5,15.2]])sweep(g,cream,body,[[-.4,y0],[0,y0],[0,y1],[-.4,y1]]);
    for(const y of [6.9,11.3])sweep(g,strip,body,[[-.22,y],[-.22,y+2.2]]);
    sweep(g,cream,body,[[0,15.3],[1.5,15.45],[1.5,15.62],[-.4,15.8]]);
    for(const x of [l,q])for(let k=turn+3;k<back;k+=12.4)box(g,cream,x+(x<0?.3:-.3),2.2,k,.7,4.4,3.6);
    slab(g,band,[...line,...body.slice(1,-1)].map(([x,k])=>[x*.99,k]),15.5,.3);slab(g,band,line,17.2,.2);
    // Under the footbridges: brick piers, and between them the dark entrance with the market's name.
    for(const x of S.bridges)box(g,brick,x,3.7,z-.1,3.1,7.4,1.4);
    box(g,dim,0,3.6,z-.12,19.2,7.2,.3);
    sign(g,6,1,0,5,z-.3,pi,(c,w,q)=>{c.fillStyle="#1c1d1f";c.fillRect(0,0,w,q);c.fillStyle="#e8e6df";c.textAlign="center";c.font="600 54px 'Helvetica Neue',Arial";c.fillText("CENTRAL MARKET",w/2,q*.42);c.font="600 50px 'PingFang TC',sans-serif";c.fillText("中環街市",w/2,q*.88)},768);
  }
};
