// OSM 120833435 and 152073879. +Z faces Salisbury Road, datum at the drive.
window.buildPeninsula=function(detail){
  const {T,pi,root,body,street,frame,base:b,pavement:g,far,studio,hk,m,v,rand,material,put,line,quad,tri,rail,tree,shrub,finish}=kowloonParts(detail,"peninsula");
  const ivory=m.cream,stone=m.pale,white=m.highlight,reveal=m.shade,dark=m.iron,brass=m.brass;
  const stone2=material("#c7bcaa"),green=material("#154638",.39),blue=material("#32679a"),linen=material("#f9f5e6");
  const water=material("#47817b",.32),spray=material("#d3eceb",.32,{transparent:true,opacity:.64,depthWrite:false});
  const windowFrame=material("#584f45",.48),pad=material("#276c60"),gold=material("#f7ca51");
  hk.masonry(stone2,1.11,.54,2);hk.masonry(stone,1.62,.65,2);hk.masonry(ivory,1.86,.86,2);
  const glass=()=>[m.glass,m.glass,m.warm,m.light,m.glass][Math.floor(rand()*5)];
  const W=41.34,I=23.82,F=32.86,C=7.18,R=-32.86;
  const archShapes=new Map();
  function arch(f,x,sill,z,w,spring,h,trim=white){
    const r=w*.5,depth=.34;
    if(!archShapes.has(w)){
      const path=new T.Shape();path.moveTo(-r,0);
      path.absarc(0,0,r,pi,0,true);path.lineTo(r,h);path.lineTo(-r,h);path.closePath();
      archShapes.set(w,new T.ExtrudeGeometry(path,{depth,bevelEnabled:false,curveSegments:far?5:13}));
    }
    f.box(m.glass,x,(sill+spring+r)/2,z-.025,w,spring+r-sill,.05);
    put(archShapes.get(w),trim,f.at(x,spring,z+.016),v(1,1,1),f.t);
    if(far)return;
    for(const s of [-1,1]){
      f.box(windowFrame,x+s*(r-.072),(sill+spring)/2,z+.092,.125,spring-sill,.174);
      f.box(brass,x+s*.104,sill+1.22,z+.219,.036,.72,.046);
    }
    f.box(dark,x,spring,z+.075,w,.122,.172);
    f.box(dark,x,(sill+spring)/2,z+.071,.079,spring-sill,.134);
    for(let i=0;i<13;i++){
      const a=(i+.018)*pi/13,d=(i+.982)*pi/13;
      for(const [k,t,u] of [[r-.047,windowFrame,.067],[r+.057,trim,.393],[r+.16,stone2,.387]]){
        f.beam(t,[x+k*Math.cos(a),spring+k*Math.sin(a),z+u],[x+k*Math.cos(d),spring+k*Math.sin(d),z+u],.102,.135);
      }
    }
    for(const k of [0,.15,.3])f.box(trim,x,spring+r+.077+k,z+.463,.35+k,.161,.198);
  }
  function shopfront(f,len,n,side=false){
    const d=len/n,w=d*.708;
    for(let i=0;i<n;i++){
      const x=d*(i+.5);
      arch(f,x,.08,.017,w,3.65,3.19,stone);
      for(const s of [-1,1]){
        const u=x+s*(w+d)*.25;
        f.box(stone,u,3.47,.21,(d-w)/2,6.91,.445);
        if(!far)for(let j=0;j<12;j++)f.box(stone2,u,.357+j*.52,.441,(d-w)/2,.023,.023);
      }
      if(!far){
        f.box(m.glow,x,3.31,.146,w-.21,.087,.094);
        f.box(brass,x,.165,.185,w,.078,.174);
        if(!side)f.box(dark,x,3.64,.479,w+.035,.43,.81);
      }
      if(side){
        const geo=new T.SphereGeometry(1,14,7,0,pi,0,pi/2);
        put(geo,green,f.at(x,3.56,.45),v(w*.54,1.575,1.81),f.t);
        f.box(green,x,3.49,1.27,w*1.07,.25,1.66);
      }
    }
  }
  function balusters(f,x,y,z,w){
    for(const h of [.075,.615])f.box(white,x,y+h,z,w,.142,.237);
    if(far)return;
    const n=Math.round(w/.203);
    for(let k=0;k<n;k++){
      const u=x+w*((k+.5)/n-.5);
      f.cyl(stone,u,y+.36,z,.043,.504);
      f.ball(white,u,y+.287,z,.081,.128,.081);
    }
  }
  function windowBay(f,x,y,w,h,formal=false){
    const panel=glass();
    f.box(panel,x,y,.037,w,h,.083);
    for(const s of [-1,1])f.box(white,x+s*(w*.5+.083),y,.138,.158,h+.22,.305);
    f.box(white,x,y-h*.5-.078,.205,w+.55,.165,.454);
    f.box(white,x,y+h*.5+.088,.139,w+.438,.168,.335);
    if(far)return;
    for(const sign of [-1,1]){
      f.box(windowFrame,x+sign*(w*.5-.054),y,.093,.079,h,.126);
      f.box(reveal,x+sign*(w*.5+.133),y-h*.5-.204,.171,.167,.253,.243);
      f.box(stone2,x+sign*w*.384,y,.082,w*(.072+.14*rand()),h-.133,.031);
    }
    f.box(dark,x,y,.093,.057,h,.117);
    f.box(windowFrame,x,y+h*.306,.101,w,.061,.102);
    if(formal){
      f.box(white,x,y+h*.5+.183,.21,w+.674,.102,.525);
      for(const sign of [-1,1])f.box(white,x+sign*(w/2+.144),y+h*.5-.122,.244,.215,.287,.205);
    }
  }
  function canopy(f,len,y,d){
    const n=Math.round(len/.177);
    if(far){f.box(blue,len/2,y,d/2,len,1.17,d);return}
    for(let i=0;i<n;i++){
      const x=len*i/n,u=len*(i+1)/n,mat=i%2?blue:linen;
      const bulge=u=>len>40?1.31*Math.max(0,Math.cos(pi*(u/len-.5)*5.5))**2*(Math.abs(u/len-.5)<.1):0;
      const at=(x,a)=>f.at(x,y+.79*Math.cos(a),.1+(d+bulge(x))*Math.sin(a));
      for(let j=0;j<5;j++){
        const a=j*pi/10,t=(j+1)*pi/10;
        quad(mat,at(x,a),at(u,a),at(u,t),at(x,t));
      }
      f.box(mat,(x+u)/2,y-.177,d+.095+bulge(x),u-x+.004,.384,.034);
      f.ball(mat,(x+u)/2,y-.364,d+.095+bulge(x),(u-x)*.506,.068,.025);
      if(i%12===0)f.beam(dark,[x,y-.632,.07],[x,y-.37,d+bulge(x)],.023);
    }
  }
  // Ends have three principal axes. The inner and outer long walls have
  // distinctly different rhythms and continue behind the verandahs.
  function wing(f,w,n,kind){
    const head=kind==="end",inside=kind==="court",front=kind==="main",rear=kind==="rear";
    const step=w/n;
    if(!front)shopfront(f,w,head?4:inside?5:Math.round(w/5),inside);
    for(const [h,H,d,mat] of [[.29,.39,.41,reveal],[6.86,.19,.7,stone2],[7.1,.3,1,white],[7.43,.17,.74,ivory],
      [12.62,.19,.31,white],[32.12,.18,.43,stone],[32.41,.17,.65,white],[36.63,.48,.344,white],[37.31,.34,.71,white],
      [37.78,.26,1.41,stone2],[38.05,.37,1.73,white],[38.32,.16,1.63,white]]){
      f.box(mat,w/2,h,d*.43,w+.225,H,d);
    }
    for(let j=0;j<n;j++){
      const x=step*(j+.5);
      if(!far){
        f.box(white,x-step*.5,37.12,.641,.328,1.34,.867);
        f.box(white,x-step*.5,37.59,.821,.491,.32,1.24);
        f.box(m.glow,x,37.61,.77,step*.67,.083,.116);
        if(j%2===0||head)f.ball(white,x,38.37,.49,.236,.383,.225);
      }
      for(let k=0;k<7;k++){
        const y=[10.02,14.66,18.61,22.56,26.51,30.36,34.51][k];
        if(k===0&&(inside||front))continue;
        if(head&&j===2&&k===6){
          arch(f,x,33.013,.04,2.71,34.27,2.12);
          f.box(white,x,32.96,.212,3.28,.16,.44);
          continue;
        }
        const central=head&&j===2;
        const w=central?2.84:head?1.83:step*(j%3===1?.728:.568);
        const h=k===0?3.61:k===6?2.68:2.29;
        windowBay(f,x,y,w,h,head||k===6||k===0);
        if(central||front&&k===4&&(j===4||j===14)){
          f.box(white,x,y-h*.5,.5,w+.76,.224,1.06);
          balusters(f,x,y-h*.5+.13,1.005,w+.77);
          for(const a of [-1,1])f.box(white,x+a*w*.49,y-h*.5-.29,.436,.207,.48,.75);
        }
      }
      if(!far){
        const u=x-step*.5;
        f.box(ivory,u,34.54,.23,.31,3.91,.46);
        f.box(white,u,36.2,.364,.56,.422,.639);
        if(j%3===0&&kind!=="rear")f.box(m.glow,u,32.61,.508,.26,.12,.23);
      }
    }
    if(head){
      for(const x of [.28,w-.28,step*1.93,step*3.07]){
        f.box(ivory,x,19.88,.149,.549,24.57,.312);
        f.box(white,x,31.84,.214,.694,.63,.426);
      }
    }
    if(inside||front){
      const depth=inside?2.17:2.38;
      f.box(m.glass,w/2,9.742,.056,w,4.38,.12);
      const bays=front?11:6;
      for(let j=0;j<bays;j++){
        const x=(j+.5)*w/bays;
        f.box(dark,x,9.82,.223,.092,4.46,.161);
        if(!far)f.box(m.glow,x,11.56,.17,w/bays*.59,.096,.18);
        f.cyl(ivory,j*w/bays,9.71,depth-.178,.125,4.47);
        balusters(f,x,7.34,depth,w/bays);
      }
      f.box(ivory,w/2,7.244,depth/2,w,.311,depth+.22);
      canopy(f,w,10.94,depth+.24);
    }
    if(rear&&!far)for(let j=0;j<5;j++)f.box(reveal,w*(j+.5)/5,19,.198,.091,36,.145);
  }
  b.box(ivory,0,19.11,(R+C)/2,W*2,37.9,C-R);
  for(const s of [-1,1]){
    b.box(ivory,s*(I+W)/2,19.11,(F+C)/2,W-I,37.9,F-C+.01);
    wing(frame(s<0?-W:I,F),W-I,5,"end");
    wing(frame(s*W,s<0?R:F,s*pi/2),F-R,21,s<0?"west":"east");
    wing(frame(s*I,s<0?F:C,-s*pi/2),F-C,8,"court");
  }
  wing(frame(W,R,pi),2*W,27,"rear");
  wing(frame(-I,C),I*2,19,"main");
  // Tower plan steps inward twice, leaving a glazed spine and exposed lift bays.
  const towerZ=-21.97;
  b.box(stone,0,72.13,towerZ,57.67,68.12,13.86);
  b.box(ivory,0,72.32,towerZ,43.18,68.61,21.21);
  for(const s of [-1,1]){
    const f=frame(0,towerZ+s*10.61,s===1?0:pi);
    f.box(dark,0,72.2,.18,10.01,67.65,.513);
    for(let j=0;j<18;j++){
      const y=40.12+j*3.72;
      for(let i=-2;i<=2;i++)f.box(m.glass,i*1.923,y,.501,1.81,3.54,.199);
      for(const a of [-1,1]){
        for(let i=0;i<3;i++){
          const x=a*(7.82+i*5.17);
          f.box(glass(),x,y,.036,2.79,2.59,.119);
          f.box(white,x,y-1.344,.228,3.312,.137,.487);
          if(!far){
            for(const k of [-1,1])f.box(white,x+k*1.452,y,.167,.157,2.87,.331);
            f.box(dark,x,y,.117,.081,2.59,.097);
            f.box(m.iron,x,y+.752,.148,2.79,.056,.096);
          }
        }
        f.box(m.glass,a*25.22,y,-3.542,6.987,3.54,.16);
      }
    }
    for(const a of [-1,1]){
      for(let j=0;j<4;j++)f.box(m.silver,a*(.5+j)*1.207,72.1,.694,.112,66.72,.277);
      f.box(white,a*21.49,72.72,-1.496,.327,69.04,4.63);
      for(let j=0;j<4;j++)f.box(dark,a*(22.18+j*1.97),72.19,-3.444,.124,67.7,.22);
      for(let j=0;j<18;j++)f.box(m.glass,a*21.684,40.24+j*3.72,-1.531,.121,3.54,3.26);
      f.box(m.glass,13.03*a,108.16,-.68,15.69,5.91,1.43);
      for(let j=0;j<14;j++)f.box(dark,a*13.03+(j-6.5)*1.104,108.38,.068,.069,5.34,.221);
    }
    const end=frame(28.86*s,towerZ,s*pi/2);
    end.box(m.glass,0,72.18,0,13.88,68.06,.14);
    for(let j=-4;j<=4;j++)end.box(m.silver,1.65*j,72.18,.068,.134,68.27,.14);
    for(let j=0;j<=18;j++)end.box(reveal,0,38.23+j*3.72,.083,13.88,.196,.14);
  }
  const circle=(f,mat,y,r,q,d,offset=0)=>{
    for(let i=0;i<q;i++){
      const t=i*2*pi/q,a=t+2*pi/q;
      f.beam(mat,[r*Math.sin(t),y,r*Math.cos(t)],[r*Math.sin(a),y,r*Math.cos(a)],d,offset||d);
    }
  };
  const roof=frame(0,towerZ);
  roof.box(dark,0,108.59,0,44,5.32,19.81);
  roof.box(stone,0,112.52,0,9.84,.39,2.42);
  for(const side of [-1,1]){
    const x=side*13.19,f=frame(x,towerZ);
    for(const s of [-1,1])f.box(white,s*8.29,108.12,0,1.023,7.69,22.47);
    for(const [h,w,H,mat] of [[111.42,23.92,.41,reveal],[111.87,24.37,.53,ivory],[112.29,24.81,.21,white],[112.56,24.59,.25,stone]]){
      f.box(mat,0,h,0,w,H,w);
    }
    f.box(m.glow,0,111.14,10.95,15.97,.107,.44);
    const disk=new T.CylinderGeometry(11.73,11.73,.22,80);
    put(disk,pad,f.at(0,112.72,0),v(1,1,1));
    const mark=f.sub(0,0,-side*.62);
    for(const [r,mat,d] of [[4.63,gold,.43],[11.43,white,.143]])circle(f,mat,112.852,r,72,d,.046);
    for(const s of [-1,1])mark.box(white,s*1.43,112.873,0,.77,.047,4.65);
    mark.box(white,0,112.879,0,3.15,.052,.72);
    mark.box(gold,-side*8.17,112.878,0,7.09,.049,.251);
    if(!far){
      for(const [label,z,w,H] of [["THE PENINSULA",7.12,12.23,1.88],[String(side<0?1:2),-7.44,1.42,2.65]]){
        const tex=hk.canvas(1024,174,c=>{
          c.fillStyle="white";c.textAlign="center";c.font=label.length>2?"bold 126px Georgia":"bold 163px Arial";
          c.fillText(label,512,141,1019);
        });
        const text=new T.Mesh(new T.PlaneGeometry(w,H).rotateX(-pi/2),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}));
        text.position.copy(mark.at(0,112.929,z));text.rotation.y=mark.t;body.add(text);
      }
      for(let i=0;i<48;i++){
        const t=i*pi/24,u=11.79*Math.sin(t),z=11.79*Math.cos(t);
        f.cyl(m.silver,u,112.82,z,.053,.29);
        f.ball(m.glow,u,112.99,z,.087,.074,.087);
      }
    }
  }
  // Cornice returns, plant screens and the upper service courts.
  for(const s of [-1,1]){
    const f=frame(32.54*s,0);
    f.box(stone2,0,38.23,0,16.67,.31,64.37);
    for(const x of [-7.92,7.92])f.box(white,x,38.68,0,.31,.94,64.37);
    for(const z of [-31.77,31.77])f.box(white,0,38.68,z,16.11,.94,.294);
    f.box(reveal,0,38.56,4.67,10.44,.63,27.81);
    f.box(stone,0,38.92,4.67,10.21,.18,27.64);
    if(!far)for(let j=0;j<20;j++)f.box(white,0,39.064,-8+j*1.32,10.36,.136,.114);
    for(let j=0;j<4;j++){
      const z=-27.4+j*4.4;
      f.box(m.silver,s*2.25,39.18,z,4.68,1.61,3.87);
      f.cyl(dark,s*2.25,40.01,z,1.45,.108);
      for(let k=0;k<9;k++)f.box(m.silver,s*2.25,40.09,z,2.86,.05,.039,k*pi/9);
    }
    if(!far)for(let j=0;j<5;j++){
      const x=s*(3+j*4);
      b.box(m.granite,x,38.37,4.27,3.88,.76,1.41);
      shrub(b,x,39,4.27,2.44,.671,.862);
    }
  }
  // The letters on the sandstone string course and the projecting metal canopy
  // belong to different depths. The canopy is supported on the two end piers.
  b.box(ivory,0,20.626,C+.211,34.83,1.53,.294);
  b.label("T H E   P E N I N S U L A",0,20.67,C+.38,33.37,1.87,"#252925","Georgia");
  const entry=frame(0,C);
  for(const s of [-1,1]){
    shopfront(entry.sub(s<0?-I:9.2,0),I-9.2,3);
    entry.box(stone,s*8.827,3.36,.208,1,6.74,.483);
  }
  entry.box(dark,0,2.87,.174,17.45,5.73,.474);
  for(let j=-5;j<=5;j++){
    entry.box(j%3?m.warm:m.glass,1.469*j,2.51,.441,1.36,4.78,.129);
    entry.box(brass,1.469*j+.709,2.498,.55,.057,4.81,.088);
    entry.box(m.glow,1.469*j,4.136,.57,1.35,.098,.149);
    if(!far)entry.box(brass,1.469*j+.49,1.25,.653,.046,.86,.071);
  }
  const lion=far?null:makeHotelLion(T),marble=material("#aaa090",.84),red=material("#b3373d");
  for(const s of [-1,1]){
    const x=s*6.31;
    for(const [y,H,w,mat] of [[.51,.17,1.45,white],[.93,.78,1.17,stone2],[1.36,.143,1.314,stone]]){
      entry.box(mat,x,y,3.41,w,H,w);
    }
    if(lion){
      put(lion,marble,entry.at(x,1.43,3.41),v(1.07,1.07,1.07),-pi/2+s*.052);
      for(const j of [-1,1])entry.ball(dark,x+.206*j,2.598,3.834,.037,.029,.024);
      hk.contact(body,x,.079,C+3.41,2.26,2.43,.81);
    }
    entry.box(stone,s*2.987,2.57,.784,1.407,5.05,.661);
    for(let j=0;j<10;j++)entry.box(reveal,s*2.987,.36+j*.482,1.12,1.399,.029,.026);
    for(let k=0;k<2;k++)entry.box(brass,s*2.987,1.48+k*.64,1.15,.503,.466,.083);
    entry.box(m.granite,s*14,.313,1.22,9.83,.589,1.07);
    for(let i=0;i<14;i++){
      const u=s*(9.64+i*.669);
      shrub(entry,u,.808,1.19,.56,.397,.621);
      if(!far)for(let j=0;j<10;j++)entry.ball(j%3?red:m.glow,u+rand()*.67,1.13+rand()*.22,1.04+rand()*.53,.069,.059,.061);
    }
  }
  entry.box(marble,0,2.64,.707,2.49,4.94,.63);
  entry.box(brass,0,2.84,1.052,2.118,3.22,.117);
  for(let i=0;i<6;i++)entry.box(dark,0,2.84,1.134,.071,2.92,.051,(i-2.5)*.107);
  for(let j=0;j<12;j++){
    const x=j*.77-4.235,z=2.48+1.25*Math.sin(pi*(j+.5)/12);
    entry.box(m.warm,x,9.237,z,.781,3.54,.149);
    entry.box(white,x-.348,9.27,z+.081,.089,3.7,.138);
    balusters(entry,x,7.36,z+.26,.786);
    entry.box(white,x,7.22,z-.358,.805,.274,1.45);
  }
  const marquee=material("#303437",.48);
  for(const [y,h,w,d,mat] of [[5.02,.14,20.1,7.61,brass],[5.48,.81,20.31,7.8,marquee],[5.93,.12,20.51,7.97,dark],[6.067,.134,20.41,7.96,m.silver]]){
    entry.box(mat,0,y,d/2,w,h,d);
  }
  entry.label("T H E   P E N I N S U L A",0,5.483,7.825,15.51,.91,"#ffda9c","Georgia");
  for(const s of [-1,1]){
    entry.box(stone,s*8.21,2.57,6.39,.99,5.16,.92);
    for(let j=0;j<12;j++)entry.box(reveal,s*8.21,.35+j*.391,6.39,1.016,.03,.949);
    for(const h of [.27,4.72])entry.box(white,s*8.21,h,6.39,1.24,.36,1.16);
    for(const x of [8.89,12.08,16.96,21.92]){
      entry.box(dark,s*x,3.63,.605,.314,.915,.426);
      entry.box(m.glow,s*x,3.64,.832,.247,.722,.142);
    }
  }
  if(!far)for(let i=-9;i<=9;i++){
    entry.box(marquee,i,4.923,3.86,.916,.14,7.68);
    for(const d of [1.14,3.57,6.26])entry.cyl(m.glow,i,4.826,d,.094,.056);
  }
  b.box(m.granite,0,.014,23.87,I*2,.086,33.47);
  for(let i=0;i<5;i++)b.box(stone,0,.543-i*.103,8.61+i*.434,12.36,.148,.441);
  b.box(stone,0,.299,7.913,12.36,.62,1.39);
  const basin=frame(0,28.78);
  const basinShape=new T.CylinderGeometry(1,1,1,72);
  for(const [mat,h,H,w,d] of [[stone,.181,.29,7.21,4.032],[dark,.33,.132,6.89,3.78],[water,.405,.051,6.64,3.55]]){
    put(basinShape,mat,basin.at(0,h,0),v(w,H,d));
  }
  for(let i=0;i<64;i++){
    const at=t=>[7.023*Math.cos(t),.489,3.804*Math.sin(t)];
    basin.beam(stone,at(i*pi/32),at((i+1)*pi/32),.239,.262);
  }
  for(let j=0;j<(far?8:37);j++){
    const a=j*2.4,r=.259+.63*rand(),h=.76+2.38*rand();
    let p=basin.at(.071*Math.cos(a),.43,.071*Math.sin(a));
    for(let i=1;i<=7;i++){
      const t=i/7,q=basin.at(r*t*Math.cos(a),.45+4*h*t*(1-t),r*t*Math.sin(a));
      line(spray,p,q,.029);p=q;
    }
    basin.ball(m.glow,.9*Math.cos(a),.432,.9*Math.sin(a),.068,.022,.068);
  }
  b.box(stone,0,.343,24.39,11.56,.6,.952);
  for(let i=-9;i<=9;i++)shrub(b,.588*i,.774,24.39,.624,.304,.553);
  for(const side of [-1,1]){
    const u=side*26.81;
    b.box(stone,u,.29,35.21,21.64,.55,3.81);
    for(let i=0;i<20;i++)shrub(b,u+i-9.51,.791,35.18,.968,.553,1.56);
    if(!far)for(let j=0;j<4;j++){
      b.cyl(dark,side*(20+j*.881),.595,30.6,.109,1.084);
      b.cyl(brass,side*(20+j*.881),1.07,30.6,.118,.069);
    }
  }
  function car(x,z,a){
    const f=frame(x,z,a);
    hk.contact(body,x,.081,z,7.23,3.09,.92);
    f.box(dark,0,.345,0,5.94,.205,1.932);
    const shape=[[-3,.72,.97],[-2.79,.956,1.04],[-2.33,1.006,1.122],[-1.23,.979,1.142],[-.56,.852,1.621],[.1,.817,1.698],[1.276,.843,1.67],[1.97,.936,1.221],[2.72,.983,1.044],[2.95,.787,.921]];
    for(let i=1;i<shape.length;i++){
      const cut=([u,w,h],s)=>[[u,.343,.93*s*w],[u,.91,s*w],[u,1.059,.985*s*w],[u,h,.869*s*w],[u,h+.049,0]].map(q=>f.at(...q));
      for(const s of [-1,1]){
        const A=cut(shape[i-1],s),B=cut(shape[i],s);
        for(let k=0;k<4;k++)quad(k===2&&i>=4&&i<=7||k===3&&(i===4||i===7)?m.glass:green,A[k],B[k],B[k+1],A[k+1]);
        line(m.silver,A[2],B[2],.018);
        if(i===4||i===7)line(green,A[2],B[3],.062);
        if(i===9||i===1)for(let k=0;k<2;k++){
          const a=i===1?A:B;
          quad(green,a[k],a[k+1],a[k+1].clone().setZ(f.at(shape[i===1?0:9][0],0,0).z),a[k].clone().setZ(f.at(shape[i===1?0:9][0],0,0).z));
        }
      }
    }
    f.box(green,-1.99,1.084,0,1.948,.111,1.958);

    for(const s of [-1,1]){
      for(const d of [-1.95,1.886]){
        for(const [k,r,mat] of [[.891,.407,m.seal],[1.01,.266,m.silver],[1.048,.165,dark],[1.061,.141,m.silver]]){
          f.beam(mat,[d,.49,k*s],[d,.49,(k+.109)*s],r);
        }
      }
      f.box(m.silver,0,.484,1.003*s,5.66,.048,.033);
      f.box(m.silver,.44,1.062,.935*s,3.402,.046,.049);
      f.beam(green,[.236,1.091,s*.854],[.236,1.68,s*.724],.058);
      f.box(red,2.932,.86,.72*s,.071,.231,.17);
      f.box(m.glow,-2.98,.891,.718*s,.102,.178,.484);
      f.box(m.silver,-.881,1.161,s*1.069,.281,.143,.283);
      for(const k of [-.022,.374])f.box(m.silver,k,1.015,s*1.023,.211,.046,.041);
    }
    f.box(dark,-2.994,.824,0,.076,.656,.883);
    for(let i=-8;i<=8;i++)f.box(m.silver,-3.046,.825,i*.049,.047,.614,.024);
    f.box(m.silver,-3.023,1.167,0,.131,.087,.894);
    f.ball(m.silver,-2.864,1.312,0,.037,.093,.061);
  }
  car(10.27,18.57,.38);car(-12.21,20.45,2.48);
  g.box(m.paver,0,-.07,1.27,90.42,.196,74.76);
  if(studio){
    g.box(m.granite,0,-.19,39.57,90.42,.43,4.07);
    for(let i=-9;i<=9;i++)g.box(dark,i*1.93,.566,40.93,.062,1.108,.071);
    for(const y of [.24,.61,1.06])g.box(m.silver,0,y,40.93,34.85,.043,.059);
  }
  root.userData.detailViews={
    hotel:{target:[0,55,0],theta:-.397,phi:1.308,span:151,frameWidth:133,mobile:{span:157,frameWidth:118}},
    court:{target:[0,20,16],theta:.024,phi:1.854,distance:63,fieldOfView:54,mobile:{distance:95,fieldOfView:57}},
    drive:{target:[0,5,10],theta:.46,phi:1.69,distance:25,fieldOfView:49,mobile:{distance:36,fieldOfView:56}},
    lions:{target:[-5.46,2.24,10.19],theta:.37,phi:1.618,distance:4.87,fieldOfView:43},
    fountain:{target:[0,6.63,12],theta:-.034,phi:1.66,distance:34,fieldOfView:45},
    arcade:{target:[-32.21,5.8,32],theta:.61,phi:1.71,distance:19,fieldOfView:49},
    veranda:{target:[-14.5,9.94,8],theta:-.35,phi:1.457,distance:13.22,fieldOfView:44},
    tower:{target:[0,82,-12],theta:.75,phi:1.482,span:87,frameWidth:78},
    roof:{target:[0,110,-21],theta:.24,phi:.619,span:39,frameWidth:62},
    rear:{target:[0,41,-7],theta:-2.71,phi:1.14,span:148,frameWidth:147},
    night:{target:[0,47,3],theta:.07,phi:1.467,span:145,frameWidth:125,lightScale:[.38,.27,.36]}
  };
  const result=finish(),switchView=result.userData.setPreviewView;
  result.userData.setPreviewView=key=>{
    switchView(key);
    ivory.emissive.setHex(key==="night"?0x201409:0);
    white.emissive.setHex(key==="night"?0x35210d:0);
    spray.emissive.setHex(key==="night"?0xfa871a:0);
  };
  return result;
};
