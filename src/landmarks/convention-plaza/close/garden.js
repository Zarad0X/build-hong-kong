// The podium garden and the roofs close by: rims and beds of the pools, nets, rails, tracks of the gondolas, windows ajar.
// Places: roof picture of the official model (no date; no dated photograph shows the garden). Glass rail: photograph of August 2014. Windows ajar: March 2023. Beds,
// umbrellas and lamps are estimates.
Object.assign((window.CONVENTION_PLAZA=window.CONVENTION_PLAZA||{}).close=window.CONVENTION_PLAZA.close||{},{
garden(K){
  const{T,hk,m,flat,quad,B,box,tube,beam,garden:g,mat,pools}=K,pi=Math.PI,rnd=hk.rng(2207);
  const rim=(pts,y,w,k)=>{const q=K.round(pts),o=K.inset(q,-w);q.forEach((a,i)=>{const j=(i+1)%q.length,b=q[j],c=o[j],d=o[i],P=(p,h)=>[p[0],h,p[1]];quad(k,P(d,y),P(c,y),P(b,y),P(a,y),[d,c,b,a].map(p=>[p[0],-p[1]]),g);quad(k,P(a,y),P(b,y),P(b,y-.3),P(a,y-.3),undefined,g);});};
  const coping=mat("#cfc8ba",.8,0),shallow=mat("#8fd0cf",.3,0),bed=mat("#e4e2dc",.8,0),cloth=mat("#e9e4d6",.9,0,{side:T.DoubleSide}),net=mat("#3a4038",.95,0,{transparent:true,opacity:.34,side:T.DoubleSide,depthWrite:false});
  rim(pools.lagoon,51.84,.45,coping);rim(pools.wading,52.24,.4,coping);rim(pools.kidney,52.25,.45,coping);
  rim(K.inset(K.round(pools.lagoon),1.1),51.79,1.1,shallow);flat(mat("#2f8391",.2,.05),K.inset(K.round(pools.lagoon),2.1),51.75,{g});
  const lounger=(x,z,a)=>{const c=Math.cos(a),s=Math.sin(a),at=(u,v)=>[x+u*c+v*s,z-u*s+v*c];const[p,q]=at(0,.25);box(g,bed,p,52,q,.62,.1,1.35,a);const o=new T.Object3D();o.rotation.set(0,a,0);const t=o.quaternion.clone().multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),.7)),[e,f]=at(0,-.66);box(g,bed,e,52.2,f,.62,.08,.72,t);for(const u of[-.24,.24])for(const v of[-.3,.8]){const[h,i]=at(u,v);box(g,m.rail,h,51.83,i,.05,.3,.05,a);}};
  const cone=new T.ConeGeometry(1.45,.62,8,1,true);const umbrella=(x,z)=>{tube(g,m.rail,x,52.9,z,.03,2.5,.03,6);const o=new T.Mesh(cone,cloth);o.position.set(x,54.1,z);g.add(o);};
  for(const[x,z,n,a]of[[-5,-41.6,4,0],[10,-41.8,3,0],[5,-24.6,0,pi],[33.5,-40,1,pi/2],[33.5,-37.4,1,pi/2],[33.5,-34.8,1,pi/2],[33.5,-32.2,1,pi/2],[-45,1.8,3,0],[-35,18.2,3,pi],[-10,21.4,5,pi],[4,21.6,6,pi],[22,21.6,5,pi],[-17.5,5,1,-pi/2],[-17.5,8,1,-pi/2],[-17.5,11,1,-pi/2],[-17.5,14,1,-pi/2]]){for(let i=0;i<n;i++)lounger(x+i*1.9*Math.cos(a),z-i*1.9*Math.sin(a),a);if(n)umbrella(x+.95,z+.2);}
  // Courts: wire fences, posts are in the map model; chairs of the umpires.
  for(const z of[23.6,43.6])quad(net,[-9.5,52.3,z],[65.5,52.3,z],[65.5,56.2,z],[-9.5,56.2,z],undefined,g);for(const x of[-9.5,28,65.5])quad(net,[x,52.3,43.6],[x,52.3,23.6],[x,56.2,23.6],[x,56.2,43.6],undefined,g);
  for(const x of[8.9,46.6]){quad(net,[x,52.36,26],[x,52.36,39],[x,53.25,39],[x,53.25,26],undefined,g);B(m.white,x-.03,x+.03,53.25,53.32,26,39,g);for(const e of[-.3,.3])beam(g,m.rail,[x+e,52.35,39.8],[x+e*.7,54,40.1],.05);box(g,m.rail,x,53.9,40.1,.6,.06,.5);}
  for(const x of[-9.5,13,28,43,65.5])for(const z of[23.6,43.6]){tube(g,m.rail,x,55.6,z,.06,6.6,.06,8);box(g,m.cool,x,58.9,z+(z<30?.35:-.35),.7,.12,.45);}
  // Rails: green glass above the stone on the west and north-west, slim bars round the rest of the edge.
  const glass={height:1.15,infill:"glass",gap:.06,posts:1.57,fixings:"plates"};
  K.railing({path:[[-66.5,52,-48],[-84,52,-48.1],[-102.35,52,-30.3],[-102.4,52,-6.5]],...glass});K.railing({path:[[-102.4,52,-.4],[-102.4,52,23.3],[-79.9,52,46.1],[-79.2,52,46.1]],...glass});
  K.railing({path:[[-20,52.1,-136],[-20.9,52.1,-66]].map(([x,y,z])=>[x+1.2,y,z]),...glass});
  // Garden lamps and low hedges along the paths.
  for(const[x,z]of[[-20,-38],[-20,-28],[31,-44],[31,-30],[2,-22],[2,-8],[-40,-27],[40,-10],[-30,22],[0,22],[30,22],[60,22],[-58,18]]){tube(g,m.rail,x,52.4,z,.05,1.6,.05,8);box(g,m.spot,x,53.2,z,.22,.22,.22);}
  // Beds under the trees: shrubs of several kinds in loose clumps, paths between them. The official roof picture (without
  // a date) shows where there is green; which plants stand there no dated picture tells.
  const clumps=(x0,x1,z0,z1,n,seed,ok=()=>true)=>{const r=hk.rng(seed),kinds=["green","dark","light","green","striped","dark","purple"];for(let i=0;i<n;i++){const x=x0+r()*(x1-x0),z=z0+r()*(z1-z0);if(!ok(x,z))continue;const h=.5+r()*1.1,a=r()*3.14,l=.5+r()*1.3;K.plants.shrubs([[x-Math.cos(a)*l,51.66,z-Math.sin(a)*l],[x+Math.cos(a)*l,51.66,z+Math.sin(a)*l]],{height:h,width:.9+h*.6,kind:kinds[Math.floor(r()*7)],seed:seed*31+i});}};
  clumps(-75,-43,-25,-3,96,11);clumps(45,85,-24,18,170,12,(x,z)=>x-62<22-Math.abs(z+2)*.9);clumps(7,43,-5.5,.5,40,13);clumps(-60,-20,-31.6,-29.8,13,14);clumps(-18,32,-47.2,-45.6,16,15);clumps(-52,-16,19.8,20.5,10,16);
  // Low leaves cover the earth in patches between them.
  {const r=hk.rng(77),kinds=["dark","green","light"];for(const[x0,x1,z0,z1,n,ok]of[[-74,-44,-24,-4,26,()=>1],[46,84,-23,17,52,(x,z)=>x-62<20-Math.abs(z+2)*.9],[8,42,-5.2,.2,14,()=>1]])for(let i=0;i<n;i++){const x=x0+r()*(x1-x0),z=z0+r()*(z1-z0);if(!ok(x,z))continue;const q=1.4+r()*1.8,m0=5+Math.floor(r()*3),a=r()*6;K.plants.cover(Array.from({length:m0},(_,k)=>{const t=a+k/m0*2*pi,w=q*(.7+.5*r());return[x+w*Math.cos(t),z+w*Math.sin(t)];}),{y:51.69,height:.22+.15*r(),kind:kinds[i%3],seed:300+i});}}
  // Children's pool: two red slides beside a small tower (colour and place from the same picture; form estimated).
  {const red=mat("#b5382c",.45,0),[x,z]=[14.5,9];B(m.white,x-1,x+1,54.2,54.35,z-1,z+1,g);for(const u of[-.9,.9])for(const v of[-.9,.9])tube(g,m.white,x+u,53.6,z+v,.06,2.9,.06,8);const o=new T.Mesh(new T.ConeGeometry(1.6,1,6),red);o.position.set(x,56,z);g.add(o);for(const u of[-.9,.9])tube(g,m.white,x+u,54.95,z,.05,1.3,.05,8);
    for(const s of[-1,1]){let p=null;for(let i=0;i<=10;i++){const t=i/10,a=s*(.3+1.9*t),q=[x+s*1+s*2.6*Math.sin(Math.abs(a)),54.3-1.95*t,z+s*2.4*(1-Math.cos(a))];if(p)beam(g,red,p,q,.85,.12);p=q;}}}
  // ---- Roofs of the towers: twin rails of the window-cleaning cradles on the pale walk, louvres of the plant rooms ----
  const rust=mat("#6f5b47",.95,0);
  for(const{pts,to,floor}of K.tops){if(pts.length<5)continue;const q=K.round(pts);for(const d of[.75,1.75]){const i=K.inset(q,d);i.forEach((a,n)=>{const b=i[(n+1)%i.length];if(Math.hypot(a[0]-b[0],a[1]-b[1])>1.5)beam(K.body,m.steel,[a[0],to+.09,a[1]],[b[0],to+.09,b[1]],.09,.14);});}
    for(const[x,z]of K.walk([...q,q[0]],6.2)){const c=q.reduce((s,p)=>[s[0]+p[0]/q.length,s[1]+p[1]/q.length],[0,0]),f=.985;tube(K.body,m.steel,c[0]+(x-c[0])*f,to+.12,c[1]+(z-c[1])*f,.05,.24,.05,6);}
    // Rusty gutter inside the parapet, beams across the roof, green felt between some of them, chillers, dishes (ap15 and the official roof picture).
    rim(K.inset(q,2.72),floor+.1,.22,rust);const i=K.inset(q,3.4),zs=i.map(p=>p[1]),[lo,hi]=[Math.min(...zs),Math.max(...zs)],r=hk.rng(Math.round(to*10)),span=z=>{const s=[];i.forEach((a,n)=>{const b=i[(n+1)%i.length];if((a[1]>z)!==(b[1]>z))s.push(a[0]+(b[0]-a[0])*(z-a[1])/(b[1]-a[1]));});return s.sort((a,b)=>a-b);};let bay=0;
    for(let z=lo+2;z<hi-1;z+=5.4,bay++){const s=span(z),t=span(Math.min(z+5.2,hi-.1));for(let n=0;n+1<s.length;n+=2){if(s[n+1]-s[n]<4)continue;B(m.concrete,s[n],s[n+1],floor+.5,floor+.95,z-.16,z+.16);for(const x of[s[n]+.2,s[n+1]-.2])B(m.concrete,x-.15,x+.15,floor,floor+.5,z-.15,z+.15);
      const a=Math.max(s[n],t[n]??1e9)+.3,b=Math.min(s[n+1],t[n+1]??-1e9)-.3;if(b-a<3)continue;if(bay%2)flat(m.roofGreen,[[a,z+.3],[b,z+.3],[b,z+5],[a,z+5]],floor+.04);
      for(let x=a+1;x<b-1.5;x+=2.6+r()*3){if(r()<.35)continue;const h=.9+r()*.9,d=1+r()*.7;B(m.plant,x,x+1.5,floor+.25,floor+.25+h,z+1.2,z+1.2+d);B(m.gap,x+.15,x+1.35,floor+.25+h,floor+.3+h,z+1.3,z+1.1+d);}}}
  }
  // The hoist on the highest roof (ap15): a grey box with a short jib at the south corner of the flats.
  {const[x,y,z]=[-37.5,164.7,44.6];box(K.body,m.plant,x,y+.9,z,2.2,1.8,1.7);beam(K.body,m.steel,[x+.5,y+1.5,z+.6],[x+2.2,y+3,z+2.1],.14);beam(K.body,m.steel,[x+1.7,y+2.55,z+1.65],[x+3.1,y+2.7,z+2.3],.1);beam(K.body,m.steel,[x+2.2,y+3,z+2.1],[x+2.9,y+3.6,z+2.3],.1);}
  // Two arms with a cross bar behind the parapet of the Grand Hyatt (gh15 and ap15, 17 July 2015: where the two lines of
  // sight meet), one short arm on the lower roof of the flats (ap15; how far behind the edge is an estimate).
  const arm=(x,y0,y1,z)=>{beam(K.body,m.steel,[x,y0,z-.5],[x,y1,z],.16);beam(K.body,m.steel,[x,y1+.06,z-.25],[x,y1-.06,z+.75],.2);};
  arm(-100.2,127.4,135.3,-11.5);arm(-98.9,127.4,134.7,-12.2);arm(-100.2,147.3,148.9,-.4);
  const dish=(x,y,z,R,a)=>{const o=new T.Mesh(new T.SphereGeometry(R,20,6,0,2*pi,0,.75),new T.MeshStandardMaterial({color:"#dfe0dc",roughness:.6,side:T.DoubleSide}));const d=new T.Vector3(Math.sin(a)*.8,.6,Math.cos(a)*.8).normalize();o.quaternion.setFromUnitVectors(new T.Vector3(0,-1,0),d);o.position.set(x+d.x*R*.9,y+R*.5+d.y*R*.9,z+d.z*R*.9);K.body.add(o);tube(K.body,m.steel,x,y,z,.09,1.4,.09,8);};
  dish(90,183,16,1.5,2.6);dish(86,183,24,1.2,2.9);dish(80.5,183,31,1.1,-2.6);dish(-50,166,33,1.1,2.8);dish(-88,133.2,-9,.9,-2.5);
  const louvred=(x0,x1,z0,z1,y0,y1)=>{for(const[a,b]of[[[x0,z1+.06],[x1,z1+.06]],[[x1+.06,z1],[x1+.06,z0]],[[x1,z0-.06],[x0,z0-.06]],[[x0-.06,z0],[x0-.06,z1]]]){const l=Math.hypot(a[0]-b[0],a[1]-b[1]),u=[(b[0]-a[0])/l,(b[1]-a[1])/l];K.wall([a[0]+u[0]*.6,a[1]+u[1]*.6],[b[0]-u[0]*.6,b[1]-u[1]*.6],[[y0+.6,y1-.5,m.across]],{flush:true});}};
  louvred(-58,-38,39,43,162.9,165.1);louvred(-92.5,-85.5,-16,-5,127.4,132.45);louvred(66,84,-44,-36,146,148.9);louvred(94,100,-18,-6,146,148.9);louvred(-66,-36,31,35,162.9,164.9);
  // ---- A few windows stand open at the top of a pane; most are in the flats and the Grand Hyatt ----
  const sash=mat("#76848a",.15,.3);for(const[a,b,first,pitch,n,lo,hi]of[[[-62,46.55],[-34.3,46.6],53.7,3.029,5,56,150],[[-80,46.5],[-99,27.3],53.7,3.029,3,70,150],[[-102.7,-23.7],[-78,-48.5],51.41,3.029,4,60,125],[[79,46.85],[90.6,46.9],49.7,3.221,3,70,160],[[107.9,-23.3],[83.1,-48.2],57.5,3.02,2,70,140]])for(let i=0;i<n;i++){
    const l=Math.hypot(b[0]-a[0],b[1]-a[1]),pane=1.14,t=(Math.floor(rnd()*(l/pane-2))+1.5)*pane/l,k=Math.floor((lo+rnd()*(hi-lo)-first)/pitch),y=first+k*pitch+2.2,s=a[1]>b[1]||b[0]>a[0]&&a[1]>40?1:1;let n0=[-(b[1]-a[1])/l,(b[0]-a[0])/l];const cx=0,cz=-2;if((a[0]-cx)*n0[0]+(a[1]-cz)*n0[1]<0)n0=[-n0[0],-n0[1]];
    const r=Math.atan2(n0[0],n0[1]),o=new T.Object3D();o.rotation.set(0,r,0);const q=o.quaternion.clone().multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),-.32));box(K.body,sash,a[0]+(b[0]-a[0])*t+n0[0]*.2,y,a[1]+(b[1]-a[1])*t+n0[1]*.2,1.08,1.1,.05,q);}
}});
