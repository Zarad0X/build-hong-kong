// Local +Z looks down the entrance stair to Des Voeux Road. The long
// elevations have different folds. Preserve them through the setback levels.
window.buildScb=detail=>{
  const {hk,far,pi,mat,glass,metal,box,tube,beam,oval,slab,edge,ring,body,base,roof,ground,done}=window.makeLandmarkParts("scb",detail);
  const stone=mat(0xb99e90),cap=mat(0xdcc3b2),joint=mat(0x846f66),well=mat(0x3b3433);
  const trim=metal(0xa69989),rail=metal(0xd8c9a6),pave=mat(0xafa99f),step=mat(0xb5b2af);
  const rose=glass("rose",0x654f50,.34,185,3.67),door=glass("lobby",0x304047,.54,16,3.2);
  hk.masonry(stone,1.24,.91,1);hk.masonry(cap,1.38,.92);hk.masonry(pave,.65,.42);
  const west=[[10.4,-14.1],[10.4,-8.5],[10.4,-2.9],[10.4,3],[10.4,8.6],[10.4,14.3]];
  const east=[[-10.8,14.3],[-10.8,12.5],[-8.9,10.6],[-10.8,8.6],[-10.8,6.8],[-8.9,4.9],[-10.8,3],[-10.8,-2.9],[-8.8,-4.8],[-10.8,-6.7],[-10.8,-8.5],[-8.8,-10.4],[-10.8,-12.3],[-10.8,-14.2]];
  const north=[[10.4,19.5],[8.5,21.4],[10.4,23.4],[10.4,25.2],[6.2,29.4],[4.3,29.4],[.5,25.6],[.5,23.8],[-1.3,23.8],[-5.1,20],[-5.1,18.1],[-7,18.1]];
  const south=[[-7,-18],[-5.1,-18],[-5.1,-19.8],[-1.3,-23.6],[.6,-23.6],[.6,-25.5],[4.4,-29.3],[6.2,-29.3],[10.4,-25.1],[10.4,-23.2],[8.5,-21.3],[10.4,-19.4]];
  const lifts=[
    [...west,...north,...east,...south],
    [...west,[10.4,19.5],[6.2,23.8],...north.slice(7),...east,...south.slice(0,5),[6.2,-23.6],[10.4,-19.4]],
    [...west,[6.6,18.1],[-7,18.1],...east,[-7,-18],[6.6,-18]],
    [...west.slice(1,-1),[6.6,12.5],[-7,12.5],...east.slice(2,-2),[-6.9,-12.3],[6.6,-12.3]],
    [...west.slice(2,-2),[6.6,6.8],[-6.9,6.8],...east.slice(5,-5),[-6.9,-6.7],[6.6,-6.7]],
    [[10.4,.05],[8.4,2],[-8.8,2],[-10.8,.05],[-8.8,-1.9],[8.4,-1.9]]
  ];
  const levels=[16.33,75,97,119,141,163,185],random=hk.rng(519);
  const blue=mat(0x0077b3),green=mat(0x34b682);
  function emblem(e,u,y,z,k,g){
    for(const s of [-1,1]){
      const line=[[-.64,.34],[.38,.87],[.62,.74],[.61,.52],[.05,.22]];
      for(let i=1;i<line.length;i++){
        const at=([a,b])=>e.pt(u+s*k*a,y+s*k*b,z);
        beam(g,s===1?blue:green,at(line[i-1]),at(line[i]),k*.24,k*.24);
      }
      oval(g,s===1?green:blue,...e.pt(u+s*k*.56,y-s*k*.12,z),k*.14,k*.14,k*.14);
    }
  }
  lifts.forEach((poly,j)=>{
    const lo=levels[j],hi=levels[j+1],h=hi-lo,n=j===0?16:6,dy=h/n;
    slab(body,stone,poly,lo,h-.5);slab(roof,joint,poly,hi-.5,.5);
    ring(poly,e=>{
      const {panel:p,w}=e;
      p(roof,cap,0,hi-.29,0,w+.06,.58,.33);
      p(roof,well,0,hi-.66,.04,w,.15,.13);
      if(!far)p(roof,trim,0,hi-.04,0,w+.1,.08,.39);
      const logo=j===5&&w>12;
      if(logo){
        p(roof,cap,0,hi-6.34,.03,w,11.1,.14);
        emblem(e,0,hi-6.4,1.04,4.62,roof);
        if(!far)for(let x=-3;x<=3;x++)p(roof,joint,x*1.96,hi-6.4,.22,.086,8.4,.25);
      }
      if(w<2.45||j===5&&w<5){
        p(body,cap,0,lo+h/2,.08,w+.03,h,.16);
        if(!far)for(let i=1;i<n*2;i++)p(body,joint,0,lo+i*dy/2,.166,w,.032,.02);
        return;
      }
      const bays=Math.max(1,Math.round(w/5.65)),pitch=w/bays;
      for(let b=0;b<bays;b++){
        const x=(b+.5)*pitch-w/2;
        for(const s of [-1,1]){
          p(body,cap,x+s*(pitch/2-.14),lo+h/2,.119,.27,h,.33);
          if(!far)p(body,joint,x+s*(pitch/2-.32),lo+h/2,.034,.052,h,.115);
        }
        const width=pitch-.77,cols=Math.max(2,Math.round(width/1.17));
        for(let i=0;i<(logo?3:n);i++){
          const y=lo+dy*(i+.46);
          p(body,rose,x,y,.041,width,1.84,.128);
          if(far)continue;
          for(const s of [-1,1]){
            p(body,s<0?trim:well,x,y+s*.94,.126,width+.12,.086,.24);
            p(body,joint,x,y+1.39*s,.016,width+.12,.029,.04);
          }
          for(let k=0;k<=cols;k++){
            const a=x+width*(k/cols-.5);
            p(body,trim,a,y,.132,.053,1.86,.11);
            p(body,joint,a,y+1.81,.012,.024,1.59,.04);
            if(k<cols&&random()<.18)p(body,trim,a+width/cols/2,y+.72,.113,width/cols-.045,.33,.02);
          }
          p(body,trim,x,y-.59,.121,width,.046,.05);
        }
      }
    });
    if(!far&&j<5)for(const s of [-1,1]){
      const z=s*[26,20.8,15.1,9.5,4.6][j],x=[5.3,2,.2,.2,.2][j];
      box(roof,trim,x,hi+.063,z,2.22,.13,1.41);
      for(let k=-5;k<=5;k++)box(roof,well,x,hi+.14,z+k*.108,1.94,.05,.053);
    }
  });
  // Low stone plinth with recessed door bays on two different streets.
  const plinth=[[-17.6,20],...north.slice(0,10).reverse().slice(0,6),[10.4,25.2],[10.4,-39.8],[-17.6,-39.8]];
  slab(base,stone,plinth,0,16.33);
  function entrance(e,y,h,sign){
    const {panel:p,w,r,pt}=e,width=w-.81,cols=Math.max(2,Math.round(width/1.32));
    p(base,trim,0,y+h/2,.08,width+.4,h,.19);
    p(base,door,0,y+h/2,.2,width,h-.1,.12);
    p(base,well,0,y+1.69,.28,width,3.39,.06);
    for(let k=0;k<=cols;k++)p(base,trim,(k/cols-.5)*width,y+h/2,.34,.139,h,.14);
    for(let a=0;a<h;a+=1.72)p(base,trim,0,y+a,.337,width,.15,.14);
    for(const s of [-1,1]){
      p(base,cap,s*(w/2-.18),8,.18,.37,16,.44);
      if(!far){
        p(base,rail,s*.13,y+1.14,.482,.049,.96,.082);
        for(let j=0;j<2;j++)p(base,rail,s*.13,y+.79+.71*j,.431,.051,.052,.136);
        p(base,well,s*.56,y+.16,.365,.99,.18,.035);
      }
    }
    if(!sign)return;
    p(base,trim,0,y+4.32,.32,width,1.45,.24);
    emblem(e,.94,y+4.32,.58,.46,base);
    if(!far){
      for(const [i,t] of ["standard","chartered"].entries())hk.lettering(base,t,3.32,.45,...pt(-.46,y+4.54-i*.42,.46),r,"#12374c","Helvetica");
    }
  }
  ring(plinth,({panel:p,w})=>{
    for(let i=1;i<=8;i++)p(base,joint,0,i*2,.021,w,.035,.044);
    p(base,cap,0,16.15,.1,w,.34,.38);
  });
  entrance(edge([-11.65,20],[-5.1,20]),4,11.28,true);
  entrance(edge([-5.1,20],[-1.3,23.8]),4,11.28,true);
  entrance(edge([.5,25.6],[4.3,29.4]),.17,15.11,true);
  entrance(edge([6.2,29.4],[10.4,25.2]),.2,14.9,true);
  for(let i=0;i<5;i++)entrance(edge([10.4-i*5.6,-39.8],[4.8-i*5.6,-39.8]),.16,14.7,i===2);
  for(let i=0;i<9;i++)entrance(edge([-17.6,-39.6+i*6.6],[-17.6,-33+i*6.6]),.16,14.5,false);
  // Return wall along the west lot line. Recessed stone panels and
  // expansion joints continue underneath the stepped tower.
  for(let i=0;i<11;i++){
    const z=-36.8+i*5.87;
    box(base,joint,10.46,8.13,z,.07,15.94,.056);
    box(base,cap,10.54,7.98,z+.18,.21,15.94,.18);
    if(i<3)entrance(edge([10.4,z+2.77],[10.4,z-2.77]),.15,13.7,false);
  }
  slab(base,step,[[-14,20],[-5.1,20],[-1.3,23.8],[-.62,23.8],[-.62,24.03],[-14,24.03]],0,4);
  for(let i=0;i<24;i++){
    const y=4-i*.16,z=24.075+i*.214,x=-.75;
    box(base,step,(x-14)/2,y/2,z,14+x,y,.222);
    if(!far)box(base,cap,(x-14)/2,y-.015,z+.111,14+x,.035,.037);
  }
  box(base,stone,-14.55,2.6,22,1.17,5.2,4.05);
  for(const x of [-14.55,-.34]){
    const n=24;
    for(let i=0;i<n;i++)box(base,stone,x,2.63-i*.08,29.06-(n-1-i)*.214,1.17,5.26-i*.16,.222);
    const a=29.2-n*.214;
    beam(base,cap,[x,1.43,29.2],[x,1.43+n*.16,a],1.19,.16);
    for(const s of [-1,1]){
      beam(base,rail,[x+s*.69,.93+n*.16,a],[x+s*.69,.93,29.2],.074);
      for(let i=1;i<n;i+=4)box(base,rail,x+s*.603,.92+.16*i,29.2-i*.214,.21,.061,.058);
    }
    box(base,stone,x,1.01,29,1.52,2.02,1.42);oval(base,cap,x,2.63,29,.61,.61,.61);
  }
  box(ground,pave,-3.58,-.059,-5,29.8,.28,77);
  for(const z of [33.2,-43.36])box(ground,step,-3.58,.056,z,29.8,.18,.34);
  if(!far)for(let i=0;i<9;i++){
    const x=-13.6+i*2.1;tube(ground,trim,x,.54,30.38,.047,.93);tube(ground,trim,x,.15,30.38,.19,.13);
    if(i!==3&&i<8)for(const s of [-1,1])beam(ground,well,[x+1.05,.64,30.38],[x+1.05+s*1.05,.96,30.38],.027);
  }
  hk.contact(ground,-3,.103,-3,43,96,.65);
  return done({
    orbit:{target:[0,91,0],theta:-.87,phi:1.32,span:216,frameWidth:81},
    stairs:{target:[-5,7,23],theta:-.19,phi:1.78,distance:23,fieldOfView:53},
    doors:{target:[-5.1,7.4,21],theta:-.13,phi:1.76,distance:10.3,fieldOfView:57},
    glass:{target:[-4,69,19],theta:-.64,phi:1.75,distance:22,fieldOfView:48},
    crown:{target:[0,163,0],theta:-.58,phi:1.27,distance:59,fieldOfView:52},
    setbacks:{target:[0,117,0],theta:-1.24,phi:.67,distance:139,fieldOfView:58},
    rear:{target:[-3,12,-37],theta:2.82,phi:1.74,distance:45,fieldOfView:51},
    plan:{target:[-2,80,0],theta:-.3,phi:.13,span:110,frameWidth:78}
  });
};
