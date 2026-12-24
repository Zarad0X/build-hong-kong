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
  const sheetRoad=[[-6,.29],[25,.29],[25,-1.2],[24.9,-2.4],[11.25,-13.1],[-2,-23.85],[-9,-29.6],[-4,-38],[24,-20],[38,-12],[38,13],[-6,13]];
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
  {const[x,z]=pole(23.2,-1.38,3.4),go=lens(0x3dff9a,1),off=lens(0x2a0f0c,1);head(x,z,2.95,[-.1,-1],[redL,amber,greenL],.02);head(x,z,2.48,[1,.05],[off,go],.24);}
  // No-stopping plates on a yellow post at the point of the island.
  const post=m.yellow??=new T.MeshStandardMaterial({color:0xc9a227,roughness:.8});L.shade(post,"yellowpost","outgoingLight*=.82+.3*hsValue(vec2(hkPos.y*7.,hkPos.x*30.+hkPos.z*30.));");
  // Three plates hung to one side of the post, worded as in the photograph of April 2022.
  const plates=L.sheet(420,1180,(c,W,H)=>{
    c.clearRect(0,0,W,H);const card=(y0,y1,fill)=>{c.fillStyle=fill;c.fillRect(4,y0,W-8,y1-y0);c.strokeStyle="#1b1a17";c.lineWidth=7;c.strokeRect(9,y0+5,W-18,y1-y0-10);};
    card(0,640,"#e6e7e4");c.fillStyle="#e4b72b";c.fillRect(12,8,W-24,262);c.fillStyle="#1b1a17";c.fillRect(8,268,W-16,7);
    c.fillStyle="#2c5296";c.beginPath();c.arc(W/2,138,92,0,7);c.fill();c.strokeStyle="#b32624";c.lineWidth=22;c.beginPath();c.arc(W/2,138,92,0,7);c.stroke();c.beginPath();for(const k of[-1,1]){c.moveTo(W/2-k*64,74);c.lineTo(W/2+k*64,202);}c.stroke();
    const t=(text,x,y,size)=>{c.font=`700 ${size}px ${HEI}`;c.fillText(text,x,y,W-44);};c.fillStyle="#1b1a17";c.textAlign="center";
    t("am",140,340,58);t("上午",140,402,58);t("7",300,398,150);t("pm",140,512,58);t("下午",140,574,58);t("7",300,570,150);c.fillRect(204,428,7,26);
    card(690,920,"#e6e7e4");c.fillStyle="#1b1a17";t("Except",W/2,754,54);t("General Holidays",W/2,810,50);t("公眾假期例外",W/2,884,58);
    card(960,1176,"#e6e7e4");c.fillStyle="#1b1a17";t("Except taxi",W/2,1022,50);t("pick up/drop off",W/2,1074,50);t("的士上落客除外",W/2,1144,52);},{clear:true});
  {const[x,z]=pole(24.1,-1.02,3.35,.045,post),r=turn(.86,.5),at=(o,s,y)=>[x+Math.sin(r)*o+Math.cos(r)*s,y,z+Math.cos(r)*o-Math.sin(r)*s];
    const g=new T.Mesh(new T.PlaneGeometry(.42,1.18),plates);g.position.set(...at(.018,-.275,2.80));g.rotation.y=r;ground.add(g);
    for(const[y,h]of[[3.07,.63],[2.585,.22],[2.322,.21]])box(ground,m.grey,...at(.005,-.275,y),.40,h,.012,r);
    for(const y of[3.42,2.725,2.45,2.20])box(ground,post,...at(0,-.24,y),.46,.035,.035,r);}
  // Behind it a second post with the plate for buses (its hours are clear in the photograph of December 2020), and at the
  // kerb a grey post whose round sign is seen from the back.
  const busPlate=L.sheet(420,640,(c,W,H)=>{
    c.fillStyle="#e6e7e4";c.fillRect(0,0,W,H);c.fillStyle="#e4b72b";c.fillRect(8,8,W-16,336);c.strokeStyle="#1b1a17";c.lineWidth=8;c.strokeRect(6,6,W-12,H-12);c.fillStyle="#1b1a17";c.fillRect(8,342,W-16,8);
    c.fillStyle="#2c5296";c.beginPath();c.arc(W/2,104,74,0,7);c.fill();c.strokeStyle="#b32624";c.lineWidth=18;c.beginPath();c.arc(W/2,104,74,0,7);c.stroke();c.beginPath();for(const k of[-1,1]){c.moveTo(W/2-k*52,52);c.lineTo(W/2+k*52,156);}c.stroke();
    // Bus: body, windows, wheels.
    c.fillStyle="#1b1a17";c.fillRect(92,214,240,92);c.fillRect(78,258,16,40);c.fillStyle="#e4b72b";for(let i=0;i<5;i++)c.fillRect(104+i*44,226,36,30);c.fillStyle="#1b1a17";for(const x of[146,280]){c.beginPath();c.arc(x,306,20,0,7);c.fill();}
    const t=(text,x,y,size)=>{c.font=`700 ${size}px ${HEI}`;c.fillText(text,x,y,200);};c.textAlign="center";t("am",138,392,44);t("上午",138,446,50);t("7",304,448,116);c.fillRect(206,464,7,26);t("midnight",138,530,44);t("午夜",138,586,50);t("12",304,592,116);});
  {const[x,z]=pole(22.8,-1.36,2.95,.04,post),r=turn(.97,.2),at=(o,s,y)=>[x+Math.sin(r)*o+Math.cos(r)*s,y,z+Math.cos(r)*o-Math.sin(r)*s];
    const g=new T.Mesh(new T.PlaneGeometry(.42,.64),busPlate);g.position.set(...at(.016,-.255,2.72));g.rotation.y=r;ground.add(g);box(ground,m.grey,...at(.003,-.255,2.72),.42,.64,.014,r);for(const y of[2.5,2.95])box(ground,post,...at(0,-.13,y),.24,.035,.03,r);}
  {const[x,z]=pole(24.05,-.02,2.75,.04),r=turn(1,.1),g=new T.Mesh(new T.CylinderGeometry(.30,.30,.012,32).rotateX(Math.PI/2),m.grey);g.position.set(x-Math.sin(r)*.05,2.62,z-Math.cos(r)*.05);g.rotation.y=r;ground.add(g);for(const y of[2.5,2.75])box(ground,m.grey,x-Math.sin(r)*.035,y,z-Math.cos(r)*.035,.30,.03,.02,r);}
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
  // The way through stays clear: potted shrubs of different height and habit stand against the wall on the right, the tall
  // dark ones behind, low ones in front (SS2_05, SS2_01). Kinds of plant are guessed.
  const pot=(u,v,k)=>{const[x,z]=xz(u,v);tube(ground,clay,x,G+.16*k,z,.145*k,.32*k,.195*k,18);tube(ground,clay,x,G+.315*k,z,.21*k,.05*k,.21*k,18);return[x,G+.31*k,z];};
  const shrub=(u,v,k,h,wide,stems,shade,seed)=>{
    const r=hk.rng(seed),[,y]=pot(u,v,k),V=(a,b,c)=>new T.Vector3(...((q)=>[q[0],b,q[1]])(xz(u+a,v+c)));
    for(let i=0;i<stems;i++){
      const a=i*2.4+r()*.9,reach=wide*(.22+.30*r()),top=h*(.55+.45*r())*(i?1:1.05),bend=(r()-.5)*.8,at=t=>{const q=reach*Math.pow(t,1.3);return[Math.cos(a+bend*t)*q+.03*Math.cos(a),y-.03+top*t-.10*h*t*t*t,Math.sin(a+bend*t)*q+.03*Math.sin(a)];};
      plants.limb([0,.35,.7,1].map(t=>V(...at(t))),.011+.004*h,.004,5,[.34,.29,.23]);
      // Leaves in loose tufts from a third of the way up, thinning at the tips, with gaps between the stems.
      const n=Math.round(9+13*h);for(let j=0;j<n;j++){
        const t=.30+.72*Math.pow(j/n,.8),p=at(Math.min(1,t)),b=r()*6.283,q=(.05+.13*r())*(1.25-.55*t)*wide*1.5,c=[p[0]+Math.cos(b)*q,p[1]+(r()-.4)*.16,p[2]+Math.sin(b)*q];
        if(v+c[2]<-3.88||u+c[0]>-.12)continue;
        const out=V(...c).sub(V(0,c[1]-.25-.2*r(),0)).normalize();
        plants.clip(V(...c),out,.17+.13*r(),shade*(.55+.55*(c[1]-y)/h)*(.75+.5*r()),r,r()<.18?.8:0);
      }
    }};
  shrub(-.66,-3.50,1.15,1.95,.95,9,.58,115);shrub(-1.66,-3.56,1.10,1.46,.90,7,.74,232);shrub(-1.16,-3.60,.95,.98,.72,6,.88,119);
  {const[a,b,c]=pot(-1.10,-3.17,.72);plants.clump(a,b-.02,c,"big",.44,{count:5,seed:3,tint:[.8,.86,.8]});
    const[d,e,f]=pot(-2.10,-3.52,.90);plants.clump(d,e-.02,f,"lance",.66,{count:7,seed:5,tint:[.82,.88,.8]});
    const[g,h,i]=pot(-1.72,-3.12,.62);plants.fern(g,h-.02,i,.34,{fronds:10,seed:7});}
  plants.plant("street");

  // ---- Lai Po Building, fourteen storeys, and the low block on the lots beside it: stained render, steel windows,
  //      soil pipes and air conditioners. Windows are laid out by storey; which are open or curtained is guessed.
  const tower=new T.MeshStandardMaterial({color:0x9b9a96,roughness:.95});tower.defines={...tower.defines,USE_UV:""};
  shade(tower,"laipo",L.HOLD+`vec3 n=lsN;vec2 q=vUv;float fw=lsFine(q);bool top=n.y>.6;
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
  const block=(poly,y0,y1,mt,ground=kit.ground)=>{let run=0;poly.forEach((a,i)=>{const b=poly[(i+1)%poly.length],w=wall(a,b);w.quad(ground,mt,0,w.w,y0,y1,0,[[run,y0],[run+w.w,y0],[run+w.w,y1],[run,y1]]);run+=w.w+3.3;});flat(ground,mt,poly,y1);};
  // Clockwise in (u,v), so that every wall faces out.
  const lai=L.LAI;
  block(lai,.02,43,tower,L.neighbour);
  const low=new T.MeshStandardMaterial({color:0x8d8b86,roughness:.95});shade(low,"low",L.HOLD+`vec3 n=lsN;vec2 q=lsFace(hkPos,n);float fw=lsFine(q);
    vec2 j=abs(fract(q/vec2(2.35,1.32)+.3)-.5)*vec2(2.35,1.32);float seam=min(j.x,j.y);
    float k=.78+.20*hsValue(q*.6)+.10*hsValue(q*5.)+(1.-smoothstep(.003,.014,fw))*(.10*(hsValue(q*48.)-.5)+.08*(hsValue(q*113.)-.5));
    k*=1.-.16*(1.-smoothstep(.006,.016+fw,seam))*min(1.,.02/fw);k*=1.+.07*step(.6,hsHash(floor(q/vec2(2.35,1.32)+.3)));
    float run=smoothstep(.55,.85,hsValue(vec2(q.x*6.,3.))*.6+hsValue(vec2(q.x*19.,q.y*.4))*.4)*smoothstep(.6,3.9,hkPos.y);k*=1.-.34*run*step(abs(n.y),.6);
    outgoingLight*=k*mix(vec3(1.),vec3(.88,.86,.80),smoothstep(.9,.0,hkPos.y)*.8);`);
  block([[-9.2,-3.95],[-.32,-3.95],[-.32,-16.6],[-5.6,-20.7],[-9.2,-20.7]],.02,4.05,low);
  {const w=wall([-9.0,-3.95],[-.4,-3.95]),green=new T.MeshStandardMaterial({color:0x3c6b58,roughness:.85,side:T.DoubleSide});shade(green,"awning","outgoingLight*=.72+.4*hsValue(vec2(dot(hkPos.xz,vec2(5.,5.)),hkPos.y*2.));");
    // A small open shop: dark recess under a blank sign board, goods on racks at both sides, counter, striped sun blind.
    w.quad(ground,m.dark,3.95,6.55,.12,2.62,.012);for(const[a,b]of[[3.85,3.98],[6.52,6.65]])w.box(ground,m.white,a,b,.05,2.75,0,.12);
    w.box(ground,m.white,3.85,6.65,2.62,3.12,0,.20);w.box(ground,m.steel,3.85,6.65,2.60,2.64,.0,.22);w.box(ground,m.grey,3.80,6.70,.05,.13,0,.35);
    {const goods=[0x9a5b3a,0xc9b98a,0x6d7f4a,0xb8a27a,0x7a3c2c].map((hex,i)=>{const x=new T.MeshStandardMaterial({color:hex,roughness:.8});shade(x,"goods"+i,"outgoingLight*=(.55+.5*hsHash(floor(hkPos.xz*9.)+floor(hkPos.y*7.)))*.8;");return x;}),q=hk.rng(119);
      for(const[a,b,d]of[[4.02,4.95,.42],[5.62,6.48,.42]])for(let j=0;j<5;j++){const y=.20+j*.42;w.box(ground,m.steel,a,b,y,y+.03,.02,d);for(const e of[a,b-.03])w.box(ground,m.steel,e,e+.03,.13,2.2,d-.03,d);for(let i=0;i<5;i++){const e=a+.05+i*(b-a-.08)/5,hh=.14+q()*.18;w.box(ground,goods[Math.floor(q()*5)],e,e+(b-a)/5-.04,y+.03,y+.03+hh,.06,d-.08-q()*.08);}}
      w.box(ground,m.timber,5.02,5.55,.13,.92,.02,.30);
      const blind=L.sheet(512,128,(c,W,H)=>{for(let i=0;i<16;i++){c.fillStyle=i%2?"#d9dcdc":"#4d77a3";c.fillRect(i*32,0,32,H);}c.fillStyle="rgba(60,55,50,.18)";for(let i=0;i<40;i++)c.fillRect(q()*W,0,2+q()*9,H);},{rough:.9});blind.side=T.DoubleSide;
      quad(ground,blind,w.pt(.3,2.62,1.25),w.pt(3.7,2.62,1.25),w.pt(3.7,3.05,.05),w.pt(.3,3.05,.05));for(const e of[.32,3.68])beam(ground,m.steel,w.pt(e,2.63,1.22),w.pt(e,2.25,.03),.025);}
    for(const y of[2.72,3.36]){w.box(ground,m.white,7.35,8.15,y-.27,y+.27,.02,.36);w.box(ground,m.iron,7.42,7.86,y-.21,y+.21,.36,.375);}
    quad(ground,green,w.pt(1.0,3.35,1.0),w.pt(7.1,3.35,1.0),w.pt(7.1,3.85,.02),w.pt(1.0,3.85,.02));quad(ground,green,w.pt(1.0,3.12,1.0),w.pt(7.1,3.12,1.0),w.pt(7.1,3.35,1.0),w.pt(1.0,3.35,1.0));
    w.box(ground,m.steel,.3,3.6,.05,2.85,.0,.04);for(let i=0;i<22;i++)w.box(ground,m.steel,.34,3.56,.12+i*.12,.17+i*.12,.04,.055);w.box(ground,m.grey,.2,3.7,2.85,3.05,.0,.14);}
  // Pipes on the side of the low block towards the yard.
  {const w=wall([-.32,-3.95],[-.32,-16.6]),face=(s,t)=>w.pt(s,0,t);for(const[s,q,y1]of[[7.4,.05,4.0],[8.9,.035,3.6],[9.15,.035,4.0]])for(const t of[.08]){const[x,,z]=face(s,t);tube(ground,m.grey,x,y1/2+.06,z,q,y1,q,10);for(let y=.8;y<y1;y+=1.4)tube(ground,m.grey,x,y,z,q*1.4,.06,q*1.4,10);}}
  const pipeMat=m.white,duct=(u,v,y0=4,y1=42,r=.065)=>{const[x,z]=xz(u,v);tube(L.neighbour,pipeMat,x,(y0+y1)/2,z,r,y1-y0,r,10);};
  for(const[u,v]of[[-1.72,-8.2],[-1.70,-10.9],[-1.55,-11.2],[-.20,-11.65],[-1.7,-15.3],[-1.72,-17.2],[-3.9,-7.47]])duct(u,v);
  const ac=new T.MeshStandardMaterial({color:0xc4c3bc,roughness:.7}),r=hk.rng(232);shade(ac,"ac",`vec2 q=lsFace(hkPos,lsN);outgoingLight*=(.72+.3*hsValue(q*3.))*(.8+.2*step(.35,fract(hkPos.y*24.)));`);
  for(let f=0;f<13;f++)for(const[a,b,n]of[[[-1.85,-7.6],[-1.85,-11.3],1],[[-.32,-11.3],[-.32,-12.8],0],[[-1.85,-15.1],[-1.85,-18.8],1],[[-6.1,-7.6],[-1.85,-7.6],1]]){if(!n||r()<.38)continue;const w=wall(a,b),s=.6+r()*(w.w-1.2),y=5.1+f*2.86;w.box(L.neighbour,ac,s-.36,s+.36,y,y+.46,0,.55);w.box(L.neighbour,m.iron,s-.3,s+.3,y-.05,y,0,.5);}
  return{after(root){
    // The street keeps shadows although it fades at its edges; the tower behind must not put the front in shade.
    root.traverse(o=>{if(!o.isMesh)return;
      // The faded road is not measured when the studio and the thumbnail frame the house.
      if([road,m.brickEnd,m.kerbEnd].includes(o.material))o.name="studio_only_road_extension";if(roadMeshes.includes(o.material)||o.material===m.brickEnd)o.receiveShadow=!L.atlas;if([tower,low,ac].includes(o.material))o.castShadow=false;
      if([m.glass,m.pane].includes(o.material))o.renderOrder=2;});
  }};
};
