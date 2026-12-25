// The four streets round the theatre, the red brick pavement of Shanghai Street, and the plaza beside the Red
// Brick Building: unobstructed main entrance steps (02.jpg, 34.jpg), photo-aligned signs (04.jpg, 06.jpg),
// soft feathery entrance cypresses (35.jpg), dense dark-barked corner tree seated cleanly in granite planter with
// ornate wrought-iron fence & variegated hedge (13.jpg), and Waterloo Road No. 8's curved cantilevered podium
// soffit, glazed atrium, 3 tiers of lit open glass-railed galleries & articulated east edge (18.jpg, 12.jpg, 19.jpg).
window.ymtStreet=L=>{
  const {kit,m,D,B,sheet,shade,HOLD,edge,detail}=L,{T,hk,pi,mat,box,tube,beam,face,slab,base,ground}=kit,{A,R}=D,Y=-.10;
  const rs=window.HK_PROPS.roadside({hk,group:ground,seed:"ymt-theatre"});
  const g=window.HK_PROPS.garden({group:ground,seed:"ymt-theatre"});
  const flat=(mt,pts,y,hole)=>{const s=new T.Shape(pts.map(([x,z])=>new T.Vector2(x,-z)));if(hole)s.holes.push(new T.Path(hole.map(([x,z])=>new T.Vector2(x,-z))));const o=new T.Mesh(new T.ShapeGeometry(s).rotateX(-pi/2),mt);o.position.y=y;o.receiveShadow=true;ground.add(o);return o;};
  const END=`float yEnd(vec2 w){return smoothstep(-42.,-33.,w.x)*(1.-smoothstep(47.,54.,w.x))*smoothstep(-43.,-34.,w.y)*(1.-smoothstep(50.5,57.,w.y));}`;
  const clear={transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1};

  // ---- Carriageways: concrete bays on the three narrow streets, asphalt on Waterloo Road; paint in the shader.
  const road=mat(0x8f8d86,.95,0,clear);
  shade(road,"road",HOLD+`
    vec2 w=P.xz;float inW=smoothstep(27.2,27.7,w.y)*(1.-smoothstep(48.8,49.2,w.y)),grit=near*(.30*(hsHash(floor(w*150.))-.5)+.24*(hsValue(w*62.)-.5));
    bool alongX=(w.y>27.4&&w.y<49.)||(w.y<-23.4&&w.y>-29.7&&w.x>-4.3&&w.x<34.4);vec2 a=alongX?w:w.yx;
    vec3 conc=vec3(.196,.191,.178)*(.80+.30*hsValue(w*.23)+.12*hsValue(w*1.7)),tar=vec3(.118,.116,.113)*(.80+.34*hsValue(w*.17)+.14*hsValue(w*1.3));
    vec2 bay=vec2(6.,3.55),id=floor(a/bay+.13),r=fract(a/bay+.13)*bay,e=min(r,bay-r);
    conc*=.90+.20*hsHash(id);conc=mix(conc,vec3(.16,.157,.15),step(.90,hsHash(id+5.))*.8);conc*=1.-.62*yLine(min(e.x,e.y),.03,fw);
    float crack=abs(hsValue(w*vec2(.7,.5)+hsValue(w*2.7)*.35)-.5);conc*=1.-.38*(1.-smoothstep(.002,.008+fw*.5,crack))*smoothstep(.5,.7,hsValue(w*.21+20.))*near;
    vec2 g0=vec2(a.x/9.,a.y/2.6),c0=floor(g0),q0=fract(g0);float cut=step(.74,hsHash(c0+5.))*step(.1,q0.x)*step(q0.x,.2+.7*hsHash(c0+7.))*step(.14,q0.y)*step(q0.y,.86);tar*=mix(1.,mix(.72,1.22,hsHash(c0+9.)),cut);
    vec3 c=mix(conc,tar,inW);
    c*=1.-.20*exp(-pow(abs(fract(a.y/1.72)-.5)*3.4,2.))*(.5+.5*hsValue(vec2(a.x*.2,a.y*1.4)));
    c*=1.-.15*smoothstep(.64,.92,hsValue(vec2(a.x*.35,a.y*2.4)+8.));c*=1.+grit;
    float y0=0.,w0=0.;vec2 f=w;
    #define BOX(x0,x1,z0,z1) (step(x0,f.x)*step(f.x,x1)*step(z0,f.y)*step(f.y,z1))
    #define DASH(v,on,off) step(fract((v)/((on)+(off)))*((on)+(off)),on)
    vec4 bx[2];bx[0]=vec4(30.9,42.6,28.9,48.0);bx[1]=vec4(-17.9,-2.9,27.6,48.0);
    for(int i=0;i<2;i++){vec4 b=bx[i];float in1=BOX(b.x,b.y,b.z,b.w);float d=min(min(w.x-b.x,b.y-w.x),min(w.y-b.z,b.w-w.y));
      float dg=min(yNear(3.3,(w.x+w.y)*.7071),yNear(3.3,(w.x-w.y)*.7071));y0=max(y0,in1*max(yLine(dg,.16,fw),yLine(abs(d-.10),.20,fw)));}
    float n1=BOX(26.0,30.3,28.4,37.3)+BOX(26.0,30.3,39.0,48.3)+BOX(-25.6,-20.6,28.6,37.3)+BOX(-25.6,-20.6,39.0,48.3);y0=max(y0,n1*yLine(yNear(.80,w.y),.40,fw));
    float n2=BOX(34.7,42.2,22.8,27.0)+BOX(-15.0,-4.6,21.6,26.4)+BOX(34.7,42.2,50.4,54.)+BOX(-15.0,-4.6,50.4,54.);y0=max(y0,n2*yLine(yNear(.90,w.x),.42,fw));
    float ks=BOX(34.4,42.5,-40.,20.5)*min(abs(w.x-34.72),abs(w.x-42.18)),kk=BOX(-15.3,-4.3,-40.,20.)*min(min(abs(w.x+4.60),abs(w.x+4.82)),min(abs(w.x+15.0),abs(w.x+14.78)));
    if(ks>0.)y0=max(y0,yLine(ks,.09,fw));if(kk>0.)y0=max(y0,yLine(kk,.08,fw));
    float sl=BOX(-1.,31.4,-29.6,-23.5);if(sl>.5)y0=max(y0,yLine(min(min(abs(w.y+23.92),abs(w.y+24.12)),min(abs(w.y+29.2),abs(w.y+29.0))),.08,fw));
    float wa=BOX(-2.,25.,28.,30.)+BOX(-60.,-26.,28.,30.)+BOX(45.,60.,28.,30.);y0=max(y0,wa*yLine(min(abs(w.y-28.42),abs(w.y-28.64)),.08,fw));
    float lane=BOX(-1.5,22.8,28.,49.)+BOX(-60.,-27.6,28.,49.)+BOX(46.,60.,28.,49.);w0=max(w0,lane*DASH(w.x,2.,4.)*min(1.,yLine(abs(w.y-31.6),.10,fw)+yLine(abs(w.y-34.7),.10,fw)+yLine(abs(w.y-42.3),.10,fw)+yLine(abs(w.y-45.5),.10,fw)));
    w0=max(w0,BOX(22.9,23.2,28.6,37.3)+BOX(-19.7,-19.4,39.1,48.2)+BOX(34.8,38.3,21.7,22.0)+BOX(-14.8,-4.8,20.4,20.7));
    w0=max(w0,BOX(38.,39.,-40.,20.5)*DASH(w.y,2.,4.)*yLine(abs(w.x-38.45),.10,fw));
    w0=max(w0,BOX(-12.,-7.,-40.,19.5)*DASH(w.y+1.,2.,4.)*min(1.,yLine(abs(w.x+8.05),.10,fw)+yLine(abs(w.x+11.6),.10,fw)));
    float worn=hsValue(w*6.)*.5+hsValue(w*29.)*.32+hsValue(w*1.7)*.35,keep=1.-smoothstep(.66,.86,worn);
    c=mix(c,vec3(.52,.355,.075)*(.84+.24*hsValue(w*3.)),clamp(y0,0.,1.)*(.22+.74*keep));c=mix(c,vec3(.56,.555,.53)*(.86+.2*hsValue(w*3.)),clamp(w0,0.,1.)*(.2+.74*keep));
    outgoingLight=c*lum0;
    if(yNight>.5){float s=exp(-dot(w-vec2(24.,30.),w-vec2(24.,30.))*.012)+exp(-dot(w-vec2(35.5,-14.),w-vec2(35.5,-14.))*.02)+exp(-dot(w-vec2(-14.,-20.),w-vec2(-14.,-20.))*.02)+exp(-dot(w-vec2(-5.5,6.),w-vec2(-5.5,6.))*.02);outgoingLight+=c*vec3(1.,.74,.42)*s*.9;}
    float in0=max(max(BOX(-60.,60.,27.9,48.9),BOX(34.2,42.7,-60.,60.)),max(BOX(-15.5,-4.1,-60.,60.),BOX(-5.,35.,-29.7,-23.4)));
    in0=max(in0,BOX(28.,37.,20.,30.)+BOX(-9.,2.,20.,30.)+BOX(-7.,0.,-26.,-19.)+BOX(30.,37.,-26.,-19.)+BOX(-60.,-13.,18.,30.)+BOX(28.,37.,-34.,-27.)+BOX(-8.,1.,-34.,-27.)+BOX(40.,60.,20.,30.)+BOX(-22.,1.,46.,54.)+BOX(30.,60.,46.,54.));
    diffuseColor.a*=yEnd(w)*clamp(in0,0.,1.);`,END);
  flat(road,[[-44,-46],[56,-46],[56,59],[-44,59]],Y);

  // ---- Pavements. Grey blocks round the theatre, red brick on Shanghai Street.
  const pave=(key,from,to,size,lift,fade="1.")=>{
    const x=mat(0xa09d96,.95,0,clear);
    shade(x,"pave-"+key,HOLD+`
      vec2 w=P.xz,S=vec2(${size});vec2 b=w/S;float row=floor(b.y);b.x+=mod(row,2.)*.5;vec2 id=vec2(floor(b.x),row),r=fract(b)*S,e=min(r,S-r);
      vec3 c=mix(vec3(${from}),vec3(${to}),hsHash(id))*(.80+.34*hsValue(w*.6)+.12*(hsValue(w*2.9)-.5));
      c*=1.+near*(.30*(hsValue(w*88.)-.5));c*=1.-.45*yLine(min(e.x,e.y),.008,fw);
      c*=1.+.20*step(.90,hsHash(floor(w/vec2(2.3,1.7))+11.));c*=1.-.16*smoothstep(.60,.90,hsValue(w*1.1+40.)*.7+hsValue(w*4.3)*.3);
      c*=1.-.35*step(.985,hsHash(floor(w*6.)))*(1.-smoothstep(.02,.045,length(fract(w*6.)-.5)/6.))*near;
      outgoingLight=c*lum0*${lift.toFixed(2)};
      if(yNight>.5)outgoingLight+=c*vec3(1.,.74,.44)*(.22+.6*exp(-dot(w-vec2(21.4,25.6),w-vec2(21.4,25.6))*.03)+.6*exp(-dot(w-vec2(4.,25.),w-vec2(4.,25.))*.03)+.45*exp(-dot(w-vec2(-22.,4.),w-vec2(-22.,4.))*.012));
      diffuseColor.a*=yEnd(w)*(${fade});`,END);return x;};
  const greyP=pave("grey",[.225,.218,.205],[.180,.176,.168],[.225,.1125],1.05);
  const redP=pave("red",[.215,.124,.100],[.168,.100,.084],[.225,.1125],1.10,"smoothstep(-38.,-31.,w.x)*(1.-smoothstep(25.5,28.,w.y+.32*(w.x+18.)))*smoothstep(-36.,-28.,w.y)");
  const redI=pave("redin",[.215,.124,.100],[.168,.100,.084],[.225,.1125],1.10);
  const westP=pave("west",[.225,.218,.205],[.180,.176,.168],[.225,.1125],1.,"1.-smoothstep(44.2,46.6,w.x)");
  const southP=pave("south",[.225,.218,.205],[.180,.176,.168],[.225,.1125],1.,"smoothstep(-34.,-31.3,w.y)");
  const northP=pave("north",[.225,.218,.205],[.180,.176,.168],[.225,.1125],1.,"1.-smoothstep(50.6,53.4,w.y)");

  // Watertight kerbs: proper perpendicular vertex offset for both closed islands AND open street kerbs!
  const isl=D.island;
  const inset=(p,d)=>{const c=[14.,2.];return p.map(([x,z],i)=>{const a=p[(i+p.length-1)%p.length],b=p[(i+1)%p.length];let nx=(b[1]-a[1]),nz=-(b[0]-a[0]);const l=Math.hypot(nx,nz)||1;nx/=l;nz/=l;if((c[0]-x)*nx+(c[1]-z)*nz<0){nx=-nx;nz=-nz;}return[x+nx*d,z+nz*d];});};
  const offsetLine=(pts,d,sideSign)=>{
    const segN=(a,b)=>{const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz)||1;return[sideSign*dz/l,-sideSign*dx/l];};
    return pts.map((p,i)=>{
      const n0=i>0?segN(pts[i-1],p):segN(p,pts[i+1]);
      const n1=i+1<pts.length?segN(p,pts[i+1]):n0;
      let mx=n0[0]+n1[0],mz=n0[1]+n1[1],ml=Math.hypot(mx,mz)||1;
      mx/=ml;mz/=ml;
      const dot=Math.max(.55,mx*n0[0]+mz*n0[1]);
      return[p[0]+mx*(d/dot),p[1]+mz*(d/dot)];
    });
  };
  const inn=inset(isl,.22);
  flat(redI,inn.filter(([x])=>x<10.4).concat([[10.4,-23.32],[10.4,27.62]]).sort((a,b)=>Math.atan2(a[1]-2,a[0]-6)-Math.atan2(b[1]-2,b[0]-6)),0);
  flat(greyP,inn.filter(([x])=>x>10.4).concat([[10.4,-23.32],[10.4,27.62]]).sort((a,b)=>Math.atan2(a[1]-2,a[0]-22)-Math.atan2(b[1]-2,b[0]-22)),0);

  const kerb=mat(0xa39f95,.93,0,{transparent:true});
  shade(kerb,"kerb",HOLD+`outgoingLight*=.80+.30*hsValue(P.xz*1.3)+near*.2*(hsValue(P.xz*70.+P.y*40.)-.5);outgoingLight*=1.-.35*smoothstep(.0,-.10,P.y)*step(abs(n.y),.5);
    outgoingLight*=1.-.45*yLine(yNear(.92,abs(n.y)>.5?(fwidth(P.x)>0.&&(abs(P.z-28.)<.6||abs(P.z+23.6)<.6||abs(P.z+29.6)<.6||abs(P.z-48.9)<.6||abs(P.z-38.2)<1.)?P.x:P.z):q.x),.010,fw);diffuseColor.a*=yEnd(P.xz);`,END);
  const curbStrip=(front,back,closed)=>{
    const n=front.length,m0=closed?n:n-1;
    for(let i=0;i<m0;i++){
      const a=front[i],b=front[(i+1)%n],c=back[(i+1)%n],d=back[i];
      face(ground,kerb,[a[0],Y-.02,a[1]],[b[0],Y-.02,b[1]],[b[0],.005,b[1]],[a[0],.005,a[1]]);
      face(ground,kerb,[a[0],.005,a[1]],[b[0],.005,b[1]],[c[0],.005,c[1]],[d[0],.005,d[1]]);
    }
  };
  curbStrip(isl,inset(isl,.30),true);
  const east=[[-15.3,-46],[-15.3,-34],[-15.3,20.4],[-15.55,22.0],[-16.3,23.6],[-17.6,24.9],[-19.4,25.8],[-40,32.4]];
  const eastBack=offsetLine(east,.30,-1),eastTuck=offsetLine(east,.12,-1);
  curbStrip(east,eastBack,false);flat(redP,[...eastTuck,[-44,33],[-44,-46]],0);

  const westK=[[42.5,-46],[42.5,20.2],[43.0,24.2],[44.2,26.6],[46.5,27.9],[56,27.9]];
  const westBack=offsetLine(westK,.30,1),westTuck=offsetLine(westK,.12,1);
  curbStrip(westK,westBack,false);flat(westP,[...westTuck,[56,-46]],0);

  const southK=[[34.4,-46],[34.4,-32.4],[33.6,-30.5],[31.4,-29.6],[-1.4,-29.6],[-3.6,-30.5],[-4.3,-32.4],[-4.3,-46]];
  const southBack=offsetLine(southK,.30,-1),southTuck=offsetLine(southK,.12,-1);
  curbStrip(southK,southBack,false);flat(southP,southTuck,0);

  for(const[a,b]of[[-2.6,33.2],[43.8,56],[-44,-17.2]]){
    const nk=[[a,59],[a,51.4],[a+.8,49.6],[a+2.6,48.9],[b-2.6,48.9],[b-.8,49.6],[b,51.4],[b,59]];
    curbStrip(nk,offsetLine(nk,.30,-1),false);
    flat(northP,offsetLine(nk,.12,-1),0);
  }
  for(const[a,b]of[[-2,25.6],[30.6,31.9],[-20.2,-19.0],[-44,-26.0],[46,56]]){
    const p=[[a,37.55],[b,37.55],[b,38.95],[a,38.95]];
    const pIn=[[a+.20,37.75],[b-.20,37.75],[b-.20,38.75],[a+.20,38.75]];
    flat(greyP,p.map(([x,z])=>[x===a?a+.12:b-.12,z<38?37.67:38.83]),.002);
    curbStrip(p,pIn,true);
  }

  // ---- Continuous vertical-bar railings (HK standard pedestrian railings + ornate Waterloo No. 8 wrought-iron fence).
  const vRailLists=new Map();
  const addBar=(mt,cx,cy,cz,sx,sy,sz,ry=0)=>{
    let arr=vRailLists.get(mt);if(!arr){arr=[];vRailLists.set(mt,arr);}
    arr.push([cx,cy,cz,sx,sy,sz,ry]);
  };
  const vRail=(pts,mt=m.steel,{y=0,h=1.04,barStep=.145,postStep=1.85,ornate=false}={})=>{
    for(let i=0;i+1<pts.length;i++){
      const[ax,az]=pts[i],[bx,bz]=pts[i+1],len=Math.hypot(bx-ax,bz-az);
      if(len<.05)continue;
      const ang=Math.atan2(-(bz-az),bx-ax),mx=(ax+bx)/2,mz=(az+bz)/2;
      addBar(mt,mx,y+h-.02,mz,len,.040,.040,ang);
      if(ornate)addBar(mt,mx,y+h-.15,mz,len,.028,.028,ang);
      addBar(mt,mx,y+.15,mz,len,.034,.034,ang);
      const np=Math.max(1,Math.round(len/postStep));
      for(let k=0;k<=np;k++){const t=k/np;addBar(mt,ax+(bx-ax)*t,y+h/2,az+(bz-az)*t,.048,h,.048,ang);}
      const nb=Math.max(2,Math.floor(len/barStep));
      for(let k=1;k<nb;k++){const t=k/nb;addBar(mt,ax+(bx-ax)*t,y+.15+(h-.17)/2,az+(bz-az)*t,.016,h-.17,.016,ang);}
      if(ornate){
        // Decorative upper crest scrolls / medallions along Waterloo Road No. 8 fence (13.jpg).
        const nm=Math.max(1,Math.floor(len/.42));
        for(let k=0;k<nm;k++){
          const t=(k+.5)/nm;
          addBar(mt,ax+(bx-ax)*t,y+h-.085,az+(bz-az)*t,.14,.10,.020,ang);
        }
      }
    }
  };
  vRail([[34.05,19.2],[34.05,8.4]],m.steel);
  vRail([[34.05,4.2],[34.05,-19.6]],m.steel);
  vRail([[-15.65,-9.2],[-15.65,19.4]],m.steel);
  vRail([[-16.2,22.8],[-17.6,24.4],[-19.4,25.4],[-31.0,29.1]],m.steel);
  vRail([[-3.95,18.0],[-3.95,9.8]],m.steel);
  vRail([[-3.95,3.8],[-3.95,-4.6]],m.steel);
  vRail([[-3.95,-12.6],[-3.95,-18.8]],m.steel);

  // Tubular railings ONLY outside the Theatre main entrance steps & zebra opening (02.jpg, 34.jpg — entrance steps 100% open!).
  const rail=(...pts)=>rs.rail(pts,{y:0,height:1.05});
  rail([8.6,27.55],[16.6,27.55]);
  for(const z of[-12.4,-15.6,-18.8])rail([-15.65,z+.95],[-15.65,z-.95]);
  rail([1.2,38.25],[24.2,38.25]);rail([-28,38.25],[-34,38.25]);

  // Signals, streetlamps, hydrant, tactile paving, drain covers & grates (unverified orange litter bin deleted per 46.jpg!).
  rs.signal(31.2,27.2,-pi/2,{show:"red"});rs.signal(33.6,22.0,pi,{show:"green"});rs.signal(25.2,38.25,pi/2,{show:"red"});rs.signal(31.3,38.25,-pi/2,{show:"red"});
  rs.signal(23.4,27.3,pi/2,{show:"red",pedestrian:true});rs.signal(-3.3,20.8,0,{show:"red"});rs.signal(-15.9,20.9,pi,{show:"green"});rs.signal(-18.9,25.0,-pi/2,{show:"red"});rs.signal(43.0,22.2,0,{show:"green"});rs.signal(-19.6,38.25,pi/2,{show:"red"});
  rs.lamp(28.9,27.45,0,{height:9.6,reach:1.8});rs.lamp(33.75,-19.9,pi/2,{height:7.8,reach:1.5});rs.lamp(33.75,7.0,pi/2,{height:7.8,reach:1.5});rs.lamp(-3.7,6.6,-pi/2,{height:7.8,reach:1.5});rs.lamp(-20.2,-24.6,pi/2,{height:6.6,reach:1.3});rs.lamp(-15.75,1.0,pi/2,{height:7.8,reach:1.5});rs.lamp(6,38.25,0,{height:9.6,reach:1.8});
  rs.hydrant(17.6,26.75,{color:"red"});
  rs.tactile(26.2,27.45,{count:11,size:.4});rs.tactile(34.0,26.8,{count:10,size:.4,turn:pi/2});rs.tactile(-3.95,21.9,{count:11,size:.4,turn:-pi/2});rs.tactile(-15.7,21.9,{count:7,size:.4,turn:-pi/2});
  for(const[x,z,s]of[[20.2,26.2,.7],[32.9,5.2,.6],[-6.6,-9.0,.7],[37.4,-6,.7],[15.2,-26.4,.7],[-16.9,3.2,.6],[8.0,33.0,.7],[27.6,25.9,.45]])rs.cover(x,z,{y:x<34&&x>-4&&z>-23&&z<28||x<-15.4?0:Y,size:s});
  for(const z of[14,-2,-16])rs.grate(34.62,z,{y:Y,turn:pi/2});for(const z of[12,-6])rs.grate(-4.52,z,{y:Y,turn:pi/2});for(const x of[4,20])rs.grate(x,28.22,{y:Y});
  rs.finish("ymt-theatre_street");

  // ---- Signs: only what dated photographs verify, positioned accurately per 06.jpg & 04.jpg.
  const pole=(x,z,h,c=m.steel,r=.038)=>tube(ground,c,x,h/2,z,r,h,r,12);
  const plate=(x,y,z,turn,w,h,paint,o={})=>{const e=edge([x-Math.cos(turn)*w/2,z+Math.sin(turn)*w/2],[x+Math.cos(turn)*w/2,z-Math.sin(turn)*w/2]);sheet(ground,e,0,y,.055,w,h,paint,{px:256,clear:true,...o});{const b=sheet(ground,e,0,y,.045,w,h,(c,W,H)=>{c.clearRect(0,0,W,H);c.fillStyle="#7d8284";if(o.round){c.beginPath();c.arc(W/2,H/2,W/2-2,0,7);c.fill();}else if(o.point){c.beginPath();c.moveTo(0,0);c.lineTo(W*.83,0);c.lineTo(W,H/2);c.lineTo(W*.83,H);c.lineTo(0,H);c.fill();}else c.fillRect(0,0,W,H);},{px:64,clear:true});b.rotation.y+=pi;}};
  const noEntry=(c,W)=>{c.clearRect(0,0,W,W);c.fillStyle="#b3b0a8";c.beginPath();c.arc(W/2,W/2,W/2-1,0,7);c.fill();c.fillStyle="#b5201d";c.beginPath();c.arc(W/2,W/2,W/2-7,0,7);c.fill();c.fillStyle="#ece9e1";c.fillRect(W*.16,W*.42,W*.68,W*.16);};
  for(const[x,z]of[[27.4,27.3],[32.9,25.2]]){pole(x,z,3.0);plate(x,2.62,z,.5,.76,.76,noEntry,{round:1});}
  // Back corner (19 April 2023, 06.jpg).
  pole(31.2,-22.9,2.7);
  plate(31.2,2.5,-22.9,2.7,.62,.62,(c,W)=>{c.clearRect(0,0,W,W);c.fillStyle="#b5201d";c.beginPath();c.arc(W/2,W/2,W/2-2,0,7);c.fill();c.fillStyle="#ece9e1";c.beginPath();c.arc(W/2,W/2,W/2-28,0,7);c.fill();c.fillStyle="#16181a";c.fillRect(W*.24,W*.40,W*.34,W*.18);c.fillRect(W*.60,W*.45,W*.14,W*.13);for(const x of[.33,.50,.67]){c.beginPath();c.arc(W*x,W*.60,W*.045,0,7);c.fill();}c.strokeStyle="#b5201d";c.lineWidth=20;c.beginPath();c.moveTo(W*.18,W*.18);c.lineTo(W*.82,W*.82);c.stroke();},{round:1});
  plate(31.2,1.95,-22.9,2.7,.46,.46,(c,W)=>{c.fillStyle="#ece9e1";c.fillRect(0,0,W,W);c.fillStyle="#1c4f9c";c.fillRect(6,6,W-12,W-12);c.fillStyle="#ece9e1";c.fillRect(W*.43,W*.34,W*.14,W*.56);c.fillStyle="#b5201d";c.fillRect(W*.22,W*.20,W*.56,W*.16);});
  tube(ground,m.redPost??=mat(0xa32620,.6,.1),33.7,1.35,-20.6,.04,2.7,.04,12);
  plate(33.7,2.85,-20.6,2.7,.42,.62,(c,W,H)=>{c.fillStyle="#ece9e1";c.fillRect(0,0,W,H);c.fillStyle="#1c4f9c";c.fillRect(7,7,W-14,H-14);c.fillStyle="#ece9e1";c.beginPath();c.moveTo(W/2,H*.14);c.lineTo(W*.76,H*.42);c.lineTo(W*.60,H*.42);c.lineTo(W*.60,H*.86);c.lineTo(W*.40,H*.86);c.lineTo(W*.40,H*.42);c.lineTo(W*.24,H*.42);c.fill();});
  plate(33.7,2.05,-20.6,2.7,.46,.82,(c,W,H)=>{c.fillStyle="#e4dfd0";c.fillRect(0,0,W,H);c.fillStyle="#d8a51f";c.fillRect(0,0,W,H*.42);c.fillStyle="#b5201d";c.beginPath();c.arc(W/2,H*.21,W*.30,0,7);c.fill();c.fillStyle="#1c4f9c";c.beginPath();c.arc(W/2,H*.21,W*.23,0,7);c.fill();c.strokeStyle="#b5201d";c.lineWidth=16;for(const s of[-1,1]){c.beginPath();c.moveTo(W*(.5-.17*s),H*.21-W*.17);c.lineTo(W*(.5+.17*s),H*.21+W*.17);c.stroke();}
    c.fillStyle="#1a1a1a";c.textBaseline="middle";c.font='500 40px "PingFang TC","Noto Sans CJK TC",sans-serif';c.fillText("上午",W*.12,H*.55);c.fillText("午夜",W*.12,H*.82);c.font="600 76px Helvetica,Arial,sans-serif";c.fillText("7",W*.62,H*.54);c.fillText("12",W*.50,H*.82);c.font="500 26px Helvetica,Arial,sans-serif";c.fillText("am",W*.16,H*.47);c.fillText("midnight",W*.09,H*.74);});
  // Blue "Hong Kong (W) / 香港(西)" sign moved south to z = -15.45 directly in front of the southernmost poster frame (06.jpg!).
  for(const d of[-.35,.45])pole(33.6-d*.93,-15.45-d*.3,3.1,m.steel,.045);
  plate(33.6,2.72,-15.45,2.83,1.62,.86,(c,W,H)=>{const out=(g)=>{c.beginPath();c.moveTo(W*.17+g*.4,g);c.lineTo(W-g,g);c.lineTo(W-g,H-g);c.lineTo(W*.17+g*.4,H-g);c.lineTo(g*1.2,H/2);c.closePath();c.fill();};
    c.clearRect(0,0,W,H);c.fillStyle="#e6e2d6";out(0);c.fillStyle="#1b4a8f";out(7);c.fillStyle="#e6e2d6";c.strokeStyle="#e6e2d6";c.lineWidth=26;c.beginPath();c.moveTo(W*.22,H*.14);c.lineTo(W*.085,H/2);c.lineTo(W*.22,H*.86);c.stroke();
    c.textBaseline="middle";c.font="500 50px Helvetica,Arial,sans-serif";c.fillText("Hong Kong (W)",W*.29,H*.19,W*.62);c.font='500 58px "PingFang TC","Noto Sans CJK TC",sans-serif';c.fillText("香港(西)",W*.29,H*.47);
    c.save();c.translate(W*.38,H*.78);c.fillRect(-W*.08,-5,W*.16,10);c.beginPath();c.moveTo(-8,0);c.lineTo(22,-H*.17);c.lineTo(34,-H*.17);c.lineTo(16,0);c.lineTo(34,H*.17);c.lineTo(22,H*.17);c.fill();c.fillRect(W*.06,-14,8,28);c.restore();
    c.lineWidth=5;c.strokeRect(W*.72,H*.44,W*.24,H*.42);c.lineWidth=7;for(const y of[.51,.58]){c.beginPath();for(let i=0;i<=24;i++)c.lineTo(W*(.73+.20*i/24),H*(y+.014*Math.sin(i*1.05)));c.stroke();}c.lineWidth=12;c.beginPath();c.moveTo(W*.78,H*.82);c.lineTo(W*.78,H*.74);c.arc(W*.83,H*.74,W*.05,Math.PI,0);c.lineTo(W*.88,H*.82);c.stroke();},{px:512,point:1});
  for(const[x,s]of[[25.0,1],[31.5,-1],[-19.4,-1],[-26.5,1]]){box(ground,m.orange??=mat(0xcf6a1f,.7,0),x,.55,38.25,.34,1.1,.34);plate(x,.82,38.25,s*pi/2,.30,.30,(c,W)=>{c.clearRect(0,0,W,W);c.fillStyle="#ece9e1";c.beginPath();c.arc(W/2,W/2,W/2-2,0,7);c.fill();c.fillStyle="#1c4f9c";c.beginPath();c.arc(W/2,W/2,W/2-12,0,7);c.fill();c.save();c.translate(W/2,W/2);c.rotate(-2.36);c.fillStyle="#ece9e1";c.fillRect(-W*.28,-W*.06,W*.36,W*.12);c.beginPath();c.moveTo(W*.32,0);c.lineTo(W*.04,-W*.17);c.lineTo(W*.04,W*.17);c.fill();c.restore();},{round:1});}
  // Shanghai Street name sign & blue Yau Ma Tei Theatre pedestrian sign shifted north toward Waterloo Rd crossing (04.jpg!).
  for(const z of[11.35,12.25])pole(-16.2,z,2.2);
  plate(-16.2,2.05,11.8,pi/2,1.45,.36,(c,W,H)=>{c.clearRect(0,0,W,H);c.fillStyle="#111";c.fillRect(0,0,W,H);c.fillStyle="#ece9e1";c.beginPath();c.moveTo(10,H/2);c.lineTo(52,10);c.lineTo(W-52,10);c.lineTo(W-10,H/2);c.lineTo(W-52,H-10);c.lineTo(52,H-10);c.fill();c.fillStyle="#111";c.textAlign="center";c.textBaseline="middle";c.font="500 74px Helvetica,Arial,sans-serif";c.fillText("Shanghai Street",W/2,H*.32);c.font='500 74px "PingFang TC","Noto Sans CJK TC",sans-serif';c.fillText("上海街",W/2,H*.71);c.font="500 44px Helvetica,Arial,sans-serif";c.fillText("268-342",W*.24,H*.72);c.fillText("346-378A",W*.765,H*.72);},{px:1024});
  pole(-16.2,15.8,2.45);
  plate(-16.2,2.22,15.8,pi/2,.74,.44,(c,W,H)=>{
    c.clearRect(0,0,W,H);
    const rr=(x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();c.fill();};
    c.fillStyle="#ece9e1";rr(0,0,W,H,16);c.fillStyle="#1b4a8f";rr(6,6,W-12,H-12,12);
    c.fillStyle="#ece9e1";
    c.beginPath();c.moveTo(W*.11,H*.24);c.lineTo(W*.17,H*.44);c.lineTo(W*.135,H*.44);c.lineTo(W*.135,H*.78);c.lineTo(W*.085,H*.78);c.lineTo(W*.085,H*.44);c.lineTo(W*.05,H*.44);c.closePath();c.fill();
    c.textAlign="center";c.textBaseline="middle";
    c.font="500 46px Helvetica,Arial,sans-serif";c.fillText("Yau Ma Tei",W*.51,H*.24);c.fillText("Theatre",W*.51,H*.48);
    c.font='500 54px "PingFang TC","Noto Sans CJK TC",sans-serif';c.fillText("油麻地戲院",W*.51,H*.77);
    c.beginPath();c.arc(W*.89,H*.28,W*.032,0,7);c.fill();
    c.strokeStyle="#ece9e1";c.lineWidth=11;c.lineCap="round";
    c.beginPath();c.moveTo(W*.89,H*.36);c.lineTo(W*.89,H*.58);c.lineTo(W*.84,H*.79);c.moveTo(W*.89,H*.58);c.lineTo(W*.94,H*.79);c.moveTo(W*.84,H*.48);c.lineTo(W*.89,H*.41);c.lineTo(W*.94,H*.51);c.stroke();
  },{px:512});

  // ---- Waterloo Road No. 8 Podium Colonnade (18.jpg, 12.jpg, 19.jpg):
  // Curved cantilevered soffit ceiling, massive fluted columns, tall glazed corner atrium lobby, 3 tiers of warmly lit open
  // glass-railed galleries, stepped upper residential podium transfer deck with cascading greenery & articulated east edge!
  const w8Col=mat(0x8d7261,.78,.05),w8Base=mat(0x4b423d,.48,.12),w8Pod=mat(0xb8aa9c,.85,0),w8Dark=mat(0x52443c,.82,0);
  const w8Soffit=mat(0xcac2b6,.88,0);
  const w8Glow=mat(0xf0e4cf,.80,0,{emissive:0xffdfaa,emissiveIntensity:.38});
  shade(w8Col,"w8col",HOLD+`
    outgoingLight*=.92+.12*hsValue(q*1.2)+near*.10*(hsValue(q*55.)-.5);
    outgoingLight*=1.-.24*yLine(yNear(.32,P.y),.008,fw);
    outgoingLight*=1.-.20*yLine(yNear(.24,q.x),.007,fw);`);
  shade(w8Base,"w8base",HOLD+`
    vec3 mir=hsStreet(hkPos,reflect(hsRay(),n));
    outgoingLight=mix(outgoingLight*(.88+.22*hsValue(q*2.5)),mir,.20*mix(1.,.15,yNight));
    outgoingLight*=1.-.28*yLine(min(yNear(.85,q.x),yNear(.75,P.y)),.008,fw);`);
  shade(w8Pod,"w8pod",HOLD+`
    outgoingLight*=.92+.12*hsValue(q*.7)+near*.10*(hsValue(q*45.)-.5);
    outgoingLight*=1.-.16*yLine(yNear(.28,P.y),.008,fw)*step(abs(n.y),.5);`);
  shade(w8Soffit,"w8soffit",HOLD+`
    outgoingLight*=.92+.10*hsValue(P.xz*.45)+near*.08*(hsValue(P.xz*35.)-.5);
    outgoingLight*=1.-.15*yLine(min(yNear(1.8,P.x),yNear(1.8,P.z)),.012,fw);`);
  shade(w8Dark,"w8dark",HOLD+`
    outgoingLight*=.88+.16*hsValue(q*1.4)+near*.10*(hsValue(q*55.)-.5);
    outgoingLight*=1.-.20*yLine(min(yNear(.9,q.x),yNear(.45,P.y)),.010,fw);`);

  const hugeCol=(cx,cz,h=12.45)=>{
    B(ground,w8Base,cx-.78,cx+.78,0,2.75,cz-.78,cz+.78);
    for(const y of[2.56,2.76,2.96])B(ground,m.granite,cx-.82,cx+.82,y-.05,y+.05,cz-.82,cz+.82);
    B(ground,w8Col,cx-.74,cx+.74,2.75,h,cz-.60,cz+.60);
    B(ground,w8Col,cx-.60,cx+.60,2.75,h,cz-.74,cz+.74);
    for(const s of[-1,1]){
      B(ground,w8Dark,cx+s*.74-.04,cx+s*.74+.04,2.75,h,cz-.15,cz+.15);
      B(ground,w8Dark,cx-.15,cx+.15,2.75,h,cz+s*.74-.04,cz+s*.74+.04);
    }
    hk.contact(ground,cx,.02,cz,2.6,2.6,.4);
  };
  for(const[cx,cz]of[[-24.2,-4.0],[-23.8,4.6],[-24.0,14.8],[-31.4,14.8],[-31.4,4.6]])hugeCol(cx,cz,12.45);

  // Curved cantilevered overhang soffit & podium garden deck (18.jpg, 12.jpg, 19.jpg):
  // Sweeping concave curved bay on the south-west corner (between columns at z = 4.6 and z = -4.0) + cantilevered Waterloo corner!
  const curvePts=[];
  curvePts.push([-32.2,16.4],[-22.6,16.4],[-22.6,4.2]);
  // Concave sweeping arch curve inward toward the 3-tier lit galleries (matching 18.jpg & 19.jpg!)
  for(let i=0;i<=12;i++){
    const a=pi*i/12;
    const x=-22.6-2.4*Math.sin(a),z=4.2-8.8*(i/12);
    curvePts.push([x,z]);
  }
  curvePts.push([-22.6,-4.8],[-32.2,-4.8]);
  slab(ground,w8Soffit,curvePts,12.40,.55);
  slab(ground,w8Pod,curvePts,12.95,.82);
  // Crisp curved rim coping + glass/metal terrace railing along podium garden edge.
  for(let i=0;i<curvePts.length;i++){
    const a=curvePts[i],b=curvePts[(i+1)%curvePts.length];
    if(a[0]<-32.0&&b[0]<-32.0)continue;
    beam(ground,w8Dark,[a[0],13.78,a[1]],[b[0],13.78,b[1]],.12);
    beam(ground,m.steel,[a[0],14.72,a[1]],[b[0],14.72,b[1]],.045);
    const eSeg=edge(a,b);
    if(Math.hypot(b[0]-a[0],b[1]-a[1])>.2)eSeg.panel(ground,m.balustrade,0,14.24,0,Math.hypot(b[0]-a[0],b[1]-a[1]),.92,.02);
  }
  // Curved cantilevered recessed upper ceiling dome above the curved gallery bay (18.jpg upper right!).
  const domePts=[];
  for(let i=0;i<=12;i++){const a=-pi/2+pi*i/12;domePts.push([-25.0+3.2*Math.cos(a),-.2+3.6*Math.sin(a)]);}
  slab(ground,w8Glow,domePts,15.45,.30);
  // Recessed warm soffit downlights under the curved cantilever (18.jpg).
  for(const[cx,cz]of[[-25.4,13.6],[-25.4,8.6],[-26.4,2.8],[-26.4,-2.4],[-29.6,12.4],[-25.8,-0.2]])tube(ground,m.down,cx,12.38,cz,.14,.02,.14,12);

  // Upper stepped residential podium transfer levels above y = 13.8 m (eliminating freestanding flat-roof gazebo look in 12.jpg & 18.jpg!).
  B(ground,w8Dark,-32.2,-25.6,13.75,16.1,2.2,14.6);
  B(ground,m.portalGlass,-25.58,-25.55,13.9,15.8,3.2,14.0);
  for(let z=3.4;z<=14.0;z+=1.76)B(ground,m.black,-25.60,-25.52,13.8,15.9,z-.03,z+.03);
  B(ground,w8Pod,-32.4,-24.6,16.05,17.65,1.8,15.4);
  B(ground,w8Col,-32.2,-26.4,17.65,19.4,2.8,14.2);
  for(const z of[4.4,7.4,10.4,13.2])B(ground,m.portalGlass,-26.38,-26.35,17.8,19.2,z-.95,z+.95);

  // Double-height glazed corner lobby atrium (z = 5.2..12.6, x = -31.2..-26.8, 18.jpg & 12.jpg!).
  B(ground,w8Dark,-31.2,-27.1,0,12.4,5.2,12.6);
  B(ground,m.lobby,-27.08,-27.04,.3,12.0,5.5,12.3);
  B(ground,m.window,-26.95,-26.91,.3,12.1,5.3,12.5);
  for(let i=0;i<=4;i++){const z=5.3+7.2*i/4;B(ground,m.steel,-27.02,-26.88,.2,12.2,z-.04,z+.04);}
  for(const y of[3.2,6.0,8.8,11.6])B(ground,m.steel,-27.02,-26.88,y-.045,y+.045,5.3,12.5);
  // Warm interior floor slabs & ceiling lights visible through glazed lobby atrium.
  for(const y of[3.4,6.4,9.4]){B(ground,w8Glow,-29.2,-27.1,y-.10,y+.08,5.4,12.4);for(const z of[6.8,9.0,11.2])tube(ground,m.down,-27.6,y-.12,z,.12,.02,.12,10);}

  // THREE TIERS of warmly lit open glass-railed galleries south of the glazed lobby (18.jpg, 19.jpg)
  // AND wrapped cleanly across the EAST (-X) boundary (x = -31.4) so eye-street/near (79°) sees an articulated lit podium instead of a blank brown wall!
  B(ground,w8Dark,-30.8,-29.4,0,12.4,-4.2,5.3); // recessed core wall behind open galleries
  B(ground,w8Base,-30.8,-27.2,0,3.2,-4.2,5.3);  // ground-floor podium granite lobby plinth
  // Articulated east (-X) ground lobby glazing & entrance portal facing 79° so ZERO blank brown wall ever appears!
  B(ground,m.lobby,-31.22,-31.18,.3,3.0,-3.4,11.8);
  B(ground,m.window,-31.26,-31.23,.3,3.0,-3.4,11.8);
  for(let z=-3.4;z<=11.8;z+=2.53)B(ground,m.steel,-31.30,-31.20,.2,3.1,z-.045,z+.045);
  for(const y of[3.35,6.35,9.35]){
    // West-facing (Shanghai St / Red Brick Building side) open lit gallery tier (18.jpg, 19.jpg).
    B(ground,w8Pod,-29.5,-26.6,y-.16,y+.12,-4.1,5.2);       // cantilevered gallery floor slab
    B(ground,w8Glow,-29.4,-26.7,y+2.58,y+2.72,-4.0,5.1);    // warmly illuminated gallery soffit ceiling
    B(ground,w8Glow,-29.42,-29.36,y+.12,y+2.58,-4.0,5.1);   // warmly lit back gallery corridor wall
    B(ground,m.balustrade,-26.64,-26.61,y+.12,y+1.16,-4.0,5.1); // clear glass gallery balustrade
    beam(ground,m.black,[-26.62,y+1.18,-4.0],[-26.62,y+1.18,5.1],.04);
    for(let z=-4.0;z<=5.1;z+=1.82)B(ground,m.black,-26.65,-26.59,y+.12,y+1.18,z-.025,z+.025);
    for(const z of[-2.6,-.4,1.8,4.0])tube(ground,m.down,-28.0,y+2.56,z,.11,.02,.11,10);

    // East-facing (-X, facing eye-street/near 79°) articulated open lit gallery & glazed clubhouse facade!
    B(ground,w8Pod,-32.2,-30.8,y-.16,y+.12,-4.1,12.2);
    B(ground,w8Glow,-32.1,-30.9,y+2.58,y+2.72,-4.0,12.1);
    B(ground,w8Glow,-30.88,-30.82,y+.12,y+2.58,-4.0,12.1);
    B(ground,m.balustrade,-32.18,-32.15,y+.12,y+1.16,-4.0,12.1);
    beam(ground,m.black,[-32.16,y+1.18,-4.0],[-32.16,y+1.18,12.1],.04);
    for(let z=-4.0;z<=12.1;z+=2.0)B(ground,m.black,-32.20,-32.13,y+.12,y+1.18,z-.025,z+.025);
    for(const z of[-2.2,1.2,4.6,8.0,11.0])tube(ground,m.down,-31.45,y+2.56,z,.11,.02,.11,10);
  }
  // Articulated east edge vertical pilasters framing the 79° elevation cleanly.
  for(const z of[-4.0,1.6,7.2,12.4])B(ground,w8Col,-32.35,-31.75,0,12.45,z-.42,z+.42);

  // Low granite planter beds, dense variegated hedges & ornate dark wrought-iron railings (13.jpg, 12.jpg, 18.jpg).
  const planter=(x0,x1,z0,z1,fence=true,ornate=false,dense=false)=>{
    B(ground,m.granite,x0,x1,0,.42,z0,z1);
    B(ground,m.dark,x0+.12,x1-.12,.39,.44,z0+.12,z1-.12);
    const step=dense?.72:.88;
    const nx=Math.max(1,Math.round((x1-x0)/step)),nz=Math.max(1,Math.round((z1-z0)/step));
    for(let ix=0;ix<nx;ix++)for(let iz=0;iz<nz;iz++){
      const px=x0+.24+(x1-x0-.48)*(ix+.5)/nx,pz=z0+.24+(z1-z0-.48)*(iz+.5)/nz;
      const h=(dense?1.25:1.05)+.24*((ix*7+iz*13)%5)/4;
      g.broadleaf(px,.38,pz,h,{kind:"shrub",spread:dense?1.15:.95,seed:120+ix*19+iz*7});
      // Lush variegated shrub clumps spilling along ornate fence (13.jpg).
      if(dense){
        const varTint=(ix+iz)%3===0?[1.06,.88,.84]:(ix+iz)%3===1?[1.14,1.16,.94]:[.82,.96,.84];
        g.clump(px,.44,pz,"box",.78+.22*((ix+iz)%3)/2,{count:4,tint:varTint,seed:300+ix*11+iz*5,wide:1.15});
      }
    }
    if(fence){
      const pts=[[x1-.06,z0+.06],[x1-.06,z1-.06],[x0+.06,z1-.06]];
      vRail(pts,m.black,{y:.42,h:.86,barStep:.12,postStep:1.35,ornate});
    }
  };
  planter(-19.5,-17.9,.4,13.2,true,true,true);
  // Corner raised granite planter seating the mature corner tree cleanly (NO sprawling roots on bare pavers in 38.jpg/13.jpg!).
  planter(-29.8,-19.8,17.6,22.2,true,true,true);
  planter(-28.2,-26.5,-8.6,-2.4,true,false,false);

  // Merge all vertical-bar railings cleanly into one BufferGeometry per material.
  for(const[mt,bars]of vRailLists.entries()){
    const pos=[],nrm=[],idx=[];
    const v=new T.Vector3(),n=new T.Vector3();
    const faces=[
      [[0,0,1],[[-.5,-.5,.5],[.5,-.5,.5],[.5,.5,.5],[-.5,.5,.5]]],
      [[0,0,-1],[[.5,-.5,-.5],[-.5,-.5,-.5],[-.5,.5,-.5],[.5,.5,-.5]]],
      [[1,0,0],[[.5,-.5,.5],[.5,-.5,-.5],[.5,.5,-.5],[.5,.5,.5]]],
      [[-1,0,0],[[-.5,-.5,-.5],[-.5,-.5,.5],[-.5,.5,.5],[-.5,.5,-.5]]],
      [[0,1,0],[[-.5,.5,.5],[.5,.5,.5],[.5,.5,-.5],[-.5,.5,-.5]]],
      [[0,-1,0],[[-.5,-.5,-.5],[.5,-.5,-.5],[.5,-.5,.5],[-.5,-.5,.5]]],
    ];
    for(const[cx,cy,cz,sx,sy,sz,ry]of bars){
      const cs=Math.cos(ry),sn=Math.sin(ry);
      for(const[fn,pts]of faces){
        const baseI=pos.length/3;
        n.set(fn[0]*cs+fn[2]*sn,fn[1],-fn[0]*sn+fn[2]*cs);
        for(const p of pts){
          const px=p[0]*sx,py=p[1]*sy,pz=p[2]*sz;
          v.set(cx+px*cs+pz*sn,cy+py,cz-px*sn+pz*cs);
          pos.push(v.x,v.y,v.z);nrm.push(n.x,n.y,n.z);
        }
        idx.push(baseI,baseI+1,baseI+2,baseI,baseI+2,baseI+3);
      }
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute("position",new T.Float32BufferAttribute(pos,3));
    geo.setAttribute("normal",new T.Float32BufferAttribute(nrm,3));
    geo.setIndex(idx);
    const mesh=new T.Mesh(geo,mt);mesh.castShadow=mesh.receiveShadow=true;mesh.name="ymt-theatre_vrails";
    ground.add(mesh);
  }

  // ---- Planting: soft feathery textured conifer-card entrance cypresses (35.jpg — ZERO spiky flat triangles!),
  // tightly connected dark-barked corner & plaza trees rooted inside granite planters (14.jpg, 13.jpg, 12.jpg — ZERO floating detached leaves!),
  // cascading podium terrace greenery (12.jpg, 18.jpg) & low-block roof lawn grass clumps.
  const V=(x,y,z)=>new T.Vector3(x,y,z);
  const cypress=(x,z,h,seed)=>{
    const r=hk.rng(seed);
    tube(ground,m.tub??=mat(0x524238,.88,0),x,.23,z,.27,.46,.35,20);
    tube(ground,m.tub,x,.44,z,.37,.05,.36,20);
    tube(ground,m.wood,x,.58,z,.055,.36,.055,8);
    // Soft organic irregular juniper/cypress tufts clothed in tightly packed normal-mapped alpha-cutout "tuft" & "box" conifer foliage cards!
    const tufts=[
      [0,0,.44,h,.44,210],
      [.20,.10,.62,h*.78,.28,65],
      [-.19,.09,.68,h*.69,.27,60],
      [.10,-.18,.74,h*.62,.25,52],
      [-.15,-.14,.52,h*.55,.24,48],
    ];
    for(const[ox,oz,y0,y1,rad,cnt]of tufts){
      // Dark textured evergreen inner core so silhouette stays dense from every angle without showing spiky plastic edges.
      const core=mat(0x162410,1,0),pts=[];
      for(let i=0;i<=8;i++){const t=i/8;pts.push(new T.Vector2(rad*.58*Math.pow(Math.sin(Math.min(1,(1-t)*1.04+.03)*pi*.64),.85),y0+t*(y1-y0-.18)));}
      const l=new T.Mesh(new T.LatheGeometry(pts,10),core);l.position.set(x+ox,0,z+oz);ground.add(l);
      for(let i=0;i<cnt;i++){
        const t=Math.pow(r(),.85),y=y0+t*(y1-y0-.08),a=r()*2*pi;
        const prof=rad*Math.pow(Math.sin(Math.min(1,(1-t)*1.04+.03)*pi*.64),.86)*(1+.14*Math.sin(a*3+y*2.4+seed));
        const rr=prof*(.45+.55*Math.sqrt(r()));
        const px=x+ox+Math.cos(a)*rr,pz=z+oz+Math.sin(a)*rr;
        const out=V(Math.cos(a),.35+.45*t,Math.sin(a)).normalize();
        const upD=V((r()-.5)*.35,1,(r()-.5)*.35).normalize();
        const faceD=V(Math.cos(a+(r()-.5)*1.4),(r()-.5)*.35,Math.sin(a+(r()-.5)*1.4));
        faceD.addScaledVector(upD,-faceD.dot(upD));if(faceD.lengthSq()<1e-4)faceD.set(1,0,0);faceD.normalize();
        const sz=(.24+.14*r())*(1-.38*t);
        const lit=(.52+.42*t)*(.76+.34*r());
        g.card(V(px,y,pz),faceD,upD,sz,sz*1.08,i%3?"tuft":"box",out,[lit*.66,lit*.82,lit*.58],r);
      }
    }
    hk.contact(ground,x,.02,z,1.4,1.4,.5);
  };
  cypress(D.C+3.98,D.ZN+1.96,3.12,11);cypress(D.C-3.98,D.ZN+1.96,2.98,23);

  // Compact dark-barked mature broadleaf tree helper: visible dark branching limbs + tightly connected continuous crown domes
  // (ZERO random canopy holes and ZERO stray outlier leaf cards floating in empty sky per 14.jpg, 12.jpg, 35.jpg!).
  const matureTree=(x,y0,z,height,spread,seed)=>{
    const r=g.near("mtree"+seed),R=spread*.5,bark=p=>{const k=.34+.12*g.noise3(p.x*5,p.y*4,p.z*5,3);return[k*.96,k*.88,k*.78];};
    const forkY=y0+height*.30,crownMidY=y0+height*.62,crownRy=height*.34;
    // Sturdy dark-brown multi-stem trunk rooted firmly inside planter soil.
    for(let s=0;s<2;s++){
      const a0=s*pi+r()*.8,ox=Math.cos(a0)*.18,oz=Math.sin(a0)*.18;
      g.limb([V(x+ox,y0-.15,z+oz),V(x+ox*1.3,y0+height*.18,z+oz*1.3),V(x+ox*.9,forkY+height*.12,z+oz*.9)],.24,.13,7,bark,.8);
    }
    // Primary & secondary dark boughs radiating strictly inside the dense connected crown volume.
    const lobeCenters=[V(x,crownMidY+crownRy*.32,z)];
    const nArms=8;
    for(let i=0;i<nArms;i++){
      const a=i*(2*pi/nArms)+(r()-.5)*.35,len=R*(.52+.24*r()),endY=crownMidY+(r()-.28)*crownRy*.70;
      const p0=V(x,forkY,z),p1=V(x+Math.cos(a)*len*.52,forkY+(endY-forkY)*.55,z+Math.sin(a)*len*.52),p2=V(x+Math.cos(a)*len,endY,z+Math.sin(a)*len);
      g.limb([p0,p1,p2],.12,.038,5,bark);
      lobeCenters.push(p2);
    }
    // Tight continuous overlapping foliage lobes anchored directly onto every branch end & central dome (ZERO detached outlier cards!).
    lobeCenters.forEach((c0,li)=>{
      const lr=li===0?R*.62:R*(.44+.12*((li*5)%3)/2),ly=li===0?crownRy*.66:crownRy*.52;
      const cnt=li===0?165:72;
      for(let i=0;i<cnt;i++){
        const yy=1-2*(i+.5)/cnt,ang=i*2.399963+li*1.7,ss=Math.sqrt(Math.max(0,1-yy*yy));
        const d=V(Math.cos(ang)*ss,yy,Math.sin(ang)*ss);
        const radScale=.62+.34*r(); // strictly bounded inside [0.62, 0.96] of lobe radius -> ZERO floating cards!
        const p=V(c0.x+d.x*lr*radScale,Math.max(y0+1.15,c0.y+d.y*ly*radScale),c0.z+d.z*lr*radScale);
        const out=V(p.x-x,p.y-crownMidY,p.z-z).normalize();
        const lit=(.48+.54*Math.max(0,out.y*.6+.4))*(.78+.32*r());
        const sz=.58+.28*r();
        const upD=out.clone().multiplyScalar(.4).add(V((r()-.5)*.8,.75,(r()-.5)*.8)).normalize();
        const faceD=V(r()-.5,r()-.5,r()-.5);
        faceD.addScaledVector(upD,-faceD.dot(upD));if(faceD.lengthSq()<1e-4)faceD.set(1,0,0);faceD.normalize();
        g.card(p,faceD,upD,sz,sz,i%3?"olive":"box",out.clone().add(V(0,.35,0)).normalize(),[lit*.88,lit*.98,lit*.80],r);
      }
    });
  };
  // Dark-barked dense mature corner tree seated cleanly inside the raised granite planter (13.jpg, 12.jpg, 14.jpg — ZERO floating leaves!).
  matureTree(-25.0,.40,19.6,7.6,8.2,17);
  // Dense connected plaza broadleaf trees behind the Shanghai St planter & railings.
  matureTree(-18.7,.40,2.4,5.8,4.4,4);
  matureTree(-18.8,.40,7.8,6.4,4.8,9);
  matureTree(-19.0,.40,12.2,5.6,4.2,14);
  // Continuous cascading shrubs, ferns & trailing greenery spilling along the Waterloo Road No. 8 curved podium terrace rim (12.jpg, 18.jpg)!
  for(const[px,pz,sd]of[[-23.2,15.8,31],[-25.4,15.8,32],[-27.6,15.8,33],[-29.8,15.8,34],[-31.6,15.8,35],[-23.0,13.6,36],[-23.0,11.2,37],[-23.0,8.8,38],[-23.0,6.4,39],[-23.6,3.6,40],[-24.6,1.2,41],[-24.8,-1.2,42],[-23.6,-3.6,43]]){
    g.broadleaf(px,13.55,pz,1.45+.45*(sd%3)/2,{kind:"shrub",spread:2.35,seed:sd});
    g.fern(px+.25,13.45,pz,.85+.25*(sd%2),{fronds:8,seed:sd+50});
    g.clump(px,13.48,pz,"box",.95,{count:3,seed:sd+80,wide:1.3});
  }
  // Low ornamental grass border clumps tucked neatly along the perimeter of the two Phase 2 low-block roof lawns.
  D.lawns.forEach(([xA,xB,zA,zB],b)=>{
    const q=hk.rng(50+b);
    for(let i=0;i<6;i++){
      const px=xA+.4+(xB-xA-.8)*(i+.5)/6,pz=b===0?zA+.35:zB-.35;
      g.clump(px,A.lt+.19,pz,"grass",.32+.14*q(),{seed:b*20+i});
    }
  });
  g.plant("ymt-theatre_planting");
  return{};
};
