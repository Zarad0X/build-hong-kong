// The four streets round the theatre and the red brick pavement of Shanghai Street: kerbs, carriageways with their
// markings, crossings, railings, lamps, signals, signs, planting. Layout from the Lands Department orthophoto and
// the survey plan of the 2019 Heritage Impact Assessment; furniture from the photographs named in the notes.
window.ymtStreet=L=>{
  const {kit,m,D,B,sheet,shade,HOLD,edge}=L,{T,hk,pi,mat,emit,box,tube,beam,face,slab,base,ground}=kit,{A,R}=D,Y=-.10;
  const rs=window.HK_PROPS.roadside({hk,group:ground,seed:"ymt-theatre"});
  const g=window.HK_PROPS.garden({group:ground,seed:"ymt-theatre"});
  const flat=(mt,pts,y,hole)=>{const s=new T.Shape(pts.map(([x,z])=>new T.Vector2(x,-z)));if(hole)s.holes.push(new T.Path(hole.map(([x,z])=>new T.Vector2(x,-z))));const o=new T.Mesh(new T.ShapeGeometry(s).rotateX(-pi/2),mt);o.position.y=y;o.receiveShadow=true;o.renderOrder=y<0?-3:-2;ground.add(o);return o;};   // the road is drawn first: neither writes depth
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
    float ks=BOX(34.4,42.5,-40.,20.5)*min(abs(w.x-34.72),min(abs(w.x-42.18),abs(w.x-41.94))),kk=BOX(-15.3,-4.3,-40.,20.)*min(min(abs(w.x+4.60),abs(w.x+4.82)),min(abs(w.x+15.0),abs(w.x+14.78)));
    if(ks>0.)y0=max(y0,yLine(ks,.09,fw));if(kk>0.)y0=max(y0,yLine(kk,.08,fw));
    float sl=BOX(-1.,31.4,-29.6,-23.5);if(sl>.5)y0=max(y0,yLine(min(min(abs(w.y+23.92),abs(w.y+24.12)),min(abs(w.y+29.2),abs(w.y+29.0))),.08,fw));
    float wa=BOX(-60.,-26.,28.,30.)+BOX(45.,60.,28.,30.);y0=max(y0,wa*yLine(min(abs(w.y-28.42),abs(w.y-28.64)),.08,fw));y0=max(y0,BOX(-2.,25.,28.,30.)*yLine(abs(w.y-28.48),.10,fw));
    // White lanes and stop lines.
    float lane=BOX(-1.5,22.8,28.,49.)+BOX(-60.,-27.6,28.,49.)+BOX(46.,60.,28.,49.);w0=max(w0,lane*DASH(w.x,2.,4.)*min(1.,yLine(abs(w.y-31.6),.10,fw)+yLine(abs(w.y-34.7),.10,fw)+yLine(abs(w.y-42.3),.10,fw)+yLine(abs(w.y-45.5),.10,fw)));
    w0=max(w0,BOX(22.9,23.2,28.6,37.3)+BOX(-19.7,-19.4,39.1,48.2)+BOX(34.8,42.1,21.7,22.0)+BOX(-14.8,-4.8,20.4,20.7));
    w0=max(w0,BOX(36.,41.,-40.,20.5)*DASH(w.y,2.,4.)*min(1.,yLine(abs(w.x-37.15),.10,fw)+yLine(abs(w.x-39.65),.10,fw)));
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
  const pave=(key,from,to,size,lift,fade="1.",extra="",stain=.40)=>{
    const x=mat(0xa09d96,.95,0,clear);
    shade(x,"pave-"+key,HOLD+`
      vec2 w=P.xz,S=vec2(${size});vec2 b=${size[0]>size[1]?"w":"w"}/S;float row=floor(b.y);b.x+=mod(row,2.)*.5;vec2 id=vec2(floor(b.x),row),r=fract(b)*S,e=min(r,S-r);float far0=smoothstep(.05,.16,fw);
      vec3 c=mix(vec3(${from}),vec3(${to}),mix(hsHash(id),.5,far0))*(${stain<.2?".92+.13*hsValue(w*.6)":".76+.42*hsValue(w*.6)"}+.16*(hsValue(w*2.9)-.5));
      c*=1.+near*(.30*(hsValue(w*88.)-.5));c*=1.-.62*yLine(min(e.x,e.y),.010,fw);
      // Repairs in newer blocks, spilt grease, chewing gum.
      c*=1.+.20*step(.90,hsHash(floor(w/vec2(2.3,1.7))+11.));c*=1.-${stain.toFixed(2)}*smoothstep(${stain<.2?".66,.80":".54,.74"},hsValue(w*.55+40.)*.6+hsValue(w*2.3)*.28+hsValue(w*7.)*.12);${extra}
      c*=1.-.35*step(.985,hsHash(floor(w*6.)))*(1.-smoothstep(.02,.045,length(fract(w*6.)-.5)/6.))*near;
      outgoingLight=c*lum0*${lift.toFixed(2)};
      if(yNight>.5)outgoingLight+=c*vec3(1.,.74,.44)*(.22+.6*exp(-dot(w-vec2(21.4,25.6),w-vec2(21.4,25.6))*.03)+.6*exp(-dot(w-vec2(4.,25.),w-vec2(4.,25.))*.03));
      diffuseColor.a*=yEnd(w)*(${fade});`,END);return x;};
  const greyP=pave("grey",[.178,.175,.166],[.086,.085,.081],[.225,.1125],1.0,"1.",
    // Pale yellow warning blocks where the kerb drops at the crossing (1 September 2026).
    "{float tac=step(26.0,w.x)*step(w.x,29.4)*step(26.62,w.y)*step(w.y,27.52);vec2 k=fract(w/.075)-.5;c=mix(c,vec3(.36,.285,.13)*(.75+.4*hsHash(floor(w/.3)))*(1.+near*.35*(1.-smoothstep(.16,.24,length(k))))*(1.-.4*yLine(min(yNear(.3,w.x),yNear(.3,w.y)),.008,fw)),tac*.85);}"),redP=pave("red",[.190,.082,.060],[.112,.052,.042],[.225,.1125],1.06,"smoothstep(-39.,-34.,w.x)*(1.-smoothstep(25.5,28.,w.y+.32*(w.x+18.)))*smoothstep(-36.,-28.,w.y)",
    // The straw-coloured band that runs behind the house (5 August 2013).
    "{float bd=min(abs(w.x+30.0),abs(w.y+25.0)+step(-16.2,w.x)*9.);c=mix(c,vec3(.27,.19,.10)*(.7+.5*hsValue(w*3.)),(1.-smoothstep(.13,.14+fw,bd))*.62);}",.12);
  const newP=mat(0x807d78,.95,0,clear);
  shade(newP,"pave-new",HOLD+`
    vec2 w=P.xz,S=vec2(.225,.1125),b=w/S;float row=floor(b.y);b.x+=mod(row,2.)*.5;vec2 id=vec2(floor(b.x),row),r=fract(b)*S,e=min(r,S-r);
    // A red Z of three blocks in each square of 1.1 by .9 m, staggered.
    vec2 g=vec2(w.x/1.125+.5*mod(floor(w.y/.9),2.),w.y/.9),h=fract(g);float red=step(abs(h.y-.38),.07)*step(abs(h.x-.36),.17)+step(abs(h.y-.51),.07)*step(abs(h.x-.50),.13)+step(abs(h.y-.64),.07)*step(abs(h.x-.64),.17);
    float toW=w.y>18.?w.x:w.y;red=max(red,step(abs(mod(toW,3.15)-1.),.12));red=max(red,step(w.y,27.7)*step(27.25,w.y)*step(-.2,w.x));
    vec3 c=mix(vec3(.050,.049,.050),vec3(.150,.047,.036),clamp(red,0.,1.))*(.72+.5*hsHash(id))*(.8+.35*hsValue(w*.7));
    c*=1.+near*.35*(hsValue(w*88.)-.5);c+=.018*smoothstep(.55,.85,hsValue(w*1.3+7.));c*=1.-.30*yLine(min(e.x,e.y),.008,fw);
    outgoingLight=c*lum0*1.15;if(yNight>.5)outgoingLight+=c*vec3(1.,.74,.44)*.5;diffuseColor.a*=yEnd(w);`,END);
  const westP=pave("west",[.225,.218,.205],[.180,.176,.168],[.225,.1125],1.,"1.-smoothstep(44.2,46.6,w.x)"),southP=pave("south",[.225,.218,.205],[.180,.176,.168],[.225,.1125],1.,"smoothstep(-34.,-31.3,w.y)"),northP=pave("north",[.225,.218,.205],[.180,.176,.168],[.225,.1125],1.,"1.-smoothstep(50.6,53.4,w.y)");
  const isl=D.island,inset=(p,d)=>{const c=[14.,2.];return p.map(([x,z],i)=>{const a=p[(i+p.length-1)%p.length],b=p[(i+1)%p.length];let nx=(b[1]-a[1]),nz=-(b[0]-a[0]);const l=Math.hypot(nx,nz);nx/=l;nz/=l;if((c[0]-x)*nx+(c[1]-z)*nz<0){nx=-nx;nz=-nz;}return[x+nx*d,z+nz*d];});};
  const inn=inset(isl,.28);
  // New footway before the low block: near-black blocks, small red ones set in a pattern, a red band every 3 m.
  flat(newP,inn.filter(([x])=>x<10.4).concat([[10.4,-23.32],[10.4,27.62]]).sort((a,b)=>Math.atan2(a[1]-2,a[0]-6)-Math.atan2(b[1]-2,b[0]-6)),0);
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
  flat(southP,[[-1.6,-29.88],[31.5,-29.88],[34.12,-32.4],[34.12,-46],[-4.02,-46],[-4.02,-32.4]],0);line([[34.4,-46],[34.4,-32.4],[33.6,-30.5],[31.4,-29.6],[-1.4,-29.6],[-3.6,-30.5],[-4.3,-32.4],[-4.3,-46]],[0,-.42]);
  for(const[a,b]of[[-2.6,33.2],[43.8,56],[-44,-17.2]]){flat(northP,[[a+.6,49.18],[b-.6,49.18],[b-.6,59],[a+.6,59]],0);line([[a,59],[a,51.4],[a+.8,49.6],[a+2.6,48.9],[b-2.6,48.9],[b-.8,49.6],[b,51.4],[b,59]],[0,.28]);}
  // Refuges in the middle of Waterloo Road, cut at the crossings.
  for(const[a,b]of[[-2,25.6],[30.6,31.9],[-20.2,-19.0],[-44,-26.0],[46,56]]){const p=[[a,37.55],[b,37.55],[b,38.95],[a,38.95]];flat(greyP,p.map(([x,z])=>[x===a?a+.2:b-.2,z<38?37.75:38.75]),.002);p.push(p[0]);for(let i=0;i<4;i++){const q=[p[i],p[i+1]];q.back=i===0?[0,.2]:i===1?[-.2,0]:i===2?[0,-.2]:[.2,0];curb(q,false);}}

  // ---- Furniture.
  const rail=(...pts)=>rs.rail(pts,{y:0,height:1.05});
  rail([8.6,27.55],[17.0,27.55]);rail([18.6,27.55],[24.6,27.55]);rail([-2.0,-18.4],[-2.0,-18.4001]);
  // Reclamation Street and the edge of the open space by the brick house: upright bars, without a gap (2012, 2024).
  const bars=(...pts)=>rs.rail(pts,{y:0,height:1.08,bars:true});
  bars([34.05,17.8],[34.05,-19.4]);
  rail([-3.95,17.5],[-3.95,10.0]);rail([-3.95,3.6],[-3.95,-4.6]);rail([-3.95,-12.8],[-3.95,-18.4]);
  bars([-15.65,18.6],[-15.65,-8.6]);bars([-17.6,24.3],[-21.6,25.9]);for(const z of[-12.4,-15.6,-18.8])rail([-15.65,z+.95],[-15.65,z-.95]);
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
  // Zinc keeps its own grey: without this the blue light of the scene colours every rail and post.
  {const seen=new Set();ground.traverse(o=>{if(!/^ymt-theatre_street/.test(o.name)||!o.material||seen.has(o.material)||o.material.map||o.material.emissiveIntensity>.5&&o.material.emissive?.getHex())return;seen.add(o.material);
    if(o.material.metalness>=.35&&o.material.roughness===.5){o.material.color.lerp(new T.Color(0x8b8c88),.65);shade(o.material,"zinc",HOLD+`outgoingLight*=.80+.34*hsValue(q*vec2(7.,2.3))+.12*(hsValue(q*31.)-.5);outgoingLight=mix(outgoingLight,outgoingLight*vec3(.78,.62,.48),.7*smoothstep(.62,.85,hsValue(q*vec2(9.,5.)+3.))*exp(-max(P.y,0.)*3.5));`);}});}

  // Signs: only what the photographs show.
  const pole=(x,z,h,c=m.steel,r=.038)=>tube(ground,c,x,h/2,z,r,h,r,12);
  const plate=(x,y,z,turn,w,h,paint,o={})=>{const T0=o.t??.055;const e=edge([x-Math.cos(turn)*w/2,z+Math.sin(turn)*w/2],[x+Math.cos(turn)*w/2,z-Math.sin(turn)*w/2]);sheet(ground,e,0,y,T0,w,h,paint,{px:256,clear:true,...o});if(!o.solid){const b=sheet(ground,e,0,y,T0-.004,w,h,(c,W,H)=>{c.clearRect(0,0,W,H);c.fillStyle="#7d8284";if(o.round){c.beginPath();c.arc(W/2,H/2,W/2-2,0,7);c.fill();}else if(o.point){c.beginPath();c.moveTo(0,0);c.lineTo(W*.83,0);c.lineTo(W,H/2);c.lineTo(W*.83,H);c.lineTo(0,H);c.fill();}else c.fillRect(0,0,W,H);},{px:64,clear:true});b.rotation.y+=pi;}};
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
  for(const side of[pi/2,-pi/2])plate(-16.2,2.05,-4.15,side,1.45,.36,(c,W,H)=>{c.clearRect(0,0,W,H);c.fillStyle="#111";c.fillRect(0,0,W,H);c.fillStyle="#ece9e1";c.beginPath();c.moveTo(10,H/2);c.lineTo(52,10);c.lineTo(W-52,10);c.lineTo(W-10,H/2);c.lineTo(W-52,H-10);c.lineTo(52,H-10);c.fill();c.fillStyle="#111";c.textAlign="center";c.textBaseline="middle";c.font="500 74px Helvetica,Arial,sans-serif";c.fillText("Shanghai Street",W/2,H*.32);c.font='500 74px "PingFang TC","Noto Sans CJK TC",sans-serif';c.fillText("上海街",W/2,H*.71);c.font="500 44px Helvetica,Arial,sans-serif";for(const[a,b,x]of[["268","342",.24],["346","378A",.765]]){c.textAlign="right";c.fillText(a,W*x-12,H*.72);c.textAlign="left";c.fillText(b,W*x+12,H*.72);c.beginPath();c.moveTo(W*x-8,H*.72);c.lineTo(W*x,H*.72-9);c.lineTo(W*x+8,H*.72);c.lineTo(W*x,H*.72+9);c.fill();}},{px:1024});

  // Blue sign for people on foot beside the street name (13 July 2022): straight on to the theatre.
  pole(-16.2,-1.95,2.55);
  plate(-16.2,2.32,-1.95,-pi/2,.95,.42,(c,W,H)=>{c.fillStyle="#e4e2da";c.fillRect(0,0,W,H);c.fillStyle="#1d4f9e";c.fillRect(6,6,W-12,H-12);c.fillStyle="#ece9e1";c.fillRect(W*.095,H*.40,W*.03,H*.40);c.beginPath();c.moveTo(W*.11,H*.18);c.lineTo(W*.175,H*.46);c.lineTo(W*.045,H*.46);c.fill();
    c.textAlign="center";c.textBaseline="middle";c.font="500 50px Helvetica,Arial,sans-serif";c.fillText("Yau Ma Tei",W*.51,H*.21);c.fillText("Theatre",W*.51,H*.43);c.font='500 62px "PingFang TC","Noto Sans CJK TC",sans-serif';c.fillText("油麻地戲院",W*.51,H*.74);
    c.beginPath();c.arc(W*.895,H*.25,W*.022,0,7);c.fill();c.strokeStyle="#ece9e1";c.lineCap="round";c.lineWidth=W*.022;for(const l of[[.895,.36,.89,.56],[.89,.56,.92,.80],[.89,.56,.862,.80],[.895,.38,.935,.52],[.895,.38,.855,.52]]){c.beginPath();c.moveTo(W*l[0],H*l[1]);c.lineTo(W*l[2],H*l[3]);c.stroke();}},{px:512});
  // Bus stop letters on Waterloo Road (1 September 2026), read by a driver coming from the west; blue arrows on two posts.
  {const map=hk.canvas(256,1024,(c,W,H)=>{c.clearRect(0,0,W,H);c.fillStyle="#d9d6cc";c.textBaseline="middle";c.textAlign="center";
      const HK='700 128px "PingFang TC","Noto Sans CJK TC",sans-serif',EN="700 100px Helvetica,Arial,sans-serif";
      for(const[t,x,y,f,a,b]of[["BUS",.5,.10,EN,1.12,1.75],["STOP",.5,.32,EN,.86,1.75],["巴",.25,.60,HK,.96,1.75],["士",.75,.60,HK,.96,1.75],["站",.5,.88,HK,1.5,1.75]]){c.save();c.translate(W*x,H*y);c.scale(a,b);c.font=f;c.fillText(t,0,0);c.restore();}
      c.globalCompositeOperation="destination-out";const q=hk.rng(8);for(let i=0;i<500;i++){c.globalAlpha=.15+.5*q();c.beginPath();c.arc(q()*W,q()*H,1+3.2*q(),0,7);c.fill();}});
    const x=mat(0xffffff,.95,0,{map,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});shade(x,"roadword",HOLD);const o=new T.Mesh(new T.PlaneGeometry(2.6,10.4).rotateX(-pi/2).rotateY(-pi/2),x);o.position.set(4.6,Y+.006,30.05);ground.add(o);
    // Lane arrows on Reclamation Street, read by a driver going to Waterloo Road (seen from above, 1 September 2026).
    const lane=turns=>{const map=hk.canvas(128,512,(c,W,H)=>{c.clearRect(0,0,W,H);c.fillStyle="#d3d0c6";if(turns!=="left"){c.fillRect(W*.44,H*.30,W*.12,H*.68);c.beginPath();c.moveTo(W/2,H*.02);c.lineTo(W*.76,H*.32);c.lineTo(W*.24,H*.32);c.fill();}
        if(turns!=="on"){if(turns==="left")c.fillRect(W*.62,H*.42,W*.12,H*.56);c.beginPath();c.moveTo(W*(turns==="left"?.74:.5),H*.62);c.quadraticCurveTo(W*(turns==="left"?.70:.46),H*.42,W*.26,H*.38);c.lineTo(W*.26,H*.27);c.lineTo(W*.02,H*.44);c.lineTo(W*.26,H*.60);c.lineTo(W*.26,H*.48);c.quadraticCurveTo(W*.36,H*.50,W*(turns==="left"?.62:.44),H*.68);c.fill();}
        c.globalCompositeOperation="destination-out";const q=hk.rng(21);for(let i=0;i<150;i++){c.globalAlpha=.2+.5*q();c.beginPath();c.arc(q()*W,q()*H,1+2.4*q(),0,7);c.fill();}});
      const x=mat(0xffffff,.95,0,{map,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});shade(x,"roadword",HOLD);return x;};
    const g1=new T.PlaneGeometry(1.25,4.4).rotateX(-pi/2).rotateY(pi),mts=[lane("on"),lane("both"),lane("left")];
    for(const z of[15.2,2.5])[35.95,38.4,40.8].forEach((X,i)=>{const o=new T.Mesh(g1,mts[i]);o.position.set(X,Y+.006,z);ground.add(o);});}
  // Waterloo Road on two posts: at the corner of the new wing and before the steps (1 September 2026).
  const road6=(c,W,H)=>{c.clearRect(0,0,W,H);c.fillStyle="#111";c.fillRect(0,0,W,H);c.fillStyle="#e4e2da";c.beginPath();c.moveTo(8,H/2);c.lineTo(66,10);c.lineTo(W-66,10);c.lineTo(W-8,H/2);c.lineTo(W-66,H-10);c.lineTo(66,H-10);c.fill();c.fillStyle="#1a1a1a";c.textAlign="center";c.textBaseline="middle";c.font="500 72px Helvetica,Arial,sans-serif";c.fillText("Waterloo Road",W/2,H*.30);c.font='500 76px "PingFang TC","Noto Sans CJK TC",sans-serif';c.fillText("窩打老道",W/2,H*.70);c.font="500 42px Helvetica,Arial,sans-serif";c.fillText("6",W*.80,H*.71);};
  for(const[x,z]of[[1.6,26.6],[20.3,26.95]]){pole(x,z,2.14,m.steel,.034);tube(ground,m.steel,x,2.65,z,.034,.13,.034,14);tube(ground,m.steel,x,2.73,z,.045,.04,.045,14);B(ground,m.black,x-.56,x+.56,2.13,2.59,z-.013,z+.013);for(const t of[0,pi])plate(x,2.36,z,t,1.12,.46,road6,{px:768,t:.015,solid:true});}
  // Two bus stop posts at the end of the dark footway (1 September 2026). Only the route numbers can be read; the rest is ruled.
  {const wine="#7d2134",gold="#e2c21e",rules=(c,x,y,w,n,d,k)=>{c.fillStyle=k;for(let i=0;i<n;i++)c.fillRect(x,y+i*d,w*(.55+.45*((i*7)%5)/4),d*.32);},num=(c,t,x,y,s,k)=>{c.fillStyle=k;c.font=`700 ${s}px Helvetica,Arial,sans-serif`;c.textBaseline="middle";c.textAlign="left";c.fillText(t,x,y);};
    const tall=(c,W,H)=>{c.fillStyle=wine;c.fillRect(0,0,W,H);c.fillStyle=gold;c.fillRect(0,H*.13,W,H*.11);c.fillStyle="#b5603a";c.fillRect(0,H*.42,W,H*.22);num(c,"A20",W*.08,H*.33,H*.085,"#eee6da");rules(c,W*.10,H*.46,W*.7,4,H*.045,"#e8cfa8");rules(c,W*.14,H*.045,W*.6,2,H*.035,"#e8c9b0");c.fillStyle=gold;c.fillRect(0,H*.70,W,H*.30);rules(c,W*.12,H*.735,W*.7,1,H*.07,"#b5201d");num(c,"20",W*.06,H*.88,H*.075,"#2a2413");c.strokeStyle="#6a5a14";c.lineWidth=2;for(const u of[.36,.62,.86]){c.beginPath();c.moveTo(W*u,H*.80);c.lineTo(W*u,H*.97);c.stroke();}};
    const round=(c,W,H)=>{c.clearRect(0,0,W,H);c.fillStyle=wine;c.beginPath();c.roundRect(2,2,W-4,H-4,W*.28);c.fill();c.fillStyle="#ece9e1";c.fillRect(W*.10,H*.30,W*.80,H*.46);num(c,"10",W*.18,H*.53,H*.26,"#3a2024");rules(c,W*.2,H*.12,W*.6,2,H*.07,"#e8c9b0");};
    const box0=(c,W,H)=>{c.fillStyle="#8f1f24";c.fillRect(0,0,W,H);c.fillStyle="#ddd6c4";c.fillRect(W*.12,H*.10,W*.76,H*.80);rules(c,W*.18,H*.16,W*.6,16,H*.044,"#77706a");};
    const red=m.redPost??=mat(0xa32620,.6,.1);
    pole(8.7,27.0,2.55,red,.028);{const w=.25,k=.14,h=new T.Shape();h.moveTo(-w+k,-w);h.lineTo(w-k,-w);h.quadraticCurveTo(w,-w,w,-w+k);h.lineTo(w,w-k);h.quadraticCurveTo(w,w,w-k,w);h.lineTo(-w+k,w);h.quadraticCurveTo(-w,w,-w,w-k);h.lineTo(-w,-w+k);h.quadraticCurveTo(-w,-w,-w+k,-w);const o=new T.Mesh(new T.ExtrudeGeometry(h,{depth:.06,bevelEnabled:false,curveSegments:6}),m.wine??=mat(0x6b1f2e,.6,.05));o.position.set(8.7,2.42,26.97);ground.add(o);}
    for(const t of[0,pi])plate(8.7,2.42,27.0,t,.50,.50,round,{px:256,t:.032,solid:true});pole(10.75,26.9,3.1,m.steel,.028);B(ground,m.steel,10.53,10.97,2.11,3.13,26.87,26.93);for(const t of[0,pi])plate(10.75,2.62,26.9,t,.44,1.02,tall,{px:256,t:.032,solid:true});
    for(const[x,z]of[[8.7,27.0],[10.75,26.9]]){B(ground,red,x-.17,x+.17,1.02,1.72,z-.05,z+.05);for(const t of[0,pi])plate(x,1.37,z+(t?-.005:.005),t,.32,.68,box0,{px:192});}}
  const arrow=(c,W)=>{c.clearRect(0,0,W,W);c.fillStyle="#e4e2da";c.beginPath();c.arc(W/2,W/2,W/2-2,0,7);c.fill();c.fillStyle="#1c5aa6";c.beginPath();c.arc(W/2,W/2,W/2-9,0,7);c.fill();c.fillStyle="#ece9e1";c.fillRect(W*.45,W*.36,W*.10,W*.46);c.beginPath();c.moveTo(W/2,W*.14);c.lineTo(W*.70,W*.42);c.lineTo(W*.56,W*.38);c.lineTo(W*.44,W*.38);c.lineTo(W*.30,W*.42);c.fill();};
  plate(-19.6,2.05,38.33,0,.56,.56,arrow,{round:1});plate(31.3,2.05,38.33,0,.56,.56,arrow,{round:1});

  // ---- Planting: two junipers beside the steps, bright young trees along Shanghai Street, the roof garden.
  const ball={};
  // Twisted junipers (1 September 2026): a bare stem at the ground, limbs that swing out and turn up like flames, each
  // carrying dense tufts of short needles; broad low down, ragged, leaning at the top.
  const cypress=(x,z,h,seed)=>{const r=hk.rng(seed),bark=m.bark??=mat(0x4c4036,1,0),leaf=mat(0xffffff,1,0,{side:T.DoubleSide}),core=m.core??=mat(0x1c2813,1,0),V=(...a)=>new T.Vector3(...a);leaf.vertexColors=true;const p=[],nn=[],c=[];
    B(ground,m.soil??=mat(0x3a3128,1,0),x-.45,x+.45,.004,.02,z-.45,z+.45);
    const lean=r()*6.3,axis=t=>V(x+Math.cos(lean)*.22*t*t*h/3+.05*Math.sin(t*7),t*h*.86,z+Math.sin(lean)*.22*t*t*h/3+.05*Math.cos(t*6));
    for(let i=0;i<6;i++){const a=axis(i/6),b=axis((i+1)/6);beam(ground,bark,a.toArray(),b.toArray(),.15-.02*i);}
    // One tuft: needles on a drawn-out ball that points along the limb, a dark ball inside.
    const tuft=(o,d,R,tone)=>{const u=V().crossVectors(d,V(.31,.12,.94)).normalize(),v=V().crossVectors(d,u),n=Math.round(300*Math.pow(R/.2,1.4));
      const q=new T.Quaternion().setFromUnitVectors(V(0,1,0),d);emit(ground,core,ball.g??=new T.IcosahedronGeometry(1,1),...o.toArray(),R*.42,R*.72,R*.42,q);
      for(let i=0;i<n;i++){const k=1-2*(i+.5)/n,a=i*2.39996,s0=Math.sqrt(1-k*k),m0=u.clone().multiplyScalar(Math.cos(a)*s0).addScaledVector(v,Math.sin(a)*s0).addScaledVector(d,k),f0=(.34+.78*Math.sqrt(r()))*R,e=o.clone().addScaledVector(m0,f0).addScaledVector(d,k*R*.55),g=m0.clone().multiplyScalar(.75).addScaledVector(d,.75).add(V((r()-.5)*1.1,(r()-.5)*.9+.15,(r()-.5)*1.1)).normalize(),l=.045+.050*r(),w=V().crossVectors(g,m0.clone().add(V(.01,.02,.03))).normalize().multiplyScalar(.011+.008*r());
        p.push(e.x-w.x,e.y-w.y,e.z-w.z,e.x+w.x,e.y+w.y,e.z+w.z,e.x+g.x*l,e.y+g.y*l,e.z+g.z*l);const no=m0.clone().add(V(0,.35,0)).normalize(),g0=tone*(.45+.75*r())*(.40+.72*Math.min(1,f0/R))*(.70+.34*(k*.5+.5))*(.75+.35*Math.max(0,m0.y));for(let f=0;f<3;f++){nn.push(no.x,no.y,no.z);const tip=f===2?1.45:1;c.push(.060*g0*tip,.084*g0*tip,.028*g0*tip);}}};
    const N=17;for(let k=0;k<N;k++){const t=.10+.80*(k/N)+.04*r(),a=k*2.4+r()*.8,o=axis(t),out=V(Math.cos(a),0,Math.sin(a)),side=V(-Math.sin(a),0,Math.cos(a)),L=h*(.36-.24*t)*(.78+.5*r()),at=s0=>o.clone().addScaledVector(out,L*(1.15*s0-.32*s0*s0)).addScaledVector(side,L*.30*s0*s0).add(V(0,L*(.10*s0+.72*s0*s0),0));
      beam(ground,bark,o.toArray(),at(.5).toArray(),.045);const tone=.80+.45*r();
      for(let i=0;i<5;i++){const s0=.26+.185*i,e=at(s0),d=at(s0+.05).sub(at(s0-.05)).normalize();const w0=h/3.3*(.25-.030*i)*(.75+.5*r())*(1-.22*t);tuft(e.clone().add(V((r()-.5)*.14,(r()-.5)*.10,(r()-.5)*.14)),d,w0,tone);if(i>1&&i<4)tuft(e.add(side.clone().multiplyScalar((r()-.5)*.42)).add(V(0,(r()-.2)*.16,0)),d.clone().addScaledVector(side,(r()-.5)*1.2).normalize(),w0*.72,tone*1.08);}}
    for(let i=0;i<5;i++)tuft(axis(.62+.11*i).add(V(.05*Math.sin(i*2),0,.05*Math.cos(i*2))),V(Math.cos(lean)*.2,1,Math.sin(lean)*.2).normalize(),h/3.3*(.27-.04*i),1.05);
    const o=new T.BufferGeometry();o.setAttribute("position",new T.Float32BufferAttribute(p,3));o.setAttribute("normal",new T.Float32BufferAttribute(nn,3));o.setAttribute("color",new T.Float32BufferAttribute(c,3));const q=new T.Mesh(o,leaf);q.castShadow=q.receiveShadow=true;ground.add(q);hk.contact(ground,x,.02,z,1.7,1.7,.5);};
  cypress(D.C+4.35,D.ZN+2.45,3.55,11);cypress(D.C-4.45,D.ZN+2.45,3.35,23);
  // Beside the brick house: broad dark trees over a clipped hedge behind a low black railing.
  // Young broadleaved trees: several uneven clouds of leaves on spreading limbs, with gaps of sky between them; one big
  // old crown stands at the corner (seen from above, 1 September 2026).
  const leafy=(x,y,z,h,w,seed,{n=9,tone=1,fresh=.6,base=.42}={})=>{const q=hk.rng(seed),bark=m.barkGrey??=mat(0x6d665b,1,0),V=(...a)=>new T.Vector3(...a),lean=[(q()-.5)*.4,(q()-.5)*.4],fork=V(x+lean[0],y+h*base,z+lean[1]);
    beam(ground,bark,[x,y,z],fork.toArray(),.08+w*.018);
    for(let k=0;k<n;k++){const top=k===0,a=k*2.4+q()*.9,ro=top?.10:.42+.46*q(),yy=top?.90:.56+.30*q()-(ro>.7?.06:0),c=V(x+lean[0]+Math.cos(a)*ro*w*.5,y+h*yy,z+lean[1]+Math.sin(a)*ro*w*.5),R=w*(.155+.105*q()),flat=.52+.18*q(),mid=fork.clone().lerp(c,.5).add(V(0,-.06*h*(1-yy),0));
      beam(ground,bark,fork.toArray(),mid.toArray(),.05+w*.006);beam(ground,bark,mid.toArray(),c.toArray(),.035);
      const cards=Math.round(46+110*R*R),lit=tone*(.80+.30*q());
      for(let i=0;i<cards;i++){const v=1-1.55*(i+.5)/cards,b=i*2.39996+q()*.5,s0=Math.sqrt(1-v*v),d=V(Math.cos(b)*s0,v,Math.sin(b)*s0),rag=.62+.55*q()+.16*Math.sin(b*3+seed+k),p=c.clone().add(V(d.x*R*rag,d.y*R*flat*rag,d.z*R*rag));g.clip(p,d.clone().add(V(0,.35,0)).normalize(),.26+.20*q(),lit*(.56+.34*(v*.5+.5)+.22*(yy-.55)+.16*q()),q,fresh*(.4+.9*q()));}}
    hk.contact(ground,x,.02,z,w*.8,w*.8,.35);};
  leafy(-22.8,.34,14.2,8.4,8.2,4,{n:18,tone:1.05,fresh:.5,base:.34});leafy(-25.8,.34,8.8,6.8,5.6,9,{n:11,tone:1.2,fresh:.8});leafy(-18.1,0,4.4,6.6,4.9,31,{n:11,tone:1.62,fresh:1.6});leafy(-18.2,0,8.8,5.2,3.6,32,{n:8,tone:1.45,fresh:1.3});leafy(-18.0,0,13.0,6.0,4.4,33,{n:10,tone:1.7,fresh:1.8});
  // Low beds with a clipped hedge at the foot of the building next door (26 October 2022, 3 July 2024).
  B(ground,m.step,-34.2,-32.6,0,.34,-9.5,1.0);B(ground,m.soil??=mat(0x3a3128,1,0),-34.05,-32.75,.33,.36,-9.35,.85);{const q=hk.rng(78);for(let i=0;i<44;i++)for(const x of[-33.05,-33.7])g.broadleaf(x-.15+.3*q(),.30,-9.0+i*.21,.85+.22*q(),{kind:"shrub",spread:.75,base:.05,seed:100+i%7});}
  B(ground,m.step,-26.6,-20.4,0,.34,6.6,17.2);B(ground,m.soil??=mat(0x3a3128,1,0),-26.45,-20.55,.33,.36,6.75,17.05);
  {const q=hk.rng(77);for(let i=0;i<46;i++)for(const x of[-20.95,-21.6])g.broadleaf(x-.15+.3*q(),.30,6.95+i*.215,.85+.22*q(),{kind:"shrub",spread:.75,base:.05,seed:100+i%7});}
  for(const x of[-20.3])for(let i=0;i<=52;i++)B(ground,m.black,x-.011,x+.011,.30,1.12,6.6+i*.204,6.622+i*.204);for(const y of[.42,1.10])B(ground,m.black,-20.325,-20.275,y,y+.035,6.6,17.23);
  D.beds.forEach(([x,z,w,d,lawn],b)=>{const q=hk.rng(50+b);for(let i=0;i<8;i++)g.clump(x+(q()-.5)*(w-.35),A.lt+.50,z+(q()-.5)*(d-.3),"grass",.55+.35*q(),{seed:b*20+i});for(let i=0;i<2;i++)g.broadleaf(x+(q()-.5)*(w-.6),A.lt+.45,z+(q()-.5)*(d-.4),.75+.4*q(),{kind:"shrub",spread:.7,base:.08,seed:b*3+i});});
  g.plant("ymt-theatre_planting");
  return{};
};
