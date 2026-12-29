// Roads that go down below the street into an underpass. The floor of an area has no depth and is drawn before everything else, so a
// hole in it is made with the same mark in the stencil that keeps its layers apart: an unseen lid over the ramp sets the mark, the
// floor leaves those dots out, and the ramp is drawn only where the lid was seen.
//   HK_STREET_SUNK.<id> = [{rows:[[x of one wall, z, x of the other, z, depth], ...] from the top down to the portal,
//     wall: height of the central wall, lanes: lanes on each side of it, deep: length of tunnel seen behind the portal}]
window.buildSunkRoads=function(ramps,order){
  const T=window.THREE,root=new T.Group(),lid=[],pos=[],col=[],mix=(a,b,t)=>a+(b-a)*t;
  const rnd=(x,y)=>{const v=Math.sin(x*12.9898+y*78.233)*43758.5453;return v-Math.floor(v);};
  const quad=(q,c,shade=1)=>{const p=q.map((v,i)=>{const k=shade*(.95+.09*rnd(v[0]*3.1+i,v[2]*1.7+v[1]));return c.map(w=>Math.pow(w/255,2.2)*k);});for(const i of [0,1,2,0,2,3]){pos.push(...q[i]);col.push(...p[i]);}};
  const ROAD=[92,90,86],WALL=[166,164,156],TILE=[190,188,178],WHITE=[214,212,204],DARK=[14,14,14];
  for(const {rows,lanes=2,wall=1.05,deep=16} of ramps){
    // Every two metres a row of its own: a, b the feet of the outer walls, y the depth, s metres down the ramp.
    const steps=[];let s=0;rows.forEach((r,i)=>{if(!i)return steps.push({a:[r[0],r[1]],b:[r[2],r[3]],y:-r[4],s});const p=rows[i-1],l=Math.hypot((r[0]+r[2]-p[0]-p[2])/2,(r[1]+r[3]-p[1]-p[3])/2),n=Math.max(1,Math.round(l/2));
      for(let k=1;k<=n;k++){const t=k/n,v=r.map((w,j)=>mix(p[j],w,t));steps.push({a:[v[0],v[1]],b:[v[2],v[3]],y:-v[4],s:s+l*t});}s+=l;});
    const at=(o,t,y)=>[mix(o.a[0],o.b[0],t),y,mix(o.a[1],o.b[1],t)];
    for(let i=1;i<steps.length;i++){const p=steps[i-1],q=steps[i],w=Math.hypot(p.a[0]-p.b[0],p.a[1]-p.b[1]),dark=o=>mix(1,.72,Math.min(1,-o.y/6));
      for(const v of [[p,0],[q,0],[q,1],[p,0],[q,1],[p,1]])lid.push(...at(v[0],v[1],0));
      for(let k=0;k<4;k++)quad([at(p,k/4,p.y),at(q,k/4,q.y),at(q,(k+1)/4,q.y),at(p,(k+1)/4,p.y)],ROAD,dark(q));
      // Concrete below, pale panels above; a dark line along the foot.
      for(const t of [0,1]){quad([at(p,t,p.y),at(q,t,q.y),at(q,t,mix(q.y,0,.45)),at(p,t,mix(p.y,0,.45))],WALL,.78*dark(q));quad([at(p,t,mix(p.y,0,.45)),at(q,t,mix(q.y,0,.45)),at(q,t,0),at(p,t,0)],TILE,.9);}
      const half=.28/w,top=o=>Math.min(0,o.y+wall);
      for(const t of [.5-half,.5+half])quad([at(p,t,p.y),at(q,t,q.y),at(q,t,top(q)),at(p,t,top(p))],WALL,dark(q));quad([at(p,.5-half,top(p)),at(q,.5-half,top(q)),at(q,.5+half,top(q)),at(p,.5+half,top(p))],TILE);
      for(let n=0;n<2;n++){const line=(t,wide)=>{const h=wide/2/w;quad([at(p,t-h,p.y+.02),at(q,t-h,q.y+.02),at(q,t+h,q.y+.02),at(p,t+h,p.y+.02)],WHITE,dark(q));};
        line(n?1-.35/w:.35/w,.12);line(.5+(n?1:-1)*.62/w,.12);if(i%3===1)for(let k=1;k<lanes;k++)line(n/2+k/lanes/2,.12);}
    }
    // The portal: a lintel and two dark mouths, the road running a little way in.
    const e=steps.at(-1),f=steps.at(-2),l=Math.hypot(e.a[0]-f.a[0],e.a[1]-f.a[1])||1,d=[(e.a[0]-f.a[0])/l*deep,(e.a[1]-f.a[1])/l*deep],far={a:[e.a[0]+d[0],e.a[1]+d[1]],b:[e.b[0]+d[0],e.b[1]+d[1]],y:e.y},high=Math.min(-.35,e.y+5.1);
    quad([at(e,0,high),at(e,1,high),at(e,1,0),at(e,0,0)],TILE,.85);quad([at(e,.475,e.y),at(e,.525,e.y),at(e,.525,high),at(e,.475,high)],WALL,.6);
    for(const [m,n] of [[0,.475],[.525,1]]){quad([at(e,m,e.y),at(far,m,e.y),at(far,n,e.y),at(e,n,e.y)],ROAD,.28);for(const t of [m,n])quad([at(e,t,e.y),at(far,t,e.y),at(far,t,high),at(e,t,high)],WALL,.22);quad([at(e,m,high),at(far,m,high),at(far,n,high),at(e,n,high)],WALL,.12);quad([at(far,m,e.y),at(far,n,e.y),at(far,n,high),at(far,m,high)],DARK);}
  }
  const make=(points,m,name,at)=>{const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(points,3));if(name==="street-ramp")g.setAttribute("color",new T.Float32BufferAttribute(col,3));g.computeVertexNormals();const o=new T.Mesh(g,m);o.name=name;o.renderOrder=at;root.add(o);return o;};
  make(lid,new T.MeshBasicMaterial({colorWrite:false,depthWrite:false,side:T.DoubleSide,stencilWrite:true,stencilRef:192,stencilWriteMask:192,stencilFunc:T.AlwaysStencilFunc,stencilZPass:T.ReplaceStencilOp}),"street-lid",order);
  make(pos,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,stencilWrite:true,stencilRef:64,stencilFuncMask:64,stencilWriteMask:0,stencilFunc:T.EqualStencilFunc}),"street-ramp",order+.05).receiveShadow=true;
  return root;
};
