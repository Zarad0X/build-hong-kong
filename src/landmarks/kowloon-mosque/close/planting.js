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
  // North lawn: one straight stem, a high, close, dark crown (photographs of 2023 and 2026).
  k.broadleaf(12.7,.8,21.2,14.2,{kind:"big",spread:10.6,base:.36,seed:4});k.broadleaf(12.8,3.2,21.3,11.4,{kind:"big",spread:8.6,base:.30,seed:9});
  own("lawn-tree",[.60,.55,.42],[12.7,10,21.2,5.2,4.9]);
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
  const bush=(x,y,z,h,w,kind="shrub")=>k.broadleaf(x,y,z,h,{kind,spread:w,base:.05,stems:3,seed:(x*7+z*13)|0});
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
  const frondTex=hk.canvas(256,512,(c,W,H)=>{c.clearRect(0,0,W,H);const q=hk.rng(21);for(let i=0;i<46;i++){const y=H-40-i*10,t=i/45,l=112*Math.sin(pi*(.16+.76*t));for(const s of[-1,1]){const e=y-34-q()*16,k=.75+q()*.45;c.strokeStyle=`rgb(${78*k|0},${104*k|0},${46*k|0})`;c.lineWidth=4.6;c.lineCap="round";c.beginPath();c.moveTo(128,y);c.quadraticCurveTo(128+s*l*.55,y-26,128+s*l,e+22);c.stroke();}}
    c.strokeStyle="#8d8f4c";c.lineWidth=6;c.beginPath();c.moveTo(128,H);c.lineTo(128,18);c.stroke();});
  const feather=L.std(0xc4cfae,.7,0,{map:frondTex,alphaTest:.4,side:T.DoubleSide});L.shade(feather,"feather",L.HOLD+"outgoingLight*=.95;if(kmNight>.5)outgoingLight+=diffuseColor.rgb*.05;");
  const frondGeo=(()=>{const g=new T.PlaneGeometry(1,1,2,7).translate(0,.5,0),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),a=y*1.45;p.setXYZ(i,x*.92,Math.sin(a)/1.45-Math.abs(x)*.42*Math.sin(a),(1-Math.cos(a))/1.45*1.15-Math.abs(x)*.42*Math.cos(a));}g.computeVertexNormals();return g;})();
  const turn3=new T.Object3D(),blade=(mt,geo,p,a,e,w,h,roll=0)=>{turn3.rotation.set(0,0,0,"YXZ");turn3.rotation.y=a;turn3.rotation.x=pi/2-e;turn3.rotateY(roll);turn3.updateMatrix();kit.emit(ground,mt,geo,p.x,p.y,p.z,w,h,w,turn3.quaternion.clone());};
  const areca=(x,y,z,h,n)=>{for(let i=0;i<n;i++){const a=i*2.4+r(),q=.16*Math.sqrt(i)*1.4,hh=h*(.45+.55*r()),b=V(x+Math.cos(a)*q,y,z+Math.sin(a)*q),t=b.clone().add(V(Math.cos(a)*hh*.12,hh*.50,Math.sin(a)*hh*.12));k.limb([b,b.clone().lerp(t,.5),t],.045,.03,7,[.44,.46,.26]);for(let j=0;j<10;j++)blade(feather,frondGeo,t,j*2.4+a,1.46-.085*j-.15*r(),hh*.25,hh*(.52+.16*r()),(r()-.5)*.5);}};
  areca(-25.6,3,14.6,5.4,7);areca(-23.6,3,13.6,6.2,8);areca(-21.4,2.2,13.4,6.6,8);areca(-28.0,2.2,14.4,4.6,6);areca(-20.8,2.2,11.2,5.4,6);
  const fanTex=hk.canvas(256,256,(c,W,H)=>{c.clearRect(0,0,W,H);const q=hk.rng(8);for(let i=0;i<34;i++){const a=-pi*.98+i*pi*.96/33,l=112+q()*12;c.strokeStyle=["#4f6b36","#5e7c3e","#435d30","#6a8746"][i%4];c.lineWidth=9;c.beginPath();c.moveTo(128,140);c.lineTo(128+Math.cos(a)*l*.72,140+Math.sin(a)*l*.72);c.stroke();c.lineWidth=5;c.beginPath();c.moveTo(128+Math.cos(a)*l*.7,140+Math.sin(a)*l*.7);c.lineTo(128+Math.cos(a)*l,140+Math.sin(a)*l+10);c.stroke();}c.strokeStyle="#7a7a40";c.lineWidth=7;c.beginPath();c.moveTo(128,140);c.lineTo(128,256);c.stroke();});
  const fanMat=(hex,key)=>{const x=L.std(hex,.75,0,{map:fanTex,alphaTest:.4,side:T.DoubleSide});L.shade(x,key,L.HOLD+"outgoingLight*=.95;if(kmNight>.5)outgoingLight+=diffuseColor.rgb*.05;");return x;},live=fanMat(0xb4c0a0,"fan"),dead=fanMat(0xa88f68,"fandead");
  const fanGeo=(()=>{const g=new T.PlaneGeometry(1,1,4,4).translate(0,.5,0),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);p.setZ(i,-.55*x*x-.30*Math.max(0,y-.45)*Math.max(0,y-.45));}g.computeVertexNormals();return g;})();
  const bark=L.std(0x4d4338,.95);L.shade(bark,"palmbark",L.HOLD+`vec3 n=kmN;float y=hkPos.y;outgoingLight*=.72+.3*step(.5,fract(y*7.))*(1.-smoothstep(.01,.05,fwidth(y)))+.35*hsValue(vec2(y*3.,hkPos.x*9.+hkPos.z*7.));if(kmNight>.5)outgoingLight+=diffuseColor.rgb*.08;`);
  const fan=(x,y,z,h,lean,turn,skirt)=>{const at=t=>V(x+Math.cos(turn)*lean*t*t,y+h*t,z+Math.sin(turn)*lean*t*t),c=new T.CatmullRomCurve3([0,.3,.65,1].map(at)),g=new T.TubeGeometry(c,18,.17,10,false),p=g.attributes.position;const m=new T.Mesh(g,bark);ground.add(m);const top=at(1);
    const leafs=(mt,n,hi,lo,s)=>{for(let i=0;i<n;i++){const e=hi+(lo-hi)*(i+.5)/n+(r()-.5)*.35,q=s*(.85+.3*r());blade(mt,fanGeo,top,i*2.4+r()*.4,e,q*.92,q*1.15,(r()-.5)*1.1);}};
    leafs(live,34,1.5,-.95,1.75);if(skirt)leafs(dead,24,-.85,-1.4,1.6);};
  fan(-27.7,2.2,16.7,9.2,-1.3,.6,true);fan(-24.9,3.0,14.0,11.4,.5,2.1,false);fan(-23.4,3.0,15.3,12.2,.35,-.6,false);
  k.plant("site");
  // Two small trees in white lattice boxes on the plaza (May 2026).
  for(const[x,z,h]of[[-27.6,24.8,4.6],[-23.0,24.6,4.2]]){k.broadleaf(x,.55,z,h,{kind:"slim",spread:3.8,base:.4,seed:x|0});kit.box(ground,L.m.white,x,.30,z,1.5,.60,1.5);kit.box(ground,L.m.soil,x,.602,z,1.36,.01,1.36);}
  own("plaza",[.66,.80,.60]);
};
