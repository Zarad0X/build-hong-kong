// COSCO Tower and Grand Millennium Plaza: the drawing kit shared by the files of this folder.
//
// Metres. +X runs along the fronts to the east, +Z to Queen's Road Central, y = 0 is Wing Lok Street
// (3.9 m above datum). A front is a path walked from left to right as seen from outside: u metres
// along it, y up, d outwards. Polygons are gathered per material and built once, with uv in metres.
window.makeCoscoKit=(root,hk,far,flat)=>{
  const T=window.THREE,groups={};
  const group=name=>groups[name]??=(()=>{const g=new T.Group();g.name="cosco-tower_"+name;root.add(g);return g;})();
  const std=(color,roughness,metalness=0,more={})=>new T.MeshStandardMaterial({color,roughness,metalness,...more});

  // The map is flat, the site is not: Queen's Road lies 4.3 m above Wing Lok Street. On the map every
  // foot of a wall is brought down to the street in front of it; above CUT all is lowered by DROP.
  const CUT=15,DROP=2;
  const smooth=t=>(t=Math.max(0,Math.min(1,t)),t*t*(3-2*t));
  const street=(x,z)=>{                                    // height of the public ground round the site
    const plaza=4.3*smooth((z-20)/26),south=(2.3+2*smooth((x+66)/40))*smooth((z-6)/13),k=smooth((x+12)/3.4);
    return south+(plaza-south)*k;};
  const ground=(x,z)=>flat?street(x,z):0;
  const settle=([x,y,z])=>{if(!flat)return [x,y,z];if(y>=CUT)return [x,y-DROP,z];const g=ground(x,z);return [x,Math.max(-.4,(y-g)/(CUT-g)*(CUT-DROP)),z];};
  const level=(x,y,z)=>settle([x,y,z])[1];

  const sheets=new Map(),mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
  function emit(where,material,points,uvs,shade){
    let parts=[points.map((p,i)=>[...p,...(uvs?.[i]??[p[0]+p[2],p[1]])])];
    if(flat&&points.some(p=>p[1]<CUT-.01)&&points.some(p=>p[1]>CUT+.01)){
      const side=up=>{const o=[],q=parts[0];q.forEach((a,i)=>{const b=q[(i+1)%q.length],s=(a[1]-CUT)*up,t=(b[1]-CUT)*up;if(s>=0)o.push(a);if(s*t<0)o.push(mix(a,b,s/(s-t)));});return o;};
      parts=[side(1),side(-1)];
    }
    const key=where+material.uuid;
    if(!sheets.has(key))sheets.set(key,{where,material,p:[],t:[],c:[]});
    const s=sheets.get(key);
    parts.forEach((q,n)=>{
      const at=q.map(v=>{const y=flat&&parts.length>1&&n===1&&v[1]>CUT-1e-6?CUT-DROP:null,r=settle(v);if(y!==null)r[1]=y;return r;});
      for(let i=1;i<q.length-1;i++)for(const k of [0,i,i+1]){s.p.push(...at[k]);s.t.push(q[k][3],q[k][4]);if(shade!==undefined)s.c.push(shade,shade,shade);}
    });
  }
  function build(){
    for(const {where,material,p,t,c} of sheets.values()){
      const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("uv",new T.Float32BufferAttribute(t,2));
      if(c.length===p.length)g.setAttribute("color",new T.Float32BufferAttribute(c,3));g.computeVertexNormals();
      const m=new T.Mesh(g,material);m.name="cosco-tower_"+where+"_"+(material.name||"part");m.castShadow=m.receiveShadow=!material.transparent&&!material.isMeshBasicMaterial;group(where).add(m);
    }
    sheets.clear();
  }

  // ---- fronts
  function front(line,{round=false,start=0}={}){
    const n=line.length-1,len=[],nor=[],at=[0];
    for(let i=0;i<n;i++){const dx=line[i+1][0]-line[i][0],dz=line[i+1][1]-line[i][1],l=Math.hypot(dx,dz);len.push(l);at.push(at[i]+l);nor.push([-dz/l,dx/l]);}
    const bend=i=>{const a=nor[Math.max(0,i-1)],b=nor[Math.min(n-1,i)],x=a[0]+b[0],z=a[1]+b[1],l=Math.hypot(x,z);return [x/l,z/l];};
    const L=at[n];
    const p=(u,y,d=0)=>{let i=0;while(i<n-1&&u>at[i+1]+1e-6)i++;const f=(u-at[i])/len[i],a=line[i],b=line[i+1];let N=nor[i];
      if(round){const k=Math.max(0,Math.min(1,f)),q=bend(i),r=bend(i+1);N=[q[0]+(r[0]-q[0])*k,q[1]+(r[1]-q[1])*k];}
      return [a[0]+(b[0]-a[0])*f+N[0]*d,y,a[1]+(b[1]-a[1])*f+N[1]*d];};
    const cuts=(u0,u1)=>[u0,...at.filter(v=>v>u0+.02&&v<u1-.02),u1];
    // the u nearest to a plan position given as x or z
    const find=(axis,v)=>{for(let i=0;i<n;i++){const a=line[i][axis],b=line[i+1][axis];if((v-a)*(v-b)<=1e-9&&a!==b)return at[i]+len[i]*(v-a)/(b-a);}throw new Error("cosco: not on the front "+v);};
    const F={L,p,cuts,line,at,x:v=>find(0,v),z:v=>find(1,v),
      poly:(w,m,q,d=0,shade)=>emit(w,m,q.map(([u,y,e=0])=>p(u,y,d+e)),q.map(([u,y])=>[u-start,y]),shade),
      quad(w,m,u0,u1,y0,y1,d=0,shade){const c=cuts(u0,u1);for(let i=0;i<c.length-1;i++)F.poly(w,m,[[c[i],y0],[c[i+1],y0],[c[i+1],y1],[c[i],y1]],d,shade);},
      // from depth d0 to d1 (outer); skip: f t u l r
      box(w,m,u0,u1,y0,y1,d0,d1,skip=""){
        const c=cuts(u0,u1),s=k=>!skip.includes(k);
        for(let i=0;i<c.length-1;i++){const a=c[i],b=c[i+1];
          if(s("f"))F.poly(w,m,[[a,y0],[b,y0],[b,y1],[a,y1]],d1);
          if(s("t"))F.poly(w,m,[[a,y1,d1],[b,y1,d1],[b,y1,d0],[a,y1,d0]]);
          if(s("u"))F.poly(w,m,[[a,y0,d0],[b,y0,d0],[b,y0,d1],[a,y0,d1]]);}
        if(s("l"))emit(w,m,[p(u0,y0,d0),p(u0,y0,d1),p(u0,y1,d1),p(u0,y1,d0)],[[u0+d0,y0],[u0+d1,y0],[u0+d1,y1],[u0+d0,y1]]);
        if(s("r"))emit(w,m,[p(u1,y0,d1),p(u1,y0,d0),p(u1,y1,d0),p(u1,y1,d1)],[[u1-d1,y0],[u1-d0,y0],[u1-d0,y1],[u1-d1,y1]]);
      },
      // half-round moulding: `top` is its upper edge, r its radius
      roll(w,m,u0,u1,top,r,d=0){const k=far?2:5,q=[];for(let i=0;i<=k;i++){const a=Math.PI*(i/k-.5);q.push([top-r+r*Math.sin(a),d+r*Math.cos(a)]);}
        const c=cuts(u0,u1);for(let i=0;i<c.length-1;i++)for(let j=0;j<k;j++)F.poly(w,m,[[c[i],...q[j]],[c[i+1],...q[j]],[c[i+1],...q[j+1]],[c[i],...q[j+1]]]);
        for(const [u,s] of [[u0,1],[u1,-1]]){const e=q.map(([y,o])=>[u,y,o]);F.poly(w,m,s>0?e:e.reverse());}},
      arc({a,b,spring,apex},n=far?6:14){const h=(b-a)/2,s=apex-spring,R=(h*h+s*s)/2/s,o=[];for(let i=0;i<=n;i++){const x=-h+2*h*i/n;o.push([a+h+x,spring+Math.sqrt(Math.max(0,R*R-x*x))-(R-s)]);}return o;},
      // A piece of wall with one arched opening, its jambs and soffit going `deep` back.
      arched(w,m,u0,u1,y0,y1,hole,deep=.6,inner=m,d=0){
        const {a,b,sill,spring}=hole,o=F.arc(hole);
        F.quad(w,m,u0,a,y0,y1,d);F.quad(w,m,b,u1,y0,y1,d);if(sill>y0+.01)F.quad(w,m,a,b,y0,sill,d);
        for(let i=0;i<o.length-1;i++){F.poly(w,m,[o[i],o[i+1],[o[i+1][0],y1],[o[i][0],y1]],d);
          F.poly(w,inner,[[o[i][0],o[i][1],d-deep],[o[i+1][0],o[i+1][1],d-deep],[o[i+1][0],o[i+1][1],d],[o[i][0],o[i][1],d]]);}
        emit(w,inner,[p(a,sill,d),p(a,sill,d-deep),p(a,spring,d-deep),p(a,spring,d)],[[a,sill],[a+deep,sill],[a+deep,spring],[a,spring]]);
        emit(w,inner,[p(b,sill,d-deep),p(b,sill,d),p(b,spring,d),p(b,spring,d-deep)],[[b-deep,sill],[b,sill],[b,spring],[b-deep,spring]]);
        if(sill>y0+.01)F.poly(w,inner,[[a,sill,d],[b,sill,d],[b,sill,d-deep],[a,sill,d-deep]]);
      },
      // fill of an arch from `from` up, at depth d
      lunette(w,m,hole,from,d){const o=F.arc(hole);F.poly(w,m,[[hole.a,from],[hole.b,from],...o.reverse()],d);},
      rod(w,m,q0,q1,t,d0,d1){const [u0,y0]=q0,[u1,y1]=q1,l=Math.hypot(u1-u0,y1-y0),a=-(y1-y0)/l*t/2,b=(u1-u0)/l*t/2,q=[[u0-a,y0-b],[u1-a,y1-b],[u1+a,y1+b],[u0+a,y0+b]];
        F.poly(w,m,q,d1);q.forEach((s,i)=>{const e=q[(i+1)%4];if(!far||i%2===0)F.poly(w,m,[[...s,d0],[...e,d0],[...e,d1],[...s,d1]]);});},
    };
    return F;
  }
  // ---- plan shapes; outline runs clockwise on the plan with north up (east, south, west, north)
  const dir=q=>q.reduce((s,a,i)=>{const b=q[(i+1)%q.length];return s+a[0]*b[1]-b[0]*a[1];},0);
  function flatTop(w,m,line,y,down=false){
    const c=line.map(([x,z])=>new T.Vector2(x,z)),tri=T.ShapeUtils.triangulateShape(c,[]),h=typeof y==="function"?y:()=>y;
    for(const f of tri){const q=f.map(i=>line[i]);if((dir(q)>0)!==down)q.reverse();emit(w,m,q.map(([x,z])=>[x,h(x,z),z]),q.map(([x,z])=>[x,z]));}
  }
  function prism(w,m,line,y0,y1,top=m){
    const ring=dir(line)>0?[...line].reverse():line;
    ring.forEach((a,i)=>{const b=ring[(i+1)%ring.length],u=Math.abs(b[0]-a[0])>Math.abs(b[1]-a[1])?0:1;emit(w,m,[[a[0],y0,a[1]],[b[0],y0,b[1]],[b[0],y1,b[1]],[a[0],y1,a[1]]],[[a[u],y0],[b[u],y0],[b[u],y1],[a[u],y1]]);});
    if(top)flatTop(w,top,line,y1);}
  const rect=(x0,x1,z0,z1)=>[[x0,z0],[x1,z0],[x1,z1],[x0,z1]];
  function block(w,m,x0,x1,y0,y1,z0,z1,skip=""){
    const f=(k,q,uv)=>skip.includes(k)||emit(w,m,q,uv);
    f("s",[[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]],[[x0,y0],[x1,y0],[x1,y1],[x0,y1]]);f("n",[[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]],[[x1,y0],[x0,y0],[x0,y1],[x1,y1]]);
    f("w",[[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]],[[z0,y0],[z1,y0],[z1,y1],[z0,y1]]);f("e",[[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]],[[z1,y0],[z0,y0],[z0,y1],[z1,y1]]);
    f("t",[[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]],[[x0,z1],[x1,z1],[x1,z0],[x0,z0]]);f("u",[[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]],[[x0,z0],[x1,z0],[x1,z1],[x0,z1]]);
  }
  // square bar between two points of space
  function bar(w,m,a,b,t,h=t){
    const D=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize(),S=new T.Vector3(-D.z,0,D.x);if(S.length()<.01)S.set(1,0,0);S.normalize();const U=new T.Vector3().crossVectors(S,D).normalize();
    if(U.y<0){U.negate();}
    const c=(q,i,j)=>[q[0]+S.x*i*t/2+U.x*j*h/2,q[1]+S.y*i*t/2+U.y*j*h/2,q[2]+S.z*i*t/2+U.z*j*h/2],r=[[-1,-1],[1,-1],[1,1],[-1,1]];
    const mid=[0,1,2].map(i=>(a[i]+b[i])/2);
    const put=q=>{const e=new T.Vector3(q[1][0]-q[0][0],q[1][1]-q[0][1],q[1][2]-q[0][2]),f=new T.Vector3(q[2][0]-q[0][0],q[2][1]-q[0][1],q[2][2]-q[0][2]),n=e.cross(f),o=[0,1,2].map(i=>q.reduce((s,v)=>s+v[i],0)/q.length-mid[i]);
      emit(w,m,n.x*o[0]+n.y*o[1]+n.z*o[2]<0?q.reverse():q);};
    r.forEach((s,i)=>{const e=r[(i+1)%4];put([c(a,...s),c(b,...s),c(b,...e),c(a,...e)]);});
    put(r.map(s=>c(a,...s)));put(r.map(s=>c(b,...s)));
  }
  // solids of revolution and other ready geometry, set on the ground of the place
  function set(where,geometry,material,x,y,z,{turn=0,scale=1,plain=false}={}){const m=new T.Mesh(geometry,material);m.position.set(x,plain?y:level(x,y,z),z);m.rotation.y=turn;Array.isArray(scale)?m.scale.set(...scale):m.scale.setScalar(scale);m.castShadow=m.receiveShadow=true;group(where).add(m);return m;}
  function many(where,geometry,material,places){if(!places.length)return;const m=new T.InstancedMesh(geometry,material,places.length),o=new T.Object3D();places.forEach(([x,y,z,turn=0,s=1,sy=s],i)=>{o.position.set(x,level(x,y,z),z);o.rotation.set(0,turn,0);o.scale.set(s,sy,s);o.updateMatrix();m.setMatrixAt(i,o.matrix);});m.castShadow=m.receiveShadow=true;group(where).add(m);return m;}
  const lathe=(q,n)=>new T.LatheGeometry(q.map(([r,y])=>new T.Vector2(r,y)),far?Math.max(6,Math.round(n/2)):n);
  return {T,hk,far,flat,root,group,std,emit,build,front,flatTop,prism,rect,block,bar,set,many,lathe,level,ground,street};
};
