// The podium garden and the roofs close by: rims and beds of the pools, nets, rails, tracks of the gondolas, windows ajar.
// Places: roof picture of the official model. Glass rail: photograph of August 2014. Windows ajar: March 2023. Beds,
// umbrellas and lamps are estimates.
Object.assign((window.CONVENTION_PLAZA=window.CONVENTION_PLAZA||{}).close=window.CONVENTION_PLAZA.close||{},{
garden(K){
  const{T,hk,m,flat,quad,B,box,tube,beam,garden:g,mat,pools}=K,pi=Math.PI,rnd=hk.rng(2207);
  const rim=(pts,y,w,k)=>{const q=K.round(pts),o=K.inset(q,-w);q.forEach((a,i)=>{const j=(i+1)%q.length,b=q[j],c=o[j],d=o[i],P=(p,h)=>[p[0],h,p[1]];quad(k,P(d,y),P(c,y),P(b,y),P(a,y),[d,c,b,a].map(p=>[p[0],-p[1]]),g);quad(k,P(a,y),P(b,y),P(b,y-.3),P(a,y-.3),undefined,g);});};
  const coping=mat("#cfc8ba",.8,0),shallow=mat("#8fd0cf",.3,0),bed=mat("#e4e2dc",.8,0),cloth=mat("#e9e4d6",.9,0,{side:T.DoubleSide}),net=mat("#3a4038",.95,0,{transparent:true,opacity:.34,side:T.DoubleSide,depthWrite:false});
  rim(pools.lagoon,51.84,.45,coping);rim(pools.wading,52.24,.4,coping);rim(pools.kidney,52.25,.45,coping);
  const inner=K.inset(K.round(pools.lagoon),1.1);flat(shallow,[...K.round(pools.lagoon)],51.735,{g});flat(m.lagoon,inner,51.75,{g});
  const lounger=(x,z,a)=>{const c=Math.cos(a),s=Math.sin(a),at=(u,v)=>[x+u*c+v*s,z-u*s+v*c];const[p,q]=at(0,.25);box(g,bed,p,52,q,.62,.1,1.35,a);const o=new T.Object3D();o.rotation.set(0,a,0);const t=o.quaternion.clone().multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),.7)),[e,f]=at(0,-.66);box(g,bed,e,52.2,f,.62,.08,.72,t);for(const u of[-.24,.24])for(const v of[-.3,.8]){const[h,i]=at(u,v);box(g,m.rail,h,51.83,i,.05,.3,.05,a);}};
  const cone=new T.ConeGeometry(1.45,.62,8,1,true);const umbrella=(x,z)=>{tube(g,m.rail,x,52.9,z,.03,2.5,.03,6);const o=new T.Mesh(cone,cloth);o.position.set(x,54.1,z);g.add(o);};
  for(const[x,z,n,a]of[[-5,-41.6,4,0],[10,-41.8,3,0],[5,-24.6,0,pi],[33.5,-40,1,pi/2],[33.5,-37.4,1,pi/2],[33.5,-34.8,1,pi/2],[33.5,-32.2,1,pi/2],[-45,1.8,3,0],[-35,18.2,3,pi]]){for(let i=0;i<n;i++)lounger(x+i*1.9*Math.cos(a),z-i*1.9*Math.sin(a),a);if(n)umbrella(x+.95,z+.2);}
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
  const H=(a,b,z,o={})=>K.plants.shrubs([[a,51.66,z],[b,51.66,z]],{height:.9,width:1.1,kind:"green",seed:z*7+a,...o});
  H(-60,-20,-30.8);H(10,42,-7.4,{kind:"light"});H(7,42,1.4,{kind:"purple",height:.6});H(-52,-16,20.1);H(-18,32,-46.6,{kind:"dark"});H(44,66,22.1);
  for(const p of[[[-75.5,-25.5],[-44,-25.5],[-44,-3],[-75.5,-3]],[[46,-24],[65,-26],[84,-11],[84,0],[65,20],[46,20]]])K.plants.cover(p,{y:51.7,height:.35,kind:"green",density:.25,seed:3});
  // ---- Roofs of the towers: twin rails of the window-cleaning cradles on the pale walk, louvres of the plant rooms ----
  for(const{pts,to,floor}of K.tops){if(pts.length<5)continue;const q=K.round(pts);for(const d of[.75,1.75]){const i=K.inset(q,d);i.forEach((a,n)=>{const b=i[(n+1)%i.length];if(Math.hypot(a[0]-b[0],a[1]-b[1])>1.5)beam(K.body,m.steel,[a[0],to+.09,a[1]],[b[0],to+.09,b[1]],.09,.14);});}
    for(const[x,z]of K.walk([...q,q[0]],6.2)){const c=q.reduce((s,p)=>[s[0]+p[0]/q.length,s[1]+p[1]/q.length],[0,0]),f=.985;tube(K.body,m.steel,c[0]+(x-c[0])*f,to+.12,c[1]+(z-c[1])*f,.05,.24,.05,6);}}
  const louvred=(x0,x1,z0,z1,y0,y1)=>{for(const[a,b]of[[[x0,z1+.06],[x1,z1+.06]],[[x1+.06,z1],[x1+.06,z0]],[[x1,z0-.06],[x0,z0-.06]],[[x0-.06,z0],[x0-.06,z1]]]){const l=Math.hypot(a[0]-b[0],a[1]-b[1]),u=[(b[0]-a[0])/l,(b[1]-a[1])/l];K.wall([a[0]+u[0]*.6,a[1]+u[1]*.6],[b[0]-u[0]*.6,b[1]-u[1]*.6],[[y0+.6,y1-.5,m.across]],{flush:true});}};
  louvred(-58,-38,39,43,162.9,165.1);louvred(-92.5,-85.5,-16,-5,127.4,132.45);louvred(66,84,-44,-36,146,148.9);louvred(94,100,-18,-6,146,148.9);louvred(-66,-36,31,35,162.9,164.9);
  // ---- A few windows stand open at the top of a pane; most are in the flats and the Grand Hyatt ----
  const sash=mat("#39464c",.15,.3);for(const[a,b,first,pitch,n,lo,hi]of[[[-62,46.55],[-34.3,46.6],53.7,3.029,9,56,150],[[-80,46.5],[-99,27.3],53.7,3.029,7,70,150],[[-102.7,-23.7],[-78,-48.5],51.41,3.029,8,60,125],[[79,46.85],[90.6,46.9],49.7,3.221,3,70,160],[[107.9,-23.3],[83.1,-48.2],57.5,3.02,5,70,140]])for(let i=0;i<n;i++){
    const l=Math.hypot(b[0]-a[0],b[1]-a[1]),pane=1.14,t=(Math.floor(rnd()*(l/pane-2))+1.5)*pane/l,k=Math.floor((lo+rnd()*(hi-lo)-first)/pitch),y=first+k*pitch+2.2,s=a[1]>b[1]||b[0]>a[0]&&a[1]>40?1:1;let n0=[-(b[1]-a[1])/l,(b[0]-a[0])/l];const cx=0,cz=-2;if((a[0]-cx)*n0[0]+(a[1]-cz)*n0[1]<0)n0=[-n0[0],-n0[1]];
    const r=Math.atan2(n0[0],n0[1]),o=new T.Object3D();o.rotation.set(0,r,0);const q=o.quaternion.clone().multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),-.32));box(K.body,sash,a[0]+(b[0]-a[0])*t+n0[0]*.2,y,a[1]+(b[1]-a[1])*t+n0[1]*.2,1.08,1.1,.05,q);}
}});
