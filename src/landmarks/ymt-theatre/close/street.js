// The four streets round the theatre and the red brick pavement of Shanghai Street: kerbs, carriageways with their
// markings, crossings, railings, lamps, signals, signs, planting. Layout from the Lands Department orthophoto and
// the survey plan of the 2019 Heritage Impact Assessment; furniture from the photographs named in the notes.
window.ymtStreet=L=>{
  const {kit,m,D,B,sheet,shade,HOLD,edge}=L,{T,hk,pi,mat,box,tube,beam,face,slab,base,ground}=kit,{A,R}=D,Y=-.10;
  const rs=window.HK_PROPS.roadside({hk,group:ground,seed:"ymt-theatre"});
  const g=window.HK_PROPS.garden({group:ground,seed:"ymt-theatre"});
  const flat=(mt,pts,y,hole)=>{const s=new T.Shape(pts.map(([x,z])=>new T.Vector2(x,-z)));if(hole)s.holes.push(new T.Path(hole.map(([x,z])=>new T.Vector2(x,-z))));const o=new T.Mesh(new T.ShapeGeometry(s).rotateX(-pi/2),mt);o.position.y=y;o.receiveShadow=true;ground.add(o);return o;};
  // Everything that leaves the site fades instead of ending at an edge.
  const END=`float yEnd(vec2 w){return smoothstep(-42.,-33.,w.x)*(1.-smoothstep(47.,54.,w.x))*smoothstep(-43.,-34.,w.y)*(1.-smoothstep(50.5,57.,w.y));}`;
  const clear={transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1};

  // ---- Carriageways: concrete bays on the three narrow streets, asphalt on Waterloo Road; paint in the shader.
  const road=mat(0x8f8d86,.95,0,clear);
  shade(road,"road",HOLD+`
    vec2 w=P.xz;float inW=smoothstep(27.2,27.7,w.y)*(1.-smoothstep(48.8,49.2,w.y)),grit=near*(.30*(hsHash(floor(w*150.))-.5)+.24*(hsValue(w*62.)-.5));
    bool alongX=(w.y>27.4&&w.y<49.)||(w.y<-23.4&&w.y>-29.7&&w.x>-4.3&&w.x<34.4);vec2 a=alongX?w:w.yx;
    vec3 conc=vec3(.196,.191,.178)*(.80+.30*hsValue(w*.23)+.12*hsValue(w*1.7)),tar=vec3(.118,.116,.113)*(.80+.34*hsValue(w*.17)+.14*hsValue(w*1.3));
    // Bays 3.6 m wide and 6 m long, some recast; tar in the joints; tyres and oil.
    vec2 bay=vec2(6.,3.55),id=floor(a/bay+.13),r=fract(a/bay+.13)*bay,e=min(r,bay-r);
    conc*=.90+.20*hsHash(id);conc=mix(conc,vec3(.16,.157,.15),step(.90,hsHash(id+5.))*.8);conc*=1.-.62*yLine(min(e.x,e.y),.03,fw);
    float crack=abs(hsValue(w*vec2(.7,.5)+hsValue(w*2.7)*.35)-.5);conc*=1.-.38*(1.-smoothstep(.002,.008+fw*.5,crack))*smoothstep(.5,.7,hsValue(w*.21+20.))*near;
    vec2 g0=vec2(a.x/9.,a.y/2.6),c0=floor(g0),q0=fract(g0);float cut=step(.74,hsHash(c0+5.))*step(.1,q0.x)*step(q0.x,.2+.7*hsHash(c0+7.))*step(.14,q0.y)*step(q0.y,.86);tar*=mix(1.,mix(.72,1.22,hsHash(c0+9.)),cut);
    vec3 c=mix(conc,tar,inW);
    c*=1.-.20*exp(-pow(abs(fract(a.y/1.72)-.5)*3.4,2.))*(.5+.5*hsValue(vec2(a.x*.2,a.y*1.4)));
    c*=1.-.15*smoothstep(.64,.92,hsValue(vec2(a.x*.35,a.y*2.4)+8.));c*=1.+grit;
    // ---- Paint.
    float y0=0.,w0=0.;vec2 f=w;
    #define BOX(x0,x1,z0,z1) (step(x0,f.x)*step(f.x,x1)*step(z0,f.y)*step(f.y,z1))
    #define DASH(v,on,off) step(fract((v)/((on)+(off)))*((on)+(off)),on)
    // Yellow boxes at both junctions.
    vec4 bx[2];bx[0]=vec4(30.9,42.6,28.9,48.0);bx[1]=vec4(-17.9,-2.9,27.6,48.0);
    for(int i=0;i<2;i++){vec4 b=bx[i];float in1=BOX(b.x,b.y,b.z,b.w);float d=min(min(w.x-b.x,b.y-w.x),min(w.y-b.z,b.w-w.y));
      float dg=min(yNear(3.3,(w.x+w.y)*.7071),yNear(3.3,(w.x-w.y)*.7071));y0=max(y0,in1*max(yLine(dg,.16,fw),yLine(abs(d-.10),.20,fw)));}
    // Signal crossings with yellow bars that run with the traffic.
    float n1=BOX(26.0,30.3,28.4,37.3)+BOX(26.0,30.3,39.0,48.3)+BOX(-25.6,-20.6,28.6,37.3)+BOX(-25.6,-20.6,39.0,48.3);y0=max(y0,n1*yLine(yNear(.80,w.y),.40,fw));
    float n2=BOX(34.7,42.2,22.8,27.0)+BOX(-15.0,-4.6,21.6,26.4)+BOX(34.7,42.2,50.4,54.)+BOX(-15.0,-4.6,50.4,54.);y0=max(y0,n2*yLine(yNear(.90,w.x),.42,fw));
    // Kerb lines, single and double.
    float ks=BOX(34.4,42.5,-40.,20.5)*min(abs(w.x-34.72),abs(w.x-42.18)),kk=BOX(-15.3,-4.3,-40.,20.)*min(min(abs(w.x+4.60),abs(w.x+4.82)),min(abs(w.x+15.0),abs(w.x+14.78)));
    if(ks>0.)y0=max(y0,yLine(ks,.09,fw));if(kk>0.)y0=max(y0,yLine(kk,.08,fw));
    float sl=BOX(-1.,31.4,-29.6,-23.5);if(sl>.5)y0=max(y0,yLine(min(min(abs(w.y+23.92),abs(w.y+24.12)),min(abs(w.y+29.2),abs(w.y+29.0))),.08,fw));
    float wa=BOX(-2.,25.,28.,30.)+BOX(-60.,-26.,28.,30.)+BOX(45.,60.,28.,30.);y0=max(y0,wa*yLine(min(abs(w.y-28.42),abs(w.y-28.64)),.08,fw));
    // White lanes and stop lines.
    float lane=BOX(-1.5,22.8,28.,49.)+BOX(-60.,-27.6,28.,49.)+BOX(46.,60.,28.,49.);w0=max(w0,lane*DASH(w.x,2.,4.)*min(1.,yLine(abs(w.y-31.6),.10,fw)+yLine(abs(w.y-34.7),.10,fw)+yLine(abs(w.y-42.3),.10,fw)+yLine(abs(w.y-45.5),.10,fw)));
    w0=max(w0,BOX(22.9,23.2,28.6,37.3)+BOX(-19.7,-19.4,39.1,48.2)+BOX(34.8,38.3,21.7,22.0)+BOX(-14.8,-4.8,20.4,20.7));
    w0=max(w0,BOX(38.,39.,-40.,20.5)*DASH(w.y,2.,4.)*yLine(abs(w.x-38.45),.10,fw));
    w0=max(w0,BOX(-12.,-7.,-40.,19.5)*DASH(w.y+1.,2.,4.)*min(1.,yLine(abs(w.x+8.05),.10,fw)+yLine(abs(w.x+11.6),.10,fw)));
    float worn=hsValue(w*6.)*.5+hsValue(w*29.)*.32+hsValue(w*1.7)*.35,keep=1.-smoothstep(.66,.86,worn);
    c=mix(c,vec3(.52,.355,.075)*(.84+.24*hsValue(w*3.)),clamp(y0,0.,1.)*(.22+.74*keep));c=mix(c,vec3(.56,.555,.53)*(.86+.2*hsValue(w*3.)),clamp(w0,0.,1.)*(.2+.74*keep));
    outgoingLight=c*lum0*(1.-.0*yNight);
    if(yNight>.5){float s=exp(-dot(w-vec2(24.,30.),w-vec2(24.,30.))*.012)+exp(-dot(w-vec2(35.5,-14.),w-vec2(35.5,-14.))*.02)+exp(-dot(w-vec2(-14.,-20.),w-vec2(-14.,-20.))*.02)+exp(-dot(w-vec2(-5.5,6.),w-vec2(-5.5,6.))*.02);outgoingLight+=c*vec3(1.,.74,.42)*s*.9;}
    float in0=max(max(BOX(-60.,60.,27.9,48.9),BOX(34.2,42.7,-60.,60.)),max(BOX(-15.5,-4.1,-60.,60.),BOX(-5.,35.,-29.7,-23.4)));
    // Corners between the bands are rounded by the kerbs, so the road runs on a little under them.
    in0=max(in0,BOX(28.,37.,20.,30.)+BOX(-9.,2.,20.,30.)+BOX(-7.,0.,-26.,-19.)+BOX(30.,37.,-26.,-19.)+BOX(-60.,-13.,18.,30.)+BOX(28.,37.,-34.,-27.)+BOX(-8.,1.,-34.,-27.)+BOX(40.,60.,20.,30.)+BOX(-22.,1.,46.,54.)+BOX(30.,60.,46.,54.));
    diffuseColor.a*=yEnd(w)*clamp(in0,0.,1.);`,END);
  flat(road,[[-44,-46],[56,-46],[56,59],[-44,59]],Y);

  // ---- Pavements. Grey blocks round the theatre, red brick on Shanghai Street.
  const pave=(key,from,to,size,lift,fade="1.")=>{
    const x=mat(0xa09d96,.95,0,clear);
    shade(x,"pave-"+key,HOLD+`
      vec2 w=P.xz,S=vec2(${size});vec2 b=${size[0]>size[1]?"w":"w"}/S;float row=floor(b.y);b.x+=mod(row,2.)*.5;vec2 id=vec2(floor(b.x),row),r=fract(b)*S,e=min(r,S-r);
      vec3 c=mix(vec3(${from}),vec3(${to}),hsHash(id))*(.80+.34*hsValue(w*.6)+.12*(hsValue(w*2.9)-.5));
      c*=1.+near*(.30*(hsValue(w*88.)-.5));c*=1.-.45*yLine(min(e.x,e.y),.008,fw);
      // Repairs in newer blocks, spilt grease, chewing gum.
      c*=1.+.20*step(.90,hsHash(floor(w/vec2(2.3,1.7))+11.));c*=1.-.16*smoothstep(.60,.90,hsValue(w*1.1+40.)*.7+hsValue(w*4.3)*.3);
      c*=1.-.35*step(.985,hsHash(floor(w*6.)))*(1.-smoothstep(.02,.045,length(fract(w*6.)-.5)/6.))*near;
      outgoingLight=c*lum0*${lift.toFixed(2)};
      if(yNight>.5)outgoingLight+=c*vec3(1.,.74,.44)*(.22+.6*exp(-dot(w-vec2(21.4,25.6),w-vec2(21.4,25.6))*.03)+.6*exp(-dot(w-vec2(4.,25.),w-vec2(4.,25.))*.03));
      diffuseColor.a*=yEnd(w)*(${fade});`,END);return x;};
  const greyP=pave("grey",[.225,.218,.205],[.180,.176,.168],[.225,.1125],1.05),redP=pave("red",[.225,.128,.104],[.176,.104,.088],[.225,.1125],1.12,"smoothstep(-36.,-29.,w.x)*(1.-smoothstep(25.5,28.,w.y+.32*(w.x+18.)))*smoothstep(-36.,-28.,w.y)");
  const redI=pave("redin",[.225,.128,.104],[.176,.104,.088],[.225,.1125],1.12);
  const westP=pave("west",[.225,.218,.205],[.180,.176,.168],[.225,.1125],1.,"1.-smoothstep(44.2,46.6,w.x)"),southP=pave("south",[.225,.218,.205],[.180,.176,.168],[.225,.1125],1.,"smoothstep(-34.,-31.3,w.y)"),northP=pave("north",[.225,.218,.205],[.180,.176,.168],[.225,.1125],1.,"1.-smoothstep(50.6,53.4,w.y)");
  const isl=D.island,inset=(p,d)=>{const c=[14.,2.];return p.map(([x,z],i)=>{const a=p[(i+p.length-1)%p.length],b=p[(i+1)%p.length];let nx=(b[1]-a[1]),nz=-(b[0]-a[0]);const l=Math.hypot(nx,nz);nx/=l;nz/=l;if((c[0]-x)*nx+(c[1]-z)*nz<0){nx=-nx;nz=-nz;}return[x+nx*d,z+nz*d];});};
  const inn=inset(isl,.28);
  flat(redI,inn.filter(([x])=>x<10.4).concat([[10.4,-23.32],[10.4,27.62]]).sort((a,b)=>Math.atan2(a[1]-2,a[0]-6)-Math.atan2(b[1]-2,b[0]-6)),0);
  flat(greyP,inn.filter(([x])=>x>10.4).concat([[10.4,-23.32],[10.4,27.62]]).sort((a,b)=>Math.atan2(a[1]-2,a[0]-22)-Math.atan2(b[1]-2,b[0]-22)),0);
  // Kerbs of grey granite and concrete, in stones about a metre long.
  const kerb=mat(0xa39f95,.93,0,{transparent:true});
  shade(kerb,"kerb",HOLD+`float s=q.x+q.y*.0;outgoingLight*=.80+.30*hsValue(P.xz*1.3)+near*.2*(hsValue(P.xz*70.+P.y*40.)-.5);outgoingLight*=1.-.35*smoothstep(.0,-.10,P.y)*step(abs(n.y),.5);
    outgoingLight*=1.-.45*yLine(yNear(.92,abs(n.y)>.5?(fwidth(P.x)>0.&&(abs(P.z-28.)<.6||abs(P.z+23.6)<.6||abs(P.z+29.6)<.6||abs(P.z-48.9)<.6||abs(P.z-38.2)<1.)?P.x:P.z):q.x),.010,fw);diffuseColor.a*=yEnd(P.xz);`,END);
  const curb=(pts,closed)=>{const n=pts.length,m0=closed?n:n-1;const off=closed?inset(pts,.28):null;
    for(let i=0;i<m0;i++){const a=pts[i],b=pts[(i+1)%n],c=closed?off[(i+1)%n]:[b[0]+closed_n(i)[0],b[1]+closed_n(i)[1]],d=closed?off[i]:[a[0]+closed_n(i)[0],a[1]+closed_n(i)[1]];
      face(ground,kerb,[a[0],Y-.02,a[1]],[b[0],Y-.02,b[1]],[b[0],.004,b[1]],[a[0],.004,a[1]]);face(ground,kerb,[a[0],.004,a[1]],[b[0],.004,b[1]],[c[0],.004,c[1]],[d[0],.004,d[1]]);}
    function closed_n(){return pts.back;}};
  curb(isl,true);
  const line=(pts,back)=>{pts.back=back;curb(pts,false);};
  // East side of Shanghai Street with its rounded corner, west side of Reclamation Street, south side of Shek Lung Street, north side of Waterloo Road.
  const east=[[-15.3,-46],[-15.3,-34],[-15.3,20.4],[-15.55,22.0],[-16.3,23.6],[-17.6,24.9],[-19.4,25.8],[-40,32.4]];
  flat(redP,[...east.map(([x,z])=>[x-.28,z]),[-44,33],[-44,-46]],0);line(east.slice(0,4),[-.28,0]);line(east.slice(3),[-.12,-.25]);
  flat(westP,[[42.78,-46],[42.78,20],[43.4,25.0],[46,27.6],[56,27.6],[56,-46]],0);line([[42.5,-46],[42.5,20.2],[43.0,24.2],[44.2,26.6],[46.5,27.9],[56,27.9]],[.28,-.05]);
  flat(southP,[[-1.6,-29.88],[31.5,-29.88],[34.12,-32.4],[34.12,-46],[-4.02,-46],[-4.02,-32.4]],0);line([[34.4,-46],[34.4,-32.4],[33.6,-30.5],[31.4,-29.6],[-1.4,-29.6],[-3.6,-30.5],[-4.3,-32.4],[-4.3,-46]],[0,-.2]);
  for(const[a,b]of[[-2.6,33.2],[43.8,56],[-44,-17.2]]){flat(northP,[[a+.6,49.18],[b-.6,49.18],[b-.6,59],[a+.6,59]],0);line([[a,59],[a,51.4],[a+.8,49.6],[a+2.6,48.9],[b-2.6,48.9],[b-.8,49.6],[b,51.4],[b,59]],[0,.28]);}
  // Refuges in the middle of Waterloo Road, cut at the crossings.
  for(const[a,b]of[[-2,25.6],[30.6,31.9],[-20.2,-19.0],[-44,-26.0],[46,56]]){const p=[[a,37.55],[b,37.55],[b,38.95],[a,38.95]];flat(greyP,p.map(([x,z])=>[x===a?a+.2:b-.2,z<38?37.75:38.75]),.002);p.push(p[0]);for(let i=0;i<4;i++){const q=[p[i],p[i+1]];q.back=i===0?[0,.2]:i===1?[-.2,0]:i===2?[0,-.2]:[.2,0];curb(q,false);}}

  // ---- Furniture.
  const rail=(...pts)=>rs.rail(pts,{y:0,height:1.05});
  rail([8.6,27.55],[17.0,27.55]);rail([18.6,27.55],[24.6,27.55]);rail([-2.0,-18.4],[-2.0,-18.4001]);
  rail([34.05,17.8],[34.05,9.4]);rail([34.05,3.8],[34.05,-3.6]);rail([34.05,-14.2],[34.05,-19.4]);
  rail([-3.95,17.5],[-3.95,10.0]);rail([-3.95,3.6],[-3.95,-4.6]);rail([-3.95,-12.8],[-3.95,-18.4]);
  rail([-15.65,16.5],[-15.65,-8.6]);for(const z of[-12.4,-15.6,-18.8])rail([-15.65,z+.95],[-15.65,z-.95]);
  rail([1.2,38.25],[24.2,38.25]);rail([-28,38.25],[-34,38.25]);
  // Signals with their pedestrian heads, on the corners and refuges.
  rs.signal(31.2,27.2,-pi/2,{show:"red"});rs.signal(33.6,22.0,pi,{show:"green"});rs.signal(25.2,38.25,pi/2,{show:"red"});rs.signal(31.3,38.25,-pi/2,{show:"red"});
  rs.signal(23.4,27.3,pi/2,{show:"red",pedestrian:true});rs.signal(-3.3,20.8,0,{show:"red"});rs.signal(-15.9,20.9,pi,{show:"green"});rs.signal(-18.9,25.0,-pi/2,{show:"red"});rs.signal(43.0,22.2,0,{show:"green"});rs.signal(-19.6,38.25,pi/2,{show:"red"});
  rs.lamp(28.9,27.45,0,{height:9.6,reach:1.8});rs.lamp(33.75,-19.9,pi/2,{height:7.8,reach:1.5});rs.lamp(33.75,7.0,pi/2,{height:7.8,reach:1.5});rs.lamp(-3.7,6.6,-pi/2,{height:7.8,reach:1.5});rs.lamp(-20.2,-24.6,pi/2,{height:6.6,reach:1.3});rs.lamp(-15.75,1.0,pi/2,{height:7.8,reach:1.5});rs.lamp(6,38.25,0,{height:9.6,reach:1.8});
  rs.hydrant(17.6,26.75,{color:"red"});rs.bin(-16.4,-7.4,pi/2,{color:0xc65a1e});
  rs.tactile(26.2,27.45,{count:11,size:.4});rs.tactile(34.0,26.8,{count:10,size:.4,turn:pi/2});rs.tactile(-3.95,21.9,{count:11,size:.4,turn:-pi/2});rs.tactile(-15.7,21.9,{count:7,size:.4,turn:-pi/2});
  for(const[x,z,s]of[[20.2,26.2,.7],[32.9,5.2,.6],[-6.6,-9.0,.7],[37.4,-6,.7],[15.2,-26.4,.7],[-16.9,3.2,.6],[8.0,33.0,.7],[27.6,25.9,.45]])rs.cover(x,z,{y:x<34&&x>-4&&z>-23&&z<28||x<-15.4?0:Y,size:s});
  for(const z of[14,-2,-16])rs.grate(34.62,z,{y:Y,turn:pi/2});for(const z of[12,-6])rs.grate(-4.52,z,{y:Y,turn:pi/2});for(const x of[4,20])rs.grate(x,28.22,{y:Y});
  rs.finish("ymt-theatre_street");

  // Signs: only what the photographs show.
  const pole=(x,z,h,c=m.steel,r=.038)=>tube(ground,c,x,h/2,z,r,h,r,12);
  const plate=(x,y,z,turn,w,h,paint,o={})=>{const e=edge([x-Math.cos(turn)*w/2,z+Math.sin(turn)*w/2],[x+Math.cos(turn)*w/2,z-Math.sin(turn)*w/2]);sheet(ground,e,0,y,.055,w,h,paint,{px:256,clear:true,...o});{const b=sheet(ground,e,0,y,.045,w,h,(c,W,H)=>{c.clearRect(0,0,W,H);c.fillStyle="#7d8284";if(o.round){c.beginPath();c.arc(W/2,H/2,W/2-2,0,7);c.fill();}else if(o.point){c.beginPath();c.moveTo(0,0);c.lineTo(W*.83,0);c.lineTo(W,H/2);c.lineTo(W*.83,H);c.lineTo(0,H);c.fill();}else c.fillRect(0,0,W,H);},{px:64,clear:true});b.rotation.y+=pi;}};
  const noEntry=(c,W)=>{c.clearRect(0,0,W,W);c.fillStyle="#b3b0a8";c.beginPath();c.arc(W/2,W/2,W/2-1,0,7);c.fill();c.fillStyle="#b5201d";c.beginPath();c.arc(W/2,W/2,W/2-7,0,7);c.fill();c.fillStyle="#ece9e1";c.fillRect(W*.16,W*.42,W*.68,W*.16);};
  // Two no-entry signs at the corner of Reclamation Street (29 January 2012, 10 June 2017).
  for(const[x,z]of[[27.4,27.3],[32.9,25.2]]){pole(x,z,3.0);plate(x,2.62,z,.5,.76,.76,noEntry,{round:1});}
  // Back corner (19 April 2023): one-way and no-lorry signs, dead end, no-stopping plate on a red post, the blue board of Reclamation Street.
  pole(31.2,-22.9,2.7);
  plate(31.2,2.5,-22.9,2.7,.62,.62,(c,W)=>{c.clearRect(0,0,W,W);c.fillStyle="#b5201d";c.beginPath();c.arc(W/2,W/2,W/2-2,0,7);c.fill();c.fillStyle="#ece9e1";c.beginPath();c.arc(W/2,W/2,W/2-28,0,7);c.fill();c.fillStyle="#16181a";c.fillRect(W*.24,W*.40,W*.34,W*.18);c.fillRect(W*.60,W*.45,W*.14,W*.13);for(const x of[.33,.50,.67]){c.beginPath();c.arc(W*x,W*.60,W*.045,0,7);c.fill();}c.strokeStyle="#b5201d";c.lineWidth=20;c.beginPath();c.moveTo(W*.18,W*.18);c.lineTo(W*.82,W*.82);c.stroke();},{round:1});
  plate(31.2,1.95,-22.9,2.7,.46,.46,(c,W)=>{c.fillStyle="#ece9e1";c.fillRect(0,0,W,W);c.fillStyle="#1c4f9c";c.fillRect(6,6,W-12,W-12);c.fillStyle="#ece9e1";c.fillRect(W*.43,W*.34,W*.14,W*.56);c.fillStyle="#b5201d";c.fillRect(W*.22,W*.20,W*.56,W*.16);});
  tube(ground,m.redPost??=mat(0xa32620,.6,.1),33.7,1.35,-20.6,.04,2.7,.04,12);
  plate(33.7,2.85,-20.6,2.7,.42,.62,(c,W,H)=>{c.fillStyle="#ece9e1";c.fillRect(0,0,W,H);c.fillStyle="#1c4f9c";c.fillRect(7,7,W-14,H-14);c.fillStyle="#ece9e1";c.beginPath();c.moveTo(W/2,H*.14);c.lineTo(W*.76,H*.42);c.lineTo(W*.60,H*.42);c.lineTo(W*.60,H*.86);c.lineTo(W*.40,H*.86);c.lineTo(W*.40,H*.42);c.lineTo(W*.24,H*.42);c.fill();});
  plate(33.7,2.05,-20.6,2.7,.46,.82,(c,W,H)=>{c.fillStyle="#e4dfd0";c.fillRect(0,0,W,H);c.fillStyle="#d8a51f";c.fillRect(0,0,W,H*.42);c.fillStyle="#b5201d";c.beginPath();c.arc(W/2,H*.21,W*.30,0,7);c.fill();c.fillStyle="#1c4f9c";c.beginPath();c.arc(W/2,H*.21,W*.23,0,7);c.fill();c.strokeStyle="#b5201d";c.lineWidth=16;for(const s of[-1,1]){c.beginPath();c.moveTo(W*(.5-.17*s),H*.21-W*.17);c.lineTo(W*(.5+.17*s),H*.21+W*.17);c.stroke();}
    c.fillStyle="#1a1a1a";c.font='600 50px "PingFang TC","Noto Sans CJK TC",sans-serif';c.textBaseline="middle";c.font='500 40px "PingFang TC","Noto Sans CJK TC",sans-serif';c.fillText("上午",W*.12,H*.55);c.fillText("午夜",W*.12,H*.82);c.font="600 76px Helvetica,Arial,sans-serif";c.fillText("7",W*.62,H*.54);c.fillText("12",W*.50,H*.82);c.font="500 26px Helvetica,Arial,sans-serif";c.fillText("am",W*.16,H*.47);c.fillText("midnight",W*.09,H*.74);});
  // The blue direction board on two posts (19 April 2023): Hong Kong (W), airport, tunnel.
  for(const d of[-.35,.45])pole(33.6-d*.93,-13.4-d*.3,3.1,m.steel,.045);
  plate(33.6,2.72,-13.4,2.83,1.62,.86,(c,W,H)=>{const out=(g)=>{c.beginPath();c.moveTo(W*.17+g*.4,g);c.lineTo(W-g,g);c.lineTo(W-g,H-g);c.lineTo(W*.17+g*.4,H-g);c.lineTo(g*1.2,H/2);c.closePath();c.fill();};
    c.clearRect(0,0,W,H);c.fillStyle="#e6e2d6";out(0);c.fillStyle="#1b4a8f";out(7);c.fillStyle="#e6e2d6";c.strokeStyle="#e6e2d6";c.lineWidth=26;c.beginPath();c.moveTo(W*.22,H*.14);c.lineTo(W*.085,H/2);c.lineTo(W*.22,H*.86);c.stroke();
    c.textBaseline="middle";c.font="500 50px Helvetica,Arial,sans-serif";c.fillText("Hong Kong (W)",W*.29,H*.19,W*.62);c.font='500 58px "PingFang TC","Noto Sans CJK TC",sans-serif';c.fillText("香港(西)",W*.29,H*.47);
    c.save();c.translate(W*.38,H*.78);c.fillRect(-W*.08,-5,W*.16,10);c.beginPath();c.moveTo(-8,0);c.lineTo(22,-H*.17);c.lineTo(34,-H*.17);c.lineTo(16,0);c.lineTo(34,H*.17);c.lineTo(22,H*.17);c.fill();c.fillRect(W*.06,-14,8,28);c.restore();
    c.lineWidth=5;c.strokeRect(W*.72,H*.44,W*.24,H*.42);c.lineWidth=7;for(const y of[.51,.58]){c.beginPath();for(let i=0;i<=24;i++)c.lineTo(W*(.73+.20*i/24),H*(y+.014*Math.sin(i*1.05)));c.stroke();}c.lineWidth=12;c.beginPath();c.moveTo(W*.78,H*.82);c.lineTo(W*.78,H*.74);c.arc(W*.83,H*.74,W*.05,Math.PI,0);c.lineTo(W*.88,H*.82);c.stroke();},{px:512,point:1});
  // Blue keep-left bollards at the ends of the refuges.
  for(const[x,s]of[[25.0,1],[31.5,-1],[-19.4,-1],[-26.5,1]]){box(ground,m.orange??=mat(0xcf6a1f,.7,0),x,.55,38.25,.34,1.1,.34);plate(x,.82,38.25,s*pi/2,.30,.30,(c,W)=>{c.clearRect(0,0,W,W);c.fillStyle="#ece9e1";c.beginPath();c.arc(W/2,W/2,W/2-2,0,7);c.fill();c.fillStyle="#1c4f9c";c.beginPath();c.arc(W/2,W/2,W/2-12,0,7);c.fill();c.save();c.translate(W/2,W/2);c.rotate(-2.36);c.fillStyle="#ece9e1";c.fillRect(-W*.28,-W*.06,W*.36,W*.12);c.beginPath();c.moveTo(W*.32,0);c.lineTo(W*.04,-W*.17);c.lineTo(W*.04,W*.17);c.fill();c.restore();},{round:1});}
  // Street names on two posts opposite the site (13 July 2022): 268–342 上海街 346–378A.
  for(const z of[-4.6,-3.7])pole(-16.2,z,2.2);
  plate(-16.2,2.05,-4.15,pi/2,1.45,.36,(c,W,H)=>{c.clearRect(0,0,W,H);c.fillStyle="#111";c.fillRect(0,0,W,H);c.fillStyle="#ece9e1";c.beginPath();c.moveTo(10,H/2);c.lineTo(52,10);c.lineTo(W-52,10);c.lineTo(W-10,H/2);c.lineTo(W-52,H-10);c.lineTo(52,H-10);c.fill();c.fillStyle="#111";c.textAlign="center";c.textBaseline="middle";c.font="500 74px Helvetica,Arial,sans-serif";c.fillText("Shanghai Street",W/2,H*.32);c.font='500 74px "PingFang TC","Noto Sans CJK TC",sans-serif';c.fillText("上海街",W/2,H*.71);c.font="500 44px Helvetica,Arial,sans-serif";c.fillText("268-342",W*.24,H*.72);c.fillText("346-378A",W*.765,H*.72);},{px:1024});

  // ---- Planting: two cypresses in tubs beside the steps, a small tree north of the yard wall, the roof garden.
  const cypress=(x,z,h,seed)=>{const r=hk.rng(seed);tube(ground,m.tub??=mat(0x5a4a40,.9,0),x,.21,z,.24,.42,.30,20);tube(ground,m.wood,x,.5,z,.04,.3,.04,8);
    const leaf=mat(0xffffff,1,0,{side:T.DoubleSide});leaf.vertexColors=true;const p=[],nn=[],c=[];
    // Upright sprays laid round a tapering core, tips outward and up.
    for(let i=0;i<1500;i++){const t=Math.pow(r(),.8),y=.42+t*(h-.5),a=r()*2*pi,fat=.42*Math.pow(Math.sin(Math.min(1,(1-t)*1.02+.02)*pi*.62),.9)*(1+.16*Math.sin(a*3+y*3.1)),k=.55+.45*Math.sqrt(r()),R0=fat*k;
      const s=.075+.075*r(),cx=x+Math.cos(a)*R0,cz=z+Math.sin(a)*R0,out=.35+.3*r(),up=1,b=a+(r()-.5)*1.1,tx=Math.cos(b)*out,tz=Math.sin(b)*out,wx=-Math.sin(b)*s*.42,wz=Math.cos(b)*s*.42;
      p.push(cx-wx,y,cz-wz,cx+wx,y,cz+wz,cx+tx*s*1.5,y+up*s*1.7,cz+tz*s*1.5);const g0=(.42+.58*k)*(.75+.5*r());for(let q=0;q<3;q++){nn.push(Math.cos(a)*.85,.42,Math.sin(a)*.85);const tip=q===2?1.35:1;c.push(.055*g0*tip,.098*g0*tip,.042*g0*tip);}}
    const o=new T.BufferGeometry();o.setAttribute("position",new T.Float32BufferAttribute(p,3));o.setAttribute("normal",new T.Float32BufferAttribute(nn,3));o.setAttribute("color",new T.Float32BufferAttribute(c,3));const q=new T.Mesh(o,leaf);q.castShadow=q.receiveShadow=true;ground.add(q);
    const core=mat(0x18230f,1,0),pts=[];for(let i=0;i<=10;i++){const t=i/10;pts.push(new T.Vector2(.42*.62*Math.pow(Math.sin(Math.min(1,(1-t)*1.02+.02)*pi*.62),.9),.42+t*(h-.62)));}const l=new T.Mesh(new T.LatheGeometry(pts,12),core);l.position.set(x,0,z);ground.add(l);hk.contact(ground,x,.02,z,1.2,1.2,.5);};
  cypress(D.C+4.05,D.ZN+1.98,2.35,11);cypress(D.C-4.05,D.ZN+1.98,2.15,23);
  g.broadleaf(-21.5,0,2.4,5.2,{kind:"airy",spread:3.4,seed:4});
  D.beds.forEach(([x,z,r],b)=>{const q=hk.rng(50+b);for(let i=0;i<9;i++){const a=q()*2*pi,d=r*.78*Math.sqrt(q());g.clump(x+Math.cos(a)*d,A.lt+.38,z+Math.sin(a)*d,"grass",.42+.2*q(),{seed:b*20+i});}});
  g.plant("ymt-theatre_planting");
  return{};
};
