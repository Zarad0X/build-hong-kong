// Lui Seng Chun, close range: the brick island, kerbs, both carriageways with their markings, signals and signs,
// and Lai Po Building (232 Tong Mi Road) that stands against the back. Kerb lines: AMO plan KM10792; crossings: OSM.
window.luiSengChunStreet=L=>{
  const {kit,m,Y,xz,turn,wall,flat,island,quad,shade}=L,{T,hk,box,tube,beam,slab,ground}=kit,P=q=>q.map(p=>xz(...p));
  const G=.12,HEI='"PingFang TC","Noto Sans CJK TC","Microsoft JhengHei",sans-serif';
  // Everything that leaves the site fades out instead of ending at a cut edge.
  const FADE=`float lsEdge(vec3 p){vec2 w=lsUV(p),r=w-vec2(15.72,-8.2);float a=dot(r,vec2(-.777,-.6295)),b=dot(r,vec2(.6295,-.777));
    float k=1.-smoothstep(29.5,33.5,w.x);
    k*=1.-smoothstep(10.6,12.6,w.y);
    k*=w.y>-4.?smoothstep(-5.,-2.2,w.x):1.-smoothstep(20.5,23.5,a);
    return k*(1.-smoothstep(8.6,11.6,b));}`;

  // ---- Pavement: brick inside a line of granite kerbs. Ends beyond the site fade.
  const ringed=L.outline([...island,island[0],island[1]]),inset=ringed.slice(1,-1).map(q=>[q.p[0]-q.m[0]*.26,q.p[1]-q.m[1]*.26]);
  flat(ground,m.brick,inset,G+.004);
  for(const[key,mt]of[["kerb",m.kerb],["brick",m.brick]]){
    const x=mt.clone();x.transparent=true;x.depthWrite=false;const body=mt.onBeforeCompile,k=mt.customProgramCacheKey();
    x.userData={...mt.userData};x.customProgramCacheKey=()=>k+"-end";
    x.onBeforeCompile=s=>{body(s);s.fragmentShader=FADE.replace(/lsUV/g,"lsUV")&&s.fragmentShader.replace("void main() {",FADE+"\nvoid main() {").replace("#include <opaque_fragment>","diffuseColor.a*=lsEdge(hkPos);\n#include <opaque_fragment>");};
    m[key+"End"]=x;
  }
  flat(ground,m.brickEnd,[[-5.2,-3.7],[-2.0,-3.7],[-2.0,.04],[-5.2,.04]],G+.004);flat(ground,m.kerbEnd,[[-5.2,.04],[-2.0,.04],[-2.0,.30],[-5.2,.30]],G);
  {const w=wall([-5.2,.30],[-2,.30]);w.quad(ground,m.kerbEnd,0,w.w,-.06,G,0);}
  const tail=[[0,-22.1],[-2,-23.7]],d=L.TM,far=q=>[q[0]+d[0]*6,q[1]+d[1]*6];
  flat(ground,m.brickEnd,[[-2,-23.4],[-2,-18.9],far([-2,-18.9]),far([-2,-23.4])],G+.004);{const a=[-2,-23.7],b=far(a);const w=wall(b,a);w.quad(ground,m.kerbEnd,0,w.w,-.06,G,0);flat(ground,m.kerbEnd,[a,b,[b[0],b[1]+.3],[a[0],a[1]+.3]],G);}

  // ---- Carriageways: concrete bays on Lai Chi Kok Road, asphalt on Tong Mi Road; paint is drawn in the shader.
  const road=new T.MeshStandardMaterial({color:0x8b8a86,roughness:.95,transparent:true,depthWrite:false});
  shade(road,"road",`
    vec2 w=lsUV(hkPos);float fw=lsFine(w);vec2 r=w-vec2(11.25,-12.98);
    float along=dot(r,vec2(-.7824,-.6227)),out1=dot(r,vec2(.6227,-.7824));
    bool lck=w.y>-1.1+max(w.x-25.,0.)*.62;
    float n1=hsValue(w*.55),n2=hsValue(w*2.3+7.),grit=hsHash(floor(w*170.)),near=1.-smoothstep(.003,.014,fw);
    vec3 c;
    if(lck){
      c=vec3(.150,.144,.135)*(.80+.30*n1+.12*n2);
      vec2 g=vec2(w.x/4.6+.3,(w.y-.3)/3.9),q=abs(fract(g+.5)-.5)*vec2(4.6,3.9);
      c*=.94+.10*hsHash(floor(g+.5));c*=1.-.45*(1.-smoothstep(.008,.02+fw,min(q.x,q.y)))*min(1.,.03/fw);
      float crack=abs(hsValue(w*vec2(.8,1.3)+hsValue(w*3.)*.35)-.5);c*=1.-.28*(1.-smoothstep(.0,.006+fw*.3,crack))*near*step(.5,hsValue(w*.4+30.));
      // Oil and tyre tracks in each lane.
      float lane=abs(fract((w.y-.3)/3.9)-.5);c*=1.-.14*smoothstep(.14,.0,abs(lane-.22))-.10*smoothstep(.12,.0,lane)*n2;
    }else{
      c=vec3(.060,.060,.062)*(.85+.30*n1+.12*n2);
      float patchy=step(.63,hsValue(floor(vec2(along,out1)*vec2(.24,.42))+3.));c*=1.-.16*patchy;
      float lane=abs(fract(out1/3.6)-.5);c*=1.+.12*smoothstep(.14,.0,abs(lane-.24));
    }
    c*=1.+near*(.30*(grit-.5));
    float worn=smoothstep(.22,.55,hsValue(w*vec2(5.,7.))*.6+hsValue(w*21.)*.4);
    vec3 yellow=vec3(.46,.29,.035),white=vec3(.42,.42,.40);float y=0.,wh=0.;
    #define LS_BAR(v,h) (1.-smoothstep((h)-fw*.5,(h)+fw*.5,abs(v)))
    // Two crossings of broad yellow bars.
    float s1=LS_BAR(w.x-16.5,1.9)*step(.75,w.y)*step(w.y,11.6);y=max(y,s1*LS_BAR(abs(fract(w.y/1.2)-.5)*1.2,.31));
    float k=w.x-(w.y+2.2)*1.256;float s2=LS_BAR(w.y+2.25,1.9)*step(25.9,w.x)*(1.-step(25.,w.x)*0.);y=max(y,s2*LS_BAR(abs(fract(k/1.25)-.5)*1.25,.31));
    // Kerbside lines.
    if(w.y>0.&&w.x<14.2)y=max(y,LS_BAR(w.y-.62,.05)*.55);
    if(!lck&&w.x<21.)y=max(y,max(LS_BAR(out1-.36,.05),LS_BAR(out1-.60,.05)));
    // Lane lines.
    if(lck&&(w.x<13.6||w.x>19.5)&&w.x<26.)for(int i=1;i<=2;i++)wh=max(wh,LS_BAR(w.y-.3-3.9*float(i),.05)*step(fract(w.x/6.),.34));
    if(!lck&&along>-9.)for(int i=1;i<=2;i++)wh=max(wh,LS_BAR(out1-3.7*float(i),.05)*step(fract(along/6.),.34));
    if(lck)wh=max(wh,LS_BAR(w.x-20.3,.10)*step(.8,w.y)*step(w.y,11.6));
    c=mix(c,yellow*(.75+.4*n2),y*mix(.35,.93,worn));c=mix(c,white*(.8+.3*n2),wh*mix(.3,.9,worn));
    // Grit gathers along the kerb.
    float gutter=lck?w.y-.3:out1;c*=1.-.30*exp(-max(gutter,0.)*3.5);
    float lum=dot(outgoingLight,vec3(.333))/max(dot(diffuseColor.rgb,vec3(.333)),.01);
    outgoingLight=c*lum*1.05;diffuseColor.a=lsEdge(hkPos);`,FADE);
  const sheetRoad=[[-6,.29],[25,.29],[25,-1.2],[24.9,-2.4],[11.25,-13.1],[-2,-23.85],[-9,-29.6],[-2,-34],[20,-16],[34,-10],[34,13],[-6,13]];
  flat(ground,road,sheetRoad,.02);
  const roadMeshes=[road];

  // ---- Iron in the ground: gully gratings against the kerb, covers in the walk and the road.
  const grate=L.sheet(256,192,(c,W,H)=>{c.fillStyle="#4b4a48";c.fillRect(0,0,W,H);c.fillStyle="#141414";for(let i=0;i<9;i++)c.fillRect(20+i*25,18,13,H-36);c.strokeStyle="#777";c.lineWidth=6;c.strokeRect(6,6,W-12,H-12);},{metal:.2,rough:.7});
  const cover=L.sheet(256,256,(c,W,H)=>{c.fillStyle="#5c5a57";c.fillRect(0,0,W,H);c.fillStyle="#3f3d3b";for(let i=0;i<8;i++)for(let j=0;j<8;j++)if((i+j)%2)c.fillRect(14+i*29,14+j*29,24,24);c.strokeStyle="#2c2b2a";c.lineWidth=9;c.strokeRect(5,5,W-10,H-10);},{metal:.2,rough:.75});
  const lay=(mt,u,v,w,h,y,along=[1,0])=>{const n=[-along[1],along[0]],c=(a,b)=>{const[x,z]=xz(u+along[0]*a*w/2+n[0]*b*h/2,v+along[1]*a*w/2+n[1]*b*h/2);return[x,y,z];};const up=[0,1,0];quad(ground,mt,c(-1,1),c(1,1),c(1,-1),c(-1,-1),undefined,[up,up,up,up]);};
  lay(grate,5.9,.52,.62,.42,.026);lay(grate,13.1,.52,.62,.42,.026);lay(cover,7.6,3.4,.6,.6,.026);lay(cover,2.4,5.6,.7,.7,.026);lay(cover,10.8,2.2,.55,.55,.026);
  lay(grate,9.6,-14.75,.62,.42,.026,L.TM);lay(cover,17.0,-9.6,.7,.7,.026,L.TM);
  lay(cover,20.3,-2.4,.62,.62,G+.008);lay(cover,18.6,-.9,.45,.45,G+.008);lay(cover,21.6,-1.6,.7,.5,G+.008);lay(cover,8.6,-12.9,.6,.6,G+.008,L.TM);lay(cover,15.0,-9.3,.5,.5,G+.008,L.TM);
  const tactile=L.sheet(512,512,(c,W,H)=>{c.fillStyle="#94885a";c.fillRect(0,0,W,H);const r=hk.rng(3);for(let i=0;i<900;i++){c.fillStyle=`rgba(${90+r()*60},${76+r()*50},${40+r()*30},.25)`;c.fillRect(r()*W,r()*H,4+r()*24,3+r()*12);}for(let i=0;i<8;i++)for(let j=0;j<8;j++){const x=32+i*64,y=32+j*64;c.fillStyle="#6b6240";c.beginPath();c.arc(x+3,y+4,17,0,7);c.fill();c.fillStyle="#a99c6c";c.beginPath();c.arc(x,y,15,0,7);c.fill();}c.strokeStyle="#6a5a2c";c.lineWidth=5;c.strokeRect(2,2,W-4,H-4);c.beginPath();c.moveTo(W/2,0);c.lineTo(W/2,H);c.moveTo(0,H/2);c.lineTo(W,H/2);c.stroke();});
  for(let i=0;i<6;i++)lay(tactile,15.0+i*.6,-.36,.595,.595,G+.009);for(let i=0;i<3;i++)lay(tactile,15.0+(i+1)*.6+.6,-.96,.595,.595,G+.009);
  for(let i=0;i<4;i++)lay(tactile,24.45,-.55-i*.6,.595,.595,G+.009);

  // ---- Tubular guard rails between the piers, set in panels.
  const galv=m.grey,rod=(a,b,r=.024)=>{const q=[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2],v=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),l=v.length();kit.emit(ground,galv,L.rod??=new T.CylinderGeometry(1,1,1,12),...q,r,l,r,new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),v.normalize()));};
  for(const[a,b]of[[9.98,11.40],[11.46,12.88],[12.94,13.45],[14.25,14.6]]){
    const p=(u,y)=>{const[x,z]=xz(u,.10);return[x,y,z];},y0=G,y1=1.12,r=.09;
    rod(p(a,y0),p(a,y1-r));rod(p(b,y0),p(b,y1-r));rod(p(a+r,y1),p(b-r,y1));
    for(const[u,s]of[[a,1],[b,-1]]){let q=p(u,y1-r);for(let i=1;i<=4;i++){const t=i/4*Math.PI/2,n=p(u+s*r*(1-Math.cos(t)),y1-r+r*Math.sin(t));rod(q,n);q=n;}}
    for(const y of[.80,.50,.20])rod(p(a,y),p(b,y),.013);
  }

  // ---- Signals and signs.
  const lens=(c,g)=>{const x=new T.MeshBasicMaterial({color:c});x.color.multiplyScalar(g);return x;},redL=lens(0xff3a22,1.1),amber=lens(0x3a2a10,1),greenL=lens(0x0d2a1c,1),man=lens(0xff4a30,1);
  const pole=(u,v,h,r=.055,mt=galv)=>{const[x,z]=xz(u,v);tube(ground,mt,x,G+h/2,z,r,h,r,18);tube(ground,mt,x,G+.03,z,r*2.1,.06,r*1.9,18);tube(ground,mt,x,G+h+.02,z,r*1.12,.05,r*1.05,18);return[x,z];};
  // A signal head: matt black case, three hooded lenses. n: the way it looks.
  function head(x,z,y,n,lamps,side){
    const r=turn(...n),f=(o,s)=>[x+Math.sin(r)*o+Math.cos(r)*s,z+Math.cos(r)*o-Math.sin(r)*s],h=lamps.length*.30+.06,[a,b]=f(.10,side);
    box(ground,m.iron,a,y,b,.30,h,.20,r);box(ground,m.iron,...(([p,q])=>[p,y,q])(f(.18,side)),.44,h+.16,.015,r);{const[p,q]=f(.03,side/2);box(ground,m.iron,p,y,q,Math.abs(side),.05,.05,r);}
    lamps.forEach((mt,i)=>{const yy=y+h/2-.18-i*.30,[p,q]=f(.206,side);
      const g=new T.Mesh(L.lens??=new T.CircleGeometry(.10,24),mt);g.position.set(p,yy,q);g.rotation.y=r;ground.add(g);
      const hood=new T.Mesh(L.hood??=(()=>{const c=new T.CylinderGeometry(.118,.118,.20,20,1,true,-Math.PI*.5-.3,Math.PI+.6).rotateX(Math.PI/2);return c;})(),L.hoodMat??=Object.assign(m.iron.clone(),{side:T.DoubleSide,onBeforeCompile:m.iron.onBeforeCompile,customProgramCacheKey:m.iron.customProgramCacheKey,userData:{mergeable:true}}));
      hood.position.set(x+Math.sin(r)*.29+Math.cos(r)*side,yy,z+Math.cos(r)*.29-Math.sin(r)*side);hood.rotation.y=r;ground.add(hood);});
  }
  {const[x,z]=pole(14.55,.06,3.7);head(x,z,3.0,[-1,0],[redL,amber,greenL],.02);head(x,z,2.45,[0,1],[man,greenL],.24);}
  {const[x,z]=pole(23.2,-2.75,3.4);head(x,z,2.9,[1,-.25],[redL,amber,greenL],.02);head(x,z,2.35,[.2,-1],[man,greenL],.24);}
  // No-stopping plates on a yellow post at the point of the island.
  const post=m.yellow??=new T.MeshStandardMaterial({color:0xc9a227,roughness:.8});L.shade(post,"yellowpost","outgoingLight*=.82+.3*hsValue(vec2(hkPos.y*7.,hkPos.x*30.+hkPos.z*30.));");
  const plate=(rows,roundel)=>L.sheet(384,560,(c,W,H)=>{c.fillStyle="#e4b72b";c.fillRect(0,0,W,H);c.strokeStyle="#1b1a17";c.lineWidth=7;c.strokeRect(9,9,W-18,H-18);
    c.fillStyle="#21458f";c.beginPath();c.arc(W/2,118,78,0,7);c.fill();c.strokeStyle="#b32624";c.lineWidth=20;c.beginPath();c.arc(W/2,118,78,0,7);c.stroke();c.beginPath();c.moveTo(W/2-55,63);c.lineTo(W/2+55,173);if(roundel)c.moveTo(W/2+55,63),c.lineTo(W/2-55,173);c.stroke();
    c.fillStyle="#1b1a17";c.textAlign="center";for(const[t,y,s]of rows){c.font=`700 ${s}px ${HEI}`;c.fillText(t,W/2,y,W-40);}});
  {const[x,z]=pole(24.15,-.75,3.15,.045,post),r=turn(.86,.5);
    const card=(mt,y,h,s=.0)=>{const g=new T.Mesh(new T.PlaneGeometry(.52,h),mt);g.position.set(x+Math.sin(r)*.062,y,z+Math.cos(r)*.062);g.rotation.y=r;ground.add(g);box(ground,m.grey,x+Math.sin(r)*.052,y,z+Math.cos(r)*.052,.53,h+.01,.012,r);};
    card(plate([["am 上午 7 –",260,46],["pm 下午 7",318,46],["公眾假期例外",382,38],["Except General Holidays",420,25],["的士上落客例外",478,36],["Except taxi pick up/drop off",514,23]],true),2.72,.76);}
  // Street name: white plate with a black arrow end on a white post by the gate.
  {const[x,z]=pole(5.35,-13.95,2.62,.04,m.white),r=turn(...L.TN),g=new T.Mesh(new T.PlaneGeometry(1.02,.34),L.sheet(1024,341,(c,W,H)=>{
      c.clearRect(0,0,W,H);c.fillStyle="#17181a";c.beginPath();c.moveTo(6,6);c.lineTo(W-90,6);c.lineTo(W-6,H/2);c.lineTo(W-90,H-6);c.lineTo(6,H-6);c.fill();
      c.fillStyle="#eeece6";c.beginPath();c.moveTo(16,16);c.lineTo(W-190,16);c.lineTo(W-100,H/2);c.lineTo(W-190,H-16);c.lineTo(16,H-16);c.fill();
      c.fillStyle="#1b1b1c";c.textBaseline="middle";c.textAlign="left";c.font='500 88px "Helvetica Neue",Arial,sans-serif';c.fillText("Tong Mi Road",34,104,600);c.font=`600 100px ${HEI}`;c.fillText("塘 尾 道",120,238);c.font='500 66px "Helvetica Neue",Arial,sans-serif';c.fillText("236-200",540,244,260);},{clear:true}));
    g.position.set(x+Math.sin(r)*.06,2.42,z+Math.cos(r)*.06);g.rotation.y=r;ground.add(g);box(ground,m.white,x+Math.sin(r)*.045-Math.cos(r)*.06,2.42,z+Math.cos(r)*.045+Math.sin(r)*.06,.84,.32,.02,r);}

  // ---- Where the verandah meets the next lot: a dark timber portal, plants in pots.
  for(const v of[-.55,-2.75]){const[x,z]=xz(-.28,v);box(ground,m.timber,x,1.95,z,.16,3.7,.16,turn(1,0));}
  {const w=wall([-.28,-2.95],[-.28,-.35]);w.box(ground,m.timber,0,w.w,3.62,3.86,-.09,.09);for(const[a,b]of[[.28,.85],[2.32,1.75]])beam(ground,m.timber,w.pt(a,3.1,0),w.pt(b,3.64,0),.10);}
  const clay=new T.MeshStandardMaterial({color:0xa0533a,roughness:.9});shade(clay,"clay2","outgoingLight*=.78+.35*hsValue(hkPos.xz*13.+hkPos.y*9.);");
  const plants=window.HK_PROPS.garden({group:ground,seed:"lui-seng-chun-street"});
  for(const[u,v,h]of[[-.75,-.95,1.7],[-1.1,-1.75,1.35],[-1.5,-.8,1.2],[-1.0,-2.6,1.5]]){const[x,z]=xz(u,v);tube(ground,clay,x,G+.17,z,.15,.34,.20,18);plants.broadleaf(x,G+.3,z,h,{kind:"shrub",spread:h*.62,seed:u*9});}
  plants.plant("street");

  // ---- Lai Po Building, fourteen storeys, and the low block on the lots beside it: stained render, steel windows,
  //      soil pipes and air conditioners. Windows are laid out by storey; which are open or curtained is guessed.
  const tower=new T.MeshStandardMaterial({color:0x9b9a96,roughness:.95});tower.defines={...tower.defines,USE_UV:""};
  shade(tower,"laipo",`vec3 n=lsN;vec2 q=vUv;float fw=lsFine(q);bool top=n.y>.6;
    float k=.80+.24*hsValue(q*.33)+.14*(hsValue(q*vec2(2.6,1.1))-.5);
    k*=1.-.32*smoothstep(.48,.85,hsValue(vec2(q.x*3.1,q.y*.10))*.7+hsValue(vec2(q.x*11.,q.y*.3))*.3);
    k*=1.-.16*step(.70,hsValue(floor(q*vec2(.9,.7))*3.7));
    vec3 c=outgoingLight*k*mix(vec3(1.),vec3(.93,.90,.86),hsValue(q*.7+9.));
    vec2 g=vec2(q.x/2.12+.15,(q.y-4.4)/2.86),i=floor(g),r=fract(g);
    if(!top&&q.y>4.6&&q.y<41.&&hsHash(i+n.xz*5.)>.16){
      vec2 h=vec2(.27+.05*hsHash(i+4.),.225),e=(abs(r-vec2(.5,.55))-h)*vec2(2.12,2.86);float o=max(e.x,e.y),a=fwidth(o)+.004;
      float glass=1.-smoothstep(-a,a,o);
      vec2 p=(r-vec2(.5,.55)+h)/(2.*h);float bars=min(min(abs(p.x-.36),abs(p.x-.70))*h.x*4.2,abs(p.y-.72)*h.y*5.7);
      vec3 pane=mix(vec3(.030,.040,.047),vec3(.24,.27,.28),smoothstep(.35,.9,hsHash(i+8.)*.6+p.y*.4));
      pane=mix(pane,vec3(.30,.28,.24)*(.7+.4*hsHash(i+2.)),step(.62,hsHash(i+13.))*step(hsHash(i+17.),p.y));
      pane=mix(pane,vec3(.40,.41,.40),1.-smoothstep(.02,.03+a,bars));pane=mix(pane,vec3(.44,.45,.44),smoothstep(-.06-a,-.05,o));
      pane+=vec3(.60,.40,.18)*lsNight*step(.55,hsHash(i+21.))*.8;
      c=mix(c,pane*mix(1.,.35,lsNight*step(hsHash(i+21.),.55)),glass);
      // Sill and the stain that runs from it.
      float below=(.55-h.y-r.y)*2.86;c*=1.-.34*step(0.,below)*exp(-below*2.4)*(1.-smoothstep(h.x*.9,h.x*1.15,abs(r.x-.5)))*hsValue(vec2(q.x*17.,q.y*.6))*1.6;
      c*=1.+.25*(1.-smoothstep(.0,.05,abs(below-.03)))*step(abs(r.x-.5),h.x*1.1);
    }
    c*=1.-.22*(1.-smoothstep(.02,.05+fw,abs(fract((q.y-4.4)/2.86)-.03)*2.86));
    outgoingLight=c;`);
  const block=(poly,y0,y1,mt)=>{let run=0;poly.forEach((a,i)=>{const b=poly[(i+1)%poly.length],w=wall(a,b);w.quad(ground,mt,0,w.w,y0,y1,0,[[run,y0],[run+w.w,y0],[run+w.w,y1],[run,y1]]);run+=w.w+3.3;});flat(ground,mt,poly,y1);};
  // Clockwise in (u,v), so that every wall faces out.
  const lai=[[-6.1,-7.6],[-1.85,-7.6],[-1.85,-11.3],[-.32,-11.3],[-.32,-15.1],[-1.85,-15.1],[-1.85,-18.8],[-6.1,-18.8],[-6.1,-15.1],[-8.0,-15.1],[-8.0,-11.3],[-6.1,-11.3]];
  block(lai,.02,43,tower);
  const low=new T.MeshStandardMaterial({color:0x8d8b86,roughness:.95});shade(low,"low",`vec3 n=lsN;vec2 q=lsFace(hkPos,n);outgoingLight*=(.72+.3*hsValue(q*.6)+.12*hsValue(q*5.))*(1.-.3*smoothstep(.5,.9,hsValue(vec2(q.x*6.,q.y*.3))));`);
  block([[-9.2,-3.95],[-.32,-3.95],[-.32,-16.6],[-9.2,-23.5]],.02,4.05,low);
  const pipeMat=m.white,duct=(u,v,y0=4,y1=42,r=.065)=>{const[x,z]=xz(u,v);tube(ground,pipeMat,x,(y0+y1)/2,z,r,y1-y0,r,10);};
  for(const[u,v]of[[-1.72,-8.2],[-1.70,-10.9],[-1.55,-11.2],[-.20,-11.65],[-1.7,-15.3],[-1.72,-17.2],[-3.9,-7.47]])duct(u,v);
  const ac=new T.MeshStandardMaterial({color:0xc4c3bc,roughness:.7}),r=hk.rng(232);shade(ac,"ac",`vec2 q=lsFace(hkPos,lsN);outgoingLight*=(.72+.3*hsValue(q*3.))*(.8+.2*step(.35,fract(hkPos.y*24.)));`);
  for(let f=0;f<13;f++)for(const[a,b,n]of[[[-1.85,-7.6],[-1.85,-11.3],1],[[-.32,-11.3],[-.32,-12.8],0],[[-1.85,-15.1],[-1.85,-18.8],1],[[-6.1,-7.6],[-1.85,-7.6],1]]){if(!n||r()<.38)continue;const w=wall(a,b),s=.6+r()*(w.w-1.2),y=5.1+f*2.86;w.box(ground,ac,s-.36,s+.36,y,y+.46,0,.55);w.box(ground,m.iron,s-.3,s+.3,y-.05,y,0,.5);}
  return{after(root){
    // The street keeps shadows although it fades at its edges; the tower behind must not put the front in shade.
    root.traverse(o=>{if(!o.isMesh)return;if(roadMeshes.includes(o.material)||o.material===m.brickEnd)o.receiveShadow=!L.atlas;if([tower,low,ac].includes(o.material))o.castShadow=false;
      if([m.glass,m.pane].includes(o.material))o.renderOrder=2;});
  }};
};
