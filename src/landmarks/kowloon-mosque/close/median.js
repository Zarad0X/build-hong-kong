// Kowloon Mosque, viewer only: the central strip of Nathan Road in front of the mosque. It belongs to every street view
// of this place, but the map has its own road there. Read off the photograph of 21 July 2026: tall foxtail palms with
// ringed trunks, four to seven metres apart, ferny and lime green shrubs, a dark grey concrete barrier cast in segments.
window.kowloonMosqueMedian=L=>{
  if(L.atlas)return;
  L.frame=L.FRAMES.road;
  const {kit,pi,quad,shade,std}=L,{T,hk,emit}=kit,{lump,V}=L,ground=L.road,k=window.HK_PROPS.garden({group:ground,seed:"kowloon-mosque-median"}),r=hk.rng(77),Z=38.4,G=-.15,TOP=.66,X0=-45.2,X1=27.6;
  // ---- Barrier: sloping foot, steep upper part, joints every 2.6 m, tyre marks and dust at the bottom.
  const conc=std(0x4d4e4d,.9);shade(conc,"barrier",L.HOLD+`vec3 n=kmN;vec2 q=vec2(hkPos.x,hkPos.y);float fw=kmFine(hkPos.xz+q.yy),j=abs(fract(q.x/2.6)-.5)*2.6;outgoingLight*=.70+.10*hsHash(vec2(floor(q.x/2.6+.5),4.))+.28*hsValue(q*vec2(1.3,2.7))+.10*(hsValue(q*vec2(31.,27.))-.5);
    outgoingLight*=1.-.62*smoothstep(1.285-fw,1.292,j);outgoingLight*=1.-.40*smoothstep(.55,.85,hsValue(vec2(q.x*7.,q.y*.8)))*step(n.y,.5);outgoingLight*=mix(.62,1.,smoothstep(-.15,.12,hkPos.y));if(kmNight>.5)outgoingLight+=diffuseColor.rgb*.16;`);
  const prof=[[1.18,G],[1.18,G+.08],[1.02,.13],[.93,TOP+.06],[.76,TOP+.06],[.76,TOP-.08]],n=28;
  for(const s of[-1,1])for(let i=0;i<n;i++){const a=X0+(X1-X0)*i/n,b=X0+(X1-X0)*(i+1)/n;for(let j=1;j<prof.length;j++){const[p,y0]=prof[j-1],[q,y1]=prof[j],f=[[a,y0,Z+s*p],[b,y0,Z+s*p],[b,y1,Z+s*q],[a,y1,Z+s*q]];quad(ground,conc,...(s>0?f:f.reverse()));}}
  // Rounded, falling north end; the south end is cut where the model stops.
  for(const s of[-1,1])quad(ground,conc,[X0,G,s>0?Z:Z-1.1],[X0,G,s>0?Z+1.1:Z],[X0,TOP+.06,s>0?Z+.93:Z],[X0,TOP+.06,s>0?Z:Z-.93]);
  for(const[x,s]of[[X1,1]]){const m=10,ring=j=>Array.from({length:m+1},(_,i)=>{const a=pi*i/m,[p,y]=[[1.18,G],[1.18,G+.08],[1.02,.13],[.93,TOP+.06],[0,TOP+.06]][j];return[x+s*Math.sin(a)*p,y,Z+Math.cos(a)*p*1];});for(let j=1;j<5;j++){const a=ring(j-1),b=ring(j);for(let i=0;i<m;i++){const f=[a[i],a[i+1],b[i+1],b[i]];quad(ground,conc,...(s>0?f:f.reverse()));}}}
  quad(ground,L.m.soil,[X0,TOP-.06,Z+.77],[X1,TOP-.06,Z+.77],[X1,TOP-.06,Z-.77],[X0,TOP-.06,Z-.77]);

  // ---- Shrubs: soft ferny ones, between them lime green mounds.
  for(let x=X0+.4;x<X1-.3;x+=.36){const lime=Math.sin(x*.9)+Math.sin(x*.37+2)>.35;for(const z of[-.45,.05,.5]){const u=x+r()*.3,w=Z+z+(r()-.5)*.2;if(lime&&r()<.42)lump(V(u,TOP+.16,w),.34,.34,13,"box",.34,[1.0,.94,.52],.4,null,k);else k.clump(u,TOP-.08,w,r()<.8?"fern":"grass",.46+r()*.26,{count:5,seed:(u*31+w*17)|0,tint:[.60,.62,.46]});}}
  k.plant("median");

  // ---- Foxtail palms. Leaflets stand all round the rib, so a frond is three crossed sheets bent into one arc.
  const brush=hk.canvas(256,1024,(c,W,H)=>{c.clearRect(0,0,W,H);const q=hk.rng(4);c.lineCap="round";for(let i=0;i<150;i++){const t=i/149,y=H-70-t*(H-190),l=(122*Math.pow(Math.sin(pi*(.12+.70*t)),.55))*(.55+.45*q());for(const s of[-1,1]){const v=.62+q()*.62;c.strokeStyle=`rgb(${92*v|0},${104*v|0},${70*v|0})`;c.lineWidth=3.4;c.beginPath();c.moveTo(128,y);c.quadraticCurveTo(128+s*l*.5,y-30,128+s*l,y-84-q()*60);c.stroke();}}c.strokeStyle="#77804a";c.lineWidth=7;c.beginPath();c.moveTo(128,H);c.lineTo(128,30);c.stroke();});
  const green=std(0xc9c0b0,.7,0,{map:brush,alphaTest:.42,side:T.DoubleSide});shade(green,"foxtail",L.FROND);
  const frond=(()=>{const p=[],u=[],id=[],N=9,bend=t=>[Math.sin(t*1.75)/1.75,(1-Math.cos(t*1.75))/1.75],W=.135;for(let s=0;s<3;s++){const a=s*pi/3,base=p.length/3;for(let i=0;i<=N;i++){const t=i/N,[y,z]=bend(t),d=t*1.75,nx=[0,-Math.sin(d),Math.cos(d)];for(const e of[-1,1]){const c=Math.cos(a)*W*e,o=Math.sin(a)*W*e;p.push(c,y+nx[1]*o,z+nx[2]*o);u.push(e<0?0:1,t);}if(i){const q=base+i*2;id.push(q-2,q-1,q+1,q-2,q+1,q);}}}const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("uv",new T.Float32BufferAttribute(u,2));g.setIndex(id);g.computeVertexNormals();
    // Lit as one round mass, not as three flat sheets.
    const m=g.attributes.normal;for(let i=0;i<m.count;i++)m.setXYZ(i,0,.80,.60);return g;})();
  const bark=std(0x5f584f,.95);shade(bark,"foxbark",L.HOLD+`float y=hkPos.y,w=fwidth(y),ring=fract(y*6.2+.25*hsValue(vec2(hkPos.x*3.,y)));outgoingLight*=.74+.34*hsValue(vec2(y*2.1,hkPos.x*5.+hkPos.z*4.))+.16*(hsValue(vec2(y*40.,hkPos.x*13.+hkPos.z*11.))-.5);outgoingLight*=1.-.42*(1.-smoothstep(.0,.16+w*6.,ring))*min(1.,.05/w);if(kmNight>.5)outgoingLight+=diffuseColor.rgb*vec3(1.,.8,.55)*.22*(1.-smoothstep(2.,11.,y));`);
  const shaft=std(0x7d8768,.6);shade(shaft,"foxshaft",L.HOLD+`outgoingLight*=.8+.3*hsValue(vec2(hkPos.y*2.,hkPos.x*30.+hkPos.z*30.));if(kmNight>.5)outgoingLight+=diffuseColor.rgb*.08;`);
  const turn=new T.Object3D();[-41.0,-36.6,-32.2,-28.1,-24.5,-20.3,-16.3,-11.6,-5.4,1.7,8.9,16.0,23.2].forEach((x,i)=>{const h=10.2+.9*Math.sin(i*2.3+1),a=i*2.1,l=.25+.30*((i*7)%5)/5,at=t=>V(x+Math.cos(a)*l*t*t,TOP-.12+h*t,Z+Math.sin(a)*l*.6*t*t),c=new T.CatmullRomCurve3([0,.08,.35,.7,1].map(at));
    const tube=(curve,R,mt,s)=>{const g=new T.TubeGeometry(curve,s,1,14,false),p=g.attributes.position,q=new T.Vector3();for(let v=0;v<p.count;v++){const j=Math.floor(v/15),t=j/s,o=curve.getPointAt(t);q.fromBufferAttribute(p,v).sub(o).multiplyScalar(R(t)).add(o);p.setXYZ(v,q.x,q.y,q.z);}g.computeVertexNormals();ground.add(new T.Mesh(g,mt));};
    tube(c,t=>.20+.07*Math.exp(-t*16)-.055*t,bark,24);const top=at(1),end=top.clone().add(V(.02,1.05,0));tube(new T.CatmullRomCurve3([top,top.clone().lerp(end,.5),end]),t=>.165-.09*t+.03*Math.sin(t*pi),shaft,6);
    for(let j=0;j<14;j++){const e=1.32-.105*j+(r()-.5)*.12,s=3.35+.6*r();turn.rotation.set(pi/2-e,j*2.4+i+r()*.3,0,"YXZ");turn.updateMatrix();emit(ground,green,frond,end.x,end.y-.16-.02*j,end.z,s,s,s,turn.quaternion.clone());}
    // The spear: the next frond, still closed.
    emit(ground,shaft,L.cone??=new T.ConeGeometry(1,1,8).translate(0,.5,0),end.x,end.y-.1,end.z,.05,1.5,.05);});
  L.frame=L.FRAMES.drawn;
};
