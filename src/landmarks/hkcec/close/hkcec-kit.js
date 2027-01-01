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
  const aged=window.HK_PROPS.weather({hk});aged(m.stone,"stone",{runs:.3,foot:.3,broad:.08});aged(m.course,"stone",{runs:.3,foot:.2,broad:.08});aged(m.band,"paint",{runs:.75,broad:.08,top:.3});aged(m.louvre,"paint",{runs:.12});aged(m.grey,"tile",{broad:.06,top:.12});aged(m.cream,"tile",{broad:.07,top:.14});aged(m.roof,"tile",{broad:.2,top:.5});aged.finish(root);
    // After dark the halls and the underside of the arch are lit in gold.
    K.lights.push([m.soffit,.5,.5],[m.eave,.3,.5]);const own=new Map([m.soffit,m.eave].map(k=>[k,k.emissive.clone()]));
    root.userData.setPreviewView=view=>{const night=view==="night";for(const[k,a,b]of K.lights)k.emissiveIntensity=night?b:a;for(const[k,c]of own)night?k.emissive.set(k===m.soffit?"#7d6c3c":"#57482a"):k.emissive.copy(c);hk.strength.value=night?.16:1;};
}});
