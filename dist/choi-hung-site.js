// Choi Hung's rounded estate boundary, internal circulation and neighbourhood ground.
window.buildChoiHungSite=({
  T,map,site,context,planting,lamps,shops,stats,plan,group,m,mat,tex,frame,box,cyl,ball,v,instance,leaf,shape,rect,slab,
  face,beam,line,label,point,random,fence,tau,cylinder
})=>{
  const street=group("choi_hung_estate_roads",site),lanes=group("choi_hung_ground_lanes",site);
  const schools=group("choi_hung_schools",site),streetFixtures=group("choi_hung_street_fixtures",site);
  const market=group("choi_hung_wet_market",shops),stores=group("choi_hung_ground_shops",shops);
  const through=group("choi_hung_main_portal",streetFixtures),parking=plan.find(b=>b.kind==="parking");
  const rnd=random(249105);
  const turf=mat("#849069",.95,{map:m.grass.map,bumpMap:m.grass.bumpMap,bumpScale:.029});
  const gravel=mat("#b7ad9b",.97,{map:m.grey.map,bumpMap:m.grey.bumpMap,bumpScale:.041});
  const ceramic=tex(256,256,(g,w,h)=>{
    const r=random(2015),paints=["#9c9080","#aa9b86","#a49784","#c0b39b","#958777","#ab9d8b"];
    g.fillStyle="#6e645a";g.fillRect(0,0,w,h);
    for(let y=0;y<12;y++)for(let x=0;x<12;x++){
      g.fillStyle=paints[Math.floor(r()*paints.length)];g.fillRect(x*w/12+1.1,y*h/12+1.1,w/12-2.3,h/12-2.3);
    }
    for(let j=0;j<5000;j++){
      g.fillStyle=j%2?"#e8d7b53b":"#493b3531";g.fillRect(r()*w,r()*h,.6+r()*1.7,1.3+r()*1.9);
    }
  });
  const marketTile=mat("#f0e4d2",.89,{map:ceramic,bumpMap:ceramic,bumpScale:.018});
  const stallTile=mat("#f6f1e8",.81);
  const goods=mat("#a47953",.88,{map:m.white.map});
  const hedgeLeaf=tex(128,128,(g,w,h)=>{
    const r=random(2241);
    for(let i=0;i<124;i++){
      const a=r()*tau,d=r()**.61*.49;
      const x=w*(.5+Math.cos(a)*d),y=h*(.5+Math.sin(a)*d*.85);
      const n=2+r()*9.0,dark=71+Math.floor(77*r());
      g.fillStyle=`rgb(${dark*.69},${dark},${dark*.48})`;
      g.beginPath();g.ellipse(x,y,n,n*(.29+r()*.27),a+r()*.52,0,tau);g.fill();
      g.strokeStyle="#c2b37740";g.lineWidth=.39;
      g.beginPath();g.moveTo(x-Math.cos(a)*n*.6,y-Math.sin(a)*n*.6);
      g.lineTo(x+Math.cos(a)*n*.8,y+Math.sin(a)*n*.8);g.stroke();
    }
  },false);
  const leafCard=new T.PlaneGeometry(1,1);
  const canopyLeaf=mat("#9caa76",.94,{map:hedgeLeaf,alphaTest:.42,side:T.DoubleSide});
  const paleCanopyLeaf=canopyLeaf.clone();paleCanopyLeaf.color.set("#bcc291");
  const shadowCanopyLeaf=canopyLeaf.clone();shadowCanopyLeaf.color.set("#7c8c6d");
  const leafColors=[shadowCanopyLeaf,canopyLeaf,paleCanopyLeaf];
  const shopWhite=mat("#e1dac7",.88,{map:m.white.map,bumpMap:m.white.bumpMap,bumpScale:.019});
  const shutter=mat("#88877c",.83,{metalness:.19});
  const baskets=["#98775b","#b46b4e","#696748","#7e8b61","#8b4341"].map(c=>mat(c,.93));
  const produceGeo=new T.IcosahedronGeometry(1,0);
  const produce=["#688447","#416849","#aeb173","#a64431","#d69340","#6e5362","#685b92","#d0b981"].map(c=>mat(c,.84));
  const rgba=(x,z)=>v(x,0,z);
  const outline=[
    [-117,-160],[-116,-185],[-108,-225],[-100,-255],[-88,-276],[-74,-291],[-53,-305],[-25,-303],[28,-304],
    [44,-300],[50,-286],[63,-248],[78,-213],[95,-174],[108,-141],[121,-107],[127,-74],[127,-38],[122,-2],
    [112,37],[110,73],[104,103],[90,127],[70,155],[42,174],[14,181],[-14,184],[-37,179],[-48,170],[-62,151],
    [-72,131],[-86,95],[-99,55],[-108,21],[-115,-6],[-121,-42],[-121,-72],[-118,-112]
  ];
  const grade=[[-307,1.82],[-275,1.63],[-241,1.28],[-194,.78],[-152,.37],[-97,.085],[-50,.023],
    [-15,.15],[18,.26],[43,.21],[81,.04],[130,.07],[180,.22]];
  function level(z){
    for(let i=1;i<grade.length;i++){
      const [a,b]=grade[i-1],[c,d]=grade[i];
      if(z<=c)return T.MathUtils.lerp(b,d,T.MathUtils.clamp((z-a)/(c-a),0,1));
    }
    return grade.at(-1)[1];
  }
  function elevated(p,m,poly,holes=[],rise=0,evalAt=level){
    const loops=[poly,...holes],pts=loops.map(o=>o.map(([x,z])=>new T.Vector2(x,-z))),coords=loops.flat();
    for(const tri of T.ShapeUtils.triangulateShape(pts[0],pts.slice(1))){
      const a=tri.map(i=>v(coords[i][0],evalAt(coords[i][1])+rise,coords[i][1]));
      if(a[1].clone().sub(a[0]).cross(a[2].clone().sub(a[0])).y<0)a.reverse();
      face(p,m,a,a.map(t=>[t.x*.44,t.z*.44]));
    }
  }
  const split=grade.map(a=>a[0]);
  function clip(poly,z,keepAbove){
    const out=[];
    for(let i=0;i<poly.length;i++){
      const a=poly[i],b=poly[(i+1)%poly.length],inA=keepAbove?a[1]>=z:a[1]<=z,inB=keepAbove?b[1]>=z:b[1]<=z;
      if(inA)out.push(a);
      if(inA!==inB)out.push([T.MathUtils.lerp(a[0],b[0],(z-a[1])/(b[1]-a[1])),z]);
    }
    return out;
  }
  const parkingCut=rect(10.32,57.35,40.33,125.64);
  if(map){
    shape(site,turf,outline,-.085,{repeat:.17});
  }else{
    const rings=split.toSpliced(0,0,-311).concat(190);
    for(let i=1;i<rings.length;i++){
      const a=rings[i-1],b=rings[i],patch=clip(clip(outline,a,true),b,false);
      if(patch.length<3)continue;
      if(i>=9&&i<=13){
        const left=clip(clip(patch.map(([x,z])=>[z,x]),parkingCut[0][0],false),-190,true).map(([z,x])=>[x,z]);
        const right=clip(patch.map(([x,z])=>[z,x]),parkingCut[1][0],true).map(([z,x])=>[x,z]);
        const inner=clip(clip(patch.map(([x,z])=>[z,x]),parkingCut[0][0],true),parkingCut[1][0],false).map(([z,x])=>[x,z]);
        if(left.length>=3)elevated(site,gravel,left);
        if(right.length>=3)elevated(site,gravel,right);
        for(const face of [clip(inner,parkingCut[0][1],false),clip(inner,parkingCut[2][1],true)]){
          if(face.length>=3)elevated(site,gravel,face);
        }
      }else elevated(site,gravel,patch);
    }
    for(let k=0;k<outline.length;k++){
      const [x,z]=outline[k],[X,Z]=outline[(k+1)%outline.length],a=level(z),b=level(Z);
      face(site,m.grey,[v(x,-.38,z),v(x,a,z),v(X,b,Z),v(X,-.38,Z)]);
    }
  }

  const roads=[
    {p:[[-131,-20],[-105,-20],[-76,-20],[-41,-19.5],[-22,-19.5],[-7,-20.5]],width:6.3},
    {p:[[-129,-9.4],[-102,-8.1],[-81,-8.27],[-49,-8.31],[-29,-8.3],[-10,-8.4],[-3,-10.3]],width:5.5},
    {p:[[11.3,-38.5],[9.0,-47.8],[14,-56.9],[25,-57.4],[58.1,-56.43],[83.56,-57.74],[115.5,-56.18],[126,-54.66]],width:6.10},
    {p:[[8.0,-5.55],[8.4,7.7],[7.86,23.9],[10.3,30.36],[17,33.08],[45,32.46],[61.3,33.9],[64,41.1],[64.77,73.7],[64.82,111.3],
      [64.48,122.6],[58.41,131.73],[45.7,133.62],[7.4,133.93],[-25.7,134.2],[-36.94,129.7],[-41.65,121.07],[-41.65,102.2],
      [-42.01,72.75],[-42.56,42.36],[-39.25,35.9],[-31.13,32.02],[-22.86,24.57]],width:6.25},
    {p:[[-72.26,-20.0],[-73.63,-25],[-73.98,-43.1],[-74.11,-68.13],[-74.44,-98.6],[-70.12,-112.02],[-59.97,-117.82],
      [-27.7,-117.63],[13.0,-118.13],[44.1,-118.4],[69.32,-118.8],[80.2,-114.43],[84.2,-103.47],[84.9,-71.6],[91,-61.42],[102.3,-57.8]],width:5.8},
    {p:[[-75.51,-146.0],[-71.58,-153.45],[-70.85,-170.08],[-71.15,-193.39],[-71.37,-231.25],[-65.5,-247.61],
      [-52.9,-253.78],[-27.6,-254.07],[11.1,-255.07],[28.37,-253.06],[33.45,-244.0],[33.8,-220.74],[33.9,-195.6],[35.05,-168.6],[36.1,-145.34]],width:6.1}
  ];
  function ribbon(p,pts,w,material,yOffset,gradeFn=level){
    const path=new T.CatmullRomCurve3(pts.map(([x,z])=>rgba(x,z)),false,"centripetal");
    const n=Math.ceil(path.getLength()/2.15);
    for(let i=0;i<n;i++){
      const a=path.getPoint(i/n),b=path.getPoint((i+1)/n),d=path.getTangent(i/n),e=path.getTangent((i+1)/n);
      const va=a.clone().add(v(-w*.50*d.z,0,w*.50*d.x)),vb=a.clone().add(v(w*.50*d.z,0,-w*.50*d.x));
      const vc=b.clone().add(v(w*.50*e.z,0,-w*.50*e.x)),vd=b.clone().add(v(-w*.50*e.z,0,w*.50*e.x));
      for(const p of [va,vb,vc,vd])p.y=yOffset+gradeFn(p.z);
      face(p,material,[va,vb,vc,vd],[[va.x*.42,va.z*.42],[vb.x*.42,vb.z*.42],[vc.x*.42,vc.z*.42],[vd.x*.42,vd.z*.42]],true);
    }
    return path;
  }
  function pathStrip(p,t,m,w,shift,yOffset,full=false,gradeFn=level){
    const n=Math.round(t.getLength()/2.60);
    for(let i=1;i<n-1;i++){
      if((gradeFn!==level&&(i<5||i>n-6))||(!full&&i%2===0))continue;
      const a=t.getPoint(i/n),b=t.getPoint((i+.91)/n),d=t.getTangent(i/n);
      for(const k of [a,b]){k.x+=d.z*shift;k.z-=d.x*shift;k.y=gradeFn(k.z)+yOffset;}
      beam(p,m,a,b,.016,w);
    }
  }
  function soften(p,path,w,base,y,order){
    const pos=[],uv=[],color=[],N=126,strip=[[-.5,0],[-.407,1],[0,1],[.407,1],[.5,0]];
    function vertex(i,j){
      const a=path.getPoint(i/N),d=path.getTangent(i/N),[s,alpha]=strip[j];
      const x=a.x+d.z*s*w,z=a.z-d.x*s*w;
      const fade=Math.min(1,i/13,(N-i)/13);
      pos.push(x,y,z);uv.push(x*.47,z*.47);color.push(1,1,1,fade*alpha);
    }
    for(let i=0;i<N;i++)for(let j=0;j<strip.length-1;j++){
      vertex(i,j);vertex(i+1,j);vertex(i+1,j+1);
      vertex(i,j);vertex(i+1,j+1);vertex(i,j+1);
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    g.setAttribute("color",new T.Float32BufferAttribute(color,4));g.computeVertexNormals();
    const material=base.clone();material.vertexColors=true;material.transparent=true;material.depthWrite=false;material.side=T.DoubleSide;
    const batch=new T.Mesh(g,material);batch.name="studio_only_road_extension";batch.renderOrder=order;batch.receiveShadow=true;p.add(batch);
  }
  if(!map){
    for(const o of roads){
      ribbon(lanes,o.p,o.width+3.46,m.walk,.027);
      const t=ribbon(street,o.p,o.width,m.tarmac,.049);
      pathStrip(street,t,m.safety,.061,o.width*.5-.29,.084,true);
      pathStrip(street,t,m.whiteLine,.071,0,.076);
    }
    const around=Array.from({length:65},(_,i)=>[5.72+11.65*Math.cos(tau*i/64),-19.2+11.65*Math.sin(tau*i/64)]);
    ribbon(street,around,6.68,m.tarmac,.054);
    const disk=Array.from({length:54},(_,i)=>[5.72+8.67*Math.cos(tau*i/54),-19.2+8.67*Math.sin(tau*i/54)]);
    elevated(lanes,turf,disk,[],.078);
    for(let i=0;i<disk.length;i++){
      const [x,z]=disk[i],[X,Z]=disk[(i+1)%disk.length];
      beam(lanes,m.warmed,v(x,level(z)+.102,z),v(X,level(Z)+.102,Z),.237,.226);
    }
    for(const [x,z,w,d] of [[-91,-10.4,15.2,4.91],[-74,-46.47,6.12,13.8],[6.27,-4.61,7.3,3.1],[63.65,49.61,6.63,3.41],
      [63.4,117.05,6.91,3.19],[-70.82,-155.8,6.8,3.0]]){
      for(let j=-4;j<=4;j++)box(street,m.whiteLine,x+j*w/9,level(z)+.077,z,w/9*.57,.021,d);
    }
    for(const z of [-10.1,-82,-150,-220,-276]){
      for(const x of [15,40,75]){
        const busy=plan.some(b=>b.outline.some(([a,c])=>Math.hypot(a-x,c-z)<4.4));
        if(!busy){
          box(lanes,m.walk,x,level(z)+.052,z,1.3,.081,1.5);
        }
      }
    }
    const arterial=[
      {p:[[-128,-294],[-138,-252],[-141,-201],[-145,-154],[-145,-110],[-140,-67],[-134,-25],[-123,20],[-107,66],[-94,112],[-70,154],
        [-50,190],[-31,201],[0,202],[38,192],[78,174],[128,137]],w:15.65},
      {p:[[56,-318],[75,-277],[100,-224],[123,-176],[143,-126],[151,-79],[151,-33],[143,19],[137,66],[130,102],[127,130]],w:18.42}
    ];
    for(const a of arterial){
      const t=new T.CatmullRomCurve3(a.p.map(([x,z])=>rgba(x,z)),false,"centripetal");
      soften(context,t,a.w+6.4,m.grey,-.22,1);
      soften(context,t,a.w,m.tarmac,-.175,2);
      for(const x of [-5.4,0,5.4])pathStrip(context,t,m.whiteLine,.115,x,-.141,false,()=>0);
      pathStrip(context,t,m.safety,.18,a.w/2-.51,-.136,true,()=>0);
      pathStrip(context,t,m.safety,.18,.43-a.w/2,-.136,true,()=>0);
    }
    const pathPockets=[
      [[-94,32],[-88,33],[-83,34],[-80,42],[-84,49],[-91,55],[-95,62],[-88,68],[-81,72],[-78,81],[-79,90],[-73,100]],
      [[-97,72],[-93,78],[-88,85],[-82,88],[-75,91],[-73,102],[-71,113]]
    ];
    for(const a of pathPockets)ribbon(lanes,a,2.3,m.walk,.111);
    const plantingEdges=[
      [[-99.9,35],[-97,29],[-81,28],[-74,36],[-76,48],[-85,56],[-91,58],[-100,52]],
      [[-93,58],[-86,57],[-75,65],[-73,76],[-75,83],[-80,83],[-87,77],[-94,69]],
      [[-84,-10],[-56,-10],[-22,-11],[-12,-10],[-20,-6],[-67,-5.4],[-82,-4.78]],
      [[22,-51.2],[65,-51.9],[82,-50.7],[85,-47],[77,-45.4],[32,-45.3],[22,-46.65]],
      [[-60,-262],[-43,-264],[-14,-266],[-12,-261],[-59,-259]],
      [[25,-238],[27,-234],[27,-208],[23,-195],[20,-200],[21,-232]],
      [[-75.8,-209],[-70.5,-207],[-65.9,-196],[-66,-185],[-71,-186],[-76,-194]]
    ];
    for(const poly of plantingEdges)elevated(lanes,turf,poly,[],.082);
    for(const [x,z,w,l] of [[-16,-109.35,8.58,1.65],[-21,-105.82,9.17,1.62],[39,-61.30,13.1,2.81],[23.72,25.78,13.3,2.40],
      [26.2,137.7,11.7,2.56],[-38.44,123.41,2.15,11.75],[67.0,-199.34,1.7,12.36]]){
      elevated(lanes,turf,rect(x-w*.5,x+w*.5,z-l*.5,z+l*.5),[],.11);
    }
  }

  const colors=[m.paleBlue,m.band[1],m.band[5],m.band[7]];
  for(const [i,b] of plan.filter(o=>o.kind==="school").entries()){
    const p=group("choi_hung_"+b.id,schools);
    slab(p,m.white,m.grayRoof,b.outline,b.base,b.roof,b.holes);
    const outline=T.ShapeUtils.isClockWise(b.outline.map(([x,z])=>new T.Vector2(x,z)))?b.outline.toReversed():b.outline;
    const y2=b.roof-b.base;
    for(let j=0;j<outline.length;j++){
      const [x,z]=outline[j],[X,Z]=outline[(j+1)%outline.length],span=Math.hypot(X-x,Z-z);
      if(span<3.0)continue;
      const f=frame(p,(x+X)/2,(z+Z)/2,Math.atan2(Z-z,x-X));
      const w=span-.27,d=y2/b.floors;
      const n=Math.max(1,Math.round(w/2.52));
      for(let floor=1;floor<b.floors;floor++){
        const y=b.base+(floor+.44)*d;
        if(map)f.box(m.panes[(floor+i)%m.panes.length],0,y,.036,w,d*.43,.064);
        else for(let k=0;k<n;k++){
          const x=(k+.5-n/2)*w/n;
          const bg=floor===b.floors-2&&k%4!==0&&i<2?colors[(k+i)%4]:m.warmed;
          f.box(bg,x,y-d*.31,.064,w/n-.169,d*.250,.125);
          f.box(m.panes[(k+i*3+floor)%m.panes.length],x,y+.156,.080,w/n-.317,d*.40,.084);
          f.box(m.metal,x,y+.15,.131,.031,d*.41,.036);
          if(k%7===0)f.box(m.foil,x+w/n*.25,y-.15,.26,.49,.34,.37);
        }
      }
      f.box(m.warmed,0,b.roof-.002,.034,span,.33,.159);
      if(!map){
        const u=span*.5;
        fence(f,-u+.045,u-.045,b.roof+.13,.050,{height:.59,step:.17,paint:m.teal});
        if(span>35&&j===0)label(f,0,b.base+2.63,.061,Math.min(14,span*.50),.59,b.name,{bg:"#c7c6ae",color:"#535743"});
      }
    }
  }

  function clusteredTree(x,z,h,r,rootY=level(z),seed=952){
    const u=random(seed);
    const center=v(x+.18*r,rootY+h*.72,z-.05*r),bottom=v(x,rootY,z);
    beam(planting,m.bark,bottom,center,.10+.069*h,.076+.078*h,cylinder);
    const count=map?7:29;
    for(let j=0;j<count;j++){
      const angle=tau*(j/count+u()*.33),radius=r*(.24+u()*.70);
      const X=x+Math.cos(angle)*radius,Z=z+Math.sin(angle)*radius,H=rootY+h*(.65+u()*.51);
      if(!map)beam(planting,m.bark,center.clone().lerp(bottom,.18),v(X,H-.31,Z),.061+.08*u(),.061+.08*u(),cylinder);
      for(let k=0;k<(map?2:13);k++){
        const angle=u()*tau,R=u()*r*.35,S=r*(.071+u()*.132);
        const p=v(X+Math.cos(angle)*R,H+u()*r*.26,Z+Math.sin(angle)*R);
        instance(planting,leaf,m.leaf[Math.floor(u()*m.leaf.length)],p,v(S*1.22,S*.78,S),angle);
      }
      if(!map)for(let k=0;k<7;k++){
        const a=u()*tau,d=u()*r*.41,p=v(X+Math.cos(a)*d,H+u()*r*.33,Z+Math.sin(a)*d);
        const tilt=new T.Quaternion().setFromEuler(new T.Euler(-1.2+u()*2.3,a,(u()-.5)*1.1));
        const span=r*(.21+.18*u());
        instance(planting,leafCard,leafColors[Math.floor(u()*leafColors.length)],p,v(span*1.43,span,1),tilt);
      }
    }
  }
  const trees=[
    [21,32.0,11.4,7.40],[54,31.4,13.4,8.9],[17,37.2,8.5,6.6],[51.2,33.5,10.4,7.2],
    [-18.7,25.0,8.75,5.70],[-38.5,36.9,8.9,5.7],[-13.72,86.6,6.2,4.7],[69.8,114.9,10.5,6.8],
    [67.8,126.5,9.0,5.6],[53.3,139,11.8,7.2],[-24.3,137.2,10.3,7.1],[-32.1,128.4,8.1,5.5],
    [7.1,163.9,7.9,5.7],[-19.0,172.5,10,6.8],[40.8,161.57,9.3,5.5],[-91.29,68.9,9.7,6.5],[-82,59,7.85,5.2],
    [-98.1,29.0,8.7,5.8],[-73.5,103.7,9.2,5.74],[-34.0,-113.25,8.1,5.4],[-14.0,-108.93,8.0,5.9],
    [29.5,-110.1,8.9,6.4],[71.3,-110.48,11.5,7.09],[85.2,-49.59,8.66,6.32],[98.5,-62.14,7.4,4.3],
    [-16.98,-76.39,9.1,6.4],[-37.6,-77.11,8.2,5.2],[-46.4,-27.3,7.2,4.7],[6.3,-18.37,6.6,4.58],
    [-66.5,-246.2,8.8,5.0],[-63.7,-179.55,7.9,5.8],[-33.1,-184.8,7.8,5.7],[-27.5,-201.6,8.4,5.7],
    [24.8,-192.4,9.8,6.7],[69.8,-174.8,8.2,5.5],[26.6,-243.2,7.49,5.55],[32.6,-263.8,7.94,5.6],
    [-49,-262.4,8.9,5.8],[-40.7,-298.0,6.5,4.33],[62.35,-135.04,8.4,5.2],[99.3,-153.7,8.83,5.96],
    [-114.2,-90.0,7.6,5.34],[-114,-53.6,8.0,5.53],[-94.2,-1.35,6.18,4.25],[100.9,49.39,10.4,6.2],
    [102.0,81.92,9.68,6.43],[102.0,14.2,9.3,5.1],[107,-4.33,9.4,6.1],[83.3,-24.1,7.5,5.14]
  ];
  for(const [i,[x,z,h,r]] of trees.entries())clusteredTree(x,z,h,r,level(z),1157+i*683);
  function palm(x,z,h,tilt){
    const base=level(z),tip=v(x+tilt,base+h,z+.34),stem=v(x,base,z);
    for(let i=0;i<(map?3:11);i++){
      const n=map?3:11,t=i/n,a=stem.clone().lerp(tip,t),b=stem.clone().lerp(tip,(i+1)/n);
      beam(planting,m.bark,a,b,.138-.053*t,.136-.053*t,cylinder);
      if(!map&&i%3===1)ball(planting,m.earth,a.x,a.y,a.z,.128,.07);
    }
    const count=map?8:15;
    for(let j=0;j<count;j++){
      const a=tau*j/count+.38,range=1.54+rnd()*1.38,dir=v(Math.cos(a),0,Math.sin(a)),side=v(-dir.z,0,dir.x);
      const pos=t=>tip.clone().addScaledVector(dir,t*range).add(v(0,t*.96-(t*t)*1.71,0));
      for(let k=0;k<10;k++){
        const t=k/10,n=(k+1)/10,w=.31*Math.sin(Math.PI*(.11+t*.85));
        const p=pos(t),P=pos(n);
        if(!map)beam(planting,m.leaf[j%5],p,P,.029,.031);
        for(const s of [-1,1]){
          const H=P.clone().addScaledVector(side,w*s).addScaledVector(dir,range*.082).add(v(0,-.12,0));
          face(planting,m.leaf[(j+k)%6],[p,P,H],null,s<0);
          face(planting,m.leaf[(j+k)%6],[p,P,H],null,s>0);
        }
      }
    }
  }
  for(const [i,z] of [51.7,57.7,71.8,79.96,88.53,97.08,104.67,111.62].entries())palm(69.94+(i%2)*.11,z,8.38-(i%3)*.56,(i%2?1:-1)*.22);
  for(const [i,x] of [-38.2,-26.1,-15.3,-4.8,11.9,42.25].entries())palm(x,140.2,8.8-(i%3)*.62,.22);

  if(map)return;
  function shop(f,d,number,closed=false,theme=0){
    const h=level(f.at(0,0,d).z)+.035,w=4.21;
    f.box(shopWhite,0,h+1.16,d-2.07,w,2.25,.17);
    for(const x of [-w/2,w/2])f.box(m.white,x,h+1.52,d-.91,.25,3.04,2.36);
    f.box(m.warmed,0,h+2.72,d-.27,w+.10,.455,.193);
    f.box(m.metal,0,h+2.39,d-.28,w,.104,.190);
    if(closed){
      f.box(shutter,0,h+1.19,d-.314,w-.19,2.36,.096);
      for(let j=1;j<26;j++)f.box(m.metal,0,h+j*.087,d-.251,w-.18,.013,.041);
      return;
    }
    f.box(m.grey,0,h+.073,d-.93,w-.18,.146,2.51);
    const color=theme===0?"#d7c39b":theme===1?"#48738d":"#d9d1b8";
    const labels=theme===0?["利應記鐘錶行","LI YING KEE CLOCK WATCH & OPTICAL CO."]:theme===1?["嘉 南","文具・玩具"]:[`${number}`,"商舖"];
    label(f,0,h+2.72,d-.159,w-.26,.369,labels,{color:theme===1?"#f0e6c9":"#5a3025",bg:color,factor:.84});
    for(const side of [-1,1]){
      f.box(m.warmed,side*1.11,h+.465,d-.84,1.58,.88,.90);
      f.box(m.white,side*1.11,h+.925,d-.84,1.60,.09,.94);
      if(theme===0)f.box(m.clear,side*1.11,h+1.08,d-.47,1.55,.33,.020);
      for(let k=0;k<13;k++){
        const x=side*1.11+(rnd()-.5)*1.31,y=h+.99+rnd()*.122,z=d-.82+(rnd()-.50)*.71;
        f.box(baskets[k%baskets.length],x,y,z,.128+rnd()*.13,.091+rnd()*.081,.091+rnd()*.11);
      }
    }
    f.box(m.opal,0,h+2.32,d-.91,2.41,.058,.149);
  }
  for(let i=0;i<18;i++){
    const z=-117.6+i*5.38;
    if(Math.abs(z+20.2)>5.8)shop(frame(stores,-86.31,z,Math.PI/2),.50,9+2*i,i%5===0,i%11===1?1:2);
  }

  const wet=plan.find(x=>x.kind==="market"),xMarket=-81.25,zA=-114.55,zB=-54.66;
  const height=wet.roof;
  slab(market,m.warmed,m.grayRoof,wet.outline,height-.22,height);
  box(market,m.grey,xMarket,level(zA)+.080,(zA+zB)*.5,7.12,.16,zB-zA);
  shape(market,marketTile,rect(-87.23,-77.76,zA,zB),level(zA)+.176,{repeat:.91});
  for(const x of [-84.86,-82.65]){
    box(market,m.railing,x,level(zA)+.177,(zA+zB)*.5,.243,.025,zB-zA);
    for(let z=zA+.11;z<zB;z+=.07)box(market,m.black,x,level(zA)+.193,z,.217,.010,.019);
  }
  box(market,m.white,-77.85,1.42,(zA+zB)*.5,.34,2.84,zB-zA);
  box(market,m.warmed,-83.43,2.84,(zA+zB)*.5,7.64,.16,zB-zA-.08);
  shape(market,m.warmed,rect(-87.22,-79.74,zA,zB),2.752,{bottom:true,repeat:.61});
  for(let z=zA+.37;z<zB;z+=.47){
    box(market,m.warmed,-83.36,2.718,z,7.55,.073,.045);
  }
  for(let j=0;j<13;j++){
    const z=zA+(j+.5)*(zB-zA)/13,y=level(z)+.045;
    const f=frame(market,-81.09,z,-Math.PI/2);
    box(market,m.grey,-83.35,y+1.38,z-2.10,.38,2.75,.46);
    box(market,m.railing,-82.76,y+2.62,z-.09,5.75,.188,.24);
    box(market,m.white,-83.68,y+2.56,z-.103,2.61,.059,.168);
    box(market,m.opal,-83.68,y+2.515,z-.103,2.57,.058,.124);
    f.box(stallTile,0,y+1.43,-2.31,3.36,2.63,.19);
    f.box(m.railing,0,y+1.09,-2.20,3.21,.36,.052);
    for(let j=0;j<11;j++)f.box(m.warmed,(j-5)*.287,y+1.50,-2.203,.012,2.39,.023);
    for(let k=0;k<8;k++){
      f.box(m.warmed,0,y+.383+k*.287,-2.204,3.24,.010,.024);
    }
    for(const x of [-1.38,1.39]){
      f.box(m.foil,x,y+1.40,.53,.094,2.87,.109);
      f.box(m.railing,x,y+2.67,.447,.37,.128,.201);
      line(f,m.metal,[x,y+2.59,.54],[x*.86,y+1.74,.50],.024,.024,cylinder);
    }
    f.box(baskets[(j+2)%baskets.length],0,y+.428,1.32,3.34,.77,.921);
    f.box(m.warmed,0,y+.842,1.36,3.44,.079,1.10);
    f.box(m.white,0,y+2.33,1.005,2.89,.378,.100);
    label(f,0,y+2.34,1.064,2.74,.285,j%4===0?"鮮果":j%3===0?"時菜":String(2*j+1),{color:"#85463b",bg:"#e6dfc9",factor:.63});
    for(let k=0;k<8;k++){
      const u=(k-3.5)*.389,d=1.36+(rnd()-.5)*.52,point=f.at(u,y+.914,d);
      cyl(market,baskets[(k+j)%baskets.length],point.x,point.y,point.z,.188,.108);
      for(let q=0;q<24;q++){
        const x=point.x+(rnd()-.5)*.289,Z=point.z+(rnd()-.5)*.289,r=.031+rnd()*.053;
        const kind=(k+j)%produce.length;
        if(kind===1||kind===2||kind===5){
          const angle=rnd()*tau,a=v(x,y+1.015+rnd()*.06,Z);
          beam(market,produce[kind],a,a.clone().add(v(Math.cos(angle)*r*3.61,.012,Math.sin(angle)*r*3.61)),r*.57,r*.64,cylinder);
        }else{
          instance(market,produceGeo,produce[kind],v(x,y+.963+rnd()*.107,Z),v(r,r*.83,r),rnd()*tau);
        }
      }
    }
    for(const side of [-1,1]){
      const x=side*1.02;
      f.box(baskets[(j+3)%baskets.length],x,y+.251,1.59,.633,.377,.451);
      f.box(goods,x,y+.088,1.56,.545,.173,.378);
      f.box(baskets[(j+1)%baskets.length],x,y+.661,-.18,.494,.22,.464);
      if(j%3===0){
        f.box(m.paleYellow,x,y+1.81,.83,.241,.42,.028);
        for(let k=0;k<3;k++)f.box(m.red,x,y+1.70+k*.093,.847,.170,.019,.010);
      }
    }
    if(j===1||j===4||j===7||j===10)point(market,-83.73,y+2.47,z,8.50,6.4,"#ffe3b6");
    if(j%3===0)shop(frame(stores,-86.45,z,Math.PI/2),.14,j*2+25,false,j===3?0:1);
  }
  for(const x of [-85.37,-82.3,-78.36]){
    beam(market,m.foil,v(x,2.72,zA),v(x,2.72,zB),.09,.09,cylinder);
    for(let z=zA+.32;z<zB;z+=2.28)box(market,m.rust,x,2.69,z,.133,.076,.116);
  }
  for(const [x,y,z] of [[-114.5,2.93,-27.13],[-114.5,2.93,-13.43],[-57.62,3.44,-77.3],[61.88,3.93,36.31],[65.47,3.59,118.26]]){
    cyl(streetFixtures,m.railing,x,y*.47,z,.089,y*.94);
    box(streetFixtures,m.railing,x+.29,y,z,.61,.091,.11);
    box(streetFixtures,m.opal,x+.47,y-.061,z,.32,.08,.16);
    point(lamps,x+.47,y-.10,z,27,13.8);
  }
  for(const [z,theme] of [[-34.3,0],[-40.0,2],[-11.65,1],[-5.99,2]]){
    shop(frame(stores,-104.46,z,-Math.PI/2),-1.10,11,theme===2,theme);
  }
  const plaque=frame(through,-111.76,-27.01,-Math.PI/2);
  plaque.box(m.grey,0,1.01,0,2.88,1.88,.38);
  plaque.box(m.warmed,0,1.27,.223,2.62,1.18,.12);
  for(const [i,paint] of [m.red,m.golden,m.green,m.teal].entries())plaque.box(paint,-1.06+i*.17,1.62,.292,.127,.174,.021);
  label(plaque,.13,1.09,.298,2.38,.726,["彩虹邨","CHOI HUNG ESTATE"],{color:"#494136",factor:.76});
  for(const x of [-110.85,-104.28,-96.07,-88.41]){
    for(const s of [-1,1]){
      const f=frame(through,x,-20.20+s*4.40,Math.PI/2);
      f.box(m.red,0,.699,.014,3.48,.071,.065);
      f.box(m.red,0,.18,.014,3.48,.066,.065);
      for(let j=0;j<14;j++){
        const u=-1.76+j*.249;
        line(f,m.red,[u,.17,.014],[u+.42,.70,.014],.021,.021);
      }
    }
  }
  stats.roadSystems=roads.length;
};
