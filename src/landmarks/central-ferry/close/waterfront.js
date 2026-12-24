// Quay, promenade, garden and street side, and the harbour itself. The planting, the seat-high granite blocks and
// the bent flat brackets of the hand rail follow photographs of 2010, 2014, 2020, 2021 and 2026.
window.centralFerryWaterfront=k=>{
  const{T,S,F,m,v,PI,TAU,put,span,box,post,beam,face,solid,alongX,rail,rod,cube,land:p,sea,night,hk,onMap,atlas,mat}=k,d=S.deck,{g0,g1,edges}=S.garden;
  const Y7=k.Y(7),steel=m.steel,orange=new T.MeshStandardMaterial({color:"#c9602c",roughness:.7});
  mat.shade(orange,"buoy","outgoingLight*=.88+.2*hsValue(q*6.);");
  // ---- Sea wall blocks: canted, rounded on top, 1.5 m long with open joints; one fat steel rail on curved flats.
  const block=[[-22.06,0],[-21.98,.30],[-21.78,.52],[-21.60,.58],[-20.86,.58],[-20.74,.50],[-20.70,.05],[-20.70,-.5],[-22.06,-.02]],B=1.5;
  for(const[a,b]of S.quay){
    const n=Math.round((b-a)/B),w=(b-a)/n;
    for(let i=0;i<n;i++)alongX(p,m.granite,block.map(([z,y])=>[z,d+y]),a+w*i+.026,a+w*(i+1)-.026);
    // Curved flat brackets, one piece from the back of the block up and over to the rail.
    const arc=t=>[-21.02+.16*t*(1-t)-.30*t*t*t,.48+.72*t],edge=(t,w)=>{const[z,y]=arc(t),[z2,y2]=arc(t+.01),l=Math.hypot(z2-z,y2-y);return[z+(y2-y)/l*w,d+y-(z2-z)/l*w];};
    for(let x=a+.75;x<b;x+=w)for(let i=0;i<7;i++)alongX(p,m.greySteel,[edge(i/7,.062),edge((i+1)/7,.062),edge((i+1)/7,-.062),edge(i/7,-.062)],x-.013,x+.013);
    beam(p,steel,v(a,d+1.21,-21.36),v(b,d+1.21,-21.36),.062,.062,k.cyl);
    for(let x=a+3;x<b;x+=6)beam(p,m.greySteel,v(x-.05,d+1.21,-21.36),v(x+.05,d+1.21,-21.36),.066,.066,k.cyl);
    for(let x=a+7;x<b;x+=17.5){put(p,new T.TorusGeometry(.34,.075,8,24),orange,x,d+.52,-22.10,1,1,1,new T.Quaternion().setFromAxisAngle(v(1,0,0),-.32));put(p,cube,m.greySteel,x+2.2,d+.16,-22.03,.30,.18,.02,new T.Quaternion().setFromAxisAngle(v(1,0,0),.26));}
  }
  // The old stone face of the wall.
  span(p,m.concrete,-70.5,71.5,-1.2,d-.52,-20.74,-20.66);

  // ---- Street furniture from the shared kits
  const r=window.HK_PROPS.roadside({hk,group:p,seed:"central-ferry"});
  for(const[a,b]of[[36.5,41],[57,62],[-41,-36.5],[-62,-57]])for(let x=a;x<b;x+=.62)r.grate(x,-22.9,{y:d,turn:0});
  for(const c of[S.px,-S.px]){for(let x=-6.6;x<6.7;x+=.62)r.grate(c+x,-22.2,{y:d});
    r.tactile(c-1.2,-23,{y:d,count:7});r.tactile(c,-29.4,{y:d,count:4,turn:PI/2});for(let z=-28.4;z<-23.6;z+=1.6)r.tactile(c+1.6,z,{y:d,count:4,turn:PI/2});r.tactile(c-1.2,-30.2,{y:d,count:7});r.tactile(c-1.2,-35.7,{y:F,count:7});}
  for(const[x,z]of[[-24,-25],[-6,-26.4],[17,-24.6],[30.5,-26]])r.cover(x,z,{y:d});
  for(const u of[-6.6,6.6])r.bin(S.px+u,-40.6,0,{y:Y7,color:0x7a2f2c});
  r.bin(28,-27.3,0,{y:d,color:0xc58f1e});r.bin(-29,-27.3,0,{y:d,color:0xc58f1e});r.bin(37,-34.8,0,{y:F,color:0x8a5a2a});
  for(let x=-60;x<61;x+=8)r.cover(x+(x*7%3),-61.4,{y:F});
  // Railings with gaps at the crossings, on the street side of the pavement.
  for(const[a,b]of[[-62,-44],[-38,-21],[21,38],[44,62]])r.rail([[a,-63.15],[b,-63.15]],{y:F});
  r.line([[-64,-62.7],[64,-62.7]],{y:F-.018,color:"yellow",width:.12});
  // Man Kwong Street: worn concrete lanes with joints, patches, oil down the middle of each lane (2008, 2023 to 2025).
  const ROAD=`vec2 p=hkPos.xz;float a=hsValue(p*vec2(.16,.7)),b=hsValue(p*vec2(1.3,5.)),fl=max(length(fwidth(p))*.7,1e-4);
    outgoingLight*=.80+.18*a+.10*(b-.5)+near*.14*(hsValue(p*90.)-.5);
    float lane=abs(fract((p.y+64.5)/3.4)-.5)*3.4;outgoingLight*=1.-.20*smoothstep(1.0,.2,lane)*(.5+hsValue(p*vec2(.35,.9)));
    vec2 slab=floor(vec2(p.x/6.,(p.y+64.5)/3.4));float h=hsHash(slab);outgoingLight*=.93+.14*h;outgoingLight*=mix(1.,.72,step(.90,h));
    vec2 j=vec2((.5-abs(fract(p.x/6.)-.5))*6.,(.5-abs(fract((p.y+64.5)/3.4)-.5))*3.4);
    outgoingLight*=1.-.5*(1.-smoothstep(.012,.02+fl,min(j.x,j.y)))*min(1.,.03/fl);
    outgoingLight*=1.-.16*smoothstep(.6,.9,hsValue(p*2.1));${onMap?"outgoingLight=mix(outgoingLight,vec3(.014,.032,.041),smoothstep(-66.5,-72.6,hkPos.z)*.94);":""}`;
  mat.shade(m.road,"road",ROAD);
  if(!onMap){
    // Four lanes, the far kerb and its footway; there and past both ends the ground fades out.
    const far1=-77.6,soft=(color,key,body,x0,dx,z0,dz)=>{const q=new T.MeshStandardMaterial({color,roughness:.95,transparent:true,depthWrite:true});mat.shade(q,key,body,{end:mat.END+`vec2 ef=vec2(max(abs(hkPos.x)-${x0.toFixed(1)},0.)/${dx.toFixed(1)},max(${z0.toFixed(1)}-hkPos.z,0.)/${dz.toFixed(1)});diffuseColor.a*=1.-smoothstep(0.,1.,length(ef));`,decl:mat.GRID});return q;};
    // Red paving: bays between dark joints, whole bays relaid in newer or older brick, damp patches (December 2026).
    const PAVE=mat.BRICK+`outgoingLight*=mix(vec3(.74,.70,.70),vec3(1.16,1.05,.98),h)*(.86+.24*hsValue(w0*.45));outgoingLight=mix(outgoingLight,vec3(.20,.17,.145)*lum0,(1.-smoothstep(.03,.07+fl,min(e.x,e.y)))*min(1.,.09/fl+.04)*.75);
      vec2 bay=vec2(5.2,4.1);float f0=max(length(fwidth(w0))*.7,1e-4),hb=hsHash(floor(w0/bay)+7.);outgoingLight*=mix(vec3(.88,.90,.92),vec3(1.10,1.02,.96),hb);outgoingLight*=mix(1.,.66,step(.84,hb));
      vec2 jb=(.5-abs(fract(w0/bay)-.5))*bay;outgoingLight*=1.-.55*(1.-smoothstep(.05,.06+f0,min(jb.x,jb.y)))*min(1.,.10/f0);outgoingLight*=1.-.22*smoothstep(.55,.85,hsValue(w0*vec2(.31,.23)+3.));`;
    const lanes=soft("#827e74","road-open",ROAD,74,18,-77.5,4),plaza=soft("#855d4b","brick-open",PAVE,69.5,13,-63.9,1),walk=soft("#7e5a4a","brick-far",PAVE,60,18,far1-1.4,3.2),wall=soft("#a39d8f","wall-open","outgoingLight*=.78+.24*hsValue(q*vec2(.8,1.3));outgoingLight=mix(outgoingLight,vec3(.07,.068,.048)*lum0,(1.-smoothstep(.45,1.05,hkPos.y))*.8);",69.5,13,-90,1);
    const ground=(q,w,l,x,y,z)=>{const o=new T.Mesh(new T.PlaneGeometry(w,l,1,1).rotateX(-PI/2),q);o.position.set(x,y,z);o.userData.ground=true;o.renderOrder=-.2;sea.add(o);};
    ground(lanes,190,far1*-1-64+.1,0,F-.15,(far1-64)/2);ground(walk,170,4.8,0,F-.02,far1-2.4);
    for(const s of[-1,1]){
      const w=20,x=64.6+w/2,wq=s>0?12:13,xq=(s>0?71.6:70.6)+wq/2;
      ground(plaza,w,25.4,s*x,F-.03,-51.3);ground(plaza,wq,17.8,s*xq,d,-29.6);
      const kerb=new T.Mesh(new T.PlaneGeometry(w,.16),wall);kerb.position.set(s*x,F-.10,-64.005);kerb.rotation.y=PI;kerb.userData.ground=true;sea.add(kerb);
      for(const[z,y0,y1]of[[-38.55,d,F-.03],[-20.7,-1.2,d]]){const o=new T.Mesh(new T.PlaneGeometry(z<-30?w:wq,y1-y0),wall);o.position.set(s*(z<-30?x:xq),(y0+y1)/2,z);o.userData.ground=true;sea.add(o);}
      for(const[x1,z1]of[[67.5,-58],[70,-47]])r.cover(s*x1,z1,{y:F-.03});
    }
    span(sea,m.granite,-68,68,F-.17,F-.02,far1-.16,far1);
    // Kerb-side double yellow lines, a broken white line between every two lanes, solid at the crossing, arrows.
    const road=F-.15;
    for(const z of[-64.25,-64.45,far1+.25,far1+.45])for(const[a,b]of z<-70?[[-68,68]]:[[-68,-46],[-18,68]])r.line([[a,z],[b,z]],{y:road,color:"yellow",width:.10});
    for(const z of[-67.4,-74.2])r.line([[-70,z],[70,z]],{y:road,dash:2,gap:4,width:.12});
    for(const e of[-.11,.11])r.line([[-70,-70.8+e],[70,-70.8+e]],{y:road,width:.10});
    r.line([[-47,-66.9],[-17.5,-66.9]],{y:road,color:"yellow",width:.12});
    for(const[x,z,g]of[[-52,-65.8,1],[14,-65.8,1],[48,-69.1,1],[-8,-69.1,1],[-30,-72.5,-1],[26,-72.5,-1],[-58,-75.9,-1],[4,-75.9,-1]]){r.line([[x-g*1.6,z],[x+g*1.2,z]],{y:road,width:.16});for(const e of[-1,1])r.line([[x+g*1.9,z],[x+g*.9,z+e*.42]],{y:road,width:.18});}
    for(const[x,z]of[[-37,-69],[-3,-65.9],[29,-72.3],[52,-65.6],[-61,-74.9],[10,-76.4]])r.cover(x,z,{y:road});
    for(let x=-60;x<61;x+=20)r.grate(x,far1+.6,{y:road});
    for(const x of[-44,30])r.lamp(x,far1-.8,0,{y:F-.02});
    // Barrier at the kerb before the east plaza, and the round tree that stands towards the water (December 2026).
    r.rail([[-65,-63.4],[-77,-63.4]],{y:F-.03});
  }
  // Street trees with flat layers of small leaves, and the bus shelters below them, before the east wing (2023, 2025).
  const street=window.HK_PROPS.garden({group:p,seed:"man-kwong"});
  [[-22.5,8.9,9.2],[-32,9.6,10],[-42,8.6,8.8]].forEach(([x,h,w],i)=>{street.broadleaf(x,F,-61.7,h,{kind:"feather",spread:w,base:.44,seed:i+3});put(p,k.cyl,m.soil,x,F+.01,-61.7,.75,.03,.75);});
  if(!onMap){street.broadleaf(-68.6,d,-31.6,7.6,{kind:"feather",spread:7,base:.3,seed:9});span(p,m.granite,-69.7,-67.5,d,d+.42,-32.7,-30.5);}
  street.plant("street-trees");
  for(let i=0;i<4;i++){
    const x=-47.2+i*7.4,z=-62.0;
    box(p,m.frame,x,F+2.62,z-.1,6.2,.10,1.75);box(p,m.greySteel,x,F+2.52,z-.1,6.0,.12,1.55);for(const u of[-2.7,0,2.7])post(p,m.greySteel,x+u,z+.55,F,F+2.55,.055);
    span(p,m.glassWarm,x-2.65,x-.1,F+.45,F+2.2,z+.56,z+.59);span(p,m.frame,x+.75,x+2.1,F+.25,F+2.25,z+.48,z+.64);span(p,m.paleBlue,x+.83,x+2.02,F+.36,F+2.15,z+.46,z+.66);box(p,m.steel,x-1.4,F+.47,z+.3,2.2,.05,.34);
  }
  span(p,m.granite,-64.6,64.6,F-.3,F,-64.02,-63.4);
  // Tall grey lamps with a dish head by the promenade, twin tall columns on the street.
  const lamp=(x,z,y,h,reach,dir)=>{
    post(p,m.greySteel,x,z,y,y+h,.075);post(p,m.greySteel,x,z,y,y+.9,.11);
    beam(p,m.greySteel,v(x,y+h-.5,z),v(x,y+h+.05,z+dir*reach),.05,.05,rod);
    put(p,new T.SphereGeometry(1,14,8),m.greySteel,x,y+h+.06,z+dir*(reach+.25),.34,.14,.48);box(p,m.lamp,x,y+h-.05,z+dir*(reach+.28),.34,.05,.5);
  };
  for(const x of[-34,-16.5,16.5,34])lamp(x,-28.6,d+.3,5.2,.9,1);
  for(const x of[-56,-28,28,56])lamp(x,-63.0,F,9.6,1.6,-1);

  // ---- Garden as in March 2026: dark junipers of several stems that lean apart and run together, no bare soil under
  // them: broad and strap leaves, yellow-green and dark red mounds; royal palms along the terrace.
  const G=window.HK_PROPS.garden({group:p,seed:"central-ferry"}),rnd=G.near("beds");
  const yAt=z=>d+.38+(F-.55-d-.38)*Math.min(1,Math.max(0,(g0-.3-z)/(g0-.3-g1)));
  // Four junipers, set out many times: three to six leaning stems, each a ragged torch of tufts, black inside.
  const conifer=[],N=4;
  for(let q=0;q<N;q++){
    const kit=new T.Group(),J=window.HK_PROPS.garden({group:kit,seed:"juniper-"+q}),t=J.near("t"),n=atlas?150:250,stems=[4,6,3,5][q],lead=[];
    for(let j=0;j<stems;j++){const a=j*TAU/stems+t()*1.1,out=j?.24+.34*t():.06,top=j?.62+.42*t():1.04;lead.push([Math.cos(a)*out,Math.sin(a)*out,top,.17+.09*t()]);J.limb([v(0,-.1,0),v(Math.cos(a)*out*.35,top*.7,Math.sin(a)*out*.35),v(Math.cos(a)*out,top*1.7,Math.sin(a)*out)],.05,.015,4,[.30,.25,.2]);}
    for(let i=0;i<n;i++){
      const[lx,lz,top,wide]=lead[i%stems],u=t(),h=.10+(top-.08)*Math.pow(u,.85),a=i*2.4+t(),bulge=Math.sin(PI*Math.min(1,.16+.84*u)),r0=wide*(.35+.75*bulge)*(.45+.95*t()),lift=Math.pow(h/top,1.2),x0=lx*lift,z0=lz*lift,y=h*1.95;
      const o=v(Math.cos(a)+lx*1.5,.35,Math.sin(a)+lz*1.5).normalize(),up=v(lx*.9+Math.cos(a)*.35,1,lz*.9+Math.sin(a)*.35).normalize(),f=v(Math.cos(a+1.4*(t()-.5)),0,Math.sin(a+1.4*(t()-.5)));f.addScaledVector(up,-f.dot(up)).normalize();
      const s=.24+.26*t(),z=(.30+.75*Math.min(1,r0/(wide*1.1)))*(.72+.42*h)*(.8+.4*t());
      J.card(v(x0+Math.cos(a)*r0,y,z0+Math.sin(a)*r0),f,up,s*.85,s*1.75,"tuft",o,[z*.62,z*.76,z*.50],t);
    }
    J.plant("juniper");conifer.push(kit);
  }
  const instances=conifer.map(()=>[]),spot=new T.Object3D();
  function juniper(x,z,h){spot.position.set(x,yAt(z)-.05,z);spot.rotation.set(0,rnd()*TAU,0);spot.scale.set(h/2*(1.0+rnd()*.45),h/2,h/2*(1.0+rnd()*.45));spot.updateMatrix();instances[Math.floor(rnd()*N)].push(spot.matrix.clone());}
  // A low mound: leaves standing on a flattened dome over a dark core.
  const dome=new T.SphereGeometry(1,8,3,0,TAU,0,PI/2);
  function mound(x,z,rx,rz,h,tint,kind="box",size=.3){
    const y=yAt(z);put(p,dome,m.leafDark,x,y-.05,z,rx*.86,h*.86,rz*.86);
    const n=Math.round((atlas?13:24)*(rx*rz+.5*h*(rx+rz)));
    for(let i=0;i<n;i++){const a=i*2.4+rnd()*.5,q=Math.sqrt((i+.5)/n),up=Math.sqrt(Math.max(0,1-q*q)),o=v(Math.cos(a)*q/rx,up/h*.6,Math.sin(a)*q/rz).normalize(),s=(.55+.5*up)*(.7+.6*rnd());
      G.card(v(x+Math.cos(a)*q*rx,yAt(z+Math.sin(a)*q*rz)+h*up+.02,z+Math.sin(a)*q*rz),v(o.x+(rnd()-.5)*.8,o.y+(rnd()-.5)*.6,o.z+(rnd()-.5)*.8).normalize(),v(rnd()-.5,1,rnd()-.5).normalize(),size*(.8+.5*rnd()),size*(.8+.5*rnd()),kind,o,[tint[0]*s,tint[1]*s,tint[2]*s],rnd);}
  }
  const lime=[2.7,2.35,.80],plum=[1.55,.42,.62],green=[1.25,1.45,.80],fresh=[1.7,1.75,.72];
  for(let i=0;i<edges.length;i+=2){
    const a=edges[i],b=edges[i+1];if(b-a<2)continue;
    // Leaves over all of the soil: strap leaves by the promenade, broad ones higher up.
    const cell=atlas?.50:.31;
    for(let x=a+.35;x<b-.3;x+=cell)for(let z=g1+.25;z<g0-.45;z+=cell){
      const low=z>-30.2,q=.62+.62*rnd(),strap=rnd()<(low?.62:.30),t=rnd()<.24?lime:rnd()<.5?green:fresh,f=v(rnd()-.5,strap?.35:.9,rnd()-.2).normalize();
      G.card(v(x+(rnd()-.5)*cell,yAt(z)+(strap?.0:.15+.12*rnd()),z+(rnd()-.5)*cell),strap?v(rnd()-.5,.25,rnd()-.5).normalize():f,strap?v((rnd()-.5)*.5,1,(rnd()-.5)*.5).normalize():v(rnd()-.5,.45,rnd()-.5).normalize(),strap?.6:.46,strap?.52+.2*rnd():.46,strap?"grass":"big",v(0,1,0),[t[0]*q*.8,t[1]*q*.8,t[2]*q*.8],rnd);
    }
    for(let x=a+1;x<b-1;x+=2.0+rnd()*2.2){const t=rnd();mound(x,-29.4+(rnd()-.5)*.8,.7+.6*rnd(),.55+.3*rnd(),.34+.2*rnd(),t<.36?plum:t<.70?lime:fresh);}
    for(let x=a+1.6;x<b-1;x+=2.6+rnd()*2.6)mound(x,-32.1+(rnd()-.5)*1.3,.6+.6*rnd(),.5+.4*rnd(),.4+.3*rnd(),rnd()<.45?plum:green);
    // Junipers in groups, nearly touching, with a gap here and there.
    for(let x=a+1;x<b-.8;x+=rnd()<.2?2.9:1.25+rnd()*.7)juniper(x,-30.7+(rnd()-.5)*1.5,1.5+rnd()*1.7);
    for(let x=a+1.8;x<b-.8;x+=rnd()<.25?3.6:1.7+rnd()*1.2)juniper(x,-32.6+(rnd()-.5)*.7,1.2+rnd()*1.6);
    // Square granite posts end the sloping walls beside the steps.
    for(const x of[a,b])if(Math.abs(x)<60){span(p,m.granite,x-.26,x+.26,d,d+.98,g0-.12,g0+.40);span(p,m.granite,x-.31,x+.31,d+.98,d+1.06,g0-.17,g0+.45);}
  }
  G.plant("beds");
  conifer.forEach((kit,i)=>{for(const o of[...kit.children]){const q=new T.InstancedMesh(o.geometry,o.material,instances[i].length);instances[i].forEach((x,j)=>q.setMatrixAt(j,x));q.computeBoundingBox();q.computeBoundingSphere();if(o.customDepthMaterial)q.customDepthMaterial=o.customDepthMaterial;q.name="central_ferry_junipers";p.add(q);}});
  // Royal palms: a grey ringed trunk that swells below a smooth green crownshaft, and long arching leaves.
  function frond(){
    const pos=[],col=[],idx=[],L=3.7,n=atlas?38:58,mid=t=>v(0,L*(.52*t-.98*t*t),L*(.93*t-.13*t*t));
    const push=(q,c)=>{pos.push(q.x,q.y,q.z);col.push(...c);return pos.length/3-1;};
    for(let i=0;i<n;i++){const t=.10+.89*i/n,c=mid(t),w=.68*Math.sin(PI*(.10+.86*t))+.08,e=mid(Math.min(1,t+.03)).sub(c).normalize();
      for(const s of[-1,1]){const jig=((i*37+s*11)%17)/17,out=v(s*(.80+.12*jig),-.28-.42*t-.2*jig,.0).addScaledVector(e,.55).normalize(),tip=c.clone().addScaledVector(out,w),half=e.clone().multiplyScalar(.019),g=.62+.45*jig;
        const a=push(c.clone().sub(half),[g*.8,g*.86,g*.7]),b=push(c.clone().add(half),[g*.8,g*.86,g*.7]),q=c.clone().lerp(tip,.62).add(v(0,.05,0)),x=push(q.clone().add(half),[g,g,g]),y=push(q.clone().sub(half),[g,g,g]),z=push(tip.add(v(0,-.10,0)),[g*1.1,g*1.05,g*.8]);idx.push(a,b,x,a,x,y,y,x,z);}}
    for(let i=0;i<9;i++){const a=mid(i/9),b=mid((i+1)/9),w=.045*(1-i/10);const q=[a.clone().add(v(-w,0,0)),a.clone().add(v(w,0,0)),b.clone().add(v(w,0,0)),b.clone().add(v(-w,0,0))].map(o=>push(o,[1.1,1.15,.75]));idx.push(q[0],q[1],q[2],q[0],q[2],q[3]);}
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setAttribute("color",new T.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();return g;
  }
  const leaf=frond(),bole=new T.LatheGeometry([[.27,0],[.20,.03],[.165,.12],[.175,.4],[.205,.62],[.17,.86],[.135,1]].map(([a,b])=>new T.Vector2(a,b)),12),shaft=new T.LatheGeometry([[.135,0],[.16,.10],[.145,.55],[.08,1]].map(([a,b])=>new T.Vector2(a,b)),10);
  const skin=new T.MeshStandardMaterial({color:"#a39b8c",roughness:.95}),sheath=new T.MeshStandardMaterial({color:"#6b7f4c",roughness:.6});
  mat.shade(skin,"palm","float ringed=hsValue(vec2(hkPos.y*7.,floor(hkPos.x)));outgoingLight*=.80+.26*ringed+.14*(hsValue(vec2(q.x*30.,hkPos.y*3.))-.5);outgoingLight*=1.-.25*near*smoothstep(.42,.5,abs(fract(hkPos.y/.13)-.5));");
  const withered=new T.MeshStandardMaterial({color:"#a89468",roughness:.95,side:T.DoubleSide,vertexColors:true});
  const palms=[];for(const s of[-1,1])for(const[x,z,h]of[[16.6,-34.6,6.6],[21.2,-34.9,7.2],[27.9,-34.7,6.3],[31.7,-35.0,7.0],[37.4,-34.8,6.5],[60.4,-34.9,6.9]])palms.push([s*x,z,h+1.35]);
  palms.forEach(([x,z,h],i)=>{
    const y=F-.1,turn=i*1.7;put(p,bole,skin,x,y,z,1,h,1,turn);put(p,shaft,sheath,x,y+h,z,1,1.15,1,turn);
    for(let j=0;j<14;j++){const a=j*2.4+turn+.35*Math.sin(j*7+i*3),old=j>11,up=old?-.98-.12*(j%2):.75-1.35*(j/11)+.22*Math.sin(j*5+i);const q=new T.Quaternion().setFromEuler(new T.Euler(-up,a,0,"YXZ")),s=.82+.3*((j*7+i*3)%5)/5;put(p,leaf,old?withered:m.frond,x,y+h+(old?.86:1.0),z,old?s*.26:s,old?s*.75:s,old?s*.75:s,q);}
    put(p,k.cyl,m.soil,x,F+.01,z,.6,.03,.6);
  });
  r.finish("street");

  // ---- Harbour, in the single model only; the atlas has its own.
  let water=null;
  if(!onMap){
    const shape=new T.PlaneGeometry(420,340,1,1).rotateX(-PI/2);
    water=window.taiOReflectiveWater(T,sea,0,420,340,{surfaceGeometry:shape,center:[0,129],shoreline:true,bodyTint:"#62b096",reflectionStrength:.56,rippleStrength:1.35,resolution:[900,560]});
    water.surface.name="central_ferry_harbour";
    // One sheet of short wind waves takes the place of the calm surface of the shared water. Four sizes of wave tilt it;
    // each fades out before it is smaller than a pixel and leaves its roughness behind, so nothing sparkles as one moves.
    // Through such water a mirror image is only a stain drawn out downwards, never a second pier.
    water.surface.material.uniforms.reach={value:new T.Vector2(1/900,1/560)};
    water.surface.material.fragmentShader=`
      uniform sampler2D sceneReflection;uniform float dusk;
      varying vec3 pointOnWater;varying vec4 reflectedPoint;varying vec2 localUv;
      float h1(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
      // Value noise with its slope.
      vec3 nd(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.),du=30.*f*f*(f*(f-2.)+1.);float a=h1(i),b=h1(i+vec2(1,0)),c=h1(i+vec2(0,1)),d=h1(i+1.);
        return vec3(a+(b-a)*u.x+(c-a)*u.y+(a-b-c+d)*u.x*u.y,du*(vec2(b-a,c-a)+(a-b-c+d)*u.yx));}
      // Slope of the water at p; px is what one pixel covers there, lost the waves too small for it.
      vec2 waves(vec2 p,float px,out float lost){
        vec2 g=vec2(0.),bend=vec2(nd(p*.11).x,nd(p*.11+7.).x)*2.2;lost=0.;
        // Wave length, direction and steepness of each size; crests lie across the wind.
        vec4 W[4];W[0]=vec4(.24,.62,.34,.075);W[1]=vec4(.80,1.75,-.30,.120);W[2]=vec4(2.1,4.3,.50,.125);W[3]=vec4(5.2,10.,-.12,.085);
        for(int i=0;i<4;i++){
          float c=cos(W[i].z),s=sin(W[i].z);mat2 m=mat2(c,-s,s,c);vec2 q=m*(p+bend*(i<2?1.:.4))*W[i].xy;
          float keep=1.-smoothstep(.22,.6,px*W[i].y);vec3 w=nd(q+float(i)*17.);
          g+=keep*W[i].w*1.35*((w.yz*vec2(W[i].x/W[i].y,1.))*m);lost+=(1.-keep)*W[i].w*W[i].w;
        }
        float gust=.70+.65*nd(p*vec2(.021,.034)+3.).x;lost=sqrt(lost)*gust;return g*gust;
      }
      void main(){
        vec2 p=pointOnWater.xz;vec3 toEye=cameraPosition-pointOnWater;float away=length(toEye);toEye/=away;
        // Seen flat, a pixel is a long strip of water: five places along it are looked at and averaged.
        vec2 fx=dFdx(p),fy=dFdy(p);float lx=length(fx),ly=length(fy);vec2 strip=lx>ly?fx:fy;float px=max(min(lx,ly),max(lx,ly)/5.);
        vec2 uv=reflectedPoint.xy/max(abs(reflectedPoint.w),1e-5),ahead=normalize(toEye.xz+1e-4);
        vec3 sum=vec3(0.);float bright=nd(p*vec2(.030,.052)+11.).x*.65+nd(p*vec2(.11,.2)+5.).x*.35;
        vec3 deep=mix(vec3(.004,.040,.043),vec3(.007,.066,.062),nd(p*.03).x)*mix(1.,.16,dusk);
        for(int k=0;k<5;k++){
          float lost;vec2 q=p+strip*(float(k)/5.-.4),g=waves(q,px,lost);
          vec3 n=normalize(vec3(-g.x,1.,-g.y));float c=dot(n,toEye);c=max(c,.03)+lost*1.7+.05;
          float fres=.022+.978*pow(1.-min(c,1.),5.);
          vec3 r=reflect(-toEye,n);float up=clamp(abs(r.y)+lost*1.5,0.,1.);
          vec3 sky=mix(vec3(.52,.58,.60),vec3(.17,.25,.31),smoothstep(.04,.6,up));sky=mix(sky,vec3(.010,.016,.026),dusk);
          // The mirror image, pushed about and drawn out along the line of sight.
          float t=float(k)/4.-.35,smear=clamp(5.5/away,.012,.14)*(.7+lost*3.);
          vec3 mirror=texture2D(sceneReflection,clamp(uv+vec2(g.x*.10,g.y*.40)+vec2(0.,t*smear),vec2(.002),vec2(.998))).rgb;
          // Backs of the small waves let the green through, their faces stay dark.
          vec3 body=deep*(1.+2.4*clamp(-dot(g,ahead),-.35,.6));
          vec3 one=mix(body,mix(sky,mirror,mix(.55,.38,smoothstep(20.,120.,away))),clamp(fres*1.15,0.,.8));
          // Broken light: facets that lean away catch the bright low sky.
          float soft=.022+.09*lost+.06*(1.-smoothstep(5.,30.,away)),glint=smoothstep(.10-soft,.10+soft,-dot(g,ahead)+.20*(bright-.62))*smoothstep(.36,.66,bright);
          one+=mix(vec3(.50,.56,.57),vec3(.05,.045,.03),dusk)*glint*(.10+.72*pow(1.-max(toEye.y,0.),3.5))*mix(.4,1.,smoothstep(5.,30.,away));
          sum+=one;
        }
        vec3 c=sum/5.;
        float alpha=min(smoothstep(0.,.125,localUv.x),smoothstep(0.,.125,1.-localUv.x))*min(1.,smoothstep(0.,.106,1.-localUv.y)*smoothstep(0.,.145,localUv.y));
        gl_FragColor=vec4(c,alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`;
    water.surface.material.needsUpdate=true;
    // Deep green under the reflecting sheet, so that its soft outer edge never shows the background.
    const deep=new T.Mesh(new T.PlaneGeometry(400,330).rotateX(-PI/2),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{dark:{value:0}},
      vertexShader:"varying vec3 q;void main(){vec4 a=modelMatrix*vec4(position,1.);q=a.xyz;gl_Position=projectionMatrix*viewMatrix*a;}",
      fragmentShader:"uniform float dark;varying vec3 q;void main(){vec2 e=smoothstep(vec2(200.,165.),vec2(120.,105.),abs(q.xz-vec2(0.,139.)));gl_FragColor=vec4(mix(vec3(.030,.095,.085),vec3(.006,.014,.018),dark),e.x*mix(1.,e.y,step(139.,q.z)));\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}"}));
    deep.position.set(0,-.05,139);deep.renderOrder=-2;sea.add(deep);water.deep=deep;
  }
  // Lamps after dark: soft pools on brick, tiles and slate.
  const pool=hk.canvas(128,128,(c,w)=>{const g=c.createRadialGradient(w/2,w/2,0,w/2,w/2,w/2);g.addColorStop(0,"rgba(255,226,172,.85)");g.addColorStop(.45,"rgba(255,206,140,.28)");g.addColorStop(1,"rgba(255,200,130,0)");c.fillStyle=g;c.fillRect(0,0,w,w);});
  const glow=new T.MeshBasicMaterial({map:pool,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false,opacity:.5}),flat=new T.PlaneGeometry(1,1).rotateX(-PI/2);
  if(!onMap)for(const[x,y,z,s]of[[-34,d,-26.5,11],[-16.5,d,-26.5,11],[16.5,d,-26.5,11],[34,d,-26.5,11],[-49,d,-25,17],[49,d,-25,17],[0,F,-35,15],[-10,F,-60.6,13],[10,F,-60.6,13],[-28,F,-62,12],[28,F,-62,12]]){const o=new T.Mesh(flat,glow);o.scale.set(s,1,s*.7);o.position.set(x,y+.05,z);night.add(o);}
  return{setNight(on){if(water){water.setLevel(0,on);water.deep.material.uniforms.dark.value=on?1:0;}}};
};
