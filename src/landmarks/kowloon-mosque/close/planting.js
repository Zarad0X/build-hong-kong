// Kowloon Mosque, close range: trees, palms, hedges and shrubs. Kinds are read off the photographs (mango-like tree in the
// north lawn, fan palms and areca in the south bed, clipped hedges by the park steps); those in the park behind are typical.
window.kowloonMosquePlanting=L=>{
  const {kit,pi}=L,{T,hk,ground,roof}=kit,P=window.HK_PROPS,V=(x,y,z)=>new T.Vector3(x,y,z),tier=L.atlas?"mapExterior":"viewer";
  const put=(o,x,y,z,r=0)=>{o.position.set(x,y,z);o.rotation.y=r;ground.add(o);return o;};
  put(P.tree({species:"banyan",height:13,spread:17,aerialRoots:.35,seed:3},tier),-13,7.1,-23.2,.4);
  put(P.tree({species:"banyan",height:12,spread:16,aerialRoots:.25,seed:9},tier),6.5,7.1,-23.4,2.2);
  const k=P.garden({group:ground,seed:"kowloon-mosque"}),r=hk.rng(105);
  // The kit's leaves are fresh green; these trees are darker and duller. Bare twig ends are drawn back into the crown.
  const own=(name,tint,crown)=>{k.plant(name);ground.traverse(o=>{if(!o.isMesh||!o.name.startsWith(`garden_${name}_`))return;const g=o.geometry,p=g.attributes.position,c=g.attributes.color;
    if(o.name.endsWith("leaves")){for(let i=0;i<c.count;i++)c.setXYZ(i,c.getX(i)*tint[0],c.getY(i)*tint[1],c.getZ(i)*tint[2]);}
    else if(crown){const[x,y,z,a,b]=crown;for(let i=0;i<p.count;i++){const u=(p.getX(i)-x)/a,v=(p.getY(i)-y)/b,w=(p.getZ(i)-z)/a,d=Math.hypot(u,v,w);if(d>.86&&p.getY(i)>y-b*.8)p.setXYZ(i,x+u*a*.86/d,y+v*b*.86/d,z+w*a*.86/d);}}});};
  // A rounded mass of leaves: sprays stand on its skin, those of the mango hang; a dark core closes the view through it.
  const lump=(c,R,ry,n,cell,size,tint,droop,ok)=>{for(let i=0;i<n;i++){const t=1-2*(i+.5)/n,a=i*2.39996+r()*.5,q=Math.sqrt(1-t*t),o=V(q*Math.cos(a),t,q*Math.sin(a)),f=R<1.5&&i%3===0?.35+.3*r():.80+.24*r(),p=V(c.x+o.x*R*f,c.y+o.y*ry*f,c.z+o.z*R*f);if(ok&&!ok(p))continue;
      const lit=(.42+.62*(t*.5+.5)*(t*.5+.5)+.22*r())*(f>.92?1.1:.86);for(let j=0;j<3;j++){const b=j*2.1+r()*2,u=o.clone().multiplyScalar(.75).add(V(Math.cos(b)*.75,droop,Math.sin(b)*.75)).normalize(),w=V(r()-.5,.4+r()*.5,r()-.5).add(o).normalize(),s=size*(.8+.45*r());k.card(p.clone().addScaledVector(u,s*.34),w,u,s,s,cell,o.clone().multiplyScalar(.6).add(V(0,.7,0)).normalize(),tint.map(v=>v*lit*(.92+.16*r())),r);}}
    if(R>1.5)kit.oval(ground,L.m.leafbase,c.x,c.y,c.z,R*.42,ry*.42,R*.42);};
  // North lawn: the mango. One leaning stem, a dark, close crown of hanging leaf bunches that reaches over the parapet and
  // hides the last five windows (July 2026).
  {const free=p=>!(p.z<18.75&&p.y<15.4&&p.x<18.3)&&!(p.z<18.2&&p.y<17.4),bole=[V(13.5,.7,21.5),V(13.25,3,21.5),V(12.7,5.4,21.6),V(12.2,7.4,21.7)],heads=[[8.0,11.2,21.8,2.1],[9.2,13.6,21.4,2.4],[8.7,9.6,22.6,1.7],[10.4,15.9,21.0,2.3],[11.0,11.6,23.6,2.5],[11.3,8.9,22.4,2.0],[12.4,13.8,23.4,2.7],[13.0,17.0,21.2,2.5],[13.4,10.6,24.2,2.4],[13.9,8.3,22.8,1.9],[15.2,12.8,23.9,2.6],[15.9,15.6,21.5,2.4],[16.0,10.0,22.9,2.2],[17.6,13.2,21.9,2.4],[18.4,10.9,22.4,2.0],[19.6,12.6,21.0,1.8],[14.2,13.9,20.9,2.4],[11.2,12.8,20.9,2.2],[16.8,9.6,21.2,1.7],[13.2,10.4,21.3,2.2]];
    k.limb(bole,.33,.25,12,[.42,.40,.36]);const f=bole[3];for(const[hx,hy,hz,R0]of heads){const R=R0*.86,x=13+(hx-13)*1.10,y=12+(hy-12)*1.10,z=hz+(hz>22?.5:0),c=V(x,y,z);k.limb([f,f.clone().lerp(c,.5).add(V(0,-.35,0)),c],.13,.05,7,[.34,.33,.30]);lump(c,R,R*.86,Math.round(R*R*26),"lance",1.12,[.33,.35,.39],-.62,free);}
    k.plant("mango");}
  // Rest of the park edge.
  for(const[x,z,h,kind,s]of[[-28.5,-22.5,11,"olive",9],[-29,-10,9.5,"airy",7],[-22.6,-23.4,10,"big",8],[-3.6,-22.6,10,"olive",8],[17.2,-23.2,9,"airy",7],[27.5,-22.4,10.5,"olive",9],[23.4,-19.4,8,"feather",6],[29.4,-14.8,7.5,"airy",5]])k.broadleaf(x,7.2,z,h,{kind,spread:s,seed:x*3|0});
  for(let i=0;i<34;i++){const x=-33+i*1.9+r(),z=-19.6-r()*5.4;k.broadleaf(x,7.15,z,1.3+r()*1.6,{kind:"shrub",spread:1.5+r()*1.2,seed:i});}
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
  for(const[x,y,z,w,d,i,near]of L.hedges)hedge(x-w/2+.08,x+w/2-.08,z-d/2+.08,z+d/2-.08,y-.05,near?.62:.8,near?(i%2?WINE:LIME):GREEN,near?.20:.26);
  // Behind the fence, both sides.
  hedge(-19.3,-6.0,22.25,22.95,.62,.62,GREEN,.24);hedge(6.8,18.6,22.25,22.95,.62,.62,GREEN,.24);
  // Loose shrubs on the lawns, in the planter and by the plinth.
  const bush=(x,y,z,h,w,kind="shrub")=>{const i=Math.abs(x*7+z*13|0);lump(V(x,y+h*.42,z),w*.5,h*.52,Math.round(24+34*w*h),i%3?"big":"box",i%3?.46:.40,[[.95,1.05,.75],[.75,.88,.62],[1.2,1.1,.55]][i%3],.35);};
  for(const[x,z,h,w]of[[-18.4,20.2,1.6,1.7],[-16.9,21.0,1.3,1.5],[-14.6,20.7,1.5,1.7],[-12.7,21.2,1.2,1.5],[-10.6,20.4,1.7,1.7],[-9.2,21.4,1.1,1.2],[9.4,21.3,1.2,1.4],[10.6,20.2,1.5,1.6],[15.0,20.6,1.6,1.7],[16.8,21.2,1.3,1.5],[18.0,20.0,1.5,1.4],[14.0,19.2,1.2,1.4]])bush(x,.9,z,h,w);
  for(let i=0;i<26;i++){const s=i%2?1:-1,x=s*(9.2+r()*9.2),z=18.7+r()*3.2;k.clump(x,1.18-(z-18.2)*.125,z,i%5?"big":"grass",.45+r()*.35,{count:4,seed:i,tint:[.72,.82,.62]});}
  for(const[x,z,h,w]of[[0,19.2,1.7,1.8],[-.55,20.5,1.1,1.4],[.7,20.2,1.25,1.4],[.1,21.5,.8,1.0]])bush(x,L.bed(x,z)-.1,z,h,w,z<20?"olive":"shrub");
  for(let i=0;i<20;i++){const z=18.8+r()*3.1,w=z<20?1.4:2.0-1.5*(z-20)/2.4,x=(r()*2-1)*w;k.clump(x,L.bed(x,z)-.08,z,i%3?"grass":"big",.42+r()*.3,{count:4,seed:40+i,tint:i%4===1?[1.15,1.1,.5]:[.78,.9,.62]});}
  // South beds.
  for(let i=0;i<22;i++){const f=i%2,x=f?-28.7+r()*2.3:-25.9+r()*2.9,z=f?13+r()*5.9:12.9+r()*3.1;k.clump(x,f?2.2:3.0,z,i%3?"big":"grass",.6+r()*.5,{count:5,seed:70+i,tint:[.8,.92,.62]});}
  for(let i=0;i<14;i++)k.clump(-23.8+r()*3.6,1.15,19.9+r()*2.4,"big",.5+r()*.4,{count:4,seed:100+i,tint:i%3?[.75,.85,.6]:[1.1,.8,.5]});
  for(const[x,y,z,h,w]of[[-27.6,2.2,17.6,1.7,1.8],[-24.6,3,15.4,1.9,2],[-22.6,1.15,21.2,1.5,1.7],[-20.8,1.15,20.8,1.3,1.5]])bush(x,y,z,h,w);
  // Ivy over the slope beside the plant box and up the lower wall.
  for(let i=0;i<420;i++){const u=r(),x=-22.65+u*3.0,h=(.9+2.6*u)*Math.sqrt(r()),z=16.4+.7*(1-h/3.6)+(r()-.5)*.25;const n=V((r()-.5)*.5,.35,1).normalize();k.clip(V(x,2.1+h,z),n,.34,.42+.40*h/3.4,r,r()<.1?.7:0);}
  kit.box(ground,L.m.leafbase,-21.1,3.2,15.9,2.9,2.3,1.0);

  // ---- Palms. A frond is a line of cards bent over its rib; a fan is a ring of blades.
  // Feather frond: rib with hanging leaflets on a sheet that is folded along the rib and bends over to its tip.
  const frondTex=hk.canvas(256,1024,(c,W,H)=>{c.clearRect(0,0,W,H);const q=hk.rng(21);for(let i=0;i<78;i++){const y=H-60-i*12,t=i/77,l=112*Math.sin(pi*(.16+.76*t));for(const s of[-1,1]){const e=y-54-q()*26,k=.85+q()*.55;c.strokeStyle=`rgb(${78*k|0},${104*k|0},${46*k|0})`;c.lineWidth=4.6;c.lineCap="round";c.beginPath();c.moveTo(128,y);c.quadraticCurveTo(128+s*l*.55,y-46,128+s*l,e+44);c.stroke();}}
    c.strokeStyle="#8d8f4c";c.lineWidth=6;c.beginPath();c.moveTo(128,H);c.lineTo(128,18);c.stroke();});
  const feather=L.std(0xc6c0ae,.7,0,{map:frondTex,alphaTest:.4,side:T.DoubleSide});L.shade(feather,"feather",L.FROND);
  const frondGeo=(()=>{const g=new T.PlaneGeometry(1,1,2,7).translate(0,.5,0),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),a=y*1.45;p.setXYZ(i,x*.92,Math.sin(a)/1.45-Math.abs(x)*.42*Math.sin(a),(1-Math.cos(a))/1.45*1.15-Math.abs(x)*.42*Math.cos(a));}g.computeVertexNormals();return g;})();
  const turn3=new T.Object3D(),blade=(mt,geo,p,a,e,w,h,roll=0)=>{turn3.rotation.set(0,0,0,"YXZ");turn3.rotation.y=a;turn3.rotation.x=pi/2-e;turn3.rotateY(roll);turn3.updateMatrix();kit.emit(ground,mt,geo,p.x,p.y,p.z,w,h,w,turn3.quaternion.clone());};
  const areca=(x,y,z,h,n)=>{for(let i=0;i<n;i++){const a=i*2.4+r(),q=.20*Math.sqrt(i)*1.5,hh=h*(.38+.62*r()),b=V(x+Math.cos(a)*q,y,z+Math.sin(a)*q),t=b.clone().add(V(Math.cos(a)*hh*.12,hh*.50,Math.sin(a)*hh*.12));k.limb([b,b.clone().lerp(t,.5),t],.045,.03,7,[.44,.46,.26]);for(let j=0;j<10;j++)blade(feather,frondGeo,t,j*2.4+a,1.46-.085*j-.15*r(),hh*.25,hh*(.52+.16*r()),(r()-.5)*.5);}};
  areca(-25.8,3,14.4,7.2,13);areca(-23.6,3,14.0,7.8,14);areca(-21.4,2.2,14.2,7.4,12);areca(-28.0,2.2,14.8,6.6,12);areca(-20.8,2.2,11.6,6.0,7);areca(-26.8,2.2,17.6,4.6,9);
  // Fan leaf: some forty segments, joined for two thirds, the free tips split and hanging like threads.
  const fanTex=hk.canvas(512,512,(c,W,H)=>{c.clearRect(0,0,W,H);const q=hk.rng(8);c.lineCap="round";for(let i=0;i<44;i++){const a=-pi*1.06+i*pi*1.12/43,l=(205+q()*36)*(.86+.14*Math.sin(-a)),x=256,y=262,m=.34;c.strokeStyle=["#6b8a42","#7d9d4e","#58763a","#8aa957"][i%4];c.lineWidth=8.5;c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*l*m,y+Math.sin(a)*l*m);c.stroke();
      for(const s of[-1,1]){c.lineWidth=6.5;const b=a+s*.035;c.beginPath();c.moveTo(x+Math.cos(a)*l*(m-.04),y+Math.sin(a)*l*(m-.04));c.quadraticCurveTo(x+Math.cos(b)*l*.92,y+Math.sin(b)*l*.92,x+Math.cos(b)*l*.98+q()*8-4,y+Math.sin(b)*l*.98+26+q()*44);c.stroke();}}
    c.strokeStyle="#8f8f4c";c.lineWidth=11;c.beginPath();c.moveTo(256,262);c.lineTo(256,512);c.stroke();});
  const fanMat=(hex,key)=>{const x=L.std(hex,.75,0,{map:fanTex,alphaTest:.4,side:T.DoubleSide});L.shade(x,key,L.FROND);return x;},live=fanMat(0xb3a99a,"fan"),dead=fanMat(0xa88f68,"fandead");
  const fanGeo=(()=>{const g=new T.PlaneGeometry(1,1,6,5).translate(0,.5,0),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,-.95*x*x+.03*(i%2?1:-1)-.62*Math.max(0,y-.45)*Math.max(0,y-.45));}g.computeVertexNormals();return g;})();
  const bark=L.std(0x4d4338,.95);L.shade(bark,"palmbark",L.HOLD+`vec3 n=kmN;float y=hkPos.y;outgoingLight*=.72+.3*step(.5,fract(y*7.))*(1.-smoothstep(.01,.05,fwidth(y)))+.35*hsValue(vec2(y*3.,hkPos.x*9.+hkPos.z*7.));if(kmNight>.5)outgoingLight+=diffuseColor.rgb*.08;`);
  const fan=(x,y,z,h,lean,turn,skirt)=>{const at=t=>V(x+Math.cos(turn)*lean*t*t,y+h*t,z+Math.sin(turn)*lean*t*t),c=new T.CatmullRomCurve3([0,.3,.65,1].map(at)),g=new T.TubeGeometry(c,18,.17,10,false),p=g.attributes.position;const m=new T.Mesh(g,bark);ground.add(m);const top=at(1);
    const leafs=(mt,n,hi,lo,s)=>{for(let i=0;i<n;i++){const e=hi+(lo-hi)*(i+.5)/n+(r()-.5)*.35,q=s*(.85+.3*r());blade(mt,fanGeo,top,i*2.4+r()*.4,e,q*.92,q*1.15,(r()-.5)*1.1);}};
    leafs(live,70,1.5,-.85,2.25);leafs(dead,skirt?46:34,-.85,-1.45,skirt?2.1:1.9);};
  fan(-27.7,2.2,16.7,10.0,-1.3,.6,true);fan(-25.5,3.0,14.0,12.2,.5,2.1,false);fan(-23.2,3.0,15.3,13.2,.35,-.6,false);
  // ---- The planted bank round the raised ground: ground cover, shrubs, a few small trees; lower towards its foot.
  L.bankLength.forEach((len,i)=>{for(let s=.6;s<len;s+=1.25){const t=Math.min(1,s/len);for(let j=0;j<2;j++){const o=.05+.34*j+.30*r(),[x,y,z]=L.bankAt(i,t,o);if(y<.8)continue;const big=(1-o)*(.8+r()),h=.7+1.5*big*r();
      if(j===0&&r()<.30&&len>8&&y>2.5)k.broadleaf(x,y-.1,z,4.2+r()*2.6,{kind:["olive","airy","big"][s*3%3|0],spread:3.4+r()*1.6,seed:i*40+s*7|0});else lump(V(x,y+h*.30,z),.7+.6*r()+.3*big,h*.62,20,r()<.65?"big":"box",.62,[[.72,.85,.60],[.60,.74,.52],[.95,1.0,.55]][r()*3|0],.3);}
      const[x,y,z]=L.bankAt(i,t,.55+.35*r());if(y>.8)k.clump(x,y-.05,z,r()<.5?"grass":"fern",.45+r()*.35,{count:4,seed:900+i*50+s*3|0,tint:[.75,.88,.6]});}});
  k.plant("site");
  // Two small trees in white lattice boxes on the plaza (May 2026).
  for(const[x,z,h]of[[-27.6,24.8,4.6],[-23.0,24.6,4.2]]){k.broadleaf(x,.55,z,h,{kind:"slim",spread:3.8,base:.4,seed:x|0});kit.box(ground,L.m.white,x,.30,z,1.5,.60,1.5);kit.box(ground,L.m.soil,x,.602,z,1.36,.01,1.36);}
  own("plaza",[.66,.80,.60]);
  Object.assign(L,{garden:k,lump,V});
};
