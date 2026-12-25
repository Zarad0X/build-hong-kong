// The corner of Canton Road and Public Square Street, close range only: the forecourt that runs out to the
// junction, kerbs, carriageways and their markings, railing and signs. Both streets are one-way towards the
// junction, hence the two no-entry signs. Lines from OpenStreetMap's centre lines and crossings (npm run
// context); surfaces and furniture from 48.jpg (April 2022), 01.jpg (December 2023), 06.jpg and 51.jpg (January 2026).
window.ymtPoliceStreet=(kit,{E_S,E_NE,N_NE,N_NW,eWing,nWing,paving,CX,CZ})=>{
  const {T,hk,pi,mat,tube,box,beam,edge,face,ground}=kit,Y=-.12,LE=eWing.w,LN=nWing.w;
  const rs=window.HK_PROPS.roadside({hk,group:ground,seed:"ymt-police"});
  // Kerbs, in metres out from the arcade fronts.
  const KE=8.2,KN=12.5,near=.45;
  const e2=(s,t)=>{const p=eWing.pt(s-LE/2,0,t);return [p[0],p[2]];};      // s from the south end towards the junction
  const n2=(s,t)=>{const p=nWing.pt(s-LN/2,0,t);return [p[0],p[2]];};      // s from the junction westwards
  const dir=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]);return [(b[0]-a[0])/l,(b[1]-a[1])/l];};
  const dE=dir(E_S,E_NE),dN=dir(N_NE,N_NW),v=a=>`vec2(${a[0].toFixed(5)},${a[1].toFixed(5)})`;
  const meet=(p,d,q,f)=>{const k=((q[0]-p[0])*f[1]-(q[1]-p[1])*f[0])/(d[0]*f[1]-d[1]*f[0]);return [p[0]+d[0]*k,p[1]+d[1]*k];};

  const LIB=`
    float ysH(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float ysV(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(ysH(i),ysH(i+vec2(1.,0.)),f.x),mix(ysH(i+vec2(0.,1.)),ysH(i+vec2(1.,1.)),f.x),f.y);}
    float ysL(float d,float w,float fw){return (1.-smoothstep(w*.5,w*.5+fw,d))*min(1.,w/fw+.06);}
    // Metres along each street and out from its wall line.
    vec2 ysE(vec2 w){w-=${v(E_S)};return vec2(dot(w,${v(dE)}),dot(w,${v([-dE[1],dE[0]])}));}
    vec2 ysN(vec2 w){w-=${v(N_NE)};return vec2(dot(w,${v(dN)}),dot(w,${v([-dN[1],dN[0]])}));}
    float ysEnd(vec2 w){vec2 e=ysE(w),n=ysN(w);return smoothstep(-15.,-6.,e.x)*(1.-smoothstep(${(LE+24).toFixed(1)},${(LE+33).toFixed(1)},e.x))*smoothstep(-33.,-24.,n.x)*(1.-smoothstep(60.,69.,n.x));}
    float ysFar(vec2 w){vec2 e=ysE(w),n=ysN(w);float a=max(e.y-${KE.toFixed(2)},${near}-e.y),b=max(n.y-${KN.toFixed(2)},${near}-n.y);if(e.x>${LE.toFixed(1)}&&n.x<0.&&e.y<${KE.toFixed(1)}&&n.y<${KN.toFixed(1)})return 1.;return 1.-smoothstep(1.7,3.1,min(a,b));}`;
  const HOLD="float lum0=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);vec2 w=hkPos.xz;float fw=max(length(fwidth(w))*.7,1e-4),near1=1.-smoothstep(.004,.03,fw);";
  const clear={transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:1,polygonOffsetUnits:1};
  const flat=(m,pts,y)=>{
    const o=new T.Mesh(new T.ShapeGeometry(new T.Shape(pts.map(([x,z])=>new T.Vector2(x,-z)))).rotateX(-pi/2),m);
    o.position.y=y;o.receiveShadow=true;o.renderOrder=y<0?-3:-2;ground.add(o);return o;
  };

  // ---- Carriageways: asphalt on both streets, old concrete slabs of every age in the junction.
  const road=mat(0x8a8983,.95,0,clear);
  hk.shader(road,"ymt-police-road",HOLD+`
    vec2 e=ysE(w),n=ysN(w);bool canton=e.y<${KE.toFixed(2)}&&n.x>-3.;vec2 a=canton?e:n;
    float J=smoothstep(${(LE+3.6).toFixed(2)},${(LE+3.8).toFixed(2)},e.x)*(1.-smoothstep(-3.2,-3.0,n.x));
    vec3 tar=vec3(.078,.077,.077)*(.82+.32*ysV(w*.19)+.14*ysV(w*1.4));
    vec2 g=vec2(a.x/9.,a.y/2.7),c0=floor(g),q0=fract(g);
    tar*=mix(1.,mix(.72,1.25,ysH(c0+9.)),step(.74,ysH(c0+5.))*step(.1,q0.x)*step(q0.x,.25+.6*ysH(c0+7.))*step(.14,q0.y)*step(q0.y,.86));
    tar*=1.-.18*exp(-pow(abs(fract(a.y/1.7)-.5)*3.4,2.));
    // Slabs cast at different times: tone, brush direction and size change from one to the next.
    vec2 s=mat2(.94,.34,-.34,.94)*w;float row=floor(s.y/4.3);s.x+=ysH(vec2(row,3.))*7.;float len=4.2+2.4*ysH(vec2(row,8.));
    vec2 id=vec2(floor(s.x/len),row),r=vec2(mod(s.x,len),mod(s.y,4.3)),k=min(r,vec2(len,4.3)-r);
    float turn=step(.5,ysH(id+2.));vec2 br=turn>.5?r:r.yx;
    vec3 con=mix(vec3(.128,.125,.114),vec3(.202,.201,.195),ysH(id))*(.84+.24*ysV(w*.4+ysH(id)*40.)+.10*ysV(w*2.3));
    con*=1.+near1*.16*(ysV(br*vec2(3.,70.))-.5);con*=1.-.55*ysL(min(k.x,k.y),.035,fw);
    con*=1.-.22*smoothstep(.62,.86,ysV(w*vec2(.5,.7)+30.));
    vec3 c=mix(tar,con,J);
    float crack=abs(ysV(w*vec2(.7,.5)+ysV(w*2.7)*.35)-.5);c*=1.-.34*(1.-smoothstep(.002,.008+fw*.5,crack))*smoothstep(.5,.7,ysV(w*.21+20.))*near1;
    c*=1.+near1*(.26*(ysH(floor(w*150.))-.5)+.22*(ysV(w*62.)-.5));
    // ---- Paint. Yellow bars of the two signal crossings, white stop lines, lanes, the edge of the parking places, arrows.
    #define IN(p,x0,x1,y0,y1) (step(x0,p.x)*step(p.x,x1)*step(y0,p.y)*step(p.y,y1))
    #define EVERY(v,p) (abs(fract((v)/(p)-.5)-.5)*(p))
    float ye=0.,wh=0.;vec2 j=vec2(e.x-${LE.toFixed(2)},e.y);
    ye=max(ye,IN(j,6.4,10.4,1.0,${(KE-.3).toFixed(2)})*ysL(EVERY(j.y,.95),.42,fw));
    ye=max(ye,IN(n,-9.6,-5.6,1.0,${(KN-.3).toFixed(2)})*ysL(EVERY(n.y,.95),.42,fw));
    wh=max(wh,IN(j,4.4,4.7,.8,${(KE-.2).toFixed(2)})+IN(n,-4.1,-3.8,.8,${(KN-.2).toFixed(2)}));
    float dE1=step(fract(e.x/6.),.34),dN1=step(fract(n.x/6.),.34);
    wh=max(wh,IN(e,-60.,${(LE+4.2).toFixed(2)},0.,12.)*dE1*max(ysL(abs(e.y-4.3),.10,fw),0.));
    wh=max(wh,IN(n,-3.8,90.,2.6,13.)*dN1*max(ysL(abs(n.y-5.6),.10,fw),ysL(abs(n.y-9.0),.10,fw)));
    wh=max(wh,IN(n,1.2,34.,1.5,3.5)*ysL(abs(n.y-2.55),.10,fw));
    vec2 ar[3];ar[0]=vec2(e.x-25.,e.y-2.4);ar[1]=vec2(e.x-25.,e.y-6.2);ar[2]=vec2(9.-n.x,n.y-4.1);
    for(int i=0;i<3;i++){vec2 p=ar[i];wh=max(wh,IN(p,-1.6,.5,-.09,.09));wh=max(wh,step(.5,p.x)*step(p.x,1.7)*step(abs(p.y),(1.7-p.x)*.33));}
    float worn=ysV(w*6.)*.5+ysV(w*29.)*.32+ysV(w*1.7)*.35,keep=1.-smoothstep(.62,.84,worn);
    c=mix(c,vec3(.50,.335,.07)*(.84+.24*ysV(w*3.)),clamp(ye,0.,1.)*(.18+.72*keep));
    c=mix(c,vec3(.54,.535,.51)*(.86+.2*ysV(w*3.)),clamp(wh,0.,1.)*(.18+.74*keep));
    outgoingLight=c*lum0;diffuseColor.a*=ysEnd(w)*ysFar(w);`,{},LIB);
  flat(road,[e2(-16,-.4),e2(-16,KE+4),meet(e2(0,KE+4),dE,n2(0,KN+34),dN),n2(70,KN+34),n2(70,-.4),n2(1,-.4),[-5.5,44],e2(LE-1,-.4)],Y);

  // ---- Pavement of small pale blocks (07.jpg, 28.jpg), also the floor of the arcades.
  const BRICK=`vec2 g=w/.105,ic=floor(g);float d=mod(ic.x-ic.y,4.);bool flatway=d<1.5;
    vec2 id=flatway?ic-vec2(d,0.):ic-vec2(0.,3.-d),S=(flatway?vec2(2.,1.):vec2(1.,2.))*.105,r=w-id*.105,ed=min(r,S-r);float away=smoothstep(.05,.16,fw);
    vec3 c=mix(vec3(.372,.342,.298),vec3(.292,.272,.242),mix(ysH(id),.5,away))*(.86+.20*ysV(w*.55)+.12*(ysV(w*2.9)-.5));
    c*=1.+near1*.26*(ysV(w*88.)-.5);c*=1.-.50*ysL(min(ed.x,ed.y),.008,fw);
    c*=1.+.14*step(.92,ysH(floor(w/vec2(2.3,1.7))+11.));c*=1.-.24*smoothstep(.55,.76,ysV(w*.55+40.)*.6+ysV(w*2.3)*.28+ysV(w*7.)*.12);
    c*=1.-.30*step(.985,ysH(floor(w*6.)))*(1.-smoothstep(.02,.045,length(fract(w*6.)-.5)/6.))*near1;`;
  const pave=(key,fade)=>{const m=mat(0xa8a297,.95,0,clear);hk.shader(m,"ymt-police-pave-"+key,HOLD+BRICK+`outgoingLight=c*lum0;diffuseColor.a*=${fade};`,{},LIB);return m;};
  const nearPave=pave("near","ysEnd(w)"),farPave=pave("far","ysEnd(w)*ysFar(w)"),backPave=mat(0xa8a297,.95,0,clear);
  hk.shader(paving,"ymt-police-pave-floor",HOLD+BRICK+"outgoingLight=c*lum0*1.55;",{},LIB);
  // The forecourt runs out to a point between the two crossings (48.jpg).
  const tongue=new T.CatmullRomCurve3([e2(LE+1,near),[-10.95,47.75],[-9.10,49.60],[-7.00,50.65],[-4.75,49.75],[-2.05,46.60],[-.55,44.95],[.95,43.95],n2(.4,near)].map(([x,z])=>new T.Vector3(x,0,z)),false,"centripetal").getPoints(44).map(q=>[q.x,q.z]);
  const corner=meet(e2(0,near),dE,n2(0,near),dN),turnAt=(a,m,b,k)=>[0,1].map(i=>(1-k)*(1-k)*a[i]+2*k*(1-k)*m[i]+k*k*b[i]);
  const bend=(a,m,b,n=12)=>Array.from({length:n+1},(_,i)=>turnAt(a,m,b,i/n));
  const kerbLine=[e2(-16,near),...tongue,n2(70,near)];
  flat(nearPave,[...kerbLine,n2(70,-3.6),n2(LN-.3,-3.6),n2(LN-.3,-.6),n2(4,-.6),[-5.5,37.8],e2(LE-4,-.6),e2(0,-.6),e2(-.1,-3.5),e2(-16,-3.5)],.004);
  // Opposite pavements: three corners.
  const far=[
    [e2(-16,KE),...bend(e2(LE-3,KE),meet(e2(0,KE),dE,n2(0,near),dN),n2(-23,near)),n2(-40,near)],
    [n2(70,KN),...bend(n2(1,KN),meet(n2(0,KN),dN,e2(0,near),dE),e2(LE+28,near)),e2(LE+40,near)]];
  const kerb=mat(0xa39f95,.93,0,{transparent:true});
  hk.shader(kerb,"ymt-police-kerb",HOLD+`outgoingLight=vec3(.33,.325,.305)*lum0*(.80+.30*ysV(w*1.3)+near1*.2*(ysV(w*70.)-.5))*(1.-.35*smoothstep(0.,-.10,hkPos.y));
    vec2 e=ysE(w),n=ysN(w);float al=e.y<n.y?e.x:n.x;outgoingLight*=1.-.45*ysL(abs(fract(al/.92)-.5)*.92,.010,fw);diffuseColor.a*=ysEnd(w)*ysFar(w);`,{},LIB);
  const curb=(line,side)=>{
    for(let i=0;i+1<line.length;i++){
      const a=line[i],b=line[i+1],d=dir(a,b),o=[-d[1]*.16*side,d[0]*.16*side],at=(p,y,k=0)=>[p[0]+o[0]*k,y,p[1]+o[1]*k];
      face(ground,kerb,at(a,Y-.02),at(b,Y-.02),at(b,.012),at(a,.012));face(ground,kerb,at(a,.012),at(b,.012),at(b,.012,1),at(a,.012,1));
    }
  };
  curb(kerbLine,-1);
  for(const [i,line] of far.entries()){
    const back=i?[n2(70,KN+5),n2(-6,KN+5)]:[e2(-16,KE+5),e2(LE-6,KE+5)],out=i?[e2(LE+40,-5)]:[n2(-40,-5)];
    flat(farPave,[...line,...out,...back.reverse()],.004);curb(line,i?-1:1);
  }
  // A strip of pavement round the west and south sides, so that the walls stand on something.
  {
    const ring=[[40.96,-7.50],[9.67,-33.76],[3.74,-38.23],[-31.92,-17.27],[-34.53,-14.64],[-36.31,-10.59]],m=[4,-6];
    const seg=ring.slice(1).map((b,i)=>[ring[i],b]);
    hk.shader(backPave,"ymt-police-pave-back",HOLD+BRICK+`outgoingLight=c*lum0;diffuseColor.a*=1.-smoothstep(1.3,2.9,ysBack(w));`,{},
      LIB+`float ysS(vec2 p,vec2 a,vec2 b){vec2 d=b-a;return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.,1.));}
      float ysBack(vec2 w){float d=1e3;${seg.map(([a,b])=>`d=min(d,ysS(w,${v(a)},${v(b)}));`).join("")}return d;}`);
    flat(backPave,[...ring,...[...ring].reverse().map(([x,z])=>{const l=Math.hypot(x-m[0],z-m[1]);return [x+(x-m[0])/l*4,z+(z-m[1])/l*4];})],.002);
  }

  // ---- Furniture. Railing with upright bars round the point of the forecourt, no-entry signs behind it.
  const tip=[[-9.70,48.35],[-8.95,49.15],[-7.75,49.95],[-6.60,50.10],[-5.55,49.55]];
  for(let i=0;i+1<tip.length;i++) rs.rail([tip[i],tip[i+1]],{y:0,height:1.1,panel:1.6,bars:true});
  const steel=mat(0x8b8f90,.5,.35),red=mat(0xc02a24,.5,.05),white=mat(0xe4e4df,.6,.02),blue=mat(0x1f58a8,.5,.05);
  const disc=new T.CylinderGeometry(.37,.37,.03,32).rotateX(pi/2);
  for(const s of [-1,1]){
    const x=-6.95+s*.68,z=49.40-s*.10;
    tube(ground,steel,x,1.72,z,.038,3.44,.038,10);
    const d=new T.Mesh(disc,red);d.position.set(x,3.08,z+.06);d.castShadow=true;ground.add(d);box(ground,white,x,3.08,z+.08,.52,.11,.012);
  }
  const face1=d=>Math.atan2(d[0],d[1]),put=(p,h,o)=>rs.signal(p[0],p[1],h,{y:0,...o});
  put(e2(LE+5.6,.1),face1([-dE[0],-dE[1]]),{show:"red"});put(n2(-4.3,-.9),face1(dN),{show:"red"});
  put(e2(LE+5.2,KE+.4),face1([-dE[0],-dE[1]]),{show:"red"});put(n2(-4.4,KN+.4),face1(dN),{show:"red"});
  for(const [p,t] of [[e2(LE+7.6,.0),Math.atan2(-dE[1],dE[0])],[n2(-7.4,-.6),Math.atan2(-dN[1],dN[0])]]) rs.tactile(p[0],p[1],{count:9,size:.4,turn:t});
  // Parking sign by the lamp post (51.jpg). The small print under the P cannot be read, so that plate stays blank.
  {
    const p=[1.70,43.35],e=edge([1.40,43.55],[2.00,43.15]);
    tube(ground,steel,p[0],1.35,p[1],.03,2.7,.03,8);
    const m=new T.Mesh(new T.BoxGeometry(.42,.42,.02),new T.MeshStandardMaterial({roughness:.5,map:hk.canvas(128,128,(c,W,H)=>{c.fillStyle="#1f58a8";c.fillRect(0,0,W,H);c.strokeStyle="#e8ebee";c.lineWidth=5;c.strokeRect(5,5,W-10,H-10);c.fillStyle="#f2f4f5";c.font="bold 98px sans-serif";c.textAlign="center";c.textBaseline="middle";c.fillText("P",W/2,H/2+5);})}));
    m.position.set(...e.pt(0,2.5,.05));m.rotation.y=e.r;m.castShadow=true;ground.add(m);e.panel(ground,blue,0,2.12,.05,.42,.26,.02);
  }
  for(const s of [.6,1.7]){const p=n2(s,near+.22);rs.grate(p[0],p[1],{y:Y,turn:Math.atan2(-dN[1],dN[0])});}
  for(const [p,size,y] of [[e2(LE+13,6),.7,Y],[e2(LE+17,3.4),.9,Y],[e2(LE+16.2,8.8),.6,Y],[n2(-13.5,6),.8,Y],[n2(4.5,4.4),.7,Y],[e2(30,5.6),.7,Y],[e2(LE+4,-3.4),.6,.004]]) rs.cover(p[0],p[1],{y,size,turn:.5});
  rs.finish("ymt-police_street");
  // The tree on the far pavement of Canton Road by the junction (06.jpg, 08.jpg): a broad, loose, layered crown on a thin
  // dark trunk, half its leaves red-brown in January 2026. Sprays of leaves on cards, thick towards the branch ends.
  {
    const [tx,tz]=e2(45.8,KE+1.5),q=hk.rng(77),bark=mat(0x4a3f37,.95,0),tips=[];
    const limb=(a,b,r)=>beam(ground,bark,a,b,r);
    limb([tx,0,tz],[tx+.15,3.7,tz+.1],.17);limb([tx+.15,3.6,tz+.1],[tx+.1,8.6,tz],.12);
    for(let i=0;i<19;i++){
      const y=3.5+i*.31,a=i*2.4+q()*.5,l=(i<13?6.3-i*.12:4.6-(i-13)*.55)*(.78+q()*.34),end=[tx+Math.cos(a)*l,y+.9+q()*.7,tz+Math.sin(a)*l],mid=[tx+Math.cos(a)*l*.5,y+.55,tz+Math.sin(a)*l*.5];
      limb([tx+.1,y,tz],mid,.055);limb(mid,end,.035);
      for(const k of [.42,.62,.8,.94,1.06]) tips.push([tx+Math.cos(a)*l*k+(q()-.5)*1.1,y+.35+k*.8+(q()-.5)*.5,tz+Math.sin(a)*l*k+(q()-.5)*1.1,.75+.55*k]);
    }
    const spray=hk.canvas(256,256,(c,W,H)=>{
      const p=hk.rng(5);c.clearRect(0,0,W,H);
      for(let i=0;i<46;i++){const x=W*(.1+.8*p()),y=H*(.1+.8*p()),v=150+p()*105|0;c.save();c.translate(x,y);c.rotate(p()*6.3);c.fillStyle=`rgb(${v},${v},${v})`;c.beginPath();c.ellipse(0,0,17,7.5,0,0,7);c.fill();c.restore();}
    });
    // Averaged down for the distance, the gaps would swallow the leaves and leave a bare trunk.
    spray.generateMipmaps=false;spray.minFilter=T.LinearFilter;
    const per=19,leaves=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshStandardMaterial({map:spray,alphaTest:.45,side:T.DoubleSide,roughness:.9,metalness:0}),tips.length*per);
    const at=new T.Object3D(),tone=new T.Color();let n=0;
    for(const [x,y,z,w] of tips){const red=q()<.52;for(let i=0;i<per;i++){
      at.position.set(x+(q()+q()-1)*w*1.25,y+(q()+q()-1)*.62,z+(q()+q()-1)*w*1.25);at.rotation.set(-pi/2+(q()-.5)*1.5,(q()-.5)*1.5,q()*6.3);at.scale.setScalar(.95+q()*.7);at.updateMatrix();leaves.setMatrixAt(n,at.matrix);
      const k=.65+q()*.5;leaves.setColorAt(n++,red&&q()<.85?tone.setRGB(.36*k,.17*k,.085*k):tone.setRGB(.20*k,.25*k,.085*k));
    }}
    leaves.name="far-pavement-tree";ground.add(leaves);
  }
};
