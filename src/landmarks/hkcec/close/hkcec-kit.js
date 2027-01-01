// What only the close model needs: bars and points along a path, the round edge of the roofs, old rain, lamps after dark.
Object.assign((window.HKCEC_WING=window.HKCEC_WING||{}).close=window.HKCEC_WING.close||{},{
kit(K){
  // A bar with a square section that follows a path: `a` and `b` are its inner and outer distance from it, `lid` cuts it.
  K.strip=(k,pts,y,h,a,b,{lid,foot,step=99,g}={})=>{const i=K.along(K.out(pts,a),step),o=K.along(K.out(pts,b),step);
    if(i.length!==o.length)return pts.slice(1).forEach((p,n)=>K.strip(k,[pts[n],p],y,h,a,b,{lid,foot,g,step}));
    for(let n=1;n<i.length;n++){const[p,q,r,s]=[i[n-1],i[n],o[n],o[n-1]];if(lid&&(lid(p[0],p[1])<y+h||lid(q[0],q[1])<y+h)||foot&&(foot(p[0],p[1])>y||foot(q[0],q[1])>y))continue;
      const P=(v,w)=>[v[0],w,v[1]],f=[[p[2],0],[q[2],0],[q[2],h],[p[2],h]];
      K.quad(k,P(s,y),P(r,y),P(r,y+h),P(s,y+h),f,g);K.quad(k,P(q,y),P(p,y),P(p,y+h),P(q,y+h),f,g);K.quad(k,P(s,y+h),P(r,y+h),P(q,y+h),P(p,y+h),f,g);K.quad(k,P(p,y),P(q,y),P(r,y),P(s,y),f,g);}};
  // Points along a path at a fixed distance: [x, z, outward x, outward z, distance].
  K.walk=(pts,step,d=0,start=0)=>{const o=[];let u=0,next=start;for(let i=1;i<pts.length;i++){const[a,b]=[pts[i-1],pts[i]],x=b[0]-a[0],z=b[1]-a[1],l=Math.hypot(x,z),nx=-z/l,nz=x/l;for(;next<=u+l+1e-6;next+=step){const f=(next-u)/l;o.push([a[0]+x*f+nx*d,a[1]+z*f+nz*d,nx,nz,next]);}u+=l;}return o;};
  K.nights=[];
  // A picture on a wall: drawn on a canvas, laid over the whole length and the heights y0 to y1, cut by the roof.
  K.screen=(pts,y0,y1,lid,w,h,draw,{off=.16,step=1.55,opacity=1,night=.15,glow=false}={})=>{const q=K.along(K.out(pts,off),step),L=q.at(-1)[2],map=K.hk.canvas(w,h,c=>draw(c,w,h,L));const k=glow?new K.T.MeshBasicMaterial({map,transparent:true,opacity,depthWrite:false}):new K.T.MeshStandardMaterial({map,transparent:true,opacity,roughness:.3,metalness:0,depthWrite:false});
    K.nights.push(n=>{k.opacity=n?night:opacity;});const top=(a)=>Math.min(y1,lid(a[0],a[1])),v=y=>(y-y0)/(y1-y0);
    for(let i=1;i<q.length;i++){const[a,b]=[q[i-1],q[i]],s=top(a),t=top(b);if(Math.max(s,t)<y0+.1)continue;K.quad(k,[a[0],y0,a[1]],[b[0],y0,b[1]],[b[0],Math.max(y0,t),b[1]],[a[0],Math.max(y0,s),a[1]],[[a[2]/L,0],[b[2]/L,0],[b[2]/L,v(Math.max(y0,t))],[a[2]/L,v(Math.max(y0,s))]]);}return k;};
  // Shade that gathers under an eave: clear at the foot, dark at the top.
  const fade=K.hk.canvas(4,128,c=>{const g=c.createLinearGradient(0,0,0,128);g.addColorStop(0,"rgba(5,14,19,.86)");g.addColorStop(.45,"rgba(5,14,19,.42)");g.addColorStop(1,"rgba(5,14,19,0)");c.clearRect(0,0,4,128);c.fillStyle=g;c.fillRect(0,0,4,128);});
  const veil=new K.T.MeshStandardMaterial({map:fade,transparent:true,roughness:.9,depthWrite:false});K.nights.push(n=>{veil.opacity=n?.25:1;});
  K.veil=(pts,lid,depth,off=.2)=>{const q=K.along(K.out(pts,off),2.5);for(let i=1;i<q.length;i++){const[a,b]=[q[i-1],q[i]],s=lid(a[0],a[1]),t=lid(b[0],b[1]);K.quad(veil,[a[0],s-depth,a[1]],[b[0],t-depth,b[1]],[b[0],t,b[1]],[a[0],s,a[1]]);}};
  // Light on the underside of a roof, strongest at the glass and gone before the edge. Only after dark.
  const beamed=K.hk.canvas(4,128,c=>{const g=c.createLinearGradient(0,128,0,0);for(let i=0;i<=8;i++)g.addColorStop(i/8,`rgba(255,212,128,${(.95*(1-i/8)**1.25).toFixed(3)})`);c.clearRect(0,0,4,128);c.fillStyle=g;c.fillRect(0,0,4,128);});
  const shine=new K.T.MeshBasicMaterial({map:beamed,transparent:true,opacity:0,depthWrite:false,blending:K.T.AdditiveBlending,side:K.T.DoubleSide});K.nights.push(n=>{shine.opacity=n?1:0;});
  K.glow=(pts,rim,under,dir)=>{const q=K.along(pts,2),n=10,row=q.map(([x,z],i)=>{const a=q[Math.max(0,i-1)],b=q[Math.min(q.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);let d=dir?dir(x,z):[-(b[1]-a[1])/l,(b[0]-a[0])/l],t=.5;while(t<45&&K.inside(rim,x+d[0]*t,z+d[1]*t))t+=.5;t=Math.max(.5,t-1);return Array.from({length:n+1},(_,j)=>{const u=j/n*t,X=x+d[0]*u,Z=z+d[1]*u;return[X,under(X,Z)-.32,Z];});});
    for(let i=1;i<row.length;i++)for(let j=0;j<n;j++)K.quad(shine,row[i-1][j],row[i][j],row[i][j+1],row[i-1][j+1],[[0,j/n],[1,j/n],[1,(j+1)/n],[0,(j+1)/n]]);};
  K.inside=(poly,x,z)=>{let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const[a,b]=poly[i],[p,q]=poly[j];if(b>z!==q>z&&x<(p-a)*(z-b)/(q-b)+a)c=!c;}return c;};
},
// The edge of a roof sheet: a true half-round, in lengths of sheet.
edge(K,pts,turn,h,lip){const{m,shell:g}=K;
const P=[[0,0],[.16,.02],[.27,.13],[.3,.3],[.24,.48],[.1,.62]].map(([a,b])=>[a*h*1.25,b*h]),q=turn?[...pts].reverse():pts,o=K.out(q.map(p=>[p[0],p[2]]),1).map((p,i)=>[p[0]-q[i][0],p[1]-q[i][2]]).map(v=>{const l=Math.hypot(...v)||1;return[v[0]/l,v[1]/l];});let u=0;
      for(let i=1;i<q.length;i++){const l=Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1],q[i][2]-q[i-1][2]);if(l<.01)continue;
        for(let j=1;j<P.length;j++){const at=(n,[a,b])=>[q[n][0]+o[n][0]*a,q[n][1]-b,q[n][2]+o[n][1]*a],N=(n,[a,b])=>{const c=a/h/.38,d=(.3-b/h)/.3,l=Math.hypot(c,d)||1;return[o[n][0]*c/l,d/l,o[n][1]*c/l];};
          K.quad(m.rim,at(i-1,P[j]),at(i,P[j]),at(i,P[j-1]),at(i-1,P[j-1]),[[u,j*.2],[u+l,j*.2],[u+l,j*.2-.2],[u,j*.2-.2]],g,[N(i-1,P[j]),N(i,P[j]),N(i,P[j-1]),N(i-1,P[j-1])]);}
        const d=(n,y)=>[q[n][0],q[n][1]-y,q[n][2]];K.quad(m.soffit,d(i-1,h),d(i,h),d(i,lip),d(i-1,lip),undefined,g);u+=l;}
      },
finish(K){const{m,hk,root}=K;
  // Old rain on the stone, the parapets and the roof: runs only below real edges.
  const aged=window.HK_PROPS.weather({hk});aged(m.stone,"stone",{runs:.2,foot:.25,broad:.05,grain:.15});aged(m.course,"stone",{runs:.2,foot:.2,broad:.05,grain:.11});aged(m.band,"paint",{runs:.75,broad:.08,top:.3});aged(m.louvre,"paint",{runs:.12});aged(m.grey,"tile",{broad:.06,top:.12});aged(m.cream,"tile",{broad:.07,top:.1,patch:0,grain:.16});aged(m.roof,"tile",{broad:.2,top:.5});aged.finish(root);
    // After dark the halls are lit, and the underside of the roofs from the glass outwards (K.glow).
    for(const[k,c,v]of[[m.hall,"#d99a3e",.36],[m.lobby,"#e0b478",.008],[m.west,"#4a5a50",.12],[m.blue,"#1f5a5c",.14],[m.cream,"#6b5a3c",.3]]){const day=k.emissive.clone(),v0=k.emissiveIntensity;K.nights.push(n=>{n?k.emissive.set(c):k.emissive.copy(day);k.emissiveIntensity=n?v:v0;});}
    // The eaves of the main roof: lit at the head of the glass, dark at the rim.
    {const t=hk.canvas(128,4,c=>{const g=c.createLinearGradient(0,0,128,0);for(let i=0;i<=8;i++){const v=Math.round(255*(.1+.9*(1-i/8)**1.7));g.addColorStop(i/8,`rgb(${v},${v},${v})`);}c.fillStyle=g;c.fillRect(0,0,128,4);});t.repeat.set(1/15,1);m.eave.emissiveMap=t;m.eave.needsUpdate=true;}
    K.lights.push([m.soffit,.5,.32],[m.eave,.3,.9]);const own=new Map([m.soffit,m.eave].map(k=>[k,k.emissive.clone()]));
    root.userData.setPreviewView=view=>{const night=view==="night";for(const[k,a,b]of K.lights)k.emissiveIntensity=night?b:a;for(const f of K.nights)f(night);for(const[k,c]of own)night?k.emissive.set(k===m.soffit?"#4a4128":"#dcb878"):k.emissive.copy(c);hk.strength.value=night?.16:1;};
}});
