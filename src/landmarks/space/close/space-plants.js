// The two plants by which one knows this corner, seen from near by: the banyan on the lawn, whose trunk is a mass of roots let down
// from the boughs and grown together (photographs of 2017 and 2020), and the clump of yellow palms behind the name wall (2021, 2025).
window.SpaceMuseumPlants=({T,hk,M,std,groups:G,group})=>{
  const V=(x,y,z)=>new T.Vector3(x,y,z),g=group(G.garden,"plants"),lot=()=>({p:[],n:[],c:[],u:[],i:[]});
  const mesh=(l,m,name)=>{const q=new T.BufferGeometry();q.setAttribute("position",new T.Float32BufferAttribute(l.p,3));q.setAttribute("normal",new T.Float32BufferAttribute(l.n,3));q.setAttribute("color",new T.Float32BufferAttribute(l.c,3));q.setAttribute("uv",new T.Float32BufferAttribute(l.u,2));q.setIndex(l.i);m.vertexColors=true;const o=new T.Mesh(q,m);o.name="space_museum_"+name;g.add(o);return o;};
  const lin=c=>new T.Color(c).toArray();
  // A strand along a smooth line, round, its thickness given from end to end.
  const strand=(l,pts,radius,color,{n=5,steps=9,rough=0}={})=>{const line=new T.CatmullRomCurve3(pts),first=l.p.length/3,ref=V(.31,.12,.94),r=strand.r;for(let j=0;j<=steps;j++){const t=j/steps,p=line.getPoint(t),d=line.getTangent(t),a=V(0,0,0).crossVectors(d,ref).normalize(),b=V(0,0,0).crossVectors(d,a),q=radius(t),k=.80+.34*r();for(let i=0;i<=n;i++){const f=i/n*Math.PI*2,o=a.clone().multiplyScalar(Math.cos(f)).addScaledVector(b,Math.sin(f)),w=q*(1+(i<n?rough*(r()-.5):0));l.p.push(p.x+o.x*w,p.y+o.y*w,p.z+o.z*w);l.n.push(o.x,o.y,o.z);l.c.push(...color.map(v=>v*k));l.u.push(i/n*2,t*4);}}
    for(let j=0;j<steps;j++)for(let i=0;i<n;i++){const a=first+j*(n+1)+i,b=a+n+1;l.i.push(a,b,a+1,b,b+1,a+1);}};
  // ---- the banyan
  {
    const r=strand.r=hk.rng("space-banyan"),C=[-34.6,-9.2],l=lot(),tones=["#93806f","#7a685c","#a3907e","#8d6c58","#b09a84","#6f655c"].map(lin),tone=()=>tones[Math.floor(r()*tones.length)],mix=(a,b,t)=>a+(b-a)*t,
      keep=(x,y,z)=>V(x,y,y<2.5?Math.max(z,-13.2-(x+29.5)*.532+.45):z);   // nothing on the ground passes the hedge on the lawn's north edge
    // k: how far out it stands at the ground, at the neck and where it goes up into the crown
    const up=(a,k0,k1,k2,y2,r0,r1,turn,o)=>{const at=(q,f,y)=>keep(C[0]+Math.cos(f)*q*1.12,y,C[1]+Math.sin(f)*q*.95);strand(l,[at(k0*1.16,a,-.05),at(k0,a+turn*.1,.35),at(mix(k0,k1,.62),a+turn*.35,1.25),at(k1,a+turn*.7,2.7),at(mix(k1,k2,.35),a+turn*.9,4.1),at(k2,a+turn,y2)],t=>mix(r0*(1+.7*Math.pow(1-t,6)),r1,Math.pow(t,1.6)),tone(),o);};
    for(let i=0;i<13;i++)up(i/13*6.283+.2*r(),.30+.30*r(),.20+.22*r(),1.9+2.6*r(),6.3+1.5*r(),.20+.12*r(),.035,(r()-.5)*.9,{n:8,steps:12,rough:.35});   // the grown-together middle, whose stems part into the boughs
    for(let i=0;i<72;i++){const a=i*2.39996,k=.62+.50*r();up(a,k*1.12,k*.72,1.0+2.4*r(),5.2+2.2*r(),.022+.085*r()*r()+.012,.012,(r()-.5)*1.1,{n:6,steps:10,rough:.3});}
    for(let i=0;i<34;i++){const a=r()*6.283,k=1.05+.75*r();up(a,k,k*.84,k*1.1,5.2+1.2*r(),.012+.034*r(),.010,(r()-.5)*.5,{n:4,steps:8});}
    // fine roots that still hang free, some in tassels, and roots that crawl over the ground
    for(let i=0;i<18;i++){const a=r()*6.283,q=1.3+3.4*Math.sqrt(r()),x=C[0]+Math.cos(a)*q,z=C[1]+Math.sin(a)*q*.9,low=.5+2.6*r(),c=tone();for(let j=0;j<3;j++){const dx=.12*(r()-.5),dz=.12*(r()-.5),e=low+.7*r();strand(l,[V(x,5.9,z),V(x+dx,4.2,z+dz),V(x+dx*1.8,e,z+dz*1.8)],t=>.009-.006*t,c,{n:3,steps:4});}}
    for(let i=0;i<30;i++){let a=i/30*6.283+.2*r(),q=.9,p=[];const m=1.6+2.2*r();for(let j=0;j<6;j++){p.push(keep(C[0]+Math.cos(a)*q*1.1,.20-.012*j,C[1]+Math.sin(a)*q));q+=m/5;a+=(r()-.5)*.34;}strand(l,p,t=>.065*(1-t)*(.6+.6*r())+.010,tone(),{n:5,steps:10});}
    M.root=std("#ffffff",.95,0,{map:hk.canvas(128,256,(k,w,h)=>{k.fillStyle="#d8d8d8";k.fillRect(0,0,w,h);const q=hk.rng("space-bark");for(let i=0;i<420;i++){const x=q()*w,y=q()*h,v=q()<.6?0:255;k.strokeStyle=`rgba(${v},${v},${v},${.06+.22*q()})`;k.lineWidth=.6+2*q();k.beginPath();k.moveTo(x,y);k.lineTo(x+(q()-.5)*7,y+20+70*q());k.stroke();}})});M.root.map.wrapS=M.root.map.wrapT=T.RepeatWrapping;
    mesh(l,M.root,"banyan_roots");
  }
  // ---- the yellow palms: thin ringed stems by the dozen out of one foot, fronds that arch and droop, the old ones withered
  {
    const r=strand.r=hk.rng("space-areca"),stems=lot(),leaves=lot(),greens=["#6b8a3e","#557638","#84994a","#4b6936","#9a9a48"].map(lin),dry=["#b9923f","#9a7040","#b0703a","#a89a70"].map(lin),bark=["#8d9358","#7a7a55","#9a8f62"].map(lin),pick=a=>a[Math.floor(r()*a.length)];
    const frond=(o,a,rise,len,color,limp)=>{const out=V(Math.cos(a),0,Math.sin(a)),side=V(-out.z,0,out.x),steps=8,twist=(r()-.5)*.8;let p=o.clone(),f=rise,last=null;
      for(let k=0;k<=steps;k++){const t=k/steps,d=out.clone().multiplyScalar(Math.cos(f)).add(V(0,Math.sin(f),0)),n=V(0,0,0).crossVectors(side,d).normalize();if(n.y<0)n.negate();const s=side.clone().applyAxisAngle(d,twist*t),w=len*.27*Math.pow(Math.sin(Math.PI*Math.min(.97,.10+t*.86)),.65),row=[],k_=.72+.42*t;
        // the leaflets rise a little from the stalk and then hang: two strips on either side of it
        for(const e of [-1,1]){const q=[p.clone(),p.clone().addScaledVector(s,e*w*.58).addScaledVector(n,w*.20*(1-limp)-w*.12*limp),p.clone().addScaledVector(s,e*w*(1-.28*limp)).addScaledVector(n,-w*(.12+.5*limp)).add(V(0,-w*.22*(1+limp),0))];q.forEach((v,j)=>{const m=n.clone().multiplyScalar(.7).addScaledVector(s,e*j*.28).add(V(0,.35,0)).normalize();row.push(leaves.p.length/3);leaves.p.push(v.x,Math.max(.36+.03*j,v.y),v.z);leaves.n.push(m.x,m.y,m.z);leaves.c.push(...color.map(c=>c*k_*(j===2?1.12:1)));leaves.u.push(t,.5+e*j*.25);});}
        if(last)for(const b of [0,3])for(let j=0;j<2;j++){const x=[last[b+j],row[b+j],row[b+j+1],last[b+j+1]];leaves.i.push(x[0],x[1],x[2],x[0],x[2],x[3]);}last=row;p.addScaledVector(d,len/steps);f-=(.55+1.5*t)/steps*(1.25+limp*.9);f=Math.max(f,-1.5);}};
    const tuft=(top,n,len,old)=>{const a0=r()*6.283;for(let i=0;i<n;i++){const age=i/(n-1),wither=age>.74&&r()<old;frond(top.clone().add(V(0,-.05*i,0)),a0+i*2.39996,1.32-1.25*Math.pow(age,.85)+.2*(r()-.5),len*(.82+.3*r())*(age<.1?.75:1),wither?pick(dry):pick(greens),wither?.75+.25*r():.12+.4*age*r());}};
    const C=[-18.3,-17.55];
    for(let i=0;i<24;i++){const a=i*2.39996,q=.95*Math.sqrt((i+.5)/24),h=(7.8-4.2*Math.pow(i/24,.9))*(.88+.2*r()),lean=.10+.34*q*(.6+.8*r()),x=C[0]+Math.cos(a)*q*1.15,z=C[1]+Math.sin(a)*q,d=lean*h*.42,top=V(x+Math.cos(a)*d,.35+h,z+Math.sin(a)*d);
      strand(stems,[V(x,.2,z),V(x+Math.cos(a)*d*.22,.35+h*.4,z+Math.sin(a)*d*.22),V(x+Math.cos(a)*d*.6,.35+h*.74,z+Math.sin(a)*d*.6),top],t=>.048-.012*t+(t>.86?.012:0),pick(bark),{n:7,steps:8});tuft(top,7+Math.floor(3*r()),1.75+.55*r(),.55);}
    // young plants keep the foot of the clump leafy
    for(let i=0;i<13;i++){const a=r()*6.283,q=.5+1.0*Math.sqrt(r());tuft(V(C[0]+Math.cos(a)*q*1.15,.35+.8*r(),C[1]+Math.sin(a)*q),4+Math.floor(3*r()),1.0+.5*r(),.3);}
    M.cane=std("#ffffff",.6,0,{map:hk.canvas(16,128,(k,w,h)=>{k.fillStyle="#e4e4e0";k.fillRect(0,0,w,h);for(let y=6;y<h;y+=21){k.fillStyle="#8a8a80";k.fillRect(0,y,w,3);k.fillStyle="#f6f6f0";k.fillRect(0,y+3,w,3);}})});M.cane.map.wrapS=M.cane.map.wrapT=T.RepeatWrapping;
    M.frond=std("#ffffff",.55,0,{side:T.DoubleSide,alphaTest:.42,map:hk.canvas(1024,256,(k,w,h)=>{k.clearRect(0,0,w,h);k.lineCap="round";const q=hk.rng("space-frond");for(const s of [-1,1])for(let i=0;i<36;i++){const x=w*(.03+.9*i/36),v=205+50*q();k.strokeStyle=`rgb(${v},${v},${v})`;k.lineWidth=8.5;k.beginPath();k.moveTo(x,h/2);k.quadraticCurveTo(x+26,h/2+s*h*.26,x+64+22*q(),h/2+s*h*(.34+.14*q()));k.stroke();}k.fillStyle="#d9d29a";k.fillRect(0,h/2-3,w*.97,6);})});
    mesh(stems,M.cane,"areca_stems");mesh(leaves,M.frond,"areca_fronds");
  }
};
