// Victoria Dockside. Survey datum at the centre of the stepped tower, +Z seawards.
// The vertical stone blades are continuous through multiple window bays.
window.buildRosewood=function(detail){
  const {T,pi,root,body,frame,base:b,far,hk,m,v,rand,material,put,slab,edges,rail,tree,shrub,ellipse,car,finish}=kowloonParts(detail,"rosewood");
  const limestone=material("#d8cab8"),cap=material("#e7dac7"),fin=material("#aa9c8a",.47),
    bronze=material("#564338",.38),dark=material("#302a2b",.36),panel=material("#39383b",.4),
    glass=material("#232632",.23),sky=material("#434558",.28),drape=material("#72665a",.48),
    steel=material("#897e70",.34),granite=material("#726b60"),brass=material("#aa8046",.37,{metalness:.5}),
    amber=material("#946d4e",.31),grass=material("#728543"),lit=material("#ffedc1",.35,{emissive:0xffc172,emissiveIntensity:.4});
  for(const mat of [fin,bronze,steel,brass])hk.satin(mat,.55);
  for(const [mat,p,q] of [[limestone,1.43,.78],[cap,1.42,.61],[granite,.24,.14]])hk.masonry(mat,p,q,2);
  hk.glass("tower",glass,.214,273,1.68);hk.glass("bay",sky,.347,273,1.68);hk.glass("suite",amber,.19,273,1.68);
  // A series of setbacks, with shallow projecting bays on the harbour face.
  const podium=[[-24.3,22],[-18.5,22],[-18.5,29],[-17.6,29],[-17.6,32.4],[13.6,32.4],[13.6,29],[18.6,29],[18.6,22],[25.3,22],[25,-25.5],[18.3,-25.5],[18.3,-31.6],[-11.9,-31.6],[-11.9,-28.6],[-18.8,-28.6],[-18.8,-24.9],[-22.6,-24.9],[-22.6,-19],[-24.3,-19]];
  const main=[[-24.3,21.8],[-18.5,21.8],[-18.5,28.9],[18.6,28.9],[18.6,21.8],[25.1,21.8],[25.1,-25.4],[18.3,-25.4],[18.3,-30.1],[-12,-30.1],[-12,-27.3],[-18.8,-27.3],[-18.8,-24.7],[-22.9,-24.7],[-22.9,-19],[-24.3,-19]];
  const high=[[-18.48,28.9],[18.6,28.9],[18.6,-25.4],[13,-25.4],[13,-30.1],[-12,-30.1],[-12,-25.4],[-18.48,-25.4]];
  const summit=[[-12.24,14.75],[18.6,14.75],[18.6,-25.4],[-12.24,-25.4]];
  function shaft(outline,lo,hi,count,tier){
    const pitch=(hi-lo)/count;
    slab(granite,outline,hi-.31,hi,dark);
    edges(outline,(f,w,i)=>{
      const n=Math.max(1,Math.round(w/5.82)),dx=w/n,h=hi-lo,top=tier===2;
      const shadow=w<3.7,wide=shadow?.14:(top?.34:.59);
      f.box(glass,w/2,(lo+hi)/2,-.59,w,h,1.05);
      for(let k=0;k<=n;k++){
        const x=k*dx,end=k===0||k===n,t=end?wide*.72:wide;
        f.box(dark,x,lo+h/2,.063,t+.23,h,.44);
        f.box(fin,x,lo+h/2,.303,t,h,.363);
        f.box(cap,x,lo+h/2,.497,t*.78,h,.054);
        if(!far){
          for(const sign of [-1,1])f.box(steel,x+sign*(t*.5+.066),lo+h/2,.317,.066,h,.22);
          for(let j=1;j<count;j++)f.box(steel,x,lo+j*pitch,.527,t*.82,.033,.038);
        }
        f.box(cap,x,hi+.27,.21,t+.014,.6,.62);
      }
      for(let j=0;j<count;j++){
        const y=lo+j*pitch,tech=(tier===0&&(j===15||j===16||j===count-1))||(top&&j>=count-5);
        const terrace=tier===1&&j===0||top&&j===0;
        f.box(tech?panel:dark,w/2,y+(tech?pitch/2:.43),-.029,w,tech?pitch:.92,.158);
        if(tech){
          const slats=far?3:17;
          for(let k=0;k<slats;k++)f.box(steel,w/2,y+k*pitch/slats,.088,w,.059,.095);
        }else if(!far){
          f.box(steel,w/2,y+.94,.076,w,.071,.089);
          f.box(bronze,w/2,y+pitch-.29,.08,w,.112,.119);
          f.box(steel,w/2,y+.18,.079,w,.051,.09);
        }
        for(let k=0;k<n;k++){
          const x=dx*(k+.5),r=rand(),W=dx-wide-.29;
          if(terrace&&dx>3){
            f.box(dark,x,y+pitch/2,.086,W,pitch-.52,.09);
            f.box(limestone,x,y+.24,.48,W,.44,1.19);
            f.box(m.light,x,y+.96,.874,W,1.02,.079);
            f.box(steel,x,y+1.51,.891,W,.072,.085);
            if(!far)for(let l=-2;l<=2;l++)shrub(f,x+l*W*.181,y+.76,.669,W*.123,.72,.43);
            continue;
          }
          if(!tech&&r>.48){
            const mat=r>.927?amber:r>.66?sky:m.glass;
            f.box(mat,x,y+pitch*.5+.346,-.03,W,pitch-.99,.064);
            if(!far&&r>.77){
              const span=W*(.12+.18*rand());
              f.box(drape,x+(W-span)*.5,y+pitch*.5+.31,.013,span,pitch-1.35,.018);
              for(let l=0;l<3;l++)f.box(bronze,x+W*.5-span*l/3,y+pitch*.5+.31,.032,.039,pitch-1.31,.035);
            }
          }
          if(!far&&!tech&&j%4===2&&dx>4){
            f.box(panel,x,y+pitch-.71,.103,W*.54,.52,.18);
            f.box(steel,x,y+pitch-.97,.236,W*.54,.056,.171);
          }
        }
      }
      for(let k=0;k<n;k++){
        const x=(k+.5)*dx;
        if(dx<3.55)continue;
        for(const sign of [-1,1]){
          const u=x+sign*dx*.259;
          f.box(dark,u,lo+h*.5,.104,.115,h,.248);
          if(!far)f.box(steel,u,lo+h*.5,.234,.064,h,.045);
        }
        if(top||tier===1)f.box(bronze,x,lo+h*.5,.08,.066,h,.156);
      }
      f.box(fin,w*.5,hi+.18,.19,w,.41,.15);
      if(!far&&w>4)rail(f,w*.5,hi,-.61,w,steel);
    });
  }
  shaft(main,32,171,34,0);shaft(high,171,212,10,1);shaft(summit,212,272.36,15,2);
  // Vent housings, grilles, twin runners and inspection walkway.
  for(let i=0;i<3;i++){
    const x=i*8.44-5.12;
    b.box(panel,x,272.69,-6,7.62,.61,28.6);
    for(let j=0;j<6;j++){
      const z=-18+j*4.91;
      b.cyl(steel,x,273.16,z,2.03,.42);b.cyl(dark,x,273.39,z,1.84,.091);
      if(!far)for(let k=-7;k<=7;k++)b.box(steel,x,273.46,z+.226*k,2*Math.sqrt(3.33-(.226*k)**2),.091,.064);
    }
  }
  for(const x of [-10.3,16.4])b.box(steel,x,272.61,-5,.29,.34,36.21);
  function baseWall(f,w,lo,hi,n){
    const h=hi-lo,dx=w/n;
    f.box(glass,w/2,lo+h/2,-.51,w,h,.71);
    for(let j=0;j<=n;j++){
      const x=j*dx;
      f.box(limestone,x,lo+h/2,.13,Math.min(1.63,dx*.31),h,.94);
      if(!far)for(const s of [-1,1])f.box(bronze,x+s*dx*.194,lo+h/2,.041,.108,h,.41);
      if(j===n)continue;
      for(const z of [-.071,.073])f.box(bronze,x+dx*.5,lo+h/2,z,.106,h,.16);
      for(let y=lo+5.2;y<hi-1;y+=5.07){
        f.box(panel,x+dx/2,y,.031,dx*.91,1.44,.32);
        if(!far)for(let k=-4;k<=4;k++)f.box(steel,x+dx/2,y+.141*k,.204,dx*.83,.042,.096);
      }
    }
    f.box(cap,w*.5,hi-.71,.19,w,1.42,1.05);
  }
  slab(limestone,podium,31.5,32);
  edges(podium,(f,w,i)=>baseWall(f,w,i>=2&&i<=6?13.6:.16,32,Math.max(1,Math.round(w/5.7))));
  const annex=[[24.21,6],[36.92,6],[36.92,-40],[25.18,-43],[2,-43],[2,-30],[24.21,-30]];
  slab(m.pale,annex,23.6,24.13);
  edges(annex,(f,w)=>{baseWall(f,w,.24,24,Math.max(1,Math.round(w/5.65)));rail(f,w/2,24.12,0,w)});
  for(let i=0;i<8;i++)tree(b,31,24.16,-35+i*5,3.1+rand()*1.62);
  for(let i=0;i<18;i++)shrub(b,35.6,24.71,-38+i*2.44,1.36,.91,1.35);
  const court=[[-26,22],[-28,64],[-15,64],[26,21],[26,-43],[-26,-43]];
  slab(granite,court,-2.47,5.1,limestone);
  const porch=[[-25,19],[-25,44],[-19,44],[-19,39],[7,39],[17,28],[17,19]];
  slab(cap,porch,12.3,13.7,limestone);
  edges(porch,(f,w,i)=>{
    f.box(dark,w/2,11.72,0,w,1.19,.61);
    f.box(steel,w/2,11.118,.47,w,.165,1.59);
    if(!far)for(let j=.06;j<w;j+=.172)f.box(bronze,j,11.73,.35,.063,1.14,.282);
    if(i>=1&&i<=4)for(let j=.46;j<w;j+=.91)shrub(f,j,13.92,-.74,.79,.62,.72);
  });
  for(let j=0;j<8;j++){
    const x=-16+3.2*j;
    b.box(dark,x,14.04,34.78,1.14,.57,2.27);
    b.box(cap,x,14.37,34.78,1.04,.17,2.17);
    b.beam(cap,[x,14.41,34.19],[x,14.95,33.62],.96,.114);
  }
  for(let j=0;j<14;j++)shrub(b,-16+j*1.67,14.21,32.98,.99,.97,.67);
  for(const x of [-21.6,-15.8,-10,-4.2,1.6,7.4,13.2]){
    b.box(limestone,x,8.64,27.21,1.69,7.19,1.52);
    b.box(bronze,x,5.43,27.21,1.82,.62,1.69);
  }
  b.box(glass,-2,8.45,25.07,35,6.78,.92);
  for(let i=0;i<36;i++)b.box(bronze,-19+i,8.57,25.61,.083,6.78,.167);
  for(let j=0;j<8;j++)for(let i=0;i<6;i++){
    const x=-18+3.48*j,z=27.6+i*1.94;
    b.box(fin,x,12.267,z,3.456,.071,1.91);
    for(const s of [-1,1])b.cyl(lit,x+s*.34,12.167,z,.113,.165);
  }
  const doors=frame(-18.96,35,pi/2,body,5.11);
  doors.box(granite,0,3.57,-1.03,15.04,7.14,1.88);
  for(const s of [-1,1]){
    doors.box(cap,3.81*s,3.41,0,1.43,6.82,.37);
    doors.box(bronze,s*.67,1.96,.103,1.33,3.92,.22);
    doors.box(glass,s*.67,1.92,.261,1.14,3.66,.119);
    doors.box(bronze,s*.67,2.69,.332,1.23,.069,.083);
    doors.box(bronze,s*.67,.22,.332,1.23,.33,.087);
    doors.box(brass,s*.16,1.96,.37,.067,1.26,.137);
    doors.box(steel,s*2.11,2,.079,1.42,3.98,.21);
    doors.box(sky,s*2.11,2,.21,1.22,3.79,.043);
    for(let j=-4;j<=4;j++)doors.box(bronze,s*2.11+j*.136,2,.246,.044,3.79,.069);
    for(const y of [.27,2.69,3.82])doors.box(steel,s*2.11,y,.267,1.41,.088,.095);
    doors.box(m.iron,s*2.7,.79,1.19,.53,1.44,.53);
    shrub(doors,s*2.7,1.66,1.19,.61,.67,.62);
    for(const z of [1.16,3.94]){
      doors.cyl(bronze,s*4.75,3.55,z,.093,5.92);
      for(let u=0;u<4;u++)doors.cyl(lit,s*4.75,2.35+.49*u,z,.124,.183);
    }
  }
  doors.box(bronze,0,4.68,.072,6.19,1.28,.34);
  doors.label("R O S E W O O D",0,4.83,.267,4.44,.601,"#fff2c9","Georgia");
  doors.label("H O N G   K O N G",0,4.41,.269,2.017,.252);
  for(let j=0;j<6;j++)doors.box(m.shade,0,.011,j*.43,5.94,.02,.33);
  // Abstract study of the bronze on the oval island.
  slab(grass,ellipse(b,-9.1,46,5.36,4.24),5.1,5.38,steel);
  b.box(bronze,-9.1,5.47,46,3.4,.29,2.4);
  put(new T.TorusKnotGeometry(1,.365,far?36:128,far?6:16,2,3),bronze,v(-9.1,6.93,46),v(1.16,.98,.69),-.67);
  b.ball(bronze,-9.56,6.27,45.96,.86,.78,.57);
  b.ball(bronze,-8.39,7.48,46.14,.56,.92,.52);
  for(let j=0;j<9;j++){
    b.box(bronze,-18.7,11.2+j*.104,35,.48,.067,8.13);
    b.cyl(lit,-18.29,10.83,31+j,.082,.18);
  }
  car(-3.3,32.27,0,dark,5.1);car(-18.5,51.47,-1.45,m.light,5.1);
  for(let j=0;j<19;j++){
    const x=-15+j*2.09,z=63-j*2.19;
    b.box(cap,x,5.33,z,2.99,.48,.64,.81);
    shrub(b,x,5.58,z,1.31,.52,1.25);
  }
  for(let i=0;i<10;i++)b.cyl(steel,-15+i*1.54,5.48,40.11,.139,.85);
  root.userData.detailViews={
    tower:{target:[0,132,0],theta:.61,phi:1.328,span:319,frameWidth:164,mobile:{span:333,frameWidth:135}},
    pier:{target:[0,24,23],theta:.69,phi:1.85,distance:86,fieldOfView:51},
    drive:{target:[-8,12,35],theta:.17,phi:1.69,distance:28,fieldOfView:53},
    doors:{target:[-19,7.91,35],theta:1.53,phi:1.674,distance:8.59,fieldOfView:48},
    fins:{target:[19,143,26],theta:.77,phi:1.93,distance:28,fieldOfView:47},
    suite:{target:[11,175,29],theta:.72,phi:1.381,distance:20,fieldOfView:44},
    crown:{target:[0,217,0],theta:-.82,phi:1.132,span:144,frameWidth:109},
    back:{target:[0,121,0],theta:-2.37,phi:1.245,span:339,frameWidth:162},
    night:{target:[0,139,0],theta:-.64,phi:1.626,span:313,frameWidth:153,lightScale:[.23,.22,.18]}
  };
  const result=finish(),set=root.userData.setPreviewView;
  root.userData.setPreviewView=key=>{
    set(key);const night=key==="night";
    amber.emissive.setHex(night?0xe49850:0);drape.emissive.setHex(night?0x6d4320:0);
    lit.emissiveIntensity=night?2.61:.4;
  };
  return result;
};
