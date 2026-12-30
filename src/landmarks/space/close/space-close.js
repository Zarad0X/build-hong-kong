// Hong Kong Space Museum, what is only seen from near by: jets, floodlights, railings, the stair's steps, the entrance hall
// as far as the photographs of January 2020 show it, posters, and Cheung Yee's bronze in the pool.
window.SpaceMuseumClose=api=>{
  const {T,hk,M,D,std,clad,tile,face,wall,flat,box,prism,offset,smooth,rod,strip,dome,foot,word,lerp,groups:G,S,H,HS,Y,HALL,TROUGH,POOL,RIM,WATER,DOOR,floorAt,topAt,STEPS,LAWN,NAME,BANK,CRAB,root,detail}=api;
  const group=(parent,name)=>{const g=new T.Group();g.name="space_museum_"+name;parent.add(g);return g;},lights=[],glow=(color,day=.15,night=1)=>{const m=std(color,.6,0,{emissive:color,emissiveIntensity:day});lights.push([m,day,night]);return m;};
  const near=window.HK_PROPS,Q=new T.Object3D(),many=(g,geometry,material,poses,name)=>{const m=new T.InstancedMesh(geometry,material,poses.length);poses.forEach(([p,turn=0,tilt=0,k=1],i)=>{Q.position.set(...p);Q.rotation.set(tilt,turn,0,"YXZ");Q.scale.setScalar(k);Q.updateMatrix();m.setMatrixAt(i,Q.matrix);});m.computeBoundingBox();m.computeBoundingSphere();m.name="space_museum_"+name;g.add(m);return m;};
  const along=(path,step,start=step/2)=>{const out=[];let left=start;for(let i=1;i<path.length;i++){const a=path[i-1],b=path[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);while(left<=l){out.push([lerp(a[0],b[0],left/l),lerp(a[1],b[1],left/l),(b[0]-a[0])/l,(b[1]-a[1])/l]);left+=step;}left-=l;}return out;};
  Object.assign(M,{ball:std("#d8d5cb",.45),jet:std("#e9efef",.2,0,{transparent:true,opacity:.75}),lampHead:std("#3b3a37",.6,.3),lamp:glow("#ffd9a0",.05,1.6),down:glow("#fff0d2",.35,1.5),carpet:std("#504d4b",.95),white:std("#d9d6cd",.85),cabinet:std("#9b9c94",.6),cream:std("#cdb592",.85),blue:std("#33475a",.7),navy:std("#141d3a",.65),counter:std("#8e8c88",.55),counterTop:std("#a5a39f",.35),chrome:std("#c4c4c1",.3,.4),louvre:std("#cfd0cb",.55,.1),nose:M.nose,stud:std("#a3a6a5",.4,.5),notice:std("#c9c8b8",.7),bronze:std("#90968b",.6,.12),bronzeDark:std("#666c62",.68,.12),rust:std("#7a5340",.9),
    pane:std("#20282a",.08,.1,{transparent:true,opacity:.42}),film:std("#c8cccb",.3,0,{transparent:true,opacity:.42})});

  // An own abstract picture of a night sky: what really hangs on the building changes.
  const sky=(seed,w,h,tone)=>hk.canvas(w,h,(k,W,H_)=>{let r=seed*9301+7;const rnd=()=>(r=(r*9301+49297)%233280)/233280,bg=k.createLinearGradient(0,0,W*.4,H_);bg.addColorStop(0,tone[0]);bg.addColorStop(1,tone[1]);k.fillStyle=bg;k.fillRect(0,0,W,H_);for(let i=0;i<26;i++){const x=rnd()*W,y=rnd()*H_,s=(.1+rnd()*.3)*W,g=k.createRadialGradient(x,y,0,x,y,s);g.addColorStop(0,tone[2]);g.addColorStop(1,"rgba(0,0,0,0)");k.fillStyle=g;k.fillRect(0,0,W,H_);}k.fillStyle="#fff";for(let i=0;i<W*H_/700;i++){k.globalAlpha=.3+rnd()*.7;const s=1+rnd()*1.6;k.fillRect(rnd()*W,rnd()*H_,s,s);}k.globalAlpha=1;const x=W*(.35+rnd()*.3),y=H_*(.35+rnd()*.3),R=Math.min(W,H_)*.24,g=k.createRadialGradient(x-R*.4,y-R*.4,R*.1,x,y,R);g.addColorStop(0,tone[3]);g.addColorStop(1,"#0a0d18");k.fillStyle=g;k.beginPath();k.arc(x,y,R,0,7);k.fill();});

  // ---- jets: a white nozzle and one thin arc of water, about every 1.1 m on the trough, closer on the bridge
  {
    const parts=[],ball=new T.IcosahedronGeometry(.042,0).toNonIndexed();parts.push(ball);
    const curve=new T.QuadraticBezierCurve3(new T.Vector3(0,.01,.03),new T.Vector3(0,.05,.33),new T.Vector3(0,-.36,.56)),tube=new T.TubeGeometry(curve,7,.009,4,false),splash=new T.CircleGeometry(.13,9);splash.rotateX(-Math.PI/2);splash.translate(0,-.362,.6);
    const poses=[];
    for(const run of TROUGH.runs)for(const [x,z,tx,tz] of along(foot(TROUGH.top,run),1.12))poses.push([[x-tz*.02,.415,z+tx*.02],Math.atan2(-tz,tx)]);
    for(const [path,y] of [[[[41,-5.6],[42.6,-4.95],[44.05,-5.45],[45,-5.32]],.33],[[[45,-2.33],[40.6,-2]],.33]])for(const [x,z,tx,tz] of along(path,.62)){const north=z<-4,nx=north?tz:tz,nz=north?-tx:-tx;poses.push([[x+nx*.02,y+.08,z+nz*.02],Math.atan2(nx,nz)]);}
    many(G.pool,ball,M.ball,poses,"nozzles");many(G.pool,tube,M.jet,poses,"jets").userData.ground=true;many(G.pool,splash,M.jet,poses,"splashes").userData.ground=true;
    // Floodlights stand in the trough against the outer wall and look up at the dome.
    const at=TROUGH.runs.flatMap(run=>along(foot(TROUGH.grate-.16,run),1.1));
    many(G.pool,new T.BoxGeometry(.34,.2,.2),M.lampHead,at.map(([x,z,tx,tz])=>[[x,.3,z],Math.atan2(tz,-tx),-.5]),"floodlights");
    many(G.pool,new T.PlaneGeometry(.29,.15),M.lamp,at.map(([x,z,tx,tz])=>[[x+tz*.115,.355,z-tx*.115],Math.atan2(tz,-tx),-.5]),"floodlight_glass");
    // Louvred openings in the foot of the seat, two by two.
    const louvre=new T.BoxGeometry(.86,.018,.03),frames=[],slats=[];
    for(let i=1;i<POOL.length;i++){const e=[POOL[i-1],POOL[i]],f=offset(e,.07);for(const [x,z,tx,tz] of along(f,11,4.6))for(const s of [-.5,.5]){const p=[x+tx*s*1.02,z+tz*s*1.02],turn=Math.atan2(-tz,tx);frames.push([[p[0]+tz*.012,.1,p[1]-tx*.012],turn]);for(let k=0;k<5;k++)slats.push([[p[0]-tz*.01,.015+k*.045,p[1]+tx*.01],turn,.6]);}}
    many(G.pool,new T.BoxGeometry(.92,.25,.02),M.slot,frames,"rim_openings");many(G.pool,louvre,M.lampHead,slats,"rim_louvres");
    // Two grey control boxes by the south-east side of the dome, October 2022.
    for(const q of [17.7,18]){const p=dome(q,.6,1.05);box(G.pool,M.cabinet,p[0]-.42,p[0]+.42,.1,1.3,p[2]-.16,p[2]+.16);}
  }

  // ---- railings: square posts, round bars
  const rail=(g,path,{h=.98,bars=3,step=1.5,r=.02,post=.024}={})=>{
    let run=0;const total=path.slice(1).reduce((s,p,i)=>s+Math.hypot(p[0]-path[i][0],p[2]-path[i][2]),0),n=Math.max(1,Math.round(total/step));
    for(let i=1;i<path.length;i++)for(let k=0;k<bars;k++){const y=h*(k===0?1:1-k*(.78/(bars)));rod(g,M.chrome,[path[i-1][0],path[i-1][1]+y,path[i-1][2]],[path[i][0],path[i][1]+y,path[i][2]],k===0?r*1.25:r*.8,7);}
    for(let j=0;j<=n;j++){const want=j/n*total;run=0;for(let i=1;i<path.length;i++){const a=path[i-1],b=path[i],l=Math.hypot(b[0]-a[0],b[2]-a[2]);if(want<=run+l+1e-6){const t=l?clampT((want-run)/l):0;const p=[0,1,2].map(q=>lerp(a[q],b[q],t));rod(g,M.chrome,p,[p[0],p[1]+h,p[2]],post,4);break;}run+=l;}}
  };
  function clampT(t){return Math.min(1,Math.max(0,t));}
  {
    const r=group(G.stair,"bridge_rails");
    rail(r,[[46.65,.02,-4.88],[45.5,.5,-4.95],[44.1,.5,-5.1],[42.7,.5,-4.72],[41.7,.5,-5]],{step:1.35});
    rail(r,[[46.65,.02,-2.62],[45.5,.5,-2.52],[42.8,.5,-2.35],[40.9,.5,-2.25]],{step:1.35});
    const e=group(G.entrance,"entrance_rails");
    rail(e,[...STEPS.slice(0,6).map((s,i)=>[s[2][0]-.05,.125*(i+1)-.1,s[2][1]+.05]),[-7.35,Y,-18.65]],{h:.95,bars:4,step:1.6,r:.024});
    rail(e,[...STEPS.slice(0,6).map((s,i)=>[s[0][0]-.12,.125*(i+1)-.1,s[0][1]+.1]),[-3,Y,-22.7],[-3.42,Y,-21.2],[-4.22,Y,-19.05],[-5.62,Y,-15.65],[-6.72,Y,-11.8],[-7.2,Y,-8.1],[-5.2,Y,-5.1]],{h:.95,bars:4,step:1.6,r:.024});
  }

  // ---- the spiral stair: steps, the lamp by the upper door, the doors
  {
    const n=26,{o1,i1}=S.lines,g=group(G.stair,"steps");
    for(let i=0;i<n;i++){const p=t=>{const f=(S.a0+S.sweep*t)*Math.PI/180;return [S.x+Math.cos(f)*(S.out-.13),S.z+Math.sin(f)*(S.out-.13),S.x+Math.cos(f)*(S.in+.13),S.z+Math.sin(f)*(S.in+.13)];};
      const a=p(i/n),b=p((i+1)/n),y0=floorAt(i/n)-.02,y1=floorAt((i+1)/n);wall(g,M.paving,[a[0],a[1]],[a[2],a[3]],y0-.05,y1);wall(g,M.nose,[a[0]-(b[0]-a[0])*.03,a[1]-(b[1]-a[1])*.03],[a[2]-(b[2]-a[2])*.03,a[3]-(b[3]-a[3])*.03],y1-.04,y1+.004);flat(g,M.paving,[[a[0],a[1]],[b[0],b[1]],[b[2],b[3]],[a[2],a[3]]],y1);}
    const a=o1.at(-2),b=o1.at(-1),c=i1.at(-1),d=i1.at(-2);flat(g,M.paving,[[a[0],a[1]],[b[0],b[1]],[c[0],c[1]],[d[0],d[1]]],floorAt(1));
    // lamp: a globe on a pole, a floodlight and a dark box on the parapet, rust below
    const e=[lerp(a[0],b[0],.62)+.02,lerp(a[1],b[1],.62)-.02],top=topAt(1);rod(g,M.lampHead,[e[0],top,e[1]],[e[0],top+.62,e[1]],.03);
    M.globe=glow("#e8d8a0",.12,1.2);const s=new T.Mesh(new T.SphereGeometry(.17,16,12),M.globe);s.position.set(e[0],top+.74,e[1]);g.add(s);box(g,M.lampHead,e[0]-.34,e[0]-.1,top+.02,top+.2,e[1]-.1,e[1]+.1);box(g,M.lampHead,e[0]+.08,e[0]+.34,top+.28,top+.44,e[1]-.08,e[1]+.08);
    // lower door: frame, two leaves, notice
    const q=(t,y,o)=>dome(lerp(DOOR.low[0],DOOR.low[1],t),y,o).slice(0,3),[,,y0,y1]=DOOR.low;for(const t of [0,.68,1])rod(g,M.black,q(t,y0,.045),q(t,y1,.045),.022,4);rod(g,M.black,q(0,y1,.045),q(1,y1,.045),.022,4);
    face(g,M.notice,[q(.24,1.62,.07),q(.44,1.62,.07),q(.44,1.8,.07),q(.24,1.8,.07)],[[0,0],[1,0],[1,1],[0,1]]);
    for(let k=1;k<5;k++)rod(g,M.lampHead,dome(DOOR.vent[0],lerp(DOOR.vent[2],DOOR.vent[3],k/5),.05).slice(0,3),dome(DOOR.vent[1],lerp(DOOR.vent[2],DOOR.vent[3],k/5),.05).slice(0,3),.012,4);
  }

  // ---- entrance: tactile strip, ceiling lights, the glass wall with its open doors
  const hall=group(root,"hall"),inside=group(hall,"inside"),X0=-15.4,Z0=HALL.z,DX=[-14.7,-11.9],DH=3.05;
  {
    const s=STEPS[5],t=[[-3.3,-25.4],[-8.95,-25.55],[-11.05,-22.05]],o=offset(t,.42),studs=[];for(let i=1;i<3;i++){const a=t[i-1],b=t[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);for(let k=0;k<l/.12;k++)for(let j=0;j<4;j++){const u=k*.12/l;studs.push([[lerp(a[0],b[0],u)-(b[1]-a[1])/l*(-.0)+(b[1]-a[1])/l*(.1+j*.11),Y+.006,lerp(a[1],b[1],u)-(b[0]-a[0])/l*(.1+j*.11)]]);}}
    many(G.entrance,new T.CylinderGeometry(.022,.028,.012,6),M.stud,studs,"tactile_studs");
    const spots=[];for(let x=-14;x<-2;x+=2.1)for(let z=-18;z<-5.4;z+=2.1){const west=-8.6-(z+19)*.42,eastX=z<-12?-1.2-(z+19)*.42:-4.7;if(x>west+.6&&x<eastX-.5)spots.push([[x,H.box-.012,z],0,Math.PI/2]);}
    for(let x=-43;x<-17;x+=2.6)spots.push([[x,HS.foot,-3.6],0,Math.PI/2]);
    many(G.entrance,new T.CircleGeometry(.09,12),M.down,spots,"soffit_lights");
  }
  {
    // Glass from wall to dome, steel posts and rails; the doors stand open.
    const eastAt=y=>{let q=4.6;for(let k=0;k<40;k++){const p=dome(q,y);q+=(Z0-p[2])*.08;}return dome(q,y)[0];},rows=[Y,DH,5.3,H.box],posts=[];
    for(let x=X0;x<-4.2;x+=1.4)posts.push(x);
    for(let j=0;j<3;j++){const e=Math.min(eastAt(rows[j]+.1),eastAt(rows[j+1]));const list=j===0?[[X0,DX[0]],[DX[1],e]]:[[X0,e]];for(const [a,b] of list){const m=new T.Mesh(new T.PlaneGeometry(b-a,rows[j+1]-rows[j]),M.pane);m.position.set((a+b)/2,(rows[j]+rows[j+1])/2,Z0);m.rotation.y=Math.PI;m.renderOrder=2;hall.add(m);}rod(hall,M.steel,[X0,rows[j+1]-.03,Z0],[e,rows[j+1]-.03,Z0],.045,4);}
    for(const x of posts){const open=x>DX[0]+.05&&x<DX[1]-.05,top=x>-5?6:H.box;rod(hall,M.steel,[x,open?DH:Y,Z0],[x,top,Z0],.05,4);}
    for(const x of DX)rod(hall,M.steel,[x,Y,Z0],[x,DH,Z0],.05,4);
    for(const [x,a] of [[DX[0]+.05,1.45],[DX[1]-.05,Math.PI-1.45]]){const leaf=new T.Group();leaf.position.set(x,Y,Z0+.06);leaf.rotation.y=-a;const p=new T.Mesh(new T.PlaneGeometry(1.24,2.2),M.pane.clone());p.material.side=T.DoubleSide;p.position.set(.62,1.12,0);const f=new T.Mesh(new T.PlaneGeometry(1.2,1.05),M.film);f.material.side=T.DoubleSide;f.position.set(.62,.85,.012);leaf.add(p,f);hall.add(leaf);}
    const film=new T.Mesh(new T.PlaneGeometry(1.3,1.1),M.film);film.position.set(DX[1]+.75,Y+.95,Z0-.03);film.rotation.y=Math.PI;hall.add(film);
  }
  // The hall is lit warm (photographs of 2020): what stands inside it gets light of its own.
  for(const [k,v] of [["cream",.42],["white",.40],["carpet",.22],["counter",.28],["counterTop",.28],["blue",.3]]){M[k].emissive=M[k].color.clone().multiply(new T.Color(1,.84,.62));M[k].emissiveIntensity=v;}
  // ---- the hall itself, as photographed in January 2020; the depth is a guess, everything beyond is closed
  {
    const g=inside,back=14.6,W=-21,duskline=[];const domeEdge=Array.from({length:13},(_,i)=>{const p=dome(lerp(4.75,9.75,i/12),1.6);return [p[0]-.02,p[2]];});
    const floor=[[W,-2.75],[X0,-2.75],[X0,Z0],...domeEdge,[domeEdge.at(-1)[0],back],[W,back]];
    flat(g,M.carpet,floor,Y);const lid=Array.from({length:13},(_,i)=>{const p=dome(lerp(4.6,10.2,i/12),H.box,-.25);return [p[0],p[2]];});flat(g,M.white,[...floor.slice(0,4),...lid,[lid.at(-1)[0],back],[W,back]],H.box-.05,true);
    // walls: tile, seen from inside
    wall(g,M.wall,[W,back],[W,-2.75],Y,H.box);wall(g,M.wall,[W,-2.75],[X0,-2.75],Y,H.box,2);wall(g,M.wall,[X0,-2.75],[X0,Z0],Y,H.box);wall(g,M.wall,[domeEdge.at(-1)[0]+4,back],[W,back],Y,H.box);
    // upper floor on the west with its tiled balcony, a dark opening behind it; beam with a black slot over the doors
    flat(g,M.white,[[W,-2.75],[X0,-2.75],[X0,back],[W,back]],4.15,true);wall(g,M.wall,[X0,back],[X0,-2.75],4.15,5.45);flat(g,M.edge,[[X0,back],[X0-.3,back],[X0-.3,-2.75],[X0,-2.75]],5.45);wall(g,M.dark,[X0-1.2,back],[X0-1.2,-2.75],4.2,H.box-.06);
    box(g,M.cream,X0,-10.6,4.05,5.15,-3.4,-2.75);box(g,M.dark,X0+.01,-10.61,4.62,4.86,-2.76,-2.735);box(g,M.wall,-10.9,-10.1,Y,H.box-.06,-3.5,-2.7);
    // information counter: blue wall with a grey canopy, the counter bends out into the hall
    const A=[-18.6,4.6],B=[-16.1,-1.9],t=[(B[0]-A[0])/6.96,(B[1]-A[1])/6.96],nrm=[-t[1],t[0]];                     // the wall faces the hall, to the east
    wall(g,M.blue,A,B,Y,3.5);const at=(s,o)=>[A[0]+t[0]*s+nrm[0]*o,A[1]+t[1]*s+nrm[1]*o];for(let s=1.16;s<6.9;s+=1.16){const p=at(s,.012);rod(g,M.navy,[p[0],Y,p[1]],[p[0],3.5,p[1]],.008,3);}
    prism(g,M.counterTop,[at(-.1,-.1),at(-.1,1.5),at(7,1.1),at(7,-.1)],3.5,3.78);
    const arc=Array.from({length:19},(_,i)=>{const f=Math.PI*i/18;return at(3.35-3.1*Math.cos(f),.5+2*Math.sin(f)**.8);}),arcIn=offset(arc,arc[9]&&-.42),rev=[...arc].reverse(),revIn=[...arcIn].reverse();
    for(let i=1;i<arc.length;i++){const quad=[arc[i-1],arc[i],arcIn[i],arcIn[i-1]];wall(g,M.counter,arc[i],arc[i-1],Y,Y+1.02);wall(g,M.counter,arc[i-1],arc[i],Y,Y+1.02);wall(g,M.counter,arcIn[i-1],arcIn[i],Y,Y+.98);wall(g,M.counter,arcIn[i],arcIn[i-1],Y,Y+.98);flat(g,M.counterTop,quad,Y+1.04);flat(g,M.counterTop,quad,Y+1.01,true);}
    const sign=at(3.4,.05),angle=Math.atan2(nrm[0],nrm[1]),plate=new T.Mesh(new T.BoxGeometry(2.5,.36,.05),std("#6d5a4c",.4,.4));plate.position.set(sign[0],2.62,sign[1]);plate.rotation.y=angle;g.add(plate);word(g,"詢問處 Information Counter",2.25,.24,[sign[0]+nrm[0]*.03,2.62,sign[1]+nrm[1]*.03],angle,"bold",1,"#efe9da");
    // dark blue arch round the way into the Hall of the Cosmos; the round opening of the Space Theatre above, reached by a bridge
    const patch=(q0,y0,rq,ry,o,m,ring=0,flatFoot=false)=>{const n=28,c=dome(q0,y0,o).slice(0,3),rows=ring?1:5,P=(k,s)=>{const f=k/n*Math.PI*2,q=q0+Math.cos(f)*rq*s,y=y0+Math.sin(f)*ry*s;return dome(q,flatFoot?Math.max(Y+.01,y):y,o).slice(0,3);};for(let k=0;k<n;k++)if(ring)face(g,m,[P(k,ring),P(k,1),P(k+1,1),P(k+1,ring)],[[0,0],[1,0],[1,1],[0,1]]);else for(let j=0;j<rows;j++){const a=j/rows,b=(j+1)/rows;if(j)face(g,m,[P(k,a),P(k,b),P(k+1,b),P(k+1,a)],[[0,0],[1,0],[1,1],[0,1]]);else face(g,m,[c,P(k,b),P(k+1,b)],[[0,0],[1,0],[1,1]]);}};
    patch(7.55,.9,.95,3.15,.05,M.navy,0,true);patch(7.35,.9,.38,1.75,.09,M.black,0,true);patch(8.85,5.75,.47,1.62,.05,M.black);patch(8.85,5.75,.53,1.82,.09,M.cream,.88);
    {const c=dome(7.95,2.7,.12),n=dome(7.95,2.7,1.12),a=Math.atan2(n[0]-c[0],n[2]-c[2]);word(g,"宇宙展覽廳",1.7,.34,[lerp(c[0],n[0],.06),3.0,lerp(c[2],n[2],.06)],a,"bold",1,"#f3f4f6");word(g,"Hall of The Cosmos",1.7,.2,[lerp(c[0],n[0],.03),2.66,lerp(c[2],n[2],.03)],a,"bold",1,"#f3f4f6");}
    {
      const d=dome(8.85,4.4),a=[d[0]+.5,d[2]-.95],b=[-10.6,8.4],c=[X0,8.4],w=1.9,n1=[a,b,c],n2=[[d[0]+.5,d[2]+.95],[-10.4,8.4+w],[X0,8.4+w]];
      flat(g,M.carpet,[...n1,...[...n2].reverse()],4.42);flat(g,M.white,[...n1,...[...n2].reverse()],3.75,true);
      const art=hk.canvas(1024,128,(k,W_,H_)=>{const r=hk.rng?.("space-nebula")??Math.random,bg=k.createLinearGradient(0,0,W_,0);bg.addColorStop(0,"#1c1f3f");bg.addColorStop(.5,"#4a4f86");bg.addColorStop(1,"#6a4a5a");k.fillStyle=bg;k.fillRect(0,0,W_,H_);for(let i=0;i<60;i++){const x=(i*173.3)%W_,y=(i*57.7)%H_,s=20+(i*31)%70,q=k.createRadialGradient(x,y,0,x,y,s);q.addColorStop(0,["rgba(190,170,220,.35)","rgba(120,150,220,.35)","rgba(230,170,140,.25)"][i%3]);q.addColorStop(1,"rgba(0,0,0,0)");k.fillStyle=q;k.fillRect(x-s,y-s,s*2,s*2);}k.fillStyle="#fff";for(let i=0;i<220;i++)k.fillRect((i*97.7)%W_,(i*41.3)%H_,1.6,1.6);});
      M.nebula=std("#ffffff",.3,0,{map:art,side:T.DoubleSide});for(const path of [n1,n2])for(let i=1;i<3;i++){const [p,q]=[path[i-1],path[i]];wall(g,M.cream,p,q,3.75,4.5);wall(g,M.cream,q,p,3.75,4.5);const o=offset([p,q],path===n1?-.012:.012);path===n1?wall(g,M.dark,o[0],o[1],3.98,4.2):wall(g,M.dark,o[1],o[0],3.98,4.2);const l=Math.hypot(q[0]-p[0],q[1]-p[1]);face(g,M.nebula,[[p[0],4.6,p[1]],[q[0],4.6,q[1]],[q[0],5.4,q[1]],[p[0],5.4,p[1]]],[[0,0],[l/7,0],[l/7,1],[0,1]]);rod(g,M.chrome,[p[0],5.47,p[1]],[q[0],5.47,q[1]],.03);}
    }
    // stair to the upper floor (its place in the hall is a guess)
    {const n=21,z0=10.6,x=[-20.4,-17.6],run=.29,r=3.4/n;for(let i=0;i<n;i++){const zz=z0-i*run,y=Y+(i+1)*r;wall(g,M.carpet,[x[0],zz],[x[1],zz],y-r,y);flat(g,M.carpet,[[x[0],zz],[x[0],zz-run],[x[1],zz-run],[x[1],zz]],y);rod(g,M.steel,[x[0],y-.01,zz],[x[1],y-.01,zz],.03,4);}for(const xx of [x[0]+.08,(x[0]+x[1])/2,x[1]]){const e=[[xx,Y+.12,z0],[xx,Y+.12+3.4,z0-n*run],[xx,Y+.88+3.4,z0-n*run],[xx,Y+.88,z0]],uv=[[0,0],[1,0],[1,1],[0,1]];face(g,M.pane,e,uv);face(g,M.pane,[...e].reverse(),uv);for(let i=0;i<=n;i+=3)rod(g,M.chrome,[xx,Y+i*r,z0-i*run],[xx,Y+.95+i*r,z0-i*run],.02,5);}for(const xx of [x[0]+.08,(x[0]+x[1])/2,x[1]])rod(g,M.chrome,[xx,Y+.95,z0],[xx,Y+.95+3.4,z0-n*run],.03);}
    // ceiling lights, dark show cases at the far end, tactile path from the doors
    const lamps=[];for(let x=-14.4;x<-6;x+=1.9)for(let z=-3.6;z<14;z+=2.1){const p=domeEdge.reduce((m,e)=>Math.abs(e[1]-z)<Math.abs(m[1]-z)?e:m);if(x<p[0]-.8)lamps.push([[x,H.box-.062,z],0,Math.PI/2]);}for(let z=-1.6;z<14;z+=2.1)lamps.push([[-16.8,4.14,z],0,Math.PI/2],[[-19.4,4.14,z],0,Math.PI/2]);
    many(g,new T.CircleGeometry(.1,12),M.down,lamps,"hall_lights");
    {const map=sky(31,512,384,["#123048","#08101c","rgba(60,150,190,.25)","#7aa8c8"]);M.show=std("#ffffff",.4,0,{map,emissive:"#ffffff",emissiveMap:map,emissiveIntensity:.5});}box(g,M.black,-14.8,-5.6,Y,3.3,back-.55,back-.02);for(let i=0;i<4;i++)flatPanel(g,M.show,-14+i*2.2,2,back-.6,1.9,1.5);
    const path=[];for(let z=Z0+.4;z<5;z+=.15)for(const o of [-.2,-.07,.07,.2])path.push([[-13.3+o,Y+.008,z]]);many(g,new T.BoxGeometry(.03,.008,.11),M.stud,path,"hall_tactile");
    // Light that the photographs show inside, so that the hall is not a black hole behind its glass.
    for(const m of [M.white,M.cream,M.carpet]){m.emissive=new T.Color(m.color);m.emissiveIntensity=.2;lights.push([m,.2,.3]);}
  }
  function flatPanel(g,m,x,y,z,w,h){face(g,m,[[x+w/2,y-h/2,z],[x-w/2,y-h/2,z],[x-w/2,y+h/2,z],[x+w/2,y+h/2,z]],[[0,0],[1,0],[1,1],[0,1]]);}

  // ---- pictures on the building. What hangs there changes: every one is an own abstract drawing, without words
  const picture=(g,map,w,h,p,angle,frame=.06)=>{const m=std("#ffffff",.45,0,{map}),q=new T.Mesh(new T.PlaneGeometry(w,h),m),b=new T.Mesh(new T.BoxGeometry(w+frame*2,h+frame*2,.05),M.steel);for(const [o,d] of [[b,.03],[q,.085]]){o.position.set(p[0]+Math.sin(angle)*d,p[1],p[2]+Math.cos(angle)*d);o.rotation.y=angle;g.add(o);}};
  {
    const g=group(G.wing,"pictures"),N=Math.atan2(-.034,-1),zAt=x=>lerp(-5.12,-4.8,(-21.6-x)/23.6),low=x=>lerp(-3.1,-2.4,(-15.4-x)/28.2);
    picture(g,sky(3,256,640,["#101a3c","#050814","rgba(60,90,190,.22)","#c9a27a"]),2.35,6.1,[-25,7.35,zAt(-25)],N);picture(g,sky(8,256,640,["#0c2a3a","#04080f","rgba(40,150,160,.2)","#9fb7d6"]),2.35,6.1,[-28.2,7.35,zAt(-28.2)],N);
    picture(g,sky(5,320,512,["#14233f","#070a16","rgba(80,190,150,.2)","#7fc6b0"]),1.15,1.8,[-16.6,1.75,low(-16.6)],N,.05);picture(g,sky(6,320,512,["#d8dee6","#c3ccd8","rgba(80,110,170,.12)","#7d8fb0"]),.9,1.55,[-18.3,1.75,low(-18.3)],N,.05);
    for(let i=0;i<5;i++)picture(g,sky(11+i,256,384,[["#1c1840","#3a1c2c","#102c2c","#2c2410","#182440"][i],"#06070d","rgba(150,110,170,.16)",["#d0b070","#c07860","#80b0a0","#d8c890","#90a0d0"][i]]),.95,1.4,[-23-i*2.6,1.75,low(-23-i*2.6)],N,.05);
    picture(G.wing,sky(21,1024,512,["#0a1420","#04060c","rgba(190,140,50,.14)","#d9b258"]),13,5.9,[-45.06,6.95,5.4],-Math.PI/2+.015,.08);
  }
  // Dark opening under the west end.
  box(G.wing,M.dark,-43.9,-43.62,.1,2.9,1,14);

  // ---- south: louvred screens and glass bars under the hanging wall
  {
    const slats=[],posts=[];for(let i=0;i<14;i++){const x=-13.2+i*1.25;posts.push([[x,1.5,x<-7.4?18.75:18.2]]);for(let k=0;k<9;k++)slats.push([[x+.62,.98+k*.125,x<-7.4?18.75:18.2],0,.7]);}posts.push([[4.3,1.5,18.2]]);
    many(G.wing,new T.BoxGeometry(1.14,.02,.1),M.louvre,slats,"south_louvres");many(G.wing,new T.BoxGeometry(.07,1.25,.12),M.louvre,posts,"south_louvre_posts");
    for(let x=-43;x<4;x+=1.45)rod(G.wing,M.lampHead,[x,.4,x<-6.4?18.36:17.86],[x,3.3,x<-6.4?18.36:17.86],.03,4);
    // steel bars in the triangular ends of the roof light
    const a=[-10.2,10.9,20.1],b=[-6.5,15,16];for(const t of [.3,.55,.8]){const p=[lerp(a[0],-6.4,t),0,lerp(a[2],16.2,t)];rod(G.roof,M.steel,[p[0],H.roof+.8,p[2]],[p[0],lerp(a[1],b[1],t)-.05,p[2]],.045,4);}
    for(const t of [.25,.45,.65,.85]){const p=[-21.5+(5.2*(1-t)),lerp(H.roof,15,t),lerp(4.8,16.5,t)];rod(G.roof,M.steel,[p[0]-.05,H.roof,p[2]],[p[0]-.05,p[1],p[2]],.05,4);}
  }
  // The lower half of the tiled slope: raised strips of uneven length, lying up and down the slope.
  {
    const lo=[[-16.3,H.roof,4.8],[-6.3,H.roof,9.4]],hi=[[-21.5,15.5,16.5],[-6.5,15.5,16]],P=(s,t,o)=>{const a=[0,1,2].map(k=>lerp(lo[0][k],hi[0][k],t)),b=[0,1,2].map(k=>lerp(lo[1][k],hi[1][k],t)),p=[0,1,2].map(k=>lerp(a[k],b[k],s));return [p[0]+.02*o,p[1]+o*.88,p[2]-o*.47];};
    const T0=[.02,.02,.05,.03,.1,.02,.08,.16,.1,.02,.06],T1=[.44,.34,.46,.3,.42,.27,.36,.47,.38,.3,.46];
    for(let i=0;i<11;i++){const s0=.06+i*.083,s1=s0+.045,t0=T0[i],t1=T1[i],o=.11,u=[[s0*12,t0*13],[s1*12,t0*13],[s1*12,t1*13],[s0*12,t1*13]];face(G.roof,M.wall,[P(s1,t0,o),P(s0,t0,o),P(s0,t1,o),P(s1,t1,o)],[u[1],u[0],u[3],u[2]]);
      for(const [a,b] of [[[s0,t0],[s0,t1]],[[s0,t1],[s1,t1]],[[s1,t1],[s1,t0]],[[s1,t0],[s0,t0]]])face(G.roof,M.edge,[P(...a,0),P(...b,0),P(...b,o),P(...a,o)],[[0,0],[1,0],[1,.11],[0,.11]]);}
  }
  // Lines between the roof's bays.
  {for(let x=-40;x<-1;x+=4.2)flat(G.roof,M.line,[[x,-4],[x+.12,-4],[x+.12,x<-21.8||x>-6?14.5:4.2],[x,x<-21.8||x>-6?14.5:4.2]].filter(p=>p[0]<-3.6),H.roof+.03);for(let z=0;z<4.5;z+=4.2)flat(G.roof,M.line,[[-24,z],[-3.6,z],[-3.6,z+.12],[-24,z+.12]],H.roof+.032);}
  // A low kerb holds the lawn along the steps and the platform.
  {const e=[[-15.9,-24.5],[-11,-21.5],[-7.3,-18.5],[-9.9,-16.9]],q=offset(e,.14),y=[.16,.8,.8,.8];for(let i=1;i<e.length;i++){const a=[y[i-1],y[i]];wall(G.ground,M.brick,e[i],e[i-1],-.05,[a[1],a[0]]);wall(G.ground,M.brick,q[i-1],q[i],-.05,a);face(G.ground,M.brick,[[e[i][0],y[i],e[i][1]],[q[i][0],y[i],q[i][1]],[q[i-1][0],y[i-1],q[i-1][1]],[e[i-1][0],y[i-1],e[i-1][1]]],[[0,0],[.14,0],[.14,3],[0,3]]);}}
  // Floodlights in the grass; the banyan's hanging roots.
  {
    const spots=[[-21,.55,-13],[-24,.5,-14.6],[-19.8,.55,-10.6]];for(const [x,y,z] of spots)box(G.garden,M.lampHead,x-.2,x+.2,y-.05,y+.2,z-.13,z+.13);
    M.root=std("#5b4b3f",.95);const r=hk.rng("space-roots");for(let i=0;i<34;i++){const a=r()*6.283,d=.25+r()*.75,x=-29.5+Math.cos(a)*d,z=-10.6+Math.sin(a)*d;rod(G.garden,M.root,[x+Math.cos(a)*.2,.1,z+Math.sin(a)*.2],[x-Math.cos(a)*.1,3.2+r()*2.4,z-Math.sin(a)*.1],.03+r()*.06,5);}for(let i=0;i<26;i++){const a=r()*6.283,d=1.2+r()*2.6,x=-29.5+Math.cos(a)*d,z=-10.6+Math.sin(a)*d;rod(G.garden,M.root,[x,2.4+r()*1.6,z],[x+.05,8.4,z],.012,3);}
  }

  // Forty years of weather on the bronze: pale green on the upper sides, brown black under them, in patches.
  for(const m of [M.bronze,M.bronzeDark])hk.shader(m,"space-bronze-v1",`{vec3 p=hkPos*3.;float a=.5+.5*sin(p.x*3.1+sin(p.y*4.3)*1.7)*sin(p.z*2.7+sin(p.y*2.9+p.x)*1.9),b=.5+.5*sin(p.y*9.+p.x*5.)*sin(p.z*7.+p.x*3.);
    outgoingLight*=mix(vec3(.46,.42,.36),vec3(1.12,1.14,1.08),smoothstep(.2,.8,a*.7+b*.3));}`,{},"");
  // ---- ★ "Fook Bor General", Cheung Yee, bronze, 1984: eight jointed legs, a flat body, two raised claws
  {
    const g=group(G.art,"crab"),[X,Z]=CRAB,limb=(a,b,r0,r1,m=M.bronze,flat_=.8)=>{const A=new T.Vector3(...a),d=new T.Vector3(...b).sub(A),l=d.length(),c=new T.CylinderGeometry(r1,r0,l,9,3);const p=c.attributes.position;for(let i=0;i<p.count;i++){const t=p.getY(i)/l+.5,k=1+.16*Math.sin(t*Math.PI*2);p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k*flat_);}c.computeVertexNormals();const o=new T.Mesh(c,m);o.position.copy(A).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize());g.add(o);return o;},knob=(p,r,m=M.bronze)=>{const o=new T.Mesh(new T.SphereGeometry(r,7,4),m);o.position.set(...p);g.add(o);};
    const plate=new T.Shape([[-.62,-.3],[-.3,-.42],[.3,-.42],[.62,-.3],[.5,.12],[.18,.42],[-.18,.42],[-.5,.12]].map(p=>new T.Vector2(...p))),pg=new T.ExtrudeGeometry(plate,{depth:.05,bevelEnabled:true,bevelSize:.03,bevelThickness:.03,bevelSegments:2});pg.rotateX(-Math.PI/2);const body=new T.Mesh(pg,M.bronze);body.position.set(X,1.79,Z);body.rotation.y=.5;g.add(body);
    for(const s of [-1,1]){const k=new T.Mesh(new T.ConeGeometry(.3,.62,4,1),M.bronze);k.scale.set(1,1,.22);k.position.set(X+s*.32,1.94,Z+.05);k.rotation.set(0,.5,s*1.2);g.add(k);}
    for(let i=0;i<8;i++){
      const side=i<4?1:-1,j=i%4,a=side*(.42+j*.62)+Math.PI/2-.5+(side<0?0:0),c=Math.cos(a),s=Math.sin(a),R=1.14+(j%2)*.06,P=(r,y)=>[X+c*r,y,Z+s*r];
      limb(P(.3,1.78),P(.66,1.74),.095,.075);knob(P(.67,1.74),.08);limb(P(.67,1.74),P(R-.05,1.93),.08,.1);knob(P(R,1.93),.115);limb(P(R,1.93),P(R+.05,1.42),.105,.085);limb(P(R+.05,1.44),P(R+.03,.72),.115,.08,M.bronzeDark);limb(P(R+.03,.74),P(R+.01,.2),.075,.06,M.bronzeDark);limb(P(R+.01,.22),P(R,-.13),.05,.05,M.bronzeDark);
      for(const y of [1.78,1.5,1.2,.92])knob([X+c*(R+.1),y,Z+s*(R+.1)],.014,M.bronzeDark);
    }
    for(const s of [-1,1]){const c=Math.cos(.5),q=Math.sin(.5),P=(x,y,z)=>[X+x*c+z*q,y,Z-x*q+z*c],b=s*.24;limb(P(b*.8,1.82,0),P(b*1.15,2.12,.05),.08,.11);limb(P(b*1.15,2.1,.05),P(b*1.3,2.45,.02),.115,.075);knob(P(b*1.3,2.47,.02),.085);const e=P(b*1.3+s*.05,2.5,.02),t=s<0?P(b*1.3+.02,2.74,.1):P(b*1.3+.42,2.72,.12);limb(e,[lerp(e[0],t[0],.6),lerp(e[1],t[1],.6),lerp(e[2],t[2],.6)],.075,.1);limb([lerp(e[0],t[0],.55),lerp(e[1],t[1],.55),lerp(e[2],t[2],.55)],t,.07,.018);limb([lerp(e[0],t[0],.55),lerp(e[1],t[1],.55)-.05,lerp(e[2],t[2],.55)],[t[0]+.02,t[1]-.11,t[2]+.02],.05,.014);}
    const disc=new T.Mesh(new T.CylinderGeometry(1.42,1.42,.05,40),std("#6b5a42",.9));disc.position.set(X,-.1,Z);g.add(disc);
    // One mesh for each metal.
    const lots=new Map();g.updateMatrixWorld(true);const back=g.matrixWorld.clone().invert();for(const o of [...g.children]){const q=(o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()).applyMatrix4(o.matrixWorld).applyMatrix4(back);if(!lots.has(o.material))lots.set(o.material,{p:[],n:[]});const l=lots.get(o.material);l.p.push(...q.attributes.position.array);l.n.push(...q.attributes.normal.array);g.remove(o);o.geometry.dispose();q.dispose();}
    for(const [m,l] of lots){const q=new T.BufferGeometry();q.setAttribute("position",new T.Float32BufferAttribute(l.p,3));q.setAttribute("normal",new T.Float32BufferAttribute(l.n,3));const o=new T.Mesh(q,m);o.name="space_museum_crab_"+(m===M.bronze?"upper":m===M.bronzeDark?"legs":"disc");g.add(o);}
  }

  M.soffit.emissive=new T.Color("#d09a62");M.soffit.emissiveIntensity=.05;lights.push([M.soffit,.05,.34]);
  root.userData.night=on=>{for(const [m,day,night] of lights)m.emissiveIntensity=on?night:day;};
};
window.SpaceMuseumAge=({hk,M,groups,root,detail})=>{
  const aged=window.HK_PROPS.weather?.({hk});if(!aged)return;
  aged(M.wall,"tile",{runs:.22,foot:0,broad:.08,patch:.02,grain:.08,top:.3});aged(M.edge,"tile",{runs:.2,foot:0,broad:.06,patch:0,grain:.08,top:.4});aged(M.band,"tile",{runs:.12,foot:0,broad:.05,patch:0,grain:.05});
  aged(M.brick,"tile",{runs:.2,foot:.1,broad:.08,patch:.03,grain:.12,top:.3});aged(M.brown,"tile",{runs:.25,foot:.3,broad:.08,patch:.03,grain:.12,top:.3});aged(M.roof,"tile",{top:.2});aged(M.plaster,"paint",{runs:.3,foot:0,broad:.1,patch:.03,grain:.1});
  for(const m of [M.paving,M.step,M.soffit])aged(m,"shade");
  aged.finish(root);
};
