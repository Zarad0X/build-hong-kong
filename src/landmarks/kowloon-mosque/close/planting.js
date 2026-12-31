// Kowloon Mosque, close range: trees, palms, hedges and shrubs. Kinds are read off the photographs (mango-like tree in the
// north lawn, fan palms and areca in the south bed, clipped hedges by the park steps); those in the park behind are typical.
window.kowloonMosquePlanting=L=>{
  const {kit,pi}=L,{T,hk,roof}=kit,P=window.HK_PROPS,V=(x,y,z)=>new T.Vector3(x,y,z),tier=L.atlas?"mapExterior":"viewer";
  // First what belongs to the mosque, in its own numbers; further down both change over to the forecourt, in metres.
  let ground=kit.ground,k=P.garden({group:ground,seed:"kowloon-mosque"});
  const put=(o,x,y,z,r=0)=>{o.position.set(x,y,z);o.rotation.y=r;ground.add(o);return o;};
  put(P.tree({species:"banyan",height:13,spread:17,aerialRoots:.35,seed:3},tier),-13,7.1,-23.2,.4);
  put(P.tree({species:"banyan",height:12,spread:16,aerialRoots:.25,seed:9},tier),6.5,7.1,-23.4,2.2);
  const r=hk.rng(105);
  // The kit's leaves are fresh green; these trees are darker and duller. Bare twig ends are drawn back into the crown.
  const own=(name,tint,crown)=>{k.plant(name);ground.traverse(o=>{if(!o.isMesh||!o.name.startsWith(`garden_${name}_`))return;const g=o.geometry,p=g.attributes.position,c=g.attributes.color;
    if(o.name.endsWith("leaves")){for(let i=0;i<c.count;i++)c.setXYZ(i,c.getX(i)*tint[0],c.getY(i)*tint[1],c.getZ(i)*tint[2]);}
    else if(crown){const[x,y,z,a,b]=crown;for(let i=0;i<p.count;i++){const u=(p.getX(i)-x)/a,v=(p.getY(i)-y)/b,w=(p.getZ(i)-z)/a,d=Math.hypot(u,v,w);if(d>.86&&p.getY(i)>y-b*.8)p.setXYZ(i,x+u*a*.86/d,y+v*b*.86/d,z+w*a*.86/d);}}});};
  // A rounded mass of leaves: sprays stand on its skin, those of the mango hang; a dark core closes the view through it.
  const lump=(c,R,ry,n,cell,size,tint,droop,ok,into=k)=>{for(let i=0;i<n;i++){const t=1-2*(i+.5)/n,a=i*2.39996+r()*.5,q=Math.sqrt(1-t*t),o=V(q*Math.cos(a),t,q*Math.sin(a)),f=R<1.5&&i%3===0?.35+.3*r():.80+.24*r(),p=V(c.x+o.x*R*f,c.y+o.y*ry*f,c.z+o.z*R*f);if(ok&&!ok(p))continue;
      const lit=(.42+.62*(t*.5+.5)*(t*.5+.5)+.22*r())*(f>.92?1.1:.86);for(let j=0;j<3;j++){const b=j*2.1+r()*2,u=o.clone().multiplyScalar(.75).add(V(Math.cos(b)*.75,droop,Math.sin(b)*.75)).normalize(),w=V(r()-.5,.4+r()*.5,r()-.5).add(o).normalize(),s=size*(.8+.45*r());into.card(p.clone().addScaledVector(u,s*.34),w,u,s,s,cell,o.clone().multiplyScalar(.6).add(V(0,.7,0)).normalize(),tint.map(v=>v*lit*(.92+.16*r())),r);}}
    if(R>1.5)kit.oval(ground,L.m.leafbase,c.x,c.y,c.z,R*.42,ry*.42,R*.42);};
  // North lawn: the mango. One leaning stem, a dark, close crown of hanging leaf bunches that reaches over the parapet and
  // hides the last five windows (July 2026); seen from the park steps it stands clear of the minaret, out over the fence (June 2026).
  {const free=p=>!(p.z<18.75&&p.y<15.4&&p.x<18.3)&&!(p.z<18.2&&p.y<17.4),bole=[V(13.5,.7,21.5),V(13.25,3,21.5),V(12.7,5.4,21.6),V(12.2,7.4,21.7)],heads=[[12.8,16.7,22.9,2.7],[12.0,15.2,22.4,2.5],[13.4,15.6,23.9,2.5],[13.2,12.4,24.6,2.3],[10.6,13.6,24.4,2.1],[15.4,13.8,24.4,2.1],[8.0,11.2,21.8,2.1],[9.2,13.6,21.4,2.4],[8.7,9.6,22.6,1.7],[10.4,15.9,21.0,2.3],[11.0,11.6,23.6,2.5],[11.3,8.9,22.4,2.0],[12.4,13.8,23.4,2.7],[13.0,17.0,21.2,2.5],[13.4,10.6,24.2,2.4],[13.9,8.3,22.8,1.9],[15.2,12.8,23.9,2.6],[15.9,15.6,21.5,2.4],[16.0,10.0,22.9,2.2],[17.6,13.2,21.9,2.4],[18.4,10.9,22.4,2.0],[19.6,12.6,21.0,1.8],[14.2,13.9,20.9,2.4],[11.2,12.8,20.9,2.2],[16.8,9.6,21.2,1.7],[13.2,10.4,21.3,2.2]];
    k.limb(bole,.33,.25,12,[.42,.40,.36]);const f=bole[3];for(const[hx,hy,hz,R0]of heads){const R=R0*1.02,x=13+(hx-13)*1.16,y=13.5+(hy-12)*1.22,z=24.15+(hz-22.4)*1.30,c=V(x,y,z);k.limb([f,f.clone().lerp(c,.5).add(V(0,-.35,0)),c],.13,.05,7,[.34,.33,.30]);lump(c,R,R*.86,Math.round(R*R*27),"lance",1.0,[.33,.35,.39],-.62,free);}
    k.plant("mango");}
  // Rest of the park edge.
  for(const[x,z,h,kind,s]of[[-28.5,-22.5,11,"olive",9],[-29,-10,9.5,"airy",7],[-22.6,-23.4,10,"big",8],[-3.6,-22.6,10,"olive",8],[17.2,-23.2,9,"airy",7],[27.5,-22.4,10.5,"olive",9],[23.4,-19.4,8,"feather",6],[29.4,-14.8,7.5,"airy",5]])k.broadleaf(x,x<-22?L.LOW:7.2,z,h,{kind,spread:s,seed:x*3|0});
  for(let i=0;i<34;i++){const x=-33+i*1.9+r(),z=-19.6-r()*5.4;k.broadleaf(x,x<-23?L.LOW:x<-16?7.15+(x+16)*.65:7.15,z,1.3+r()*1.6,{kind:"shrub",spread:1.5+r()*1.2,seed:i});}
  // Bamboo behind the north-west minaret.
  for(let i=0;i<22;i++){const a=i*2.4,q=.15*Math.sqrt(i)*1.7,x=20.6+Math.cos(a)*q,z=-20.4+Math.sin(a)*q,h=7+r()*3.4,bend=.9+r()*1.4,b=a+r(),at=t=>V(x+Math.cos(b)*bend*t*t,7.1+h*(t-.10*t*t*t),z+Math.sin(b)*bend*t*t);
    k.limb([0,.35,.7,1].map(at),.035,.010,6,[.42,.46,.24]);for(let j=0;j<15;j++){const t=.34+.66*j/15,c=at(t),d=r()*6.283;c.add(V(Math.cos(d)*.4,(r()-.5)*.3,Math.sin(d)*.4));k.card(c,V(Math.cos(d),.4,Math.sin(d)).normalize(),V(Math.cos(d)*.5,-.5,Math.sin(d)*.5).normalize(),1.0,1.0,"lance",V(Math.cos(d)*.5,.8,Math.sin(d)*.5).normalize(),[.95,1.05,.7],r);}}

  // ---- Clipped hedges: cards laid over a box, each with its own tone.
  const hedge=(x0,x1,z0,z1,y0,h,tint,step=.21)=>{const g=kit;g.box(ground,L.m.leafbase,(x0+x1)/2,y0+h/2-.02,(z0+z1)/2,x1-x0-.10,h-.06,z1-z0-.10);
    const lay=(p,n,lit)=>{const j=V(r()-.5,r()-.5,r()-.5),f=n.clone().addScaledVector(j,.9).normalize(),u=V(r()-.5,r()-.5,r()-.5).cross(f).normalize(),q=lit*(.80+.36*r());k.card(p.addScaledVector(n,(r()-.6)*.05),f,u,.30,.30,"box",n.clone().add(V(0,.25,0)).normalize(),tint.map(t=>t*q),r);};
    const w=x1-x0,d=z1-z0,a=Math.ceil(w/step),b=Math.ceil(d/step),c=Math.max(1,Math.ceil(h/step));
    for(let i=0;i<a;i++)for(let j=0;j<b;j++)lay(V(x0+(i+r())*w/a,y0+h,z0+(j+r())*d/b),V(0,1,0),1.05);
    for(let j=0;j<c;j++){const y=y0+(j+r()*.8)*h/c,l=.62+.34*(j/c);for(let i=0;i<a;i++)for(const s of[-1,1])lay(V(x0+(i+r())*w/a,y,s<0?z0:z1),V(0,.1,s),l);for(let i=0;i<b;i++)for(const s of[-1,1])lay(V(s<0?x0:x1,y,z0+(i+r())*d/b),V(s,.1,0),l);}};
  const LIME=[1.25,1.15,.46],GREEN=[.66,.74,.55],WINE=[1.05,.52,.50];
  for(const[x,y,z,w,d,i,near]of L.hedges)hedge(x-w/2+.08,x+w/2-.08,z-d/2+.08,z+d/2-.08,y-.05,near?.62:.8,near?(i%2?WINE:LIME):GREEN,near?.23:.32);
  // Behind the fence, both sides.
  hedge(-19.3,-6.0,L.FENCE-1.05,L.FENCE-.35,.62,.62,GREEN,.29);hedge(6.8,18.6,L.FENCE-1.05,L.FENCE-.35,.62,.62,GREEN,.29);
  // Loose shrubs on the lawns, in the planter and by the plinth.
  const bush=(x,y,z,h,w,kind="shrub")=>{const i=Math.abs(x*7+z*13|0);lump(V(x,y+h*.42,z),w*.5,h*.52,Math.round(18+27*w*h),i%3?"big":"box",i%3?.46:.40,[[.95,1.05,.75],[.75,.88,.62],[1.2,1.1,.55]][i%3],.35);};
  for(const[x,z,h,w]of[[-18.4,20.2,1.6,1.7],[-16.9,21.0,1.3,1.5],[-14.6,20.7,1.5,1.7],[-12.7,21.2,1.2,1.5],[-10.6,20.4,1.7,1.7],[-9.2,21.4,1.1,1.2],[9.4,21.3,1.2,1.4],[10.6,20.2,1.5,1.6],[15.0,20.6,1.6,1.7],[16.8,21.2,1.3,1.5],[18.0,20.0,1.5,1.4],[14.0,19.2,1.2,1.4]])bush(x,.9,z,h,w);
  for(let i=0;i<22;i++){const s=i%2?1:-1,x=s*(9.0+r()*8.4),z=18.8+r()*3.9;bush(x,1.0-(z-18.2)*.1,z,.75+r()*.45,1.5+r()*.7);}
  for(let i=0;i<46;i++){const s=i%2?1:-1,x=s*(9.0+r()*9.6),z=18.6+r()*4.2;k.clump(x,1.18-(z-18.2)*.125,z,i%5?"big":"grass",.45+r()*.35,{count:4,seed:i,tint:[.72,.82,.62]});}
  for(const[x,z,h,w]of[[0,19.2,1.7,1.8],[-.55,20.5,1.1,1.4],[.7,20.2,1.25,1.4],[.1,21.5,.8,1.0]])bush(x,L.bed(x,z)-.1,z,h,w,z<20?"olive":"shrub");
  for(let i=0;i<20;i++){const z=18.8+r()*3.1,w=z<20?1.4:2.0-1.5*(z-20)/2.4,x=(r()*2-1)*w;k.clump(x,L.bed(x,z)-.08,z,i%3?"grass":"big",.42+r()*.3,{count:4,seed:40+i,tint:i%4===1?[1.15,1.1,.5]:[.78,.9,.62]});}
  // Ivy over the slope beside the plant box and up the lower wall.
  for(let i=0;i<420;i++){const u=r(),x=-22.65+u*3.0,h=(.9+2.6*u)*Math.sqrt(r()),z=16.4+.7*(1-h/3.6)+(r()-.5)*.25;const n=V((r()-.5)*.5,.35,1).normalize();k.clip(V(x,2.1+h,z),n,.34,.42+.40*h/3.4,r,r()<.1?.7:0);}
  for(let i=0;i<16;i++){const u=i/15,h=.5+2.3*u*r();bush(-22.5+2.6*u,1.9+h,15.9+.3*r(),1.0+.5*r(),1.1+.5*r());}

  // ---- Palms. A frond is a line of cards bent over its rib; a fan is a ring of blades.
  // Feather frond: rib with hanging leaflets on a sheet that is folded along the rib and bends over to its tip.
  const frondTex=hk.canvas(256,1024,(c,W,H)=>{c.clearRect(0,0,W,H);const q=hk.rng(21);for(let i=0;i<78;i++){const y=H-60-i*12,t=i/77,l=112*Math.sin(pi*(.16+.76*t));for(const s of[-1,1]){const e=y-54-q()*26,k=.85+q()*.55;c.strokeStyle=`rgb(${78*k|0},${104*k|0},${46*k|0})`;c.lineWidth=4.6;c.lineCap="round";c.beginPath();c.moveTo(128,y);c.quadraticCurveTo(128+s*l*.55,y-46,128+s*l,e+44);c.stroke();}}
    c.strokeStyle="#8d8f4c";c.lineWidth=6;c.beginPath();c.moveTo(128,H);c.lineTo(128,18);c.stroke();});
  const feather=L.std(0xe6e2b8,.7,0,{map:frondTex,alphaTest:.4,side:T.DoubleSide});L.shade(feather,"feather",L.FROND);
  const frondGeo=(()=>{const g=new T.PlaneGeometry(1,1,2,7).translate(0,.5,0),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),a=y*1.45;p.setXYZ(i,x*.92,Math.sin(a)/1.45+Math.abs(x)*.36*Math.sin(a),(1-Math.cos(a))/1.45*1.15-Math.abs(x)*.36*Math.cos(a));}g.computeVertexNormals();return g;})();
  const turn3=new T.Object3D(),blade=(mt,geo,p,a,e,w,h,roll=0)=>{turn3.rotation.set(0,0,0,"YXZ");turn3.rotation.y=a;turn3.rotation.x=pi/2-e;turn3.rotateY(roll);turn3.updateMatrix();kit.emit(ground,mt,geo,p.x,p.y,p.z,w,h,w,turn3.quaternion.clone());};
  // Areca palm: a clump of thin ringed canes of every height, each with a loose plume of arching feather leaves.
  const areca=(x,y,z,h,n)=>{for(let i=0;i<n;i++){const a=i*2.4+r(),q=.15*Math.sqrt(i)*1.6,hh=h*(i<2?.92+.08*r():.34+.58*r()),b=V(x+Math.cos(a)*q,y,z+Math.sin(a)*q),t=b.clone().add(V(Math.cos(a)*hh*.13,hh*.74,Math.sin(a)*hh*.13));k.limb([b,b.clone().lerp(t,.5).add(V(0,.1,0)),t],.042,.028,7,[.62,.62,.30]);
      for(let j=0;j<8;j++)blade(feather,frondGeo,t,j*2.4+a,1.44-.135*j-.12*r(),.78+.18*r(),1.75+.55*r(),(r()-.5)*.5);}};
  const leafMat=(hex,key)=>{const x=L.std(hex,.75,0,{side:T.DoubleSide});L.shade(x,key,`outgoingLight*=.80+.36*hsValue(hkPos.xz*5.+hkPos.y*3.);diffuseColor.rgb*=.66+.70*hsValue(hkPos.xz*19.+hkPos.y*vec2(5.,7.));`+L.FROND);return x;},live=leafMat(0x465c36,"fan"),dead=leafMat(0x625444,"fandead");
  // One fan leaf, already tilted: a stalk, then a pleated blade that turns down where it meets the stalk, so that a leaf at the side
  // of the crown shows its face. Its segments touch for more than half their length and then stand apart; only the tips hang.
  const fanLeaf=(tilt,bow,spread,n,hang,seed,STALK=.98,LEN=1.16)=>{const q=hk.rng(seed),p=[],id=[],tb=tilt-bow,c=Math.cos(tilt),s=Math.sin(tilt),cb=Math.cos(tb),sb=Math.sin(tb),put3=v=>(p.push(...v),p.length/3-1);
    const strip=rows=>{let l=null;for(const[a,b]of rows){const r2=[put3(a),put3(b)];if(l)id.push(l[0],l[1],r2[1],l[0],r2[1],r2[0]);l=r2;}};
    const E=[0,STALK*s,STALK*c],blade=(x,d,u)=>[x,E[1]+d*sb+u*cb,E[2]+d*cb-u*sb];strip([0,.55,1].map(t=>{const w=.024-.008*t,y=STALK*t*s+.05*Math.sin(t*pi),z=STALK*t*c;return[[-w,y,z],[w,y,z]];}));
    for(let i=0;i<n;i++){const a=(i/(n-1)*2-1)*spread,L1=LEN*(.80+.20*Math.cos(a*.7))*(.93+.14*q()),dx=Math.sin(a),dd=Math.cos(a),drop=hang*(.6+.8*q()),half=spread/(n-1),lift=(i%2?1:-1)*.012;
      strip([[.05,1.05],[.56,1.0],[.76,.50],[.90,.24],[1,.05]].map(([t,w])=>{const r=t*L1,h=r*Math.tan(half)*w,sag=drop*Math.pow(Math.max(0,t-.56)/.44,1.8)*L1,pull=1-.22*hang*Math.pow(Math.max(0,t-.6)/.4,2),x=dx*r*pull,d=dd*r*pull,u=-.17*Math.abs(dx)*r+lift*Math.min(1,t*3);
        const m=blade(x-dd*h,d+dx*h,u),o=blade(x+dd*h,d-dx*h,u);m[1]-=sag;o[1]-=sag;return[m,o];}));}
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setIndex(id);g.computeVertexNormals();return g;};
  // From the closed heart of the crown down to the leaves that hang against the trunk.
  const FANS=[[1.36,.10,1.5,.10],[1.02,.40,2.2,.20],[.66,.55,2.4,.26],[.34,.70,2.4,.26],[.02,.72,2.3,.32],[-.30,.60,2.1,.36]],fans=FANS.map(([t,b,a,h],i)=>fanLeaf(t,b,a,22,h,30+i)),skirts=[-1.12,-1.32].map((t,i)=>fanLeaf(t,.18,.80,9,.10,50+i,.55,1.0));
  const bark=L.std(0x4d4338,.95);L.shade(bark,"palmbark",L.HOLD+`vec3 n=kmN;float y=hkPos.y;outgoingLight*=.72+.3*step(.5,fract(y*7.))*(1.-smoothstep(.01,.05,fwidth(y)))+.35*hsValue(vec2(y*3.,hkPos.x*9.+hkPos.z*7.));if(kmNight>.5)outgoingLight+=diffuseColor.rgb*.08;`);
  const fan=(x,y,z,h,lean,turn,skirt)=>{const at=t=>V(x+Math.cos(turn)*lean*t*t,y+h*t,z+Math.sin(turn)*lean*t*t),c=new T.CatmullRomCurve3([0,.3,.65,1].map(at)),g=new T.TubeGeometry(c,18,.17,10,false);const m=new T.Mesh(g,bark);ground.add(m);const top=at(1);
    const leaf=(mt,geo,py,a,s,lean1)=>{turn3.rotation.set((r()-.5)*lean1,a,(r()-.5)*lean1,"YXZ");turn3.updateMatrix();kit.emit(ground,mt,geo,top.x,py,top.z,s,s,s,turn3.quaternion.clone());};
    for(let i=0;i<34;i++){const f=(i+.5)/34,j=Math.min(5,Math.floor(Math.pow(f,.92)*6));leaf(live,fans[j],top.y+.20-.40*f,i*2.4+r()*.5,(j===0?.86:1.02)+.26*r(),.62);}
    // Old leaves stay on, folded down round the trunk.
    for(let i=0;i<skirt;i++){const f=i/skirt;leaf(dead,skirts[i%2],top.y-.38-1.25*f*(.7+.4*r()),i*2.4+r()*.6,(1.08-.35*f)*(.85+.3*r()),.18);}};
  // ---- The planted bank round the raised ground: ground cover, shrubs, a few small trees; lower towards its foot.
  L.bankLength.forEach((len,i)=>{for(let s=.5;s<len;s+=1.2){const t=Math.min(1,s/len);for(let j=0;j<3;j++){const o=.04+.21*j+.17*r(),[x,y,z]=L.bankAt(i,t,o);if(y<.8)continue;const h=.55+.75*(1-o)*r();
      if(j===0&&r()<.09&&len>9&&y>2.5&&z<4)k.broadleaf(x,y-.1,z,4.2+r()*2.6,{kind:["olive","airy","big"][s*3%3|0],spread:3.4+r()*1.6,seed:i*40+s*7|0});else lump(V(x,y+h*.12,z),.62+.45*r(),h*.62,9,r()<.5?"big":"box",.48,[[.62,.74,.54],[.55,.66,.48],[.80,.84,.50]][r()*3|0],.3);}
      const[x,y,z]=L.bankAt(i,t,.55+.35*r());if(y>.8)k.clump(x,y-.05,z,r()<.5?"grass":"fern",.45+r()*.35,{count:4,seed:900+i*50+s*3|0,tint:[.75,.88,.6]});}});
  k.plant("site");

  // ---- Forecourt and the beds before the service blocks (May 2026), in metres.
  ground=L.plaza;k=P.garden({group:ground,seed:"kowloon-mosque-forecourt"});const pt=(s,d)=>L.SD(s,d),south=d=>L.bedSouth(d),north=d=>L.bedNorth(d);
  {const p=(s,d,h,lean,turn,skirt)=>{const[x,z]=pt(s,d);fan(x,2.85,z,h,lean,turn,skirt);};p(345.1,29.7,8.7,3.2,3.14,54);p(345.15,28.3,12.35,1.3,3.14,50);p(345.2,27.0,12.4,.05,3.0,38);}
  for(const[s,d,h,n]of[[341.9,29.4,3.5,8],[343.3,29.0,3.9,8],[344.6,30.0,3.6,6],[344.9,27.0,3.0,5],[347.6,27.6,6.4,9],[349.0,27.2,7.6,10],[350.6,27.5,8.2,11],[352.2,27.0,7.6,10],[353.5,27.6,6.8,8]]){const[x,z]=pt(s,d);areca(x,s<346?2.9:s>352.5?2.05:south(d),z,h,n);}
  // Low fans and shrubs behind the brick, ground cover on the slope.
  for(let i=0;i<30;i++){const s=345.0+r()*6.9,d0=Math.max(23.3,21.2+(s-346.3)*.80),d=d0+(28-d0)*r(),[x,z]=pt(s,d);if(i%3)lump(V(x,(s<345.4&&d>26?2.95:south(d))+.22,z),.55+.4*r(),.50,16,i%2?"big":"box",.36,[[.62,.74,.54],[.80,.84,.50],[.55,.66,.48]][i%3],.3);else k.clump(x,(s<345.4&&d>26?2.95:south(d)),z,"big",.7+r()*.5,{count:5,seed:170+i,tint:[.72,.85,.58]});}
  for(let i=0;i<16;i++){const t=r(),[x,z]=pt(340.9+t*3.5,28.4-t*2.5+.35+r()*.8);k.clump(x,2.97,z,i%3?"big":"fern",.55+r()*.45,{count:5,seed:210+i,tint:[.75,.88,.58]});}
  // Between the ramp and the mosque: dark green in front, yellow and red leaves towards the fence.
  for(let i=0;i<64;i++){const s=346.4+r()*7.8,d1=Math.min(23.4,Math.max(18.6,19.3+(s-346.3)*.80)),d=16.6+(d1-16.6)*r(),[x,z]=pt(s,d),back=(d-17)/6;lump(V(x,north(d)+.36,z),.55+.35*r(),.55,15,i%3?"box":"big",.30,back>.28&&r()<.55?[[1.45,.72,.50],[1.35,1.15,.55]][i%2]:[.62,.74,.52],.3);}
  for(let i=0;i<14;i++){const d=24.9+r()*3.9,[x,z]=pt(334.55+(d-24.9)*.09+(r()-.5)*.16,d);k.clump(x,2.45,z,i%2?"big":"grass",.45+r()*.4,{count:4,seed:240+i,tint:i%3?[.75,.88,.6]:[1.5,.8,1.0]});}
  k.plant("beds");
  // Two small trees in the white boxes (May 2026): one thin stem each, a few rising limbs, a flat open crown of narrow grey-green leaves,
  // paler at the tips. Every spray sits on a twig, so none floats.
  const small=(x,y,z,R,cy,ry,seed)=>{const q=hk.rng(seed),bark=[.30,.27,.23],fork=V(x+.05,y+(cy-ry-y)*.92,z),tips=[];k.limb([V(x,y-.05,z),V(x+.04,y+(fork.y-y)*.5,z-.03),fork],.050,.036,8,bark);
    for(let i=0;i<9;i++){const a=i*2.4+q()*.5,f=.42+.52*q(),e=V(x+Math.cos(a)*R*f,cy+ry*(.05+.50*q()-.35*f),z+Math.sin(a)*R*f),m=fork.clone().lerp(e,.5).add(V(0,.10+.12*q(),0));k.limb([fork,m,e],.022,.009,5,bark);
      for(let j=0;j<7;j++){const b=q()*6.283,h=q()*2-1,l=.30+.42*q(),o=V(Math.cos(b)*l,h*ry*.55,Math.sin(b)*l),s=(j%2?m:e).clone(),t=s.clone().add(o),d=Math.hypot((t.x-x)/R,(t.y-cy)/ry,(t.z-z)/R);if(d>1)t.set(x+(t.x-x)/d,cy+(t.y-cy)/d,z+(t.z-z)/d);k.limb([s,t],.007,.004,3,bark);tips.push(t);tips.push(s.lerp(t,.55));}}
    for(const t of tips)for(let j=0;j<4;j++){const o=V(q()-.5,(q()-.4)*.8,q()-.5).normalize(),up=o.clone().add(V((t.x-x)/R*.4,.55,(t.z-z)/R*.4)).normalize(),h=(t.y-cy)/ry*.5+.5,lit=(.40+.42*h)*(.85+.3*q()),pale=h>.62&&q()<.35;
      k.card(t.clone().addScaledVector(up,.06),V(q()-.5,q()-.2,q()-.5).normalize(),up,.30+.10*q(),.33+.10*q(),"lance",V(o.x*.5,.8,o.z*.5).normalize(),(pale?[.98,1.02,.72]:[.60,.70,.62]).map(v=>v*lit*(pale?1.25:1)),q);}};
  L.treeBoxes.forEach(([s,d],i)=>{const[x,z]=pt(s,d);small(x,.36,z,i?1.75:1.5,i?3.45:3.15,i?1.05:.85,11+i);});
  k.plant("plaza");
  Object.assign(L,{garden:k,lump,V});
};
