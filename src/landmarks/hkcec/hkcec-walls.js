// Walls, terraces and what stands behind the glass. Plans are sections of the official 3D model at 1.5 to 45 m.
(window.HKCEC_WING=window.HKCEC_WING||{}).walls=K=>{
  const{m,far,wall,bands,flat,top,under,tube,box,body}=K,rev=p=>[...p].reverse();
  const SOFFIT=7.8,BASE=11.3;
  const east=[[-73.9,-79.9],[-77.5,-79.5],[-85.1,-77.7],[-90.4,-50.4],[-94,-17.3],[-94.8,.7],[-94.9,18.7],[-94.2,33.1],[-92.3,54.5],[-91.1,59],[-89.2,62.3],[-86.3,65.3],[-80.9,68.9]];
  const bow=[[-32.2,103],[-23.8,113.4],[-17.1,120.3],[-13.1,123.2],[-7.1,123.7],[-.8,124],[4.3,121.3],[11.8,115.4],[20.6,105.8]];
  const blueE=[[-54.8,84.8],[-48.6,93.9],[-43,97.8],[-32.2,103]],blueW=[[20.6,105.8],[32.4,102.3],[38.5,99.4],[45.6,91.1],[52.4,77.4],[59.3,80]];
  const basis=[[-54.8,84.8],[-48.6,93.8],[-42.8,97.7],[-39,105.2],[-32.7,115.4],[-26.4,122.8],[-20.2,128.2],[-14,132],[-7.1,133.5],[-.5,132.5],[6.3,129.5],[13.2,124.7],[20.2,117.9],[24.5,112.9],[32.3,102.3],[38.5,99.4],[45.6,91.1],[59.3,80]];
  const west=[[59.3,80],[69.7,47.6],[74.4,25.7],[76.6,10.1]],lobby=[[76.6,10.1],[88.2,-16.1],[85.2,-35.4],[78.5,-56.1],[73.9,-84.6]];
  const joint=[[73.9,-84.6],[61.8,-86],[51.4,-96.6],[31.8,-87.8],[28.8,-88],[-18.1,-90.8],[-41,-93.1],[-55.8,-79],[-61.8,-79.3],[-73.9,-79.9]];

  Object.assign(K.plan={},{east,bow,blueE,blueW,basis,west,lobby,joint,SOFFIT,BASE});

  // ---- ground floor: two stone buildings, Expo Drive runs between them under the halls.
  flat(m.under,[...east,...basis,...west.slice(1),[62,6],[64,-20],[60.5,-48],[60.5,-86],...joint.slice(2,-1)],SOFFIT,{down:true});
  const stoneRows=[[m.stone,5.5],[m.paleStone,SOFFIT-5.5]];
  const front=[[m.stone,5.5],[m.paleStone,2],[m.stone,.3]];
  const plain=[[m.foot,5.5],[m.paleStone,SOFFIT-5.5]];
  const ground=(pts,rows=stoneRows)=>bands(pts,0,SOFFIT,rows);
  {const c=[[-93.8,38.9],[-92.3,54.5],[-91.1,59],[-89.2,62.3],[-86.3,65.3],[-79.7,69.7]];ground(c.slice(0,2),front);ground(c.slice(1,5),[[m.stone,1.7],[m.shop,2.2],[m.stone,1.6],[m.paleStone,2],[m.stone,.3]]);ground(c.slice(4),[[m.stone,1.7],[m.shop,2.2],[m.stone,1.6],[m.paleStone,2],[m.stone,.3]]);}
  ground([[-79.7,69.7],[-72.3,74.2]],front);wall(m.front,[[-72.3,74.2],[-54.8,84.8]],0,SOFFIT);
  ground([[-54.8,84.8],[-48.6,93.8],[-42.8,97.7],[-40.2,102.8],[-37.7,100]],plain);
  const arcade=[[-37.7,100],[-33.5,107.6],[-27.6,115.7],[-22.1,121.7],[-17,126],[-11,129],[-5.6,129.7],[-.5,128.8],[4.2,126.5],[10,122.5],[15.9,117.1],[21.8,110.7],[27.3,103.6]];
  wall(m.front,arcade,0,SOFFIT);K.plan.arcade=arcade;
  ground([[27.3,103.6],[29.2,105.1],[32.3,102.3],[38.5,99.4],[45.5,91],[48.3,86],[56.2,79.8],[59.2,80.1],[64.5,64.8],[68.9,49.7]],plain);
  ground([[68.9,49.7],[59.9,49.2],[49.8,48.7],[36.8,47],[22.9,47.3],[19.7,49.8],[10.5,56],[3.8,60],[-9.5,59.2],[-16.2,54],[-24.3,47.6],[-27,44.1],[-40.9,42.1],[-52,41.4],[-81.2,39.7],[-93.8,38.9]]);
  // The way in for cars at the south-east corner (March 2021).
  ground([[-86.1,-73],[-89.4,-56.3],[-93.2,-56.7]]);bands([[-85.1,-77.7],[-86.1,-73]],3.3,SOFFIT,[[m.stone,2.2],[m.paleStone,2.3]]);wall(m.dark,[[-85.1,-77.7],[-78,-76.2],[-79,-71.5],[-86.1,-73]],0,3.3);
ground([[-96.5,-1.2],[-94.6,-3.1],[-94.9,14.2]]);
  wall(m.front,K.plan.eastGlass=[[-93.2,-56.7],[-95.5,-10.8],[-96.5,-1.2]],0,7.5);flat(m.deck,[[-93.2,-56.7],[-95.5,-10.8],[-96.5,-1.2],[-94.6,-3.1],[-90.4,-50.4],[-89,-56.3]],7.52);
  ground([[-94.9,14.2],[-82.6,14.8],[-67.8,15.8],[-57.4,16.4],[-43.9,17.5],[-32.4,18.1],[-15.7,19.9],[21.1,22.1],[31.5,21.8],[38.2,23],[52.3,23.3],[57,19.7],[66.9,17.8],[76,15.1],[77.3,8.9]]);
  ground([[76.9,-65.9],[57.3,-67],[36.8,-67.6],[26.9,-67.3],[19.3,-62.4],[-7.5,-63.6],[-17.1,-70.1],[-25.5,-77.1],[-70.9,-80],[-77.5,-79.5],[-85.1,-77.7]],[[m.stone,SOFFIT]]);
  // Piers along the curved front carry the terrace.
  const edge=K.along(K.out(basis.slice(2,16),-.9),.5),L=edge.at(-1)[2];
  const spots=[3,9.5,16,22.5,29,35.5,42,48.5,60,66.5,73,79.5,86,L-3];
  for(const u of spots){let i=1;while(i<edge.length-1&&edge[i][2]<u)i++;const[a,b]=[edge[i-1],edge[i]],r=Math.atan2(a[1]-b[1],b[0]-a[0]);const c=Math.cos(r),n=Math.sin(r),P=(u,v)=>[b[0]+c*u+n*v,b[1]-n*u+c*v];wall(m.stone,[P(-.85,.75),P(.85,.75),P(.85,-.75),P(-.85,-.75),P(-.85,.75)],0,SOFFIT);}
  for(const x of[-82,-66,-50,-34])for(const z of[23,32])tube(body,m.column,x,SOFFIT/2,z,.55,SOFFIT);for(const x of[-18,-2,14,30,46,62])for(const z of[27.5,39.5])tube(body,m.column,x,SOFFIT/2,z,.55,SOFFIT);

  // ---- the base band and its decks.
  wall(m.stone,[...east.slice(0,-1),[-80.9,68.9]],SOFFIT,BASE);wall(m.paleStone,basis.slice(0,-1),SOFFIT,BASE);wall(m.paleStone,west,SOFFIT,BASE);
  flat(m.deck,[...basis.slice(2,15),...rev(blueW).slice(-2),...rev(bow).slice(1),...rev(blueE).slice(1,2)],BASE-1);

  // ---- terraces: a white parapet, its underside and the floor behind it.
  const terrace=(front,back,y0,y1)=>{wall(m.band,front,y0,y1);flat(m.hoodUnder,[...front,...rev(back)],y0,{down:true});flat(m.deck,[...front,...rev(back)],y1-1.1);wall(m.band,rev(K.out(front,-.3)),y1-1.1,y1);
    const cap=K.out(front,-.3);for(let i=1;i<front.length;i++)K.quad(m.band,[front[i-1][0],y1,front[i-1][1]],[front[i][0],y1,front[i][1]],[cap[i][0],y1,cap[i][1]],[cap[i-1][0],y1,cap[i-1][1]]);
    for(const[a,b]of[[back[0],front[0]],[front.at(-1),back.at(-1)]])wall(m.band,[a,b],y0,y1);
    K.terraces.push({front,y:y1});if(far)wall(m.clear,K.out(front,-.15),y1,y1+.55);};K.terraces=[];
  const low=[[-37.8,100.6],[-33.9,107.5],[-26.1,117.9],[-21.3,122.7],[-14.9,127.7],[-9.5,129.6],[-4,129.8],[-.5,129],[2.7,127.4],[8.2,124],[13.9,119.5],[18.2,114.9],[26.6,104.4]];
  terrace(low,[[-37.1,100.8],...bow,[26,104.2]],16,18.9);
  terrace([[-37.8,100.6],[-33.9,107.5],[-29.9,113.2],[-26.1,117.9],[-21.3,122.7],[-18.3,125],[-15.7,121.5]],[[-37.1,100.8],...bow.slice(0,3),[-15.7,121.4]],23.6,26.2);
  terrace([[2.6,122.4],[4.4,126.6],[9.4,123.1],[13.9,119.5],[18.2,114.9],[26.6,104.4]],[[2.7,122.2],...bow.slice(6),[26,104.2]],23.6,26.2);
  wall(m.teal,K.out([[-16.4,120.8],[-13.1,123.2],[-7.1,123.7],[-.8,124],[2.7,122.2]],.25),23.6,26.2);
  for(const[y0,y1]of[[SOFFIT,BASE],[16,18.8],[23.5,26.3],[31,33.9]]){
    terrace([[-80.9,71.1],[-51.8,89.2]],[[-80.9,68.9],[-54.8,84.8]],y0,y1);
    terrace([[45.6,91.1],[59.3,80]],[[46.2,90.6],[52.4,77.4],[58.8,79.8]],y0,y1);}

  // ---- glass of the arch, with the hall behind it.
  const lidE=under.east,lidW=under.west;
  wall(m.hall,bow,BASE-1,under.bow);
  wall(m.hall,[[-41.5,98.4],[-32.2,103]],(x,z)=>top.east(x,z)-.05,under.bow);wall(m.hall,[[20.6,105.8],[32,102.4]],(x,z)=>top.west(x,z)-.05,under.bow);
  const core=[[-43,97.8],[-31,90],[-12,97],[6,97],[26,90],[45.6,91.1]],inner=(x,z)=>x<-41.5?lidE(x,z):x>32.5?lidW(x,z):under.bow(x,z);
  if(far)wall(m.inside,core,BASE-1,inner);
  const inset=K.out([[-36,101.1],...bow,[28,103.6]],-.8),deep=K.out([[-36,101.1],...bow,[28,103.6]],-4.2);
  Object.assign(K.plan,{core,inner,inset,deep});
  if(far)for(const y of[18.6,26.1])flat(m.floor,[...inset,...rev(core)],y);
  for(const y of[33.3,40.8,48.3,55.8]){const p=inset.map((q,i)=>[q,deep[i]]).filter(([q])=>under.bow(...q)>y+2&&Math.abs(q[0]+6)<(y>50?14:y>44?21:y>37?27:36));
    wall(m.pale,p.map(q=>q[0]),y-.45,y+.45);flat(m.floor,[...p.map(q=>q[0]),...rev(p.map(q=>q[1]))],y-.45,{down:true});}
  // The glazing bars that run across every pane, and the clips of the lobby glass.
  const bars=(k,pts,y0,lid,h=.13)=>{const q=K.out(pts,.1);for(let y=y0;y<66;y+=1.875)wall(k,q,(x,z)=>Math.min(y,lid(x,z)),(x,z)=>Math.min(y+h,lid(x,z)),{step:far?6:3});};
  if(far)bars(m.clip,bow,12.4,under.bow);
  // Round columns just inside; the two at the middle bay are the thickest.
  for(const[x,z,r]of K.plan.posts=[[-12.9,122,.95],[-1,122.7,.95],[4.4,119.8,.7],[11.4,114,.7],[16,109.2,.7],[20.3,104.6,.7],[-17.4,118.6,.7],[-22.9,112.6,.7],[-27.3,107.3,.7],[-31.6,102,.7]]){const h=under.bow(x,z);if(far)tube(body,m.column,x,(h+10)/2,z,r,h-10);}

  // ---- blue glass in bands on both sides of the arch.
  const stripe=[[m.blue,1.3],[m.pale,.575]];
  bands(blueE,BASE-1,lidE,stripe);bands(blueW.slice(0,5),BASE-1,lidW,stripe);bands(blueW.slice(4),BASE-1,33.5,stripe);

  // ---- east: the banded wall, the stone at its ends, the open floor under the roof.
  const TOP=27.6,stoneTop=(x,z)=>z<33.1?TOP:z>40?36.7:TOP+(z-33.1)/6.9*(36.7-TOP);
  // Every seventh course is a darker one (official model: 15.3, 21.5 and 27.7 m; lower at the south end).
  const courses=n=>[[m.stone,n*.886],[m.course,.443],...Array(4).fill([[m.stone,5.759],[m.course,.443]]).flat()],stoneWall=(pts,y0,y1,n=4)=>bands(pts,y0,y1,courses(n));
  stoneWall(east.slice(0,4).map((p,i)=>i===3?[-87.6,-64.7]:p),BASE,TOP,6);
  bands([[-87.6,-64.7],[-90.4,-50.4],[-94,-17.3],[-94.8,.7],[-94.9,18.7],[-94.2,33.1],[-92.3,54.5]],BASE,TOP,[[m.gap,.72],[m.louvre,1.155]]);
  {const c=[...east.slice(0,3),[-89.8,-54],[-74,-54],east[0]];wall(m.stone,c,TOP,31);flat(m.roof,c,31);}
  wall(m.stone,[[-94.2,33.1],[-93.5,41],[-92.3,54.5]],TOP,stoneTop,{step:2});wall(m.stone,rev([[-93.8,33.1],[-93.1,41],[-91.9,54.5],[-90.7,58.8],[-88.9,61.9],[-86.1,64.9],[-80.9,68.4]]),TOP-1.6,stoneTop,{step:2});
  stoneWall(east.slice(8),BASE,36.7);stoneWall([[-80.9,68.9],[-72.3,74.14]],BASE-1,33.9);wall(m.stone,[[-72.3,74.14],[-72.6,74.9]].reverse(),BASE-1,33.9);
  const upE=[[-55.8,-79],[-61.5,-71.1],[-71.1,-55.4],[-76.1,-35.9],[-71.7,-15.6],[-66.4,5.8],[-60.1,24.1],[-55.8,46.8],[-54,53.7],[-59.9,63],[-62.4,65.1],[-58.6,76.8],[-54.8,84.8]];
  flat(m.roof,[...east.slice(0,-1),[-62.4,65.1],...rev(upE).slice(3),[-61.8,-79.3]],25.4);
  wall(m.shade,K.plan.upE=upE,25.4,lidE);
  bands([[-72.3,74.14],[-54.8,84.8]],BASE-1,33.9,stripe);flat(m.roof,[[-86.3,65.3],[-80.9,68.9],[-54.8,84.8],[-58.6,76.8],[-62.4,65.1]],33);
  for(const[x0,x1,z0,z1,y]of[[-77.6,-65,28,42,39.2],[-90,-66,43,62,33.4]]){wall(m.plant,[[x0,z0],[x0,z1],[x1,z1],[x1,z0],[x0,z0]],25.4,y);flat(m.roof,[[x0,z0],[x0,z1],[x1,z1],[x1,z0]],y);}
  for(const[x,z]of[[-81,-49],[-85,-32],[-82,1.5],[-80,15.3]])tube(body,z<-40?m.column:m.shade,x,(26+lidE(x,z))/2,z,.5,lidE(x,z)-26);

  // ---- west: the louvred box, its glass bay, and the dark glass above it.
  const back=K.out(west,-.3);wall(m.green,back,BASE,33.8);
  const cut=(a,b)=>{const q=K.along(west,1).filter(p=>p[1]<=a&&p[1]>=b).map(p=>[p[0],p[1]]);return q.filter((p,i)=>i===0||i===q.length-1||west.some(w=>Math.hypot(w[0]-p[0],w[1]-p[1])<.6));};
  const slats=(pts,pitch,h)=>{for(let y=BASE+.5;y<33;y+=pitch)wall(m.louvre,pts,y,y+h);};
  K.plan.cut=cut;if(far){slats(cut(80,71),1.25,.16);slats(cut(71,58),1.25,.45);slats(cut(58,10),1.25,.74);}
  wall(m.band,west,32.6,33.9);flat(m.roof,[...west,[75.3,12.6],[70.5,22],[61.7,36.2],[56.1,61.5],[52.4,77.4]],33.7);
  const bay=[[69.4,53.4],[70.6,54],[74,40.5],[77.1,25.5],[79.4,10.6],[80.1,4.4],[79.4,3.9]];
  bands(bay,8.4,18.9,[[m.band,2.5],[m.west,6.4],[m.band,1.6]]);flat(m.roof,[...bay,[76.6,10.1],[74.4,25.7],[69.7,47.6]],18.9);flat(m.under,[...bay,[76.6,10.1],[74.4,25.7],[69.7,47.6]],8.4,{down:true});
  bands([[45.6,91.1],[51.5,76.8],[56.1,61.5],[61.7,36.2]],33.5,lidW,[[m.west,1.72],[m.pale,.155]]);wall(m.lobby,[[61.7,36.2],[70.5,22],[76.6,10.1]],33.5,lidW);

  // ---- west: the corner lobby, clear glass from the ground to the roof, floors set back behind it.
  wall(m.lobby,lobby,0,lidW);
  if(far)bars(m.clip,lobby,7.5,lidW,.1);
  // One hall the full height of the glass, about 12 m deep: twin columns 3 m inside, galleries beyond (photographs of 2020, 2022, 2025).
  const wallIn=[[76.6,10.1],[62,6],[64,-20],[60.5,-48],[60.5,-85]],behind=wallIn.slice(1),ledge=[[68.5,5],[76,-14],[73.3,-34],[70.2,-49],[70.2,-65],[74.6,-65.2],[72.3,-84.8]],lidH=(x,z)=>lidW(Math.max(x,66),z),pairs=[[80.7,-6.3,.35,-.77],[83.2,-28.9,-.13,-.84],[79.6,-43.1,-.26,-.81]];
  Object.assign(K.plan,{wallIn,ledge,behind,lidH,pairs});
  if(far){wall(m.inside,wallIn,0,lidH);for(const y of[8.4,16.6,24.1,31.6]){wall(m.band,ledge,y-1,y+.5);flat(m.floor,[...ledge,...rev(behind)],y);flat(m.inside,[...ledge,...rev(behind)],y-1,{down:true});}
  flat(m.floor,[...lobby,...rev(wallIn).slice(0,-1)],.12);for(const[x,z,a,b]of pairs)for(const s of[-1,1])tube(body,m.column,x+a*s,lidW(x,z)/2,z+b*s,.45,lidW(x,z));}

  // ---- south: `convention-plaza` closes this line from 8.6 m to the heights below; only what stands above is drawn here.
  // A plain wall 1.5 m behind it keeps the model from looking hollow when it is shown alone.
  const lidS=(x,z)=>x<-20.5?lidE(x,z):x>33.3?lidW(x,z):(x<6.8?under.mainEast:under.mainWest)(x,z);
  for(const[a,b,t]of[[0,5,40.4],[4,6,47.9],[5,9,40.4],[8,10,37.3]]){const q=joint.slice(a,b);wall(m.stone,q,SOFFIT,8.7);wall(m.dark,q,t-.1,lidS);}wall(m.inside,K.out(joint,-1.5),SOFFIT,lidS);
};
