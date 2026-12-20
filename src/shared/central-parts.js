// Repeated retail, tower and roof junctions in local metres. Edge frames face out.
window.makeCentralParts=(name,detail,seed)=>{
  const k=window.makeLandmarkParts(name,detail);
  const {T,hk,far,mat,metal,glass,pi,box,tube,beam,slab,edge,ring,face,emit,base,ground,body,roof}=k;
  const chalk=mat(0xe5dfcf),limestone=mat(0xc7b6a1),granite=mat(0x544c49),concrete=mat(0x99988f);
  const paving=mat(0xb6b2a9),coal=mat(0x1c2024),shadow=mat(0x101822);
  const steel=metal(0xadaeab),iron=metal(0x3a4147),brass=metal(0xbd8b50),aluminium=metal(0xd9d6c9);
  const warm=mat(0xffd998,.4,.03,{emissive:0xffb74e,emissiveIntensity:.56});
  const shop=glass("retail",0x26313a,.26,17,1.7);
  const windowPane=mat(0x7194a4,.12,.18,{transparent:true,opacity:.23,depthWrite:false,side:T.DoubleSide});
  const rng=hk.rng(seed),sides=[-1,1];
  for(const [m,w,h] of [[paving,.61,.42],[limestone,1.21,.67],[chalk,1.83,.83],[granite,1.13,.65],[concrete,2,1.24]])hk.masonry(m,w,h,1);
  const rect=(w,d,x=0,z=0)=>[[x-w/2,z+d/2],[x+w/2,z+d/2],[x+w/2,z-d/2],[x-w/2,z-d/2]];
  // Inset the backing of each glazed shopfront so a portal has real depth.
  function court(poly,h,wall,depth=2.1,apron=2.2){
    const inner=poly.map(([x,z])=>[x*.85,z*.85]);
    slab(base,shadow,inner,.07,h-.29);
    slab(ground,paving,poly,-.16,.28);
    slab(base,wall,poly,h-.26,.27);
    ring(poly,({panel:p,w})=>{
      p(ground,paving,0,.018,apron/2-.15,w+.23,.21,apron+.31);
      p(ground,concrete,0,-.012,apron,w+.12,.225,.193);
      p(base,coal,0,2.52,-depth-.06,w,4.91,.12);
      p(base,wall,0,h-.25,0,w+.14,.42,.35);
      p(base,steel,0,h+.053,-.067,w+.18,.101,.397);
      if(!far&&w>4){
        p(base,iron,0,h+.032,-.66,w-1.69,.041,.167);
        for(let j=0;j<Math.floor((w-1)/2);j++){
          const u=(j+.5-Math.floor((w-1)/2)/2)*2;
          p(base,steel,u,h+.076,-.66,.062,.084,.236);
        }
      }
      if(!far)for(let j=0;j<Math.floor(w/2.05);j++)
        p(ground,granite,j*2.05-w/2+1,.127,apron-.19,.633,.011,.087);
    });
  }
  // Glass, reveals, soffits, brass rails, window displays. Returns stop at an entrance.
  function arcade(e,l,r,h,frame,step=4.32,theme=0){
    const w=r-l;if(w<.2)return;
    const {panel:p}=e,x=(l+r)/2,n=Math.ceil(w/step),b=w/n;
    const lining=[limestone,granite,iron][theme];
    p(base,shop,x,h/2,-1.21,w,h,.16);
    p(base,frame,x,h-.18,-.36,w,.365,1.69);
    p(base,frame,x,.267,-.26,w,.29,1.88);
    for(let j=0;j<=n;j++){
      const u=l+j*b;
      p(base,frame,u,h/2,-.152,.22,h,.49);
      if(j===n)break;
      const a=u+b/2;
      if(far){p(base,shop,a,h/2,-.053,b-.21,h-.44,.082);continue}
      p(base,lining,a,h/2,-1.102,b-.35,h-.39,.058);
      p(base,windowPane,a,h/2,-.021,b-.19,h-.41,.035);
      p(base,steel,a,h/2,.005,.041,h-.54,.072);
      for(const s of sides){
        p(base,frame,a+s*(b*.5-.15),h/2,-.53,.119,h-.41,1.2);
        p(base,brass,a+s*(b*.5-.164),h/2,.082,.039,h-.52,.065);
      }
      p(base,warm,a,h-.41,-.354,b-.49,.039,.164);
      p(base,frame,a,h*.73,.038,b,.074,.103);
      if(b>1.5)for(let i=-1;i<=1;i++){
        const y=.81+.72*rng();
        const u=a+i*b*.223;
          p(base,j%2?chalk:granite,u,y*.5+.41,-.645,b*.152,y,.525);
          if(theme===2){
            p(base,iron,u,y+.722,-.63,b*.144,.471,.211);
            p(base,aluminium,u,y+.879,-.49,b*.094,.063,.039);
          }else if(theme===1){
            p(base,j%3?brass:steel,u,y+.662,-.617,b*.114,.401,.238);
            for(const s of sides)p(base,brass,u+s*.081,y+.94,-.617,.025,.188,.029);
            p(base,brass,u,y+1.03,-.617,.189,.024,.033);
          }else{
            p(base,granite,u,y+.711,-.645,.429,.494,.308);
            p(base,warm,u,y+.981,-.615,.15,.129,.15);
          }
        p(base,brass,a+i*b*.223,y+.432,-.645,b*.158,.056,.548);
      }
    }
  }
  function letters(e,text,x,y,d,w,h,color="#f6e6c2",font="Arial"){
    if(far)return;
    // The shared label canvas has a 9.6:1 aspect ratio. Keep short names legible.
    const effective=text.replace(/[^\x00-\x7F]/g,"xx").length;
    hk.lettering(base,text,w*Math.max(1,19/effective),h,...e.pt(x,y,d),e.r,color,font);
  }
  function entry(e,x,w,h,text,frame,steps=0,colour="#ffedbe"){
    const {panel:p,pt}=e,b=.13+steps*.147,d=-1.654;
    p(base,shadow,x,h/2,d-.19,w,h,.18);
    p(base,granite,x,b/2,-.78,w,b,2.14);
    for(let j=0;j<steps;j++){
      const t=(steps-j)*.29;
      p(base,limestone,x,.131+j*.147,.23+t-.144,w,.147,.304);
      p(base,steel,x,.204+j*.147,.23+t-.019,w,.022,.052);
    }
    for(const s of sides){
      p(base,frame,x+s*(w/2-.218),h/2,-.593,.464,h,2.38);
      p(base,steel,x+s*(w/2-.442),h/2,-.696,.051,h,1.98);
      if(steps)beam(base,steel,pt(x+s*(w/2-.39),b+.85,.18),pt(x+s*(w/2-.39),1,.18+steps*.29),.054);
    }
    p(base,frame,x,h-.55,-.511,w,1.11,2.191);
    p(base,iron,x,h-.996,.604,w,.096,.104);
    p(base,steel,x,h-.08,.62,w,.082,.092);
    p(base,warm,x,h-1.123,.135,w-.91,.042,.099);
    letters(e,text,x,h-.548,.631,w*.834,.791,colour);
    const n=Math.max(2,Math.round((w-.9)/1.55)),span=(w-.91)/n,ht=h-b-1.12;
    for(let j=0;j<n;j++){
      const u=x+(j+.5-n/2)*span;
      p(base,shop,u,b+ht/2,d,span-.036,ht,.086);
      if(far)continue;
      p(base,windowPane,u,b+ht/2,d+.26,span-.04,ht,.05);
      for(const a of sides){
        p(base,aluminium,u+a*span*.5,b+ht/2,d+.245,.053,ht,.155);
        p(base,steel,u+a*span*.363,b+1.294,d+.371,.04,.837,.097);
      }
      for(const y of [.121,1.24,ht*.813])p(base,steel,u,b+y,d+.281,span,.059,.102);
      for(let i=0;i<3;i++)p(base,warm,u,h-1.131,-.295-i*.581,.097,.037,.102);
      p(base,warm,u,b+ht*.91,d+.085,span*.79,.054,.114);
    }
  }
  function landing(e,x,y,w=5.42,d=1.33){
    const p=e.panel;
    p(base,iron,x,y+1.54,d/2,w,3.63,d+.24);
    p(base,shop,x,y+1.58,d+.132,w-.56,3.02,.18);
    p(base,steel,x,y+3.41,d/2,w+.19,.163,d+.6);
    for(let j=-2;j<=2;j++)p(base,steel,x+w*j*.208,y+1.579,d+.264,.058,3.14,.105);
    for(const a of sides)p(base,steel,x+a*w*.477,y+1.53,d+.165,.2,3.46,.24);
  }
  function equipment(x,z,y,w,d,h,n){
    box(roof,concrete,x,y+h/2,z,w,h,d);
    box(roof,steel,x,y+h+.063,z,w+.19,.17,d+.19);
    if(far)return;
    ring(rect(w,d,x,z),({w:l,panel:p})=>{
      p(roof,iron,0,y+h*.55,.07,l*.91,h*.67,.11);
      for(let i=0;i<h*3.5;i++)p(roof,steel,0,y+h*.231+i*.18,.165,l*.917,.067,.159);
      for(let i=0;i<l/2.8;i++)p(roof,concrete,i*2.8-l*.452,y+h*.55,.166,.142,h*.71,.227);
    });
    for(let i=0;i<n;i++){
      const u=x+w*((i+.5)/n-.5),r=Math.min(1.72,d*.37,w/n*.37);
      tube(roof,iron,u,y+h+.31,z,r,.31,r,20);
      tube(roof,coal,u,y+h+.476,z,r*.88,.05,r*.88,20);
      for(let j=0;j<9;j++)box(roof,steel,u,y+h+.526,z,r*1.76,.035,.047,j*pi/9);
      tube(roof,steel,u,y+h+.555,z,r*.209,.07,undefined,16);
    }
  }
  function parapet(poly,y,m,h=1.18){
    ring(poly,({panel:p,w})=>{
      p(roof,m,0,y+h/2,-.092,w+.039,h,.229);
      p(roof,steel,0,y+h,-.093,w+.096,.082,.322);
      if(!far)for(let j=0;j<w/2;j++)p(roof,iron,2*j-w/2+.1,y+h*.46,-.233,.042,h,.057);
    });
  }
  // Rolled glazing at exposed corners. The Blender profile wraps the arc at each floor.
  function turn(geo,x,z,angle,b,h,n,r,pane,trim){
    const pt=(j,y)=>[x+r*Math.cos(j*pi/40-angle),y,z+r*Math.sin(j*pi/40-angle)];
    for(let j=0;j<20;j++)face(body,pane,pt(j,b),pt(j+1,b),pt(j+1,b+h*n),pt(j,b+h*n));
    if(far)return;
    for(let j=0;j<n;j++)emit(body,trim,geo,x,b+j*h,z,r,h/3.84,r,angle);
  }
  function camera(e,u,y,offset,dist,side=0,phi=1.653,fov=51){
    return {target:e.pt(u,y,offset),theta:e.r+side,phi,distance:dist,fieldOfView:fov,mobile:{distance:dist*1.38,fieldOfView:62}};
  }
  // Split reflective faces at every floor. Tangential edges leave room for
  // the curved glazing and the swept metal caps at the outer corners.
  function curtain(cx,cz,w,d,b,dy,n,r,palette,rail,profile,belt,step){
    const top=b+n*dy,h=top-b;
    box(body,palette[0],cx,b+h/2,cz,w-2*r,h,d-.141);
    box(body,palette[0],cx,b+h/2,cz,w-.141,h,d-2*r);
    ring(rect(w,d,cx,cz),(e,i)=>{
      const {panel:p}=e,L=e.w-2*r,N=Math.round(L/step),dx=L/N;
      const S=i%2===0?1:0;
      for(let j=0;j<n;j++){
        const y=b+dy*j;
        p(body,rail,0,y,.056,L+.06,belt,.14);
        if(far)continue;
        for(let t=0;t<N;t++){
          const x=dx*(t+.5-N/2);
          const a=rng();
          p(body,palette[a<.63?0:a<.84?1:2],x,y+dy*.5,-.024,dx-.024,dy-belt*.87,.073);
          if(a>.956)p(body,steel,x,y+dy*.719,.025,dx*.79,.059,.034);
        }
        p(body,steel,0,y+belt*.479,.113,L,.049,.061);
        p(body,rail,0,y+dy*.781,.055,L,.069,.072);
        if(belt<.4)p(body,rail,0,y+dy*.179,.066,L,.071,.137);
      }
      for(let t=0;t<=N;t++){
        const u=L*(t/N-.5);
        p(body,rail,u,b+h/2,.057,t%4?.074:.117,h,.139);
        if(!far&&t%4===S)p(body,steel,u,b+h/2,.121,.043,h,.076);
      }
      p(roof,rail,0,top,.071,L+.05,.29,.226);
    });
    for(let i=0;i<4;i++){
      const s=i<2?1:-1,t=i===0||i===3?1:-1;
      turn(profile,cx+s*(w/2-r),cz+t*(d/2-r),i*pi/2,b,dy,n,r,palette[0],rail);
    }
    const cap=[];
    for(let i=0;i<4;i++){
      const s=i<2?1:-1,t=i===0||i===3?1:-1;
      for(let j=0;j<=8;j++){
        const a=(1-i-j/8)*pi/2;
        cap.push([cx+s*(w/2-r)+r*Math.cos(a),cz+t*(d/2-r)+r*Math.sin(a)]);
      }
    }
    slab(roof,concrete,cap,top-.103,.209);
  }
  return {...k,curtain,chalk,limestone,granite,concrete,paving,coal,shadow,steel,iron,brass,aluminium,warm,shop,windowPane,rng,
    sides,rect,court,arcade,entry,letters,landing,equipment,parapet,turn,camera};
};
