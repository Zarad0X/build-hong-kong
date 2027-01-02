// 紅磡站大堂 · Hung Hom Station Concourse
//
// Metres; +X is along the hall to the north, +Z the road side (east), y 0 the podium, 13.7 m above datum.
// Sizes: sections through the Lands Department 3D model (roof, walls, columns in plan) and seven dated
// photographs whose cameras were solved together on those points, to about one pixel (the wave between crest
// and trough, ribs, tubes, glazing bars, doors, shop boxes). Each number is in studio/landmarks/hung-hom-station.md.
window.buildHungHomStation=detail=>{
  const T=window.THREE,far=detail==="map",root=new T.Group(),hk=window.makeHKFinishes(root,detail);
  const group=name=>{const g=new T.Group();g.name="hung-hom-station_"+name;root.add(g);return g;};
  const roof=group("roof"),steel=group("steel"),walls=group("walls"),hall=group("hall"),fronts=group("fronts");

  // ---- Measures ------------------------------------------------------------------------------------------
  const L=16.456,TROUGH=74.2,troughs=Array.from({length:10},(_,j)=>TROUGH-L*j);      // ten valleys, nine crests
  const X0=-77.28,X1=83.22,Z0=-23.5,Z1=30.93,WALL=24.05,BACK=-23.45,N=75.75,S=-75.57;   // roof edges; wall planes
  const BAY=3.29,M0=74.17,HEAD=8.97,SILL=.27,ROW=(HEAD-SILL)/7;                        // glazing of the long side
  const RIBS=Array.from({length:18},(_,k)=>28.65-3.06*k),DEPTH=.33;
  // Upper edge of the roof over one wave: s metres north of a valley. Slow up, short and steep down.
  const wave=[[0,10.85],[.9,10.93],[2.2,11.23],[3.9,11.73],[5.2,12.1],[7.5,12.77],[9.5,13.33],[10.6,13.61],[11.3,13.74],[11.9,13.72],[12.4,13.54],[13,13.12],[13.7,12.45],[14.4,11.76],[15.1,11.2],[15.6,10.97],[16.1,10.87],[L,10.85]];
  // Lower edge of a rib: a round foot under the tube, then a taper up to the crest.
  const foot=[[0,9.49],[.35,9.5],[.72,9.6],[1.2,9.84],[2.02,10.22],[3.31,10.67],[4.75,11.12],[6.2,11.58],[7.54,12.04],[8.9,12.45],[10.27,12.84],[11.4,13],[12.27,12.84],[13.14,12.21],[14.38,11],[15.12,10.35],[15.65,9.93],[16.1,9.6],[L,9.49]];
  // Monotone through the measured points, so that no bump appears that was not measured.
  const curve=table=>{
    const n=table.length-1,d=[],m=[];for(let i=0;i<n;i++)d.push((table[i+1][1]-table[i][1])/(table[i+1][0]-table[i][0]));
    for(let i=0;i<=n;i++){const a=d[(i+n-1)%n],b=d[i%n];m.push(a*b<=0?0:2*a*b/(a+b));}
    return x=>{const s=((x-TROUGH)%L+L)%L;let i=0;while(i<n-1&&s>table[i+1][0])i++;const h=table[i+1][0]-table[i][0],t=(s-table[i][0])/h;
      return table[i][1]*(1+2*t)*(1-t)**2+m[i]*h*t*(1-t)**2+table[i+1][1]*t*t*(3-2*t)+m[i+1]*h*t*t*(t-1);};
  };
  const top=curve(wave),under=curve(foot),phase=x=>((x-TROUGH)%L+L)%L,soffit=x=>top(x)-DEPTH;
  // The glass strip on the steep side stands on the roof: flat pane from just behind the crest, then a drop into the valley.
  const SKY=[12.6,15.62],skyTop=s=>13.42-(s-SKY[0])*(13.42-11.65)/(SKY[1]-SKY[0]),skyZ=[-23,22.3];

  // ---- Materials: colours read off 2022 to 2026 photographs --------------------------------------------------
  const mat=(color,roughness=.7,metalness=0,more={})=>new T.MeshStandardMaterial({color,roughness,metalness,...more});
  const sheet=mat("#d6d7d1",.62,.05,{side:T.DoubleSide}),lining=mat("#b9bbb5",.8,0,{side:T.DoubleSide}),edge=mat("#dcdedb",.5,.1,{side:T.DoubleSide});
  const rib=mat("#6f6b67",.65,0,{side:T.DoubleSide}),post=mat("#8f8f8d",.55,0,{side:T.DoubleSide}),bar=mat("#33322f",.6),cap=mat("#c4c2bb",.5);
  const thin=(color,opacity)=>mat(color,.12,0,{transparent:true,opacity,side:T.DoubleSide,depthWrite:false}),green=thin("#14302a",.46),clear=thin("#3a4643",.24),skylight=mat("#1f4746",.15,.2,{side:T.DoubleSide});
  const louvre=mat("#8f8982",.7),panel=mat("#b8aaa0",.45,.1),board=mat("#7c9c22",.6),band=mat("#c9c6bf",.35,.15),dark=mat("#191c1d",.8);
  const floor=mat("#6a6c68",.55),inside=mat("#62635e",.8),slab=mat("#42423f",.8),lamp=mat("#ffffff",.5,0,{emissive:"#fff6e2",emissiveIntensity:.8});
  const clad=window.HK_PROPS.cladding({hk,across:95,roofs:45,seed:"hung-hom-station"});
  clad.glass(green,{sky:"#8d9da3",town:"#1f302c",pane:[BAY,ROW],at:[M0,SILL],mirror:.26,tilt:.25});
  clad.glass(clear,{sky:"#9aa5a6",town:"#2b322f",pane:[BAY/2,4.6],at:[M0,HEAD],mirror:.16,tilt:.25});

  // ---- Helpers ----------------------------------------------------------------------------------------------
  const unit=new T.BoxGeometry(1,1,1),boxes=new Map();
  const box=(parent,material,x0,x1,y0,y1,z0,z1)=>{const key=parent.uuid+material.uuid,e=boxes.get(key)??boxes.set(key,{parent,material,list:[]}).get(key);e.list.push([x0,x1,y0,y1,z0,z1]);};
  const flush=()=>{const m=new T.Matrix4();for(const {parent,material,list} of boxes.values()){const o=new T.InstancedMesh(unit,material,list.length);
    list.forEach(([a,b,c,d,e,f],i)=>o.setMatrixAt(i,m.makeScale(b-a,d-c,f-e).setPosition((a+b)/2,(c+d)/2,(e+f)/2)));parent.add(o);}};
  const mesh=(parent,material,position)=>{const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(position,3));g.computeVertexNormals();const o=new T.Mesh(g,material);parent.add(o);return o;};
  // Ruled surface between two rows of points of equal length; indexed, so that it shades as a curve.
  const ruled=(parent,material,a,b,uv)=>{const g=new T.BufferGeometry(),n=a.length,ix=[];for(let i=0;i<n-1;i++)ix.push(i,n+i,i+1,i+1,n+i,n+i+1);
    g.setAttribute("position",new T.Float32BufferAttribute([...a,...b].flat(),3));g.setIndex(ix);g.computeVertexNormals();const o=new T.Mesh(g,material);parent.add(o);return o;};
  const steps=(a,b,step)=>{const n=Math.max(1,Math.ceil((b-a)/step));return Array.from({length:n+1},(_,i)=>a+(b-a)*i/n);};

  // ---- Roof -------------------------------------------------------------------------------------------------
  const fine=far?.8:.28,X=steps(X0,X1,fine),line=(y,z,xs=X)=>xs.map(x=>[x,y(x),z]);
  ruled(roof,sheet,line(top,Z1),line(top,skyZ[1]));                                       // over the pavement: unbroken
  ruled(roof,sheet,line(top,skyZ[0]),line(top,Z0));
  // Over the hall the roof stops at each glass strip.
  const open=[];{let from=X0;for(const t of [...troughs].reverse()){const a=t-L+SKY[0],b=t-L+SKY[1];if(a<X0)continue;if(a>from)open.push([from,a]);from=b;}open.push([from,X1]);}
  for(const [a,b] of open){const xs=steps(a,b,fine);ruled(roof,sheet,line(top,skyZ[1],xs),line(top,skyZ[0],xs));}
  for(const t of troughs.slice(1)){const a=t+SKY[0],b=t+SKY[1],ya=skyTop(SKY[0]),yb=skyTop(SKY[1]),[z0,z1]=skyZ;
    mesh(roof,skylight,[a,ya,z1, b,yb,z1, b,yb,z0,  a,ya,z1, b,yb,z0, a,ya,z0]);
    mesh(roof,edge,[a,ya,z1, b,yb,z1, b,top(b),z1,  a,ya,z1, b,top(b),z1, a,top(a),z1,  a,ya,z0, b,yb,z0, b,top(b),z0,  a,ya,z0, b,top(b),z0, a,top(a),z0]);
    mesh(roof,bar,[b,yb,z1, b,top(b)-.05,z1, b,top(b)-.05,z0,  b,yb,z1, b,top(b)-.05,z0, b,yb,z0]);
    if(!far){const bars=new T.InstancedMesh(unit,cap,31),o=new T.Object3D(),slope=Math.atan2(yb-ya,b-a);
      for(let i=0;i<=30;i++){o.position.set((a+b)/2,(ya+yb)/2+.03,z0+(z1-z0)*i/30);o.rotation.set(0,0,slope);o.scale.set(Math.hypot(b-a,yb-ya),.06,.07);o.updateMatrix();bars.setMatrixAt(i,o.matrix);}roof.add(bars);}
  }
  // Soffit: profiled sheet, its folds across the hall at about 0.3 m. Folded for real where one comes close.
  const fold=(a,b)=>{if(far)return steps(a,b,fine).map(x=>[x,soffit(x)+.05]);const out=[];for(let x=a,i=0;x<b;i++){for(const [d,h] of [[0,0],[.1,0],[.15,.09],[.25,.09]])if(x+d<b)out.push([x+d,soffit(x+d)+h]);x+=.3;}out.push([b,soffit(b)]);return out;};
  const under_=(a,b,z1,z0)=>{const p=fold(a,b);ruled(roof,lining,p.map(([x,y])=>[x,y,z0]),p.map(([x,y])=>[x,y,z1]));};
  under_(X0,X1,Z1-.05,skyZ[1]);for(const [a,b] of open)under_(a,b,skyZ[1],Z0+.05);
  // White edge, 0.33 m deep all round.
  for(const z of [Z1,Z0])ruled(roof,edge,line(x=>top(x)+.03,z),line(soffit,z));
  ruled(roof,edge,line(x=>top(x)+.03,Z1),line(x=>top(x)+.03,Z1-.14));
  for(const x of [X0,X1])mesh(roof,edge,[x,top(x)+.02,Z1, x,soffit(x),Z1, x,soffit(x),Z0,  x,top(x)+.02,Z1, x,soffit(x),Z0, x,top(x)+.02,Z0]);

  // ---- Steel: eighteen ribs across ten tubes, a column under each tube ---------------------------------------
  {const xs=steps(X0+.1,X1+.18,far?.9:.35),h=.11,up=x=>soffit(Math.min(x,X1))+.06,
    // At the turned-up south edge the rib ends in a short bracket.
    low=x=>x<troughs[9]?Math.min(up(x)-.02,under(x)+Math.max(0,troughs[9]-.4-x)*.35):Math.min(under(x),up(x)-.05);
    const g=new T.BufferGeometry(),p=[],quad=(a,b,c,d)=>p.push(...a,...b,...c,...a,...c,...d);
    for(let i=0;i<xs.length-1;i++){const [a,b]=[xs[i],xs[i+1]],A=low(a),B=low(b),C=up(b),D=up(a);
      quad([a,A,h],[b,B,h],[b,C,h],[a,D,h]);quad([b,B,-h],[a,A,-h],[a,D,-h],[b,C,-h]);quad([a,A,-h],[b,B,-h],[b,B,h],[a,A,h]);}
    const e=xs.at(-1);quad([e,low(e),h],[e,low(e),-h],[e,up(e),-h],[e,up(e),h]);
    g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.computeVertexNormals();
    const o=new T.InstancedMesh(g,rib,RIBS.length),m=new T.Matrix4();RIBS.forEach((z,i)=>o.setMatrixAt(i,m.makeTranslation(0,0,z)));steel.add(o);}
  const place=(geometry,material,list)=>{const o=new T.InstancedMesh(geometry,material,list.length),m=new T.Matrix4();list.forEach((p,i)=>o.setMatrixAt(i,m.makeTranslation(...p)));steel.add(o);return o;};
  const tubeY=9.97,out=29.6,tube=new T.CylinderGeometry(.29,.29,out-Z0,far?10:20,1,true).rotateX(Math.PI/2);
  place(tube,post,troughs.map(t=>[t+.02,tubeY,(out+Z0)/2]));
  place(new T.CircleGeometry(.27,far?10:20),dark,troughs.map(t=>[t+.02,tubeY,out-.35]));
  // Outside one row at the kerb; inside three rows 14 m apart, seen over the north wall and through the glass.
  const column=new T.CylinderGeometry(.24,.24,9.3,far?10:20,1,true),neck=new T.CylinderGeometry(.17,.17,.5,far?8:16,1,true),at=(z,y)=>troughs.map(t=>[t+.03,y,z]);
  place(column,post,[27.09,11,-3,-17.2].flatMap(z=>at(z,4.65)));place(neck,post,[27.09,11,-3,-17.2].flatMap(z=>at(z,9.5)));

  // ---- Glass walls ------------------------------------------------------------------------------------------
  const rows=Array.from({length:8},(_,i)=>SILL+ROW*i),mullions=Array.from({length:46},(_,k)=>M0-BAY*k);
  const pane=(x0,z0,x1,z1,y0,y1)=>mesh(walls,green,[x0,y0,z0, x1,y0,z1, x1,y1,z1, x0,y0,z0, x1,y1,z1, x0,y1,z0]);
  const BOX=[[11.5,54.3],[-24.3,-14.9]];                                                  // closed shop boxes in front of the glass
  pane(S,WALL,N,WALL,SILL,HEAD);
  // Clerestory: from the head of the wall to the wave.
  // At both ends it stands back under the tube of the last valley, so that tube and rib feet are out in the open.
  const back=[-73.45,73.72];
  {const xs=steps(...back,far?.8:.4);for(const z of [WALL,BACK])ruled(walls,clear,xs.map(x=>[x,z===WALL?HEAD:9,z]),xs.map(x=>[x,soffit(x),z]));}
  for(const x of mullions){box(walls,bar,x-.035,x+.035,SILL,HEAD,WALL,WALL+.09);box(walls,bar,x-.11,x+.11,.05,HEAD,WALL-.62,WALL-.1);}
  for(const y of rows)box(walls,cap,S,N,y-.03,y+.03,WALL,WALL+.07);
  for(let i=1;i<90;i++){const x=M0-BAY/2*i;box(walls,bar,x-.05,x+.05,HEAD,soffit(x)+.05,WALL-.12,WALL+.04);if(i%2===0)box(walls,bar,x-.07,x+.07,9,soffit(x)+.05,BACK-.1,BACK+.1);}
  box(walls,bar,S-.1,N+.1,HEAD-.02,HEAD+.24,WALL-.3,WALL+.14);box(walls,cap,S-.1,N+.1,HEAD-.16,HEAD-.02,WALL-.2,WALL+.1);box(walls,dark,S,N,0,SILL,WALL-.2,WALL+.06);
  // The two ends: glass either side of a field of louvres over metal panels.
  for(const [x,side,a,b,c,d] of [[N,1,-1.66,10.52,-1.66,10.52],[S,-1,-1.7,13.3,1.3,10.3]]){
    for(const [z0,z1] of [[b,WALL],[BACK,a]])pane(x,z0,x,z1,SILL,HEAD);
    const xs=x+side*.02,[i0,i1]=side>0?[x-.62,x-.1]:[x+.1,x+.62],[o0,o1]=side>0?[x,x+.09]:[x-.09,x];
    for(const z of [...[1,2,3,4].map(k=>b+3.04*k),...[1,2,3,4,5,6,7].map(k=>a-3.04*k)]){if(z>WALL-.3||z<BACK+.3)continue;box(walls,bar,o0,o1,SILL,HEAD,z-.035,z+.035);box(walls,bar,i0,i1,.05,HEAD,z-.11,z+.11);}
    for(const y of rows)for(const [z0,z1] of [[b,WALL],[BACK,a]])box(walls,cap,o0,o1,y-.03,y+.03,z0,z1);
    box(walls,dark,Math.min(xs,x-side*.25),Math.max(xs,x-side*.25),0,HEAD,a,b);
    for(let y=side>0?2.78:.3;y<HEAD-.1;y+=far?.36:.12)for(const [p,q] of y<2.7?[[a,c],[d,b]]:[[a,b]])box(walls,louvre,Math.min(x,x+side*.1),Math.max(x,x+side*.1),y,y+(far?.26:.075),p,q);
    for(let i=0,n=Math.round((d-c)/1.52);i<n;i++){const w=(d-c)/n;box(walls,panel,Math.min(x,x+side*.08),Math.max(x,x+side*.08),.1,2.7,c+w*i+.015,c+w*(i+1)-.015);}
    for(let z=a;z<=b+.01;z+=(b-a)/Math.round((b-a)/3.045))box(walls,bar,side>0?o0:o0-.08,side>0?o1+.08:o1,SILL,HEAD,z-.04,z+.04);
    box(walls,bar,o0-.3,o1+.05,HEAD-.02,HEAD+.24,BACK,WALL);
    const q=back[side>0?1:0];mesh(walls,clear,[q,HEAD,BACK, q,HEAD,WALL, q,soffit(q),WALL, q,HEAD,BACK, q,soffit(q),WALL, q,soffit(q),BACK]);
    box(walls,cap,q-.05,q+.05,9.5,9.6,BACK,WALL);box(walls,bar,Math.min(q,x),Math.max(q,x),HEAD+.1,HEAD+.2,BACK,WALL);
    for(let z=WALL;z>=BACK;z-=3.045)box(walls,bar,q-.05,q+.05,HEAD,soffit(q)+.05,z-.05,z+.05);
  }
  // West side: closed up to the roof of the older station building next to it (8 m), then a parapet panel and glass.
  box(walls,inside,S,N,0,8.1,BACK-.05,BACK+.1);box(walls,cap,S,N,8.1,9,BACK-.1,BACK+.1);

  // ---- Shop boxes, doors and what stands in the hall ----------------------------------------------------------
  for(const [a,b] of BOX){box(fronts,band,a,b,3.3,3.95,WALL,WALL+.5);box(fronts,band,a,a+.35,0,3.3,WALL,WALL+.48);box(fronts,band,b-.35,b,0,3.3,WALL,WALL+.48);
    const n=Math.max(1,Math.round((b-a-.7)/5.3)),w=(b-a-.7)/n;box(fronts,dark,a+.35,b-.35,0,3.3,WALL+.05,WALL+.4);
    for(let i=0;i<n;i++)box(fronts,board,a+.35+w*i+.12,a+.35+w*(i+1)-.12,.12,3.28,WALL+.3,WALL+.46);}
  const DOOR=[62.83,-3.3],steelDoor=mat("#cfccc6",.3,.2,{side:T.DoubleSide});
  for(const x of DOOR){const R=1.47,z=WALL-.35,seg=far?14:28;
    const ring=(y0,y1,r,material,from=0,to=Math.PI*2)=>{const o=new T.Mesh(new T.CylinderGeometry(r,r,y1-y0,seg,1,true,from,to-from),material);o.position.set(x,(y0+y1)/2,z);fronts.add(o);};
    ring(3.05,3.8,R,steelDoor);ring(0,3.05,R-.03,green,.75,2.2);ring(0,3.05,R-.03,green,-2.2,-.75);
    for(const y of [3.1,3.79]){const lid=new T.Mesh(new T.CircleGeometry(R,seg).rotateX(y<3.5?Math.PI/2:-Math.PI/2),y<3.5?dark:steelDoor);lid.position.set(x,y,z);fronts.add(lid);}
    for(const s of [-.75,.75]){const px=x+Math.sin(s)*R,pz=z+Math.cos(s)*R;box(fronts,steelDoor,px-.06,px+.06,0,3.05,pz-.06,pz+.06);}
    for(let i=0;i<2;i++){const leaf=new T.Mesh(new T.PlaneGeometry(2*R-.2,2.9),green);leaf.position.set(x,1.5,z);leaf.rotation.y=.6+i*Math.PI/2;fronts.add(leaf);}
    hk.lettering(fronts,"紅磡站 Hung Hom Station",2.7,.5,x,4.62,WALL+.1,0,"#eef1ee","'Noto Sans TC',sans-serif");}
  box(hall,floor,S,N,-.02,.05,BACK,WALL);
  // Upper floor along the west: seen through the glass in 2022; its exact edge and depth are inferred.
  box(hall,slab,S+6,48,4.2,4.7,BACK,9);box(hall,inside,S+6,48,4.7,5.8,8.9,9);box(hall,lamp,S+7,47,4.13,4.19,8.2,8.5);
  flush();

  // Paving under the roof, only in the viewer: on the map the podium belongs to the area around it.
  if(!detail){const g=group("x");g.name="studio_only_road_extension";const paving=mat("#8b5f56",.95),o=new T.Mesh(new T.BoxGeometry(172,.2,62),paving);hk.masonry(paving,.2,.1,1);o.position.set(3,-.12,4);o.receiveShadow=true;g.add(o);}

  root.userData.detailViews={
    corner:{target:[66,6,18],theta:.95,phi:1.5,distance:62,fieldOfView:52},
    along:{target:[30,7,24],theta:.62,phi:1.36,distance:95,fieldOfView:46},
    door:{target:[62.8,3.4,24],theta:.25,phi:1.53,distance:15,fieldOfView:55},
    soffit:{target:[70,10,27],theta:1.15,phi:1.72,distance:19,fieldOfView:62},
    end:{target:[76,6,0],theta:1.571,phi:1.5,distance:62,fieldOfView:50},
    south:{target:[-74,6,10],theta:-.75,phi:1.42,distance:58,fieldOfView:50},
    west:{target:[0,11,-23],theta:3.3,phi:1.2,distance:120,fieldOfView:50},
    roof:{target:[3,11,3],theta:.5,phi:.5,span:70,frameWidth:185}
  };
  hk.finish();
  return root;
};
