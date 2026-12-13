// The three basins sit at separate elevations, with a narrow rill between the large ponds.
window.buildNanLianLandscape=k=>{
  const {T,plan,map,grounds,context,group,local,v,unit,m,material,mix,clamp,smooth,random,box,beam,skin,mesh,
    polygonGeometry,pointIn,distance,sign,inst,faceted,spotlight}=k;
  const {bounds,step,terrain}=plan.raster,[x0,z0,x1,z1]=bounds;
  const waterLevels={lotus:.03,blue:-1.00,millpool:.04};
  const sources=Object.entries(waterLevels).map(([name,y])=>({name,y,poly:plan[name]}));
  function rawHeight(x,z){
    const X=clamp((x-x0)/step,0,terrain[0].length-1.001),Z=clamp((z-z0)/step,0,terrain.length-1.001);
    const a=Math.floor(X),b=Math.floor(Z);
    return mix(mix(terrain[b][a],terrain[b][a+1],X-a),mix(terrain[b+1][a],terrain[b+1][a+1],X-a),Z-b)-plan.datum;
  }
  function height(x,z){
    if(pointIn(x,z,plan.lotusIsland))return .69;
    const base=clamp(rawHeight(x,z),-.38,6.25);
    for(const {y,poly} of sources){
      if(pointIn(x,z,poly))return y-.83;
      const d=distance(x,z,poly);
      if(d<5)return mix(y+.26,base,smooth(d,0,4.5));
    }
    return base;
  }
  const r=random(9264),shell=group("nan_lian_terrain",grounds);
  const turf=["#8b955c","#687f4c","#758853","#7e8957","#718253"].map(a=>new T.Color(a));
  const baseStep=map?3:1.60,cols=Math.ceil((x1-x0)/baseStep)+1,rows=Math.ceil((z1-z0)/baseStep)+1;
  const pos=[],uv=[],color=[],idx=[],inside=[];
  const terrainHeight=(x,z)=>height(x,z);
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
    const x=x0+i*baseStep,z=z0+j*baseStep,y=terrainHeight(x,z);
    const n=.5+.24*Math.sin(x*.14+z*.07)+.21*Math.sin(x*.048-z*.16)+.05*r();
    const c=turf[0].clone().lerp(turf[1],clamp(n,.05,.995));
    inside.push(pointIn(x,z,plan.boundary));
    c.multiplyScalar(.88+r()*.17-(y<-.5?.15:0));
    pos.push(x,y,z);uv.push(x*.31,z*.31);color.push(c.r,c.g,c.b);
  }
  for(let j=0;j<rows-1;j++)for(let i=0;i<cols-1;i++){
    const a=j*cols+i,b=a+cols;
    if(inside[a]&&inside[b]&&inside[a+1])idx.push(a,b,a+1);
    if(inside[b]&&inside[b+1]&&inside[a+1])idx.push(a+1,b,b+1);
  }
  const geo=new T.BufferGeometry();
  geo.setIndex(idx);
  for(const [name,data,size] of [["position",pos,3],["uv",uv,2],["color",color,3]])geo.setAttribute(name,new T.Float32BufferAttribute(data,size));
  geo.computeVertexNormals();mesh(shell,m.ground,geo,false);

  const retaining=group("nan_lian_retaining_edges",grounds);
  for(let i=0;i<plan.boundary.length;i++){
    const a=plan.boundary[i],b=plan.boundary[(i+1)%plan.boundary.length],wide=Math.hypot(a[0]-b[0],a[1]-b[1]);
    const n=Math.ceil(wide/2.15);
    for(let j=0;j<n;j++){
      const x=mix(a[0],b[0],j/n),z=mix(a[1],b[1],j/n),X=mix(a[0],b[0],(j+1)/n),Z=mix(a[1],b[1],(j+1)/n);
      const y=height(x,z),Y=height(X,Z);
      const outward=v(Z-z,0,x-X).normalize();
      skin(retaining,m.granite,[v(x,-1.86,z),v(X,-1.86,Z),v(X,Y-.035,Z),v(x,y-.035,z)],null,outward);
      beam(retaining,m.curb,v(x,y-.04,z),v(X,Y-.04,Z),.215,.275);
      if(map||x< -58&&z< -11&&z> -43||x>12&&x<38&&z< -27&&z> -51)continue;
      // The long timber screen has solid panels and a rhythm of stone-capped posts.
      const lower=1.63;
      const A=v(x,y+.19,z),B=v(X,Y+.19,Z);
      skin(retaining,m.timber,[A,B,B.clone().add(v(0,lower,0)),A.clone().add(v(0,lower,0))],null,outward);
      skin(retaining,m.timber,[A.clone().addScaledVector(outward,-.06),B.clone().addScaledVector(outward,-.06),
        B.clone().addScaledVector(outward,-.06).add(v(0,lower,0)),A.clone().addScaledVector(outward,-.06).add(v(0,lower,0))],null,outward.clone().negate());
      beam(retaining,m.timberDark,A.clone().add(v(0,lower,0)),B.clone().add(v(0,lower,0)),.143,.187);
      beam(retaining,m.timberDark,A.clone().add(v(0,.23,0)),B.clone().add(v(0,.23,0)),.102,.152);
      box(retaining,m.granite,x,y+.14,z,.26,.31,.28);
      box(retaining,m.timberDark,x,y+1.0,z,.17,1.67,.20);
      for(const off of [.28,.60,.85]){
        const px=mix(x,X,off),pz=mix(z,Z,off),py=mix(y,Y,off);
        box(retaining,m.timberLite,px,py+.95,pz,.065,1.39,.067);
      }
    }
  }

  const pool=group("nan_lian_pond_surfaces",grounds),rim=group("nan_lian_pool_masonry",grounds);
  const styled=[],stoneNodes=[];
  function ring(ring,Y,wide,variant){
    for(let j=0;j<ring.length;j++){
      const a=ring[j],b=ring[(j+1)%ring.length];
      const length=Math.hypot(b[0]-a[0],b[1]-a[1]),count=Math.ceil(length/(map?1.3:.49));
      for(let q=0;q<count;q++){
        const f=(q+.5)/count,x=mix(a[0],b[0],f),z=mix(a[1],b[1],f);
        const y=Y+.055+(r()-.5)*.09,w=length/count;
        const rot=-Math.atan2(b[1]-a[1],b[0]-a[0])+(r()-.5)*.16;
        box(rim,q%3===0?m.stoneDark:m.granite,x,y,z,w*.99,.22+r()*.12,wide*(.87+r()*.32),rot);
        if(!map&&variant&&r()<.25)stoneNodes.push([x,z,Y-.02,.18+r()*.44,.11+r()*.37,.17+r()*.55]);
      }
    }
  }
  for(const {name,y,poly} of sources){
    const islands=name==="lotus"?[plan.lotusIsland]:[];
    const meshGeometry=polygonGeometry(poly,0,islands);
    const bottom=mesh(pool,m.waterShallow,polygonGeometry(poly,y-.37,islands),false);
    bottom.name=`nan_lian_${name}_pond_bed`;
    const plain=mesh(pool,m.water,polygonGeometry(poly,y,islands),false);
    plain.name=`nan_lian_${name}_water`;
    if(!map&&name!=="millpool"){
      const mirror=window.taiOReflectiveWater(T,pool,y,0,0,{
        surfaceGeometry:meshGeometry,center:[0,0],shoreline:false,reflectionStrength:1.85,rippleStrength:.52,
        bodyTint:name==="lotus"?"#b2dcc3":"#b2d7bf",resolution:[768,510]
      });
      mirror.surface.name=`nan_lian_${name}_reflection`;
      mirror.surface.visible=false;
      styled.push({name,plain,mirror});
    }
    ring(poly,y+.1,name==="millpool"?.31:.48,true);
  }
  ring(plan.lotusIsland,.59,.68,false);
  mesh(rim,material("#738457",.94,{map:m.gravel.map}),polygonGeometry(plan.lotusIsland,.70),false);
  for(const [x,z,y,a,b,c] of stoneNodes)
    inst(rim,(b>.26)?m.rockGrey:m.stoneDark,faceted,v(x,y+b*.42,z),v(a,b,c),r()*Math.PI);
  
  const rill=group("nan_lian_pine_stream",grounds);
  const steps=50,stream=new T.CatmullRomCurve3(plan.stream.map(([x,z],i)=>v(x,mix(.07,-.97,i/(plan.stream.length-1)),z)));
  for(let i=1;i<=steps;i++){
    const t=i/steps,a=stream.getPoint((i-1)/steps),b=stream.getPoint(t);
    const n=stream.getTangent(t).cross(v(0,-1,0)).normalize();
    const w=.87+.25*Math.sin(i*.39);
    for(const s of [-1,1]){
      const A=a.clone().addScaledVector(n,s*w),B=b.clone().addScaledVector(n,s*w);
      beam(rill,m.rockGrey,A,B,.34,.44);
    }
    skin(rill,m.water,[a.clone().addScaledVector(n,w),a.clone().addScaledVector(n,-w),b.clone().addScaledVector(n,-w),b.clone().addScaledVector(n,w)],null,unit);
  }

  function groundMeshHeight(x,z){
    const X=clamp((x-x0)/baseStep,0,cols-1.001),Z=clamp((z-z0)/baseStep,0,rows-1.001);
    const i=Math.floor(X),j=Math.floor(Z),a=X-i,b=Z-j,index=j*cols+i;
    const y=pos[index*3+1],east=pos[index*3+4],south=pos[(index+cols)*3+1],corner=pos[(index+cols)*3+4];
    if(a+b<1)return y+a*(east-y)+b*(south-y);
    return corner+(1-a)*(south-corner)+(1-b)*(east-corner);
  }
  const paths=group("nan_lian_paved_paths",grounds),pathLines=[];
  function pave(user,w,{at,rails=false,lighting=false,paint=m.path}={}){
    const n=Math.ceil(user.slice(1).reduce((s,b,i)=>s+Math.hypot(b[0]-user[i][0],b[1]-user[i][1]),0)/(map?1.96:.70));
    const curve=new T.CatmullRomCurve3(user.map(([x,z])=>v(x,0,z)));
    const line=[];
    for(let j=0;j<=n;j++){
      const t=j/n,p=curve.getPointAt(t),dir=curve.getTangentAt(t),N=v(dir.z,0,-dir.x).normalize();
      const point=a=>{
        const x=p.x+N.x*a,z=p.z+N.z*a;
        const ground=Math.max(groundMeshHeight(x,z),height(x,z));
        return v(x,(at?at(x,z,t):ground)+.089,z);
      };
      line.push({center:[p.x,p.z],L:point(-w/2),R:point(w/2),Q:point(-w/4),P:point(w/4),M:point(0)});
    }
    for(let j=1;j<=n;j++){
      const a=line[j-1],b=line[j];
      for(const [s,S,l,h] of [["L","Q",0,.25],["Q","M",.25,.5],["M","P",.5,.75],["P","R",.75,1]]){
        skin(paths,paint,[a[s],a[S],b[S],b[s]],[[l*w*.9,j*.77],[h*w*.9,j*.77],[h*w*.9,(j+1)*.77],[l*w*.9,(j+1)*.77]],unit);
      }
      for(const side of ["L","R"]){
        const a0=a[side],b0=b[side],a1=a0.clone().add(v(0,-.19,0)),b1=b0.clone().add(v(0,-.19,0));
        skin(paths,m.curb,[a0,b0,b1,a1],null,v(b0.z-a0.z,0,a0.x-b0.x).multiplyScalar(side==="R"?1:-1));
        if(j%2===1||!map)beam(paths,m.curb,a[side].clone().add(v(0,.026,0)),b[side].clone().add(v(0,.026,0)),.085,.105);
        if(rails&&!map){
          for(const dy of [.45,.92])beam(paths,m.timber,a[side].clone().add(v(0,dy,0)),b[side].clone().add(v(0,dy,0)),.084,.105);
          if(j%2===1)box(paths,m.timberDark,b[side].x,b[side].y+.49,b[side].z,.11,.98,.11);
        }
      }
      if(!map&&lighting&&j%14===1){
        const p=b.R;
        box(paths,m.timberDark,p.x,p.y+.24,p.z,.25,.49,.25);
        box(paths,m.lantern,p.x,p.y+.49,p.z,.16,.106,.163);
        box(paths,m.copper,p.x,p.y+.56,p.z,.24,.045,.24);
      }
    }
    pathLines.push({poly:line.map(d=>d.center),radius:w/2});
  }
  for(const w of plan.walk)pave(w,3.37,{lighting:true});
  pave([[-68.7,-24.4],[-59.6,-25.7],[-52.2,-26.6],[-47.5,-28.1],[-45.0,-36.6],[-42.0,-46.2],[-34.8,-44.1],[-34.0,-37.1],[-25.3,-30]],3.70);
  pave([[-47.5,-28.1],[-44.2,-22.4],[-39.6,-15.1],[-36.0,-5.67],[-36.8,2.98]],3.23,{lighting:true});
  pave([[14,-1],[20,-9.6],[18.5,-18.8],[17.5,-25.1],[21.2,-33.4]],3.3);
  pave([[56,86.7],[48,84.2],[43,81.3],[38.2,77.8]],3.2);
  pave([[76.3,84],[67.8,78],[61.2,72.7],[67.7,68.1],[77.2,67.9],[87.9,73.0]],2.45,{rails:true,lighting:true});
  pave([[122,72],[124.3,66.0],[123.8,61.1],[123.8,54.5],[124.2,49.0],[130,40]],2.60,{at:(x,z,t)=>mix(height(x,z),.3,Math.sin(Math.PI*t)**3)});
  pave([[144,30.6],[148.7,28.9],[149.1,24.6],[158.5,22.7]],2.53);
  pave([[-33.0,26],[-27.1,34.7],[-20,42.7],[-16.5,50.3],[-18.8,58.5],[-15.9,66.0],[-8.4,70.0]],2.12,{lighting:true});
  pave([[18.3,54.4],[27.1,47.7],[36.4,42.2],[41.2,43.8],[45.8,40.3],[50.4,35.8],[55.1,34.5],[64.5,37.3]],2.3);
  
  function plaza(cx,cz,w,d,rot,Y,paint){
    const p=local("nan_lian_plaza",paths,cx,Y,cz,rot);
    box(p,m.granite,0,-.22,0,w+.22,.50,d+.24);
    mesh(p,paint,polygonGeometry([[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]],.038,[],.72),false);
    return p;
  }
  const terrace=plaza(10.6,-10.2,19.8,10.6,-.50,1.81,m.pale);
  const sundial=group("nan_lian_lotus_terrace_sundial",terrace);
  const turn=(p,s,y,z)=>inst(p,m.pale,new T.CylinderGeometry(s,s,.23,16),v(0,y,z),v(1,1,1));
  turn(sundial,1.44,.22,.48);turn(sundial,1.17,.44,.48);
  box(sundial,m.granite,0,.69,.48,.58,.40,.60);
  box(sundial,m.copper,0,1.03,.48,.33,.46,.34);
  box(sundial,m.lantern,0,1.29,.48,.32,.17,.32);
  box(sundial,m.copper,0,1.40,.48,.52,.075,.53);
  for(const s of [-1,1]){
    box(terrace,m.pale,s*7.98,.14,3.91,3.46,.22,1.02);
    box(terrace,m.granite,s*8.7,.54,4.23,.78,.76,1.11);
  }
  const road=group("nan_lian_fung_tak_road",context);
  if(!map){
    const c=material("#8a8a7f",.94,{map:m.granite.map,vertexColors:true,transparent:true,alphaTest:.025});
    const curb=material("#b3a891",.95,{vertexColors:true,transparent:true,alphaTest:.025});
    const course=[[-78,-103],[-42,-83],[-13,-66],[19,-48],[47,-31],[74,-18],[119,-14],[160,-13],[180,-7],[196,12]];
    function strip(points,w,paint,level){
      const curve=new T.CatmullRomCurve3(points.map(([x,z])=>v(x,level(x,z),z)));
      const N=88,p=[],uv=[],rgb=[],idx=[],color=new T.Color("#fff9ec");
      for(let i=0;i<=N;i++){
        const t=i/N,a=curve.getPointAt(t),n=curve.getTangentAt(t).cross(unit).normalize();
        const taper=smooth(Math.min(i,N-i),0,14);
        for(const s of [-1,1]){
          const q=a.clone().addScaledVector(n,s*w*.5*mix(.62,1,taper));
          p.push(q.x,q.y,q.z);uv.push(q.x*.118,q.z*.118);rgb.push(color.r,color.g,color.b,taper);
        }
        if(i){
          const a=(i-1)*2,b=i*2;
          idx.push(a,a+1,b,b,a+1,b+1);
        }
        if(i%2===0&&i>12&&i<N-12&&paint===c){
          const b=curve.getPointAt((i-1)/N);
          beam(road,m.pale,b.add(v(0,.019,0)),a.add(v(0,.019,0)),.013,.10);
        }
      }
      const g=new T.BufferGeometry();
      g.setIndex(idx);
      for(const [key,data,n] of [["position",p,3],["uv",uv,2],["color",rgb,4]])g.setAttribute(key,new T.Float32BufferAttribute(data,n));
      g.computeVertexNormals();mesh(road,paint,g,false);
    }
    strip(course,12.9,c,(x,z)=>rawHeight(x,z)+.04);
    strip([[-79,-95],[-43,-76],[-16,-61],[12,-42],[41,-26],[70,-12],[127,-7],[158,-7],[177,-1]],2.7,curb,(x,z)=>rawHeight(x,z)+.045);
  }
  const pavilionX=-6.59,pavilionZ=22.32;
  const reserved=[
    {x:pavilionX,z:pavilionZ,r:4.15},{x:154,z:30,r:7},{x:121,z:55.8,r:6},{x:10.6,z:-10.2,r:10},{x:28,z:-42,r:16}
  ];
  const outline=Object.values(plan.roofRefs);
  function lawnFree(x,z,margin=0){
    if(!pointIn(x,z,plan.boundary)||distance(x,z,plan.boundary)<.55)return false;
    if(sources.some(({poly})=>pointIn(x,z,poly)||distance(x,z,poly)<margin))return false;
    if(distance(x,z,plan.stream,false)<1.6+margin)return false;
    if(reserved.some(a=>Math.hypot(x-a.x,z-a.z)<a.r+margin))return false;
    if(outline.some(a=>pointIn(x,z,a)||distance(x,z,a)<margin))return false;
    return !pathLines.some(a=>distance(x,z,a.poly,false)<a.radius+margin);
  }
  function setPreviewView(view){
    for(const {plain,mirror,name} of styled){
      const use=name==="lotus"?["lotus","pavilion","zi","waterfall","night"].includes(view):view==="tea";
      plain.visible=!use;mirror.surface.visible=use;
      mirror.setLevel(waterLevels[name],view==="night");
    }
  }
  return {height,rawHeight,waterLevels,lawnFree,setPreviewView,pave,plaza};
};
