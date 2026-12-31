// 九龍清真寺暨伊斯蘭中心 · Kowloon Mosque and Islamic Centre (105 Nathan Road, Tsim Sha Tsui, 1984; I. M. Kadri)
// Heading -93.08 degrees, origin at the middle of the building (Lands Department outline), y = 0 on the pavement of Nathan Road:
//   +Z east, Nathan Road and the gate    -Z west, Kowloon Park    +X north, park steps    -X south, service blocks
// The building, its steps, lawns and the park steps are drawn in photograph units: their proportions come from cameras solved
// together on two aerial views (2003) and three street views (2006, 2009, 2026). K turns a unit into metres; it comes from the
// Lands Department outlines and roof heights and from four satellite pictures. The service blocks, the forecourt and the street
// are drawn in metres along the street. See studio/landmarks/kowloon-mosque.md.
window.buildKowloonMosque=detail=>{
  const kit=window.makeLandmarkParts("kowloon-mosque",detail),{T,hk,root,far,pi,mat,emit,box,slab,tree,body,base,roof,ground,done}=kit;
  const K=.944,TURN=.0141,FENCE=23.9/K,LOW=2.35,H=17.2,N=15,PITCH=1.98;
  const Y={floor:2.2,soffit:6.75,sill:8.48,lip:14.03,ledge:14.28,terrace:14.45,gap:15.50,pSill:14.86};
  // Outer edge of the raised ground, from the north-east corner round the back to the south steps: x, z, height, width of the bank (6.5). From here
  // the ground falls away as a planted bank to the level of the map.
  const BANK=[[31.5,19.6,.6],[31.5,13,2.9],[31.5,7.2,5.1],[31.5,1.6,7.2],[31.5,-24.6,7.2],[-16,-24.6,7.2],[-23.5,-24.6,LOW],[-32.3,-24.6,LOW],[-32.3,-1.6,LOW,4],[-41,-1.6,LOW,3.5],[-41,11,LOW,3.5]];
  // Top of the white wall by the park steps, from the park to the street: z, height. Read off the photograph of June 2026 with its solved camera.
  const WALL=[[-17.9,7.2],[1,7.2],[7.5,7.95],[13.1,7.95],[17.8,6.25],[20.35,5.1],[23.9,3.0],[FENCE+.3,2.2]];
  const WALLTOP=WALL.slice(1).reduceRight((e,[z,h],i)=>`(hkPos.z<${z.toFixed(3)}?${WALL[i][1].toFixed(3)}+(hkPos.z-(${WALL[i][0].toFixed(3)}))*${((h-WALL[i][1])/(z-WALL[i][0])).toFixed(5)}:${e})`,WALL.at(-1)[1].toFixed(3));
  for(const g of[body,base,roof,ground])g.scale.setScalar(K);
  // Two more groups in metres, square to the street: x north along it, z towards it. SD: distance along and across the street.
  const own=name=>{const g=new T.Group();g.name="kowloon-mosque_"+name;g.rotation.y=TURN;root.add(g);return g;},blocks=own("blocks"),plaza=own("street"),SD=(s,d)=>[s-373.1,39.6-d];
  // The steps from the forecourt to the park stand askew: eight and a half degrees. x along their foot, z down them.
  const yard=new T.Group();yard.position.set(...(([x,z])=>[x,0,z])(SD(334.9,24.5)));yard.rotation.y=-.148;plaza.add(yard);
  let night=null;
  if(far)distant();
  else{
    const turned=`vec3(hkPos.x*${Math.cos(TURN).toFixed(6)}-hkPos.z*${Math.sin(TURN).toFixed(6)},hkPos.y,hkPos.z*${Math.cos(TURN).toFixed(6)}+hkPos.x*${Math.sin(TURN).toFixed(6)})`;
    const FRAMES={drawn:["drawn",`hkPos/${K}`],metres:["metres",turned],road:["road",turned+"+vec3(0.,0.,1.)"]};
    const L={kit,H,N,PITCH,Y,pi,BANK,K,TURN,WALL,WALLTOP,FENCE,LOW,SD,FRAMES,frame:FRAMES.drawn,blocks,plaza,yard,atlas:detail==="mapExterior"};
    const mats=window.kowloonMosqueMaterials(L);
    for(const part of["Building","Entrance","Street","Park","Forecourt","Planting","Median"])window["kowloonMosque"+part]?.(L);
    L.flush();night=on=>{mats.setNight(on);L.setNight?.(on);};L.after?.(root);
  }
  root.userData.setPreviewView=id=>{const on=id==="night";hk.strength.value=on?.14:1;night?.(on);};

  // ---- Seen from the map: the same outline with painted sheets for arches, tiles and merlons.
  function distant(){
    const stone=mat(0xbdbab2,.8),soffit=mat(0xa8a399,.9),shell=mat(0xbcbcb8,.75),red=mat(0x7c453d,.95),felt=mat(0x5c5a56,.95),grey=mat(0xaeaca5,.9),
      lawn=mat(0x44563a,.95),leaf=mat(0x35472c,.95),pave=mat(0x8b8981,.95),dark=mat(0x4a443e,.9),teal=mat(0x4d8583,.8),brick=mat(0x804b3a,.95),step=mat(0x86817a,.95),steel=mat(0x8d8b84,.6,.3);
    const picture=(w,h,paint)=>{const m=mat(0xffffff,.85);m.map=hk.canvas(w,h,paint);m.map.anisotropy=8;return m;};
    const arches=(n,groups)=>picture(1024,groups?192:160,(c,W,Q)=>{c.fillStyle="#d6d5ce";c.fillRect(0,0,W,Q);const u=W/(groups?20.4:N*PITCH);
      for(const x of groups??Array.from({length:N},(_,i)=>(i+.5)*PITCH)){const cx=x*u,a=(groups?.76:.87)*u,y=Q,sp=Q*(groups?.30:.385),top=Q*(groups?.12:.135);c.fillStyle="#97907a";c.beginPath();c.moveTo(cx-a,y);c.lineTo(cx-a,sp);c.quadraticCurveTo(cx-a*.75,top+(sp-top)*.35,cx,top);c.quadraticCurveTo(cx+a*.75,top+(sp-top)*.35,cx+a,sp);c.lineTo(cx+a,y);c.fill();
        c.strokeStyle="#c6bd9e";c.lineWidth=1.6;for(const k of[-1,1]){c.beginPath();c.moveTo(cx+k*a/3,y);c.lineTo(cx+k*a/3,top+(sp-top)*.45);c.stroke();}for(let j=1;j<6;j++){c.beginPath();c.moveTo(cx-a,y-(y-sp)*j/5);c.lineTo(cx+a,y-(y-sp)*j/5);c.stroke();}}});
    const teeth=n=>{const m=mat(0xd3d2cb,.85);m.map=hk.canvas(1024,32,(c,W,Q)=>{c.clearRect(0,0,W,Q);c.fillStyle="#fff";const p=W/n;for(let i=0;i<n;i++){const x=(i+.5)*p;c.beginPath();c.ellipse(x,Q*.42,p*.40,Q*.38,0,0,7);c.fill();c.fillRect(x-p*.22,Q*.5,p*.44,Q*.5);}});m.alphaTest=.4;m.side=T.DoubleSide;return m;};
    const plane=new T.PlaneGeometry(1,1),put=(g,m,k,u,y,d,w,h)=>{const r=k*pi/2;emit(g,m,plane,u*Math.cos(r)+d*Math.sin(r),y,-u*Math.sin(r)+d*Math.cos(r),w,h,1,r);};
    // Lower storey: solid at the back, recessed behind the corner piers at the front.
    box(body,stone,0,3.38,-1.1,2*H,6.76,32.2);for(const s of[-1,1])box(body,stone,s*15.9,3.38,16.1,2.6,6.76,2.2);box(base,step,0,1.1,16.6,2*H,2.2,3.4);
    const front=picture(1024,160,(c,W,Q)=>{c.fillStyle="#54332b";c.fillRect(0,0,W,Q);const u=W/29.2,p=.886*u,q=Q*.752/4.55;c.fillStyle="#a89f85";for(let i=0;i<26;i++)for(let j=0;j<6;j++){const x=(i-12.5)*.886;if(j>2&&[-7.088,0,7.088].some(d=>Math.abs(x-d)<2.6))continue;c.fillRect(W/2+x*u-p*.35,(j+.13)*q,p*.70,q*.74);}
      for(const d of[-7.088,0,7.088]){c.fillStyle="#3b1e18";c.fillRect(W/2+(d-2.8)*u,Q*.505,5.6*u,Q*.495);c.fillStyle="#8d8672";c.fillRect(W/2+(d-1.6)*u,Q*.52,3.2*u,Q*.48);}});
    put(base,front,0,0,4.475,15.03,29.2,4.55);
    box(body,stone,0,7.62,0,2*H,1.74,2*H);box(body,stone,0,10.7,0,2*H-.1,4.45,2*H-.1);
    const main=arches(N),upper=arches(9,[-6.35,0,6.35].flatMap(c=>[-1,0,1].map(i=>10.2+c+i*1.7505)));
    for(let k=0;k<4;k++){put(body,main,k,0,10.69,H+.01,N*PITCH,4.42);put(roof,upper,k,0,16.6,10.21,20.4,3.5);}
    // Cornice: a slanted soffit between two square plates.
    const frust=(g,m,r0,r1,y0,y1)=>{const geo=new T.CylinderGeometry(r1*Math.SQRT2,r0*Math.SQRT2,y1-y0,4,1,false,pi/4);emit(g,m,geo,0,(y0+y1)/2,0,1,1,1);};
    frust(body,stone,H+.05,H+.2,12.9,13.35);frust(body,soffit,H+.2,H+.9,13.35,14.03);box(body,stone,0,14.16,0,2*H+1.86,.26,2*H+1.86);
    box(roof,red,0,14.42,0,2*H-.8,.08,2*H-.8);
    const T1=teeth(41),T2=teeth(31);
    for(let k=0;k<4;k++){const r=k*pi/2,at=d=>[d*Math.sin(r),d*Math.cos(r)];const[x,z]=at(H-.33);box(roof,stone,x,14.88,z,26.65,1.24,.2,r);put(roof,T1,k,0,15.82,H-.33,26.65,.66);const[a,b]=at(9.9);box(roof,stone,a,19.62,b,20,.86,.2,r);put(roof,T2,k,0,20.38,9.9,20,.66);}
    box(roof,stone,0,16.6,0,20.4,4.4,20.4);frust(roof,soffit,10.3,10.95,18.55,18.95);box(roof,stone,0,19.08,0,22,.26,22);box(roof,felt,0,19.24,0,19.6,.1,19.6);
    const lathe=(p,n)=>new T.LatheGeometry(p.map(q=>new T.Vector2(...q)),n);
    emit(roof,shell,lathe([[4.86,0],[4.92,1.9],[5.2,2.7],[5.35,4],[5.05,6],[4.5,7.1],[3.69,8.1],[2.3,9.2],[1.05,9.9],[.2,10.28],[0,10.36]],24),0,19.3,0,1,1,1);
    const mina=lathe([[.8,-.05],[.8,8.1],[.95,8.42],[1.34,8.65],[1.37,8.9],[.0,9.02]],12),cup=lathe([[.54,0],[.6,.32],[.52,.62],[.3,.84],[0,.92]],10);
    for(const x of[-1,1])for(const z of[-1,1]){const a=x*16.22,b=z*16.22;emit(roof,stone,mina,a,14.28,b,1,1,1);box(roof,grey,a,24,b,1.1,1.4,1.1);for(const i of[-1,1])for(const j of[-1,1])box(roof,stone,a+i*.56,24,b+j*.56,.2,1.4,.2);box(roof,stone,a,24.82,b,1.88,.22,1.88);emit(roof,stone,cup,a,24.98,b,1,1,1);
      // Curved ends of the parapet.
      for(const[y,h,w]of[[14.9,1.3,2.9],[15.75,.5,1.9],[16.25,.6,1.35],[16.85,.7,1.05]]){box(roof,stone,a-x*w/2,y,z*16.87,w,h,.2);box(roof,stone,x*16.87,y,b-z*w/2,.2,h,w);}}
    // South blocks, north wall and steps, forecourt.
    for(const[z,w,h,y]of[[8.9,4.6,14.95,13.2],[.8,7.6,11.15,9.3]]){box(blocks,grey,-24.42,h/2,z,6.6,h,w);box(blocks,dark,-24.42,y,z,6.64,2,w-.7);box(blocks,dark,-24.42,y,z,5.9,2,w+.04);}box(body,grey,-18.4,6.6,13.3,2.4,3.7,7.2);
    slab(ground,pave,[[-19.7,-17.2],[31,-17.2],[31,19],[19,19],[19,FENCE],[-19.7,FENCE]],-.15,.17);slab(ground,pave,[[-41,-17.9],[-17.3,-17.9],[-17.3,10],[-41,10]].map(([x,z])=>[z<-2?Math.max(x,-32.3):x,z]),0,LOW);
    // Forecourt: raised deck with its glass wall, grey steps, turquoise steps, ramp and planted bank.
    {const at=(...p)=>p.map(([s,d])=>SD(s,d));slab(plaza,step,at([331.95,18.2],[334.05,18.2],[334.2,20.7],[343.7,19.4],[343.8,16],[345.9,16],[345.9,22.6],[344.5,23.2],[334.9,24.5],[334.85,29.1],[331.95,29.1]),0,.5);
      slab(plaza,brick,at([334.15,24.5],[334.85,24.5],[335.2,29.1],[334.25,29.1]),0,2.5);slab(plaza,brick,at([340.2,28.5],[344.6,25.4],[345.4,26],[345.4,30],[343,29.8]),0,3.1);for(const[x,z]of[SD(348.5,20.2)])box(plaza,leaf,x,.9,z,6,1.8,5.6);{const[x,z]=SD(348.6,26);box(plaza,leaf,x,1.5,z,6.6,3,4.6);}
      for(let i=0;i<4;i++)box(yard,teal,4.8,(.93+i*.43)/2,-.48-i*.96,9.6,.93+i*.43,.98);box(yard,step,4.6,1.1,-5.2,9.6,2.2,3.4);{const[x,z]=SD(333,18.35);box(plaza,dark,x,.38,z,2.1,.76,.3);box(plaza,steel,x,1.88,z,2.1,.07,.07);}}
    box(base,step,0,.75,20.4,13.6,1.5,4.2);box(ground,leaf,0,1.55,20.2,2.8,1.4,3.6);for(const[x,w]of[[-13.4,9.2],[13,9]])box(ground,leaf,x,.75,21.7,w,1.5,6.6);
    box(ground,steel,-12.5,1.3,FENCE,14.2,1.6,.08);box(ground,steel,12.6,1.3,FENCE,12.4,1.6,.08);box(ground,steel,.4,1.2,FENCE,10.8,2.2,.06);
    for(let i=0;i<9;i++)box(ground,step,26,.4*(i+1),17.6-i*1.85,8,.8*(i+1),1.86);
    box(ground,grey,18.6,3.5,-1.5,1.0,7,32);for(let i=2;i<WALL.length;i++){const[z0,h0]=WALL[i-1],[z1,h1]=WALL[i];box(ground,stone,19.2,(h0+h1)/4,(z0+z1)/2,.4,(h0+h1)/2,z1-z0);}box(ground,step,25.4,3.6,-9,12.2,7.2,16.6);slab(ground,lawn,[[-16,-24.6],[31.5,-24.6],[31.5,-17.2],[-16,-17.2]],0,7.2);slab(ground,lawn,[[-32.3,-24.6],[-19.5,-24.6],[-19.5,-17.2],[-32.3,-17.2]],0,LOW);
    {const out=(i,w)=>{const a=BANK[Math.max(0,i-1)],b=BANK[i],c=BANK[Math.min(BANK.length-1,i+1)],n=(p,q)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1])||1;return[-(q[1]-p[1])/l,(q[0]-p[0])/l];},u=i?n(a,b):n(b,c),v=i<BANK.length-1?n(b,c):u,k=w/Math.max(.5,1+u[0]*v[0]+u[1]*v[1]);return[b[0]+(u[0]+v[0])*k,0,b[1]+(u[1]+v[1])*k];},p=[];
      for(let i=1;i<BANK.length;i++){const a=[BANK[i-1][0],BANK[i-1][2],BANK[i-1][1]],b=[BANK[i][0],BANK[i][2],BANK[i][1]],c=out(i,BANK[i][3]??6.5),d=out(i-1,BANK[i-1][3]??6.5);p.push(...a,...c,...b,...a,...d,...c);}
      const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.computeVertexNormals();const x=mat(0x3d4d31,.95);x.side=T.DoubleSide;ground.add(new T.Mesh(g,x));}
    for(const[x,y,z,h]of[[11.8,.8,21.6,13.5],[-27,2.3,-20.5,13],[-13,7,-22,14],[-3,7,-22,15],[8,7,-22,14],[17.5,7,-21,13],[27,7,-20,12],[-28.2,2.8,11.6,12]])tree(ground,x,y,z,h);
  }
  const views={
    orbit:{target:[0,11.5,2],theta:.52,phi:1.10,span:50,frameWidth:64},
    nathan:{target:[0,13.2,15],theta:-.10,phi:1.19,distance:52,fieldOfView:44},
    entrance:{target:[0,4.7,17.2],theta:.10,phi:1.49,distance:17,fieldOfView:45},
    dome:{target:[0,20.5,1.5],theta:.56,phi:1.25,distance:30,fieldOfView:42},
    minaret:{target:[-15.6,19.2,15.4],theta:-.52,phi:1.40,distance:19.5,fieldOfView:42},
    park:{target:[17,8.5,4],theta:.80,phi:1.22,distance:37,fieldOfView:46},
    roofs:{target:[0,15,0],theta:.42,phi:.62,span:52,frameWidth:66},
    night:{target:[0,11.6,14.5],theta:-.12,phi:1.17,distance:46,fieldOfView:46,lightScale:[.13,.17,.14],exposure:1.26,note:"入夜：石級燈帶、窗花後的燈光、大堂與門廊；亮度按 2019、2022 年照片估計"}
  };
  for(const v of Object.values(views)){v.target=v.target.map(q=>q*K);for(const k of["span","frameWidth","distance"])if(v[k])v[k]*=K;}
  return done(views);
};
