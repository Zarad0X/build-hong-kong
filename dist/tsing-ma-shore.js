// Surveyed headlands and the navigation channel around the two towers.
window.buildTsingMaShore=kit=>{
  const {T,site,group,spec,upper,m,leaves,mat,texture,random,box,beam,face,mesh,v,inst,orb,clamp,mix,pi,tau}=kit;
  const terrain=window.TSING_MA_TERRAIN,{x:x0,z:z0,step,width,rows}=terrain;
  const elevation=Uint8Array.from(atob(terrain.heights),b=>b.charCodeAt(0));
  const samples=new DataView(elevation.buffer),cover=Uint8Array.from(atob(terrain.landCover),b=>b.charCodeAt(0));
  const next=random(82726),heights=new Float32Array(width*rows);
  const tone=["#a39985","#7c8065","#4c604d","#9b9c91"].map(c=>new T.Color(c));
  const ground=group("tsingma_terrain",site),plants=group("tsingma_hillside_woodland",site);
  const structures=group("tsingma_shore_structures",site),approach=group("tsingma_road_interchange",site);
  const positions=[],colors=[],uv=[],indices=[];
  const smooth=T.MathUtils.smoothstep;
  const W=spec.maWan;
  const rings=[[72.0,92.8,.18],[69.2,89.7,1.08],[65.4,85.7,2.36],[62.1,81.5,3.15]];
  const ringPoint=([rx,rz,y],a)=>v(W-3+(rx+1.4*Math.sin(a*5))*Math.cos(a),y,3+(rz+1.3*Math.sin(a*3))*Math.sin(a));
  const landClass=i=>(cover[i>>2]>>((i&3)*2))&3;
  function edgeOpacity(x,z){
    return smooth(Math.min(x-x0,x0+(width-1)*step-x,z-z0,z0+(rows-1)*step-z),0,215);
  }
  function height(x,z){
    const u=clamp((x-x0)/step,0,width-1.00001),w=clamp((z-z0)/step,0,rows-1.00001);
    const a=Math.floor(u),b=Math.floor(w),i=b*width+a,j=i+width;
    return mix(mix(heights[i],heights[i+1],u-a),mix(heights[j],heights[j+1],u-a),w-b);
  }
  for(let b=0;b<rows;b++)for(let a=0;a<width;a++){
    const i=b*width+a,x=x0+a*step,z=z0+b*step,edge=edgeOpacity(x,z);
    let y=samples.getInt16(i*2,true)*.1,k=landClass(i);
    // The surface model includes bridge returns near both tower foundations.
    if(Math.hypot((x-W)*1.14,z)<147||x> -510&&x<628&&Math.abs(z)<72){
      y=-1.9;
    } else if(y>0&&a>0&&a<width-1&&b>0&&b<rows-1){
      const around=[i-1,i+1,i-width,i+width].map(j=>samples.getInt16(j*2,true)*.1);
      if(x>611&&x<765&&Math.abs(z)<47) {
        const north=samples.getInt16((b-5)*width*2+a*2,true)*.1;
        const south=samples.getInt16((b+5)*width*2+a*2,true)*.1;
        y=Math.min(y,mix(north,south,clamp((z+50)/100,0,1))+3.8);
        if(x<=650&&Math.abs(z)<31)y*=smooth(x,628,650);
      } else if(around.every(n=>n>0)){
        y=mix(y,around.reduce((a,b)=>a+b,0)*.25,.23);
      }
      if(y<4&&around.some(n=>n<.3))y=mix(y,around.reduce((a,b)=>a+b,0)*.25,.25);
    }
    heights[i]=y<=.2?-1.9:y*mix(.62,1,edge);
    positions.push(x,heights[i],z);
    const color=tone[k].clone().multiplyScalar(.98+next()*.10+.048*Math.cos(x*.012+z*.018));
    colors.push(color.r,color.g,color.b,edge);
    uv.push(x*.081,z*.081);
  }
  for(let b=0;b<rows-1;b++)for(let a=0;a<width-1;a++){
    const i=b*width+a,j=i+width;
    if(Math.max(heights[i],heights[i+1],heights[j],heights[j+1])>0)indices.push(i,j,i+1,i+1,j,j+1);
  }
  const g=new T.BufferGeometry();
  g.setIndex(indices);
  for(const [name,data,size] of [["position",positions,3],["color",colors,4],["uv",uv,2]])
    g.setAttribute(name,new T.Float32BufferAttribute(data,size));
  g.computeVertexNormals();
  const terrainPaint=m.ground.clone();
  terrainPaint.transparent=true;
  terrainPaint.alphaTest=.027;
  const terrainMesh=mesh(ground,terrainPaint,g,false);
  terrainMesh.renderOrder=1;

  const sea=group("tsingma_ma_wan_channel",site);
  const seaMat=new T.ShaderMaterial({
    uniforms:{night:{value:0}},transparent:true,depthWrite:false,
    vertexShader:`
      varying vec2 coord;
      void main(){
        coord=position.xy;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
      }
    `,
    fragmentShader:`
      varying vec2 coord;
      uniform float night;
      float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float noise(vec2 p){
        vec2 i=floor(p),f=fract(p);
        f=f*f*(3.0-2.0*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.0),f.x),f.y);
      }
      void main(){
        vec2 p=coord;
        float field=noise(p*vec2(0.003,0.005));
        float band=noise(p*vec2(0.013,0.245)*vec2(1.0,0.8)+vec2(noise(p*.08)*1.25));
        float crest=smoothstep(0.58,0.95,band*0.75+noise(p*vec2(.13,.59))*.25);
        float shore=smoothstep(500.0,1610.0,abs(p.x))*0.17;
        vec3 day=mix(vec3(0.022,0.074,0.085),vec3(0.058,0.165,0.178),field*.75+shore);
        day+=vec3(0.026,0.040,0.040)*crest;
        float ripple=noise(p*vec2(.095,.39))*(.35+crest*.65);
        day+=vec3(.012,.020,.021)*ripple;
        float glint=exp(-abs(p.y-12.0)/84.0)*(1.0-smoothstep(712.0,1090.0,abs(p.x)));
        float pier=exp(-abs(abs(p.x)-688.5)/38.0)*exp(-abs(p.y+21.0)/101.0);
        vec3 late=vec3(.019,.045,.086)+crest*vec3(.008,.015,.027);
        late+=glint*(.21+ripple)*vec3(.064,.045,.016)+pier*crest*vec3(.031,.091,.133);
        float taper=(1.0-smoothstep(1420.0,2075.0,abs(p.x)))*(1.0-smoothstep(575.0,1148.0,abs(p.y)));
        gl_FragColor=vec4(mix(day,late,night),taper*.98);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `
  });
  const water=mesh(sea,seaMat,new T.PlaneGeometry(4190,2310),false);
  water.rotation.x=-pi/2;
  water.renderOrder=-1;
  sea.userData.setNight=dark=>{seaMat.uniforms.night.value=dark?1:0;};

  const rocks=[m.riprap,mat("#817e70",.97,{map:m.riprap.map}),mat("#a9a08c",.94,{map:m.riprap.map})];
  const riprap=group("tsingma_ma_wan_rock_armour",ground);
  const yard=group("tsingma_ma_wan_island_infill",ground);
  function field(x,z){
    const n=Math.hypot((x-W+3)/62,(z-3)/82);
    return mix(3.48,3.14,smooth(n,.64,1.0))+.09*Math.sin(x*.25+z*.19)*(1-smooth(n,.80,1.0));
  }
  for(let j=0;j<150;j++){
    const a=j*tau/150,b=(j+1)*tau/150;
    for(let k=1;k<rings.length;k++){
      const r=rings[k-1],s=rings[k];
      face(riprap,rocks[1],[ringPoint(r,a),ringPoint(s,a),ringPoint(s,b),ringPoint(r,b)]);
    }
    const inner=[0,0,3.49],outer=rings.at(-1);
    const sections=[inner,[18,23,3.49],[39,51,3.42],outer];
    for(let k=1;k<sections.length;k++){
      const lows=k===1?v(W-3,3.49,3):ringPoint(sections[k-1],a);
      const high=ringPoint(sections[k],a),last=ringPoint(sections[k],b);
      const points=k===1?[lows,last,high]:[lows,ringPoint(sections[k-1],b),last,high];
      face(yard,m.grass,points,points.map(p=>[p.x*.27,p.z*.27]));
    }
    for(let k=0;k<8;k++){
      const edge=rings[1+k%3],p=ringPoint(edge,a+(next()-.5)*.058);
      p.x+=(next()-.5)*3.25;p.y+=(next()-.55)*1.0;p.z+=(next()-.5)*3.45;
      inst(riprap,rocks[k%3],orb,p,v(.64+next()*1.41,.45+next()*.76,.68+next()*1.60),a+next());
    }
  }
  // The landing at the northern tip of the artificial island.
  const jetty=group("tsingma_ma_wan_service_jetty",structures),jettyX=W+12.1;
  box(jetty,m.foot,jettyX,2.50,-95.75,25.1,1.32,26.1,.31);
  box(jetty,m.cladding,jettyX,3.19,-95.75,24.9,.24,25.8,.31);
  box(jetty,m.gutter,jettyX-3.4,3.36,-83.8,5.42,.28,29.0,.32);
  const path=mat("#929489",.95,{map:m.concrete.map});
  box(yard,path,W-2.5,3.52,0,29.0,.13,4.85);
  box(yard,path,W+10.9,3.49,-42.4,3.5,.19,88.7,.023);
  for(const z of [-20,20]){
    box(yard,m.foot,W,3.43,z,26.7,.36,11.6);
    box(yard,m.galvanized,W+15,3.77,z+5.4,1.07,.58,1.29);
  }
  for(const x of [-10,10])for(const z of [-9,7])box(jetty,m.concrete,jettyX+x,1.00,-96+z,1.28,3.68,1.28);
  for(let j=0;j<5;j++){
    const x=jettyX-7.8+j*4.2;
    box(jetty,m.iron,x,2.01,-108.16-(j-2)*1.33,.42,1.88,.33);
    box(jetty,m.bearing,x,3.67,-106.98-(j-2)*1.33,.43,.61,.42);
  }

  const foliage=new T.IcosahedronGeometry(1,1);
  function shrub(x,y,z,r,tree=false){
    const h=tree?r*(.99+next()*.36):r*.81;
    const a=next()*tau,c=leaves[Math.floor(next()*leaves.length)];
    if(tree)box(plants,m.bark,x,y+h*.46,z,r*.12,h*.96,r*.12,a);
    inst(plants,c,foliage,v(x,y+h*.93,z),v(r,h*.74,r*.88),a);
    inst(plants,leaves[(Math.floor(next()*3)+1)%leaves.length],orb,
      v(x+r*.50*Math.cos(a),y+h*.90,z+r*.50*Math.sin(a)),v(r*.72,r*.69,r*.66),a+1.3);
  }
  for(let i=0;i<heights.length;i+=2){
    const k=landClass(i),y=heights[i];
    if(k!==2||y<1.82||next()>.69)continue;
    const x=x0+(i%width)*step+(next()-.5)*9.7,z=z0+Math.floor(i/width)*step+(next()-.5)*9.6;
    if(next()>edgeOpacity(x,z)||Math.abs(z)<23||Math.hypot(x-W,z*.77)<73)continue;
    if(x>729&&x<859&&z> -330&&z< -63&&height(x,z)<43)continue;
    const Y=height(x,z);
    if(Y>1.5)shrub(x,Y-.26,z,2.5+next()*4.5,true);
  }
  for(let j=0;j<790;j++){
    const x=W+(next()-.5)*122,z=(next()-.5)*163;
    const y=field(x,z),r=.55+next()*2.66;
    if(((x-W+3)/59)**2+((z-3)/80)**2>.94||Math.abs(z)<3.4)continue;
    if(Math.abs(x-(W+10.9))<3.6&&z<1||Math.abs(x-W)<15&&(Math.abs(Math.abs(z)-20)<8.2))continue;
    if(Math.cos(z*.13)+Math.sin(x*.18+z*.08)<-.79)continue;
    shrub(x,y-.23,z,r,next()>.87);
  }

  const facade=texture(256,256,(c,w,h)=>{
    c.fillStyle="#c7c5b8";c.fillRect(0,0,w,h);
    const r=random(166);
    for(let j=0;j<4;j++){
      const y=j*64;
      c.fillStyle="#a5a399";c.fillRect(0,y,w,4);
      for(let i=0;i<4;i++){
        const x=i*64+8;
        c.fillStyle="#657276";c.fillRect(x,y+22,48,25);
        c.fillStyle="#90a0a0";c.fillRect(x+3,y+24,17+r()*22,4);
        c.fillStyle="#89928d";c.fillRect(x+22,y+22,3,25);
        c.fillStyle="#ddd8c3";c.fillRect(x-2,y+47,52,2);
      }
    }
  });
  const cement=[mat("#a9aaa0",.96,{map:m.concrete.map}),mat("#b0a693",.94,{map:m.concrete.map}),m.exposed];
  const windows=["#c8bd9d","#b3b0a1","#a9b1aa","#bbb09d"].map(c=>mat(c,.88,{map:facade}));
  for(const [index,[,base,top,outline,storeys,area]] of window.TSING_MA_SHORE.entries()){
    const poly=outline.map(([x,z])=>new T.Vector2(x,z));
    if(poly.length>3&&poly[0].distanceToSquared(poly[poly.length-1])<.001)poly.pop();
    if(poly.length<3||area<18)continue;
    const center=poly.reduce((a,b)=>a.add(b),new T.Vector2()).divideScalar(poly.length);
    if(edgeOpacity(center.x,center.y)<.59||Math.abs(center.y)<28&&Math.abs(center.x)<1200)continue;
    const low=Math.min(base,height(center.x,center.y)+.5),rise=Math.max(top-low,2.7);
    const faceMat=(storeys>=3||rise>10)&&rise<=80?windows[index%windows.length]:cement[index%cement.length];
    const roofMat=cement[index%cement.length];
    const flip=!T.ShapeUtils.isClockWise(poly);
    for(let j=0;j<poly.length;j++){
      const a=poly[j],b=poly[(j+1)%poly.length],w=a.distanceTo(b)/17,d=rise/13.4;
      face(structures,faceMat,[v(a.x,low,a.y),v(b.x,low,b.y),v(b.x,low+rise,b.y),v(a.x,low+rise,a.y)],
        [[0,0],[w,0],[w,d],[0,d]],flip);
    }
    for(const tri of T.ShapeUtils.triangulateShape(poly,[])){
      const p=tri.map(i=>v(poly[i].x,low+rise,poly[i].y));
      const cross=p[1].clone().sub(p[0]).cross(p[2].clone().sub(p[0]));
      face(structures,roofMat,p,p.map(a=>[a.x*.06,a.z*.06]),cross.y<0);
    }
    if(rise>16&&area>300){
      box(structures,roofMat,center.x,top+.58,center.y,4.1,1.16,3.26);
      box(structures,m.gutter,center.x,top+1.29,center.y,4.36,.30,3.51);
    }
  }

  function roadway(points,w,{divided=false,taper=false,columns=true}={}){
    const curve=new T.CatmullRomCurve3(points.map(([x,z,y])=>v(x,y,z)));
    const n=Math.ceil(curve.getLength()/6);
    const steps=[];
    for(let i=0;i<=n;i++){
      const t=i/n,p=curve.getPointAt(t),tangent=curve.getTangentAt(t);
      const normal=v(-tangent.z,0,tangent.x).normalize();
      const scale=taper?mix(.42,1,smooth(1-t,0,.13)):1;
      steps.push({p,normal,scale});
    }
    function line(o,offset,y=0){
      const p=o.p.clone().addScaledVector(o.normal,offset*o.scale);
      p.y+=y;return p;
    }
    for(let i=1;i<=n;i++){
      const a=steps[i-1],b=steps[i];
      const width=w*.5;
      const lx=line(a,-width),ly=line(b,-width),rx=line(a,width),ry=line(b,width);
      face(approach,m.road,[lx,rx,ry,ly],[[i*.29,0],[i*.29,5],[(i+1)*.29,5],[(i+1)*.29,0]],false);
      for(const s of [-1,1]){
        const a0=line(a,s*width,-1.13),b0=line(b,s*width,-1.13),a1=line(a,s*width,.68),b1=line(b,s*width,.68);
        face(approach,m.concrete,[a0,b0,b1,a1],null,s<0);
        beam(approach,m.galvanized,a1,b1,.164,.153);
        if(i%2===0){
          const edge=line(b,s*(width-.75),.024);
          beam(approach,m.stripe,line(a,s*(width-.75),.024),edge,.011,.088);
        }
      }
      if(divided){
        beam(approach,m.concrete,line(a,0,.37),line(b,0,.37),.67,.48);
        for(const d of [-.55,-.29,.29,.55])if(i%2===1){
          beam(approach,m.stripe,line(a,w*d*.5,.024),line(b,w*d*.5,.024),.013,.084);
        }
      }else if(i%2===1){
        beam(approach,m.stripe,line(a,0,.022),line(b,0,.022),.013,.082);
      }
      if(columns&&i%8===3&&(!taper||i<n-5)){
        const {x,y,z}=b.p,h=height(x,z),clear=y-h-1.16;
        if(clear>4)for(const offset of w>14?[-w*.235,w*.235]:[0]){
          const p=line(b,offset);
          const y0=Math.min(height(p.x,p.z)-.45,y-1.27);
          box(approach,m.foot,p.x,mix(y0,y-1.10,.5),p.z,w>14?2.74:1.96,y-y0-1.10,2.19);
          box(approach,m.concrete,p.x,y-1.52,p.z,w>14?3.26:2.64,.85,3.04);
        }
      }
    }
  }
  const {westEnd,eastEnd}=spec;
  roadway([[westEnd+1,0,upper(westEnd)],[-1298,-.8,57.1],[-1390,3.5,54.55],[-1500,14.2,51.22],
    [-1618,40,46.16],[-1702,65,40.8],[-1775,93,Math.max(33,height(-1775,93)+.22)]],32,{divided:true,taper:true});
  roadway([[-1341,9,55.1],[-1407,26,53.6],[-1458,66,47.8],[-1497,146,39.2],[-1540,180,34.6],[-1640,176,30.7]],8.9,{taper:true});
  roadway([[eastEnd-1,0,upper(eastEnd)],[1037,2,68.1],[1090,16,66],[1144,56,63.6],[1187,115,61.6],
    [1202,179,59.7],[1219,293,55.0],[1235,414,49.7],[1251,586,43.35],[1260,763,Math.max(37,height(1260,763)+.38)]],
    23.6,{divided:true,taper:true});
  roadway([[1007,-8,68.2],[1052,-57,66.5],[1080,-145,62.57],[1088,-245,57.35],[1072,-343,51.68],[1046,-441,49.3],[1020,-554,45.7],[1011,-719,Math.max(43,height(1011,-719)+.24)]],10.2,{taper:true});
  roadway([[1004,11,68.2],[1064,39,67.6],[1136,48,66.4],[1193,19,65.25],[1219,-62,62.4],[1214,-159,57.2],
    [1188,-238,51.9],[1168,-351,48.75],[1152,-499,45.98],[1165,-694,Math.max(41,height(1165,-694)+.27)]],10.7,{taper:true});
  roadway([[1038,-12,67.6],[1100,7,65.4],[1171,88,61.7],[1220,184,57.7],[1241,262,54.6],
    [1221,294,53.4],[1194,280,50.47],[1176,226,47.22],[1156,163,44.7],[1131,24,41.5],[1119,-93,Math.max(39,height(1119,-93)+.25)]],8.22,{taper:true});

  const cargo=group("tsingma_channel_traffic",sea),vessel=group("tsingma_container_feeder",cargo);
  const hull=mat("#35494b",.88),antifoul=mat("#81483b",.89),hatch=mat("#77756a",.83);
  const containers=["#99735a","#846458","#6a786d","#9a9583","#645c61","#8c6f60"].map(c=>mat(c,.89));
  vessel.position.set(-186,.07,438);
  vessel.rotation.y=1.22;
  const line=[[-62,-6],[-60,-9],[-39,-10.7],[41,-10.7],[56,-6.8],[64,0],[56,6.8],[41,10.7],[-39,10.7],[-60,9],[-62,6]];
  for(let i=0;i<line.length;i++){
    const [x,z]=line[i],[X,Z]=line[(i+1)%line.length];
    face(vessel,hull,[v(x,4.32,z),v(X,4.32,Z),v(X,.45,Z),v(x,.45,z)]);
    face(vessel,antifoul,[v(x,.45,z),v(X,.45,Z),v(X*.985,-.38,Z*.96),v(x*.985,-.38,z*.96)]);
    face(vessel,hatch,[v(0,4.32,0),v(X,4.32,Z),v(x,4.32,z)]);
  }
  for(let i=0;i<8;i++)for(let j=0;j<6;j++){
    const y=next()<.23?1:next()<.71?2:3,x=-30+i*10.05,z=-7.74+j*3.03;
    for(let k=0;k<y;k++)box(vessel,containers[(i+j*2+k*3)%containers.length],x,5.91+k*2.35,z,9.86,2.30,2.82);
  }
  box(vessel,m.cladding,-47.1,8.3,0,12.2,7.76,16.25);
  box(vessel,m.cladding,-46.5,13.10,0,7.15,3.58,16.8);
  box(vessel,m.glass,-42.89,13.33,0,.16,1.13,15.86);
  for(const z of [-7.85,7.85]){
    box(vessel,m.red,-54.1,8.4,z,5.24,1.75,1.87);
  }
  box(vessel,hull,-54,12.55,0,3.84,6.20,5.33);
  beam(vessel,m.galvanized,v(-47.4,14.2,0),v(-47.4,20.1,0),.25);
  beam(vessel,m.galvanized,v(-47.4,18.9,-4.4),v(-47.4,18.9,4.4),.19);
  const wakeMaterial=new T.ShaderMaterial({
    transparent:true,depthWrite:false,
    vertexShader:"varying vec2 q; void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",
    fragmentShader:`varying vec2 q;
      void main(){float x=q.x,y=abs(q.y*2.0-1.0);
        float foam=(.085*exp(-14.0*y*y/(.16+x))+.13*exp(-450.0*pow(y-(.12+x*.68),2.0)))*(1.0-pow(x,.5));
        foam*=.58+.42*sin(322.0*x+21.0*y)*cos(114.0*x-41.0*y);
        gl_FragColor=vec4(.74,.85,.83,foam);
      }`
  });
  const trail=mesh(vessel,wakeMaterial,new T.PlaneGeometry(192,57),false);
  trail.rotation.set(-pi/2,0,pi);trail.position.set(-152,.027,0);trail.renderOrder=0;
};
