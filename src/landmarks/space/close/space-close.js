// Hong Kong Space Museum, what is only seen from near by: jets, floodlights, railings, the stair's steps, the entrance hall
// as far as the photographs of January 2020 show it, posters, and Cheung Yee's bronze in the pool.
window.SpaceMuseumClose=api=>{
  const {T,hk,M,D,std,clad,tile,face,wall,flat,box,prism,offset,smooth,rod,strip,dome,foot,word,lerp,groups:G,S,H,HS,Y,HALL,TROUGH,POOL,RIM,WATER,DOOR,floorAt,topAt,STEPS,LAWN,NAME,BANK,CRAB,root,detail}=api;
  const group=(parent,name)=>{const g=new T.Group();g.name="space_museum_"+name;parent.add(g);return g;},lights=[],glow=(color,day=.15,night=1)=>{const m=std(color,.6,0,{emissive:color,emissiveIntensity:day});lights.push([m,day,night]);return m;};
  const near=window.HK_PROPS,Q=new T.Object3D(),many=(g,geometry,material,poses,name)=>{const m=new T.InstancedMesh(geometry,material,poses.length);poses.forEach(([p,turn=0,tilt=0,k=1],i)=>{Q.position.set(...p);Q.rotation.set(tilt,turn,0,"YXZ");Q.scale.setScalar(k);Q.updateMatrix();m.setMatrixAt(i,Q.matrix);});m.computeBoundingBox();m.computeBoundingSphere();m.name="space_museum_"+name;g.add(m);return m;};
  const along=(path,step,start=step/2)=>{const out=[];let left=start;for(let i=1;i<path.length;i++){const a=path[i-1],b=path[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]);while(left<=l){out.push([lerp(a[0],b[0],left/l),lerp(a[1],b[1],left/l),(b[0]-a[0])/l,(b[1]-a[1])/l]);left+=step;}left-=l;}return out;};
  Object.assign(M,{ball:std("#d8d5cb",.45),lampHead:std("#3b3a37",.6,.3),lamp:glow("#ffd9a0",.05,1.6),down:glow("#fff0d2",.35,1.5),carpet:std("#504d4b",.95),white:std("#d9d6cd",.85),cabinet:std("#9b9c94",.6),cream:std("#cdb592",.85),blue:std("#33475a",.7),navy:std("#141d3a",.65),counter:std("#85858a",.5),counterTop:std("#8d8983",.35),chrome:std("#b9b6b0",.28,.45),louvre:std("#cfd0cb",.55,.1),nose:M.nose,stud:std("#8f887e",.4,.1),notice:std("#c9c8b8",.7),bronze:std("#a4a894",.6,.1),bronzeDark:std("#7f867b",.64,.1),rust:std("#7a5340",.9),
    pane:clad.glass(std("#0c1011",.08,.1,{transparent:true,opacity:.80}),{sky:"#6c7479",up:"#4a5054",town:"#1c1f21",mirror:.22,pane:[1.4,2.4],at:[0,.75],joint:0,line:"#1c1e1f",tilt:.12,bow:.2}),film:std("#ffffff",.4,0,{transparent:true,opacity:.85,map:hk.canvas(512,448,(k,W,H_)=>{k.clearRect(0,0,W,H_);const r=hk.rng("space-pebbles");for(let i=0;i<620;i++){const y=H_*(1-Math.pow(r(),1.25)*.98),x=r()*W,s=4+13*r();k.save();k.translate(x,y);k.rotate(r()*3);k.fillStyle=`rgba(${r()<.3?"150,156,156":"214,218,216"},${.45+.5*r()})`;k.beginPath();k.ellipse(0,0,s,s*(.55+.35*r()),0,0,7);k.fill();k.restore();}})}),dim:std("#4a3f36",.9),dimFloor:std("#3b3632",.8),mat:std("#5a4538",.95)});

  // Stainless steel mirrors what stands about it: brown brick and paving below, a dark band of trees and buildings, a bright sky above.
  const mirror=(m,key,{low="#8d6a55",mid="#5a4c42",high="#dedbd4",base=.55,out=1}={})=>hk.shader(m,"space-steel-"+key,`{vec3 n=inverseTransformDirection(normal,viewMatrix),ray=isOrthographic?-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):normalize(hkWorld-(sAtlas?sEye:cameraPosition)),r=reflect(ray,n);
    vec3 back=mix(sLow,sMid,smoothstep(-.62,-.10,r.y));back=mix(back,sHigh,smoothstep(.02,.42,r.y+.07*sin(r.x*5.+r.z*7.)));back+=vec3(1.,.97,.90)*.9*pow(max(0.,dot(normalize(r),vec3(.36,.86,.36))),26.);
    float lit=clamp(dot(outgoingLight,vec3(.33))/max(.04,dot(diffuseColor.rgb,vec3(.33))),.35,1.35);outgoingLight=mix(diffuseColor.rgb*vec3(1.02,1.,.96)*lit*.62,back*mix(.55,1.,min(lit,1.)),${base.toFixed(2)}+.25*pow(1.-abs(dot(n,ray)),3.))*${out?"mix(.2,1.,sDay)":"1."};}`,
    {sLow:{value:new T.Color(low)},sMid:{value:new T.Color(mid)},sHigh:{value:new T.Color(high)},sEye:{value:hk.view.eye},sAtlas:hk.view.onMap,sDay:hk.strength},"uniform vec3 sLow,sMid,sHigh,sEye;uniform bool sAtlas;uniform float sDay;");
  M.steel.metalness=M.chrome.metalness=.1;M.chrome.color.set("#aaa59d");mirror(M.chrome,"rail",{});mirror(M.steel,"frame",{base:.42});api.mirror=mirror;

  // An own abstract picture of a night sky: what really hangs on the building changes.
  const sky=(seed,w,h,tone)=>hk.canvas(w,h,(k,W,H_)=>{let r=seed*9301+7;const rnd=()=>(r=(r*9301+49297)%233280)/233280,bg=k.createLinearGradient(0,0,W*.4,H_);bg.addColorStop(0,tone[0]);bg.addColorStop(1,tone[1]);k.fillStyle=bg;k.fillRect(0,0,W,H_);for(let i=0;i<26;i++){const x=rnd()*W,y=rnd()*H_,s=(.1+rnd()*.3)*W,g=k.createRadialGradient(x,y,0,x,y,s);g.addColorStop(0,tone[2]);g.addColorStop(1,"rgba(0,0,0,0)");k.fillStyle=g;k.fillRect(0,0,W,H_);}k.fillStyle="#fff";for(let i=0;i<W*H_/700;i++){k.globalAlpha=.3+rnd()*.7;const s=1+rnd()*1.6;k.fillRect(rnd()*W,rnd()*H_,s,s);}k.globalAlpha=1;const x=W*(.35+rnd()*.3),y=H_*(.35+rnd()*.3),R=Math.min(W,H_)*.24,g=k.createRadialGradient(x-R*.4,y-R*.4,R*.1,x,y,R);g.addColorStop(0,tone[3]);g.addColorStop(1,"#0a0d18");k.fillStyle=g;k.beginPath();k.arc(x,y,R,0,7);k.fill();});

  // ---- the water; the bronze's eight feet, mirrored in it
  const LEGS=window.SpaceMuseumCrab.feet.map(([x,z])=>[CRAB[0]+x,CRAB[1]+z]);
  window.SpaceMuseumWater({...api,LEGS});

  // Own drawings for what hangs on the walls, four kinds, so that no two neighbours look alike: hills, rings, bands, a comet.
  const art=(seed,w,h,[top,low,glow,ink])=>hk.canvas(w,h,(c,W,H_)=>{const r=hk.rng("space-art"+seed),q=c.createLinearGradient(0,0,0,H_);q.addColorStop(0,top);q.addColorStop(1,low);c.fillStyle=q;c.fillRect(0,0,W,H_);
    for(let i=0;i<9;i++){const x=r()*W,y=r()*H_,d=(.2+.35*r())*W,b=c.createRadialGradient(x,y,0,x,y,d);b.addColorStop(0,glow);b.addColorStop(1,"rgba(0,0,0,0)");c.fillStyle=b;c.fillRect(0,0,W,H_);}
    c.strokeStyle=c.fillStyle=ink;const kind=seed%4;
    if(kind===0)for(let j=0;j<4;j++){c.globalAlpha=.25+.16*j;c.beginPath();c.moveTo(0,H_);const o=r()*6;for(let x=0;x<=W;x+=W/40)c.lineTo(x,H_*(.55+.11*j)+H_*.05*Math.sin(x/W*(4+j)+o)+H_*.02*Math.sin(x/W*13+o));c.lineTo(W,H_);c.fill();}
    if(kind===1)for(let j=0;j<7;j++){c.globalAlpha=.75-.08*j;c.lineWidth=W*(.012+.004*(j%3));c.beginPath();c.ellipse(W*.55,H_*.42,W*(.1+.07*j),W*(.05+.045*j),-.5,0,7);c.stroke();}
    if(kind===2)for(let j=0;j<5;j++){c.globalAlpha=.2+.13*j;c.fillRect(W*.1,H_*(.14+.15*j),W*.8,H_*.1);}
    if(kind===3){c.globalAlpha=.9;c.beginPath();c.arc(W*.3,H_*.35,W*.07,0,7);c.fill();for(let j=0;j<26;j++){c.globalAlpha=.3*r();c.lineWidth=W*.01;c.beginPath();c.moveTo(W*.3,H_*.35);c.lineTo(W*(.75+.4*r()),H_*(.05+.5*r()));c.stroke();}}
    c.globalAlpha=.8;c.fillStyle="#dcdcd2";for(let j=0;j<3;j++)c.fillRect(W*.12,H_*(.84+.03*j),W*(.62-.17*j),Math.max(2,H_*.009));c.globalAlpha=1;});
  const picture=(g,map,w,h,p,angle,frame=.06)=>{const m=std("#ffffff",.45,0,{map}),q=new T.Mesh(new T.PlaneGeometry(w,h),m),b=new T.Mesh(new T.BoxGeometry(w+frame*2,h+frame*2,.05),M.steel);for(const [o,d] of [[b,.03],[q,.085]]){o.position.set(p[0]+Math.sin(angle)*d,p[1],p[2]+Math.cos(angle)*d);o.rotation.y=angle;g.add(o);}};

  // ---- jets: a white nozzle and one thin arc of water, about every 1.1 m on the trough, closer on the bridge
  {
    const parts=[],ball=new T.IcosahedronGeometry(.034,1).toNonIndexed();parts.push(ball);
    const curve=new T.QuadraticBezierCurve3(new T.Vector3(0,.01,.03),new T.Vector3(0,.05,.33),new T.Vector3(0,-.36,.56)),tube=new T.TubeGeometry(curve,7,.011,5,false),splash=new T.PlaneGeometry(.62,.62);splash.rotateX(-Math.PI/2);splash.translate(0,-.358,.6);
    const poses=[];
    for(const run of TROUGH.runs)for(const [x,z,tx,tz] of along(foot(TROUGH.top,run),1.12))poses.push([[x-tz*.02,.415,z+tx*.02],Math.atan2(-tz,tx)]);
    for(const [path,y] of [[[[41,-5.6],[42.6,-4.95],[44.05,-5.45],[45,-5.32]],.33],[[[45,-2.33],[40.6,-2]],.33]])for(const [x,z,tx,tz] of along(path,.62)){const north=z<-4,nx=north?tz:tz,nz=north?-tx:-tx;poses.push([[x+nx*.02,y+.08,z+nz*.02],Math.atan2(nx,nz)]);}
    many(G.pool,ball,M.ball,poses,"nozzles");many(G.pool,tube,M.jet,poses,"jets").userData.ground=true;many(G.pool,splash,M.foam,poses,"splashes").userData.ground=true;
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

  // ---- railings: stainless tubes, the top one thick, with a collar at every post; the posts stand on plates on the treads
  const rail=(g,path,{h=.98,bars=3,step=1.5,r=.02,post=.022,top=.026,fin=false,single=false,base=[]}={})=>{
    let run=0;const total=path.slice(1).reduce((s,p,i)=>s+Math.hypot(p[0]-path[i][0],p[2]-path[i][2]),0),n=Math.max(1,Math.round(total/step)),stops=Array.from({length:n+1},(_,j)=>j/n*total);
    // where the rail starts to climb the tubes are jointed, a post on either side of the joint
    for(let i=1,l=0;i<path.length-1;i++){l+=Math.hypot(path[i][0]-path[i-1][0],path[i][2]-path[i-1][2]);const s0=(path[i][1]-path[i-1][1])>.02,s1=(path[i+1][1]-path[i][1])>.02;if(s0!==s1){for(let k=stops.length-1;k>0;k--)if(Math.abs(stops[k]-l)<.5&&k<stops.length-1)stops.splice(k,1);stops.push(...single?[l]:[l-.05,l+.05]);}}
    for(let i=1;i<path.length;i++)for(let k=0;k<bars;k++){const y=k?h*(.80-.70*(k-1)/Math.max(1,bars-1)):h;rod(g,M.chrome,[path[i-1][0],path[i-1][1]+y,path[i-1][2]],[path[i][0],path[i][1]+y,path[i][2]],k?r:top,8);}
    for(const p of path.slice(1,-1))many_.push([[p[0],p[1]+h,p[2]],top]);
    for(const want of stops){run=0;for(let i=1;i<path.length;i++){const a=path[i-1],b=path[i],l=Math.hypot(b[0]-a[0],b[2]-a[2]);if(want<=run+l+1e-6){const t=l?clampT((want-run)/l):0,p=[0,1,2].map(q=>lerp(a[q],b[q],t)),d=[(b[0]-a[0])/l,(b[2]-a[2])/l],low=(want<.01?base[0]:null)??p[1]-(Math.abs(b[1]-a[1])>.02&&!single?.07:0);
      if(fin)for(const o of [-.028,0,.028])rod(g,M.chrome,[p[0]-d[1]*o,low,p[2]+d[0]*o],[p[0]-d[1]*o,p[1]+h-.01,p[2]+d[0]*o],.013,6);else rod(g,M.chrome,[p[0],low,p[2]],[p[0],p[1]+h,p[2]],post,7);
      rod(g,M.chrome,[p[0],low,p[2]],[p[0],low+(single?.012:.012+(p[1]-low)),p[2]],.055,10);rod(g,M.chrome,[p[0]-d[0]*.012,p[1]+h-(b[1]-a[1])/l*.012,p[2]-d[1]*.012],[p[0]+d[0]*.012,p[1]+h+(b[1]-a[1])/l*.012,p[2]+d[1]*.012],top*1.35,10);break;}run+=l;}}
  },many_=[];
  function clampT(t){return Math.min(1,Math.max(0,t));}
  {
    const r=group(G.stair,"bridge_rails");
    rail(r,[[46.27,.22,-5.12],[45.5,.5,-5.12],[44.1,.5,-5.24],[42.7,.5,-4.78],[41.7,.5,-5]],{step:1.35,single:true,base:[RIM.y+.02]});
    rail(r,[[46.45,.17,-2.6],[45.55,.5,-2.56],[42.8,.5,-2.35],[40.9,.5,-2.25]],{step:1.35,single:true});
    const e=group(G.entrance,"entrance_rails");
    rail(e,[...STEPS.slice(0,6).map((s,i)=>[s[2][0]-.05,.125*(i+1)-.1,s[2][1]+.05]),[-7.35,Y,-18.65]],{h:1,bars:5,step:1.7,r:.024,top:.038,fin:true});
    rail(e,[...STEPS.slice(0,6).map((s,i)=>[s[0][0]-.12,.125*(i+1)-.1,s[0][1]+.1]),[-3,Y,-22.7],[-3.42,Y,-21.2],[-4.22,Y,-19.05],[-5.62,Y,-15.65],[-6.72,Y,-11.8],[-7.2,Y,-8.1],[-5.2,Y,-5.1]],{h:1,bars:5,step:1.7,r:.024,top:.038,fin:true});
  }

  // ---- the spiral stair: its smooth plaster underside, steps, the lamp by the upper door, the doors
  {
    // a row of small square tiles along the upper and lower edges
    {const {o0,o1,i1,i0}=S.lines,[ya,yb]=S.under;for(const [l,flip,lo] of [[o0,true,ya],[o1,false],[i1,true],[i0,false,yb]]){const e=offset(l,flip?.006:-.006).map((p,i)=>[p[0],p[1],l[i][2]]);S.ribbon(M.cap,e,flip,t=>topAt(t)-.072,topAt,1);if(lo)S.ribbon(M.cap,e,flip,lo,t=>lo(t)+.072,1);}}
    {const {o0,i0}=S.lines,[ya,yb]=S.under,p=[],u=[],ix=[];o0.forEach((a,i)=>{const b=i0[i];for(let k=0;k<5;k++){const t=k/4;p.push(lerp(a[0],b[0],t),lerp(ya(a[2]),yb(b[2]),t),lerp(a[1],b[1],t));u.push(i*.1,t*1.3);}if(i)for(let k=0;k<4;k++){const c=i*5+k;ix.push(c-5,c,c-4,c,c+1,c-4);}});
      const q=new T.BufferGeometry();q.setAttribute("position",new T.Float32BufferAttribute(p,3));q.setAttribute("uv",new T.Float32BufferAttribute(u,2));q.setIndex(ix);q.computeVertexNormals();const m=new T.Mesh(q,M.plaster);m.name="space_museum_stair_underside";G.stair.add(m);M.plaster.emissive=new T.Color("#a8806f");lights.push([M.plaster,.24,.06]);M.plaster.emissiveIntensity=.24;M.dark.roughness=1;M.dark.metalness=0;}
    const n=26,{o1,i1}=S.lines,g=group(G.stair,"steps");
    for(let i=0;i<n;i++){const p=t=>{const f=(S.a0+S.sweep*t)*Math.PI/180;return [S.x+Math.cos(f)*(S.out-.13),S.z+Math.sin(f)*(S.out-.13),S.x+Math.cos(f)*(S.in+.13),S.z+Math.sin(f)*(S.in+.13)];};
      const a=p(i/n),b=p((i+1)/n),y0=floorAt(i/n)-.02,y1=floorAt((i+1)/n);wall(g,M.paving,[a[0],a[1]],[a[2],a[3]],y0-.05,y1);wall(g,M.nose,[a[0]-(b[0]-a[0])*.03,a[1]-(b[1]-a[1])*.03],[a[2]-(b[2]-a[2])*.03,a[3]-(b[3]-a[3])*.03],y1-.04,y1+.004);flat(g,M.paving,[[a[0],a[1]],[b[0],b[1]],[b[2],b[3]],[a[2],a[3]]],y1);}
    const a=o1.at(-2),b=o1.at(-1),c=i1.at(-1),d=i1.at(-2);flat(g,M.paving,[[a[0],a[1]],[b[0],b[1]],[c[0],c[1]],[d[0],d[1]]],floorAt(1));
    // lamp: a globe on a pole, a floodlight and a dark box on the parapet, rust below
    // (2023-01-11: over the outer parapet of the upper turn, photograph 38)
    const f=(S.a0+S.sweep*.655)*Math.PI/180,ld=S.out-.065,e=[S.x+Math.cos(f)*ld,S.z+Math.sin(f)*ld],top=topAt(.655);M.pole=std("#77736b",.45,.25);rod(g,M.pole,[e[0],top-.02,e[1]],[e[0],top+.27,e[1]],.017,8);rod(g,M.pole,[e[0],top+.265,e[1]],[e[0],top+.29,e[1]],.05,12);
    M.globe=glow("#dcc27e",.10,1.2);const s=new T.Mesh(new T.SphereGeometry(.095,18,12),M.globe);s.position.set(e[0],top+.375,e[1]);g.add(s);for(const [a,h,k] of [[-.9,.19,1],[.55,.085,.8]]){const d=[Math.sin(a),Math.cos(a)],c=[e[0]+d[0]*.10*k,top+h,e[1]+d[1]*.10*k];rod(g,M.pole,[e[0],top+h+.01,e[1]],c,.009,6);rod(g,M.lampHead,c,[c[0]+d[0]*.05,c[1]+.035,c[2]+d[1]*.05],.042*k,12);rod(g,M.lamp,[c[0]+d[0]*.05,c[1]+.035,c[2]+d[1]*.05],[c[0]+d[0]*.054,c[1]+.038,c[2]+d[1]*.054],.036*k,12);}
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
    for(let x=-43.5;x<-17;x+=1.9)spots.push([[x,H.foot-.012,-3.75],0,Math.PI/2]);
    many(G.entrance,new T.CircleGeometry(.09,12),M.down,spots,"soffit_lights");
  }
  {
    // Glass from wall to dome, steel posts and rails; the doors stand open.
    const eastAt=y=>{let q=4.6;for(let k=0;k<40;k++){const p=dome(q,y);q+=(Z0-p[2])*.08;}return dome(q,y)[0];},rows=[Y,DH,5.3,H.box],posts=[];
    for(let x=X0;x<-4.2;x+=1.4)posts.push(x);
    for(let j=0;j<3;j++){const e=Math.min(eastAt(rows[j]+.1),eastAt(rows[j+1]));const list=j===0?[[X0,DX[0]],[DX[1],e]]:[[X0,e]];for(const [a,b] of list){const m=new T.Mesh(new T.PlaneGeometry(b-a,rows[j+1]-rows[j]),M.pane);m.position.set((a+b)/2,(rows[j]+rows[j+1])/2,Z0);m.rotation.y=Math.PI;m.renderOrder=2;hall.add(m);}rod(hall,M.steel,[X0,rows[j+1]-.03,Z0],[e,rows[j+1]-.03,Z0],.045,4);}
    for(const x of posts){const open=x>DX[0]+.05&&x<DX[1]-.05,top=x>-5?6:H.box;rod(hall,M.steel,[x,open?DH:Y,Z0],[x,top,Z0],.05,4);}
    for(const x of [...DX,DX[1]+1.4,DX[0]+.94,DX[1]-.94])for(const o of [-.05,.05])rod(hall,M.chrome,[x+o,Math.abs(x-DX[0]-1.4)<.6?DH-.1:Y,Z0-.02],[x+o,DH,Z0-.02],.028,8);rod(hall,M.chrome,[DX[0],DH-.02,Z0-.03],[DX[1]+1.4,DH-.02,Z0-.03],.045,8);
    for(const [x,a] of [[DX[0]+.05,1.45],[DX[1]-.05,Math.PI-1.45]]){const leaf=new T.Group();leaf.position.set(x,Y,Z0+.06);leaf.rotation.y=-a;const p=new T.Mesh(new T.PlaneGeometry(1.24,2.2),M.pane.clone());p.material.side=T.DoubleSide;p.position.set(.62,1.12,0);const f=new T.Mesh(new T.PlaneGeometry(1.2,1.05),M.film);f.material.side=T.DoubleSide;f.position.set(.62,.85,.012);leaf.add(p,f);hall.add(leaf);}
    const film=new T.Mesh(new T.PlaneGeometry(1.3,1.1),M.film);film.position.set(DX[1]+.75,Y+.95,Z0-.03);film.rotation.y=Math.PI;hall.add(film);
  }
  // The hall is lit warm (photographs of 2020): what stands inside it gets light of its own.
  for(const [k,v] of [["cream",.42],["white",.34],["counter",.28],["counterTop",.28]]){M[k].emissive=M[k].color.clone().multiply(new T.Color(1,.84,.62));M[k].emissiveIntensity=v;lights.push([M[k],v,v*1.3]);}
  window.SpaceMuseumHall.build({...api,group,hall:inside,many,glow,lights,sky,picture});

  // ---- pictures on the building. What hangs there changes: every one is an own abstract drawing, without words
  {
    const g=group(G.wing,"pictures"),N=Math.atan2(-.034,-1),zAt=x=>lerp(-5.12,-4.8,(-21.6-x)/23.6),low=x=>lerp(-3.1,-2.4,(-15.4-x)/28.2);
    picture(g,art(4,256,730,["#101a3c","#050814","rgba(60,90,190,.22)","#c9a27a"]),2.45,7.3,[-25.1,7.27,zAt(-25.1)],N);picture(g,art(2,256,730,["#0c2a3a","#04080f","rgba(40,150,160,.2)","#9fb7d6"]),2.45,7.3,[-27.95,7.27,zAt(-27.95)],N);
    // Measured on photograph 49 (2017-11-25, camera solved): the window in the band west of the banners, and under the wall the
    // glass bays with blue boards, the ticket windows, notices and three steel framed posters. The end of the walk is lit the same way in 39 (2023).
    {
      const pane=(m,x0,x1,y0,y1,zf,o)=>{const z=zf((x0+x1)/2)-o,q=new T.Mesh(new T.PlaneGeometry(x0-x1,y1-y0),m);q.position.set((x0+x1)/2,(y0+y1)/2,z);q.rotation.y=N;g.add(q);},bar=(x,y0,y1,zf,o,r=.03,m=M.chrome)=>rod(g,m,[x,y0,zf(x)-o],[x,y1,zf(x)-o],r,6);
      pane(M.sky,-29.45,-36.2,6.27,7.02,zAt,-.075);for(const x of [-29.45,-31.1,-32.6,-34.1,-36.2])bar(x,6.26,7.03,zAt,-.05,.03,M.steel);for(const y of [6.27,7.02])rod(g,M.steel,[-29.6,y,zAt(-29.6)+.05],[-36.2,y,zAt(-36.2)+.05],.025,4);
      const blue=hk.canvas(512,512,(k,W,H_)=>{const q=k.createLinearGradient(0,0,0,H_);q.addColorStop(0,"#2c5570");q.addColorStop(1,"#1d3b52");k.fillStyle=q;k.fillRect(0,0,W,H_);const r=hk.rng("space-boards");k.fillStyle="rgba(200,215,220,.55)";for(let i=0;i<3;i++)for(let j=0;j<5;j++)k.fillRect(W*(i/3+.05),H_*(.16+.035*j),W*(.12+.1*r()),4);k.globalAlpha=.4;for(let i=0;i<12;i++){k.fillStyle=i%2?"#6f8f8c":"#8c7a62";k.beginPath();k.ellipse(r()*W,H_*(.6+.3*r()),20+40*r(),10+16*r(),0,0,7);k.fill();}});
      pane(std("#ffffff",.3,0,{map:blue}),-15.45,-18.16,.12,3.44,low,.03);pane(M.sky,-18.16,-23.92,.12,3.45,low,.03);
      for(const x of [-15.9,-17.08,-18.18,-20.15,-22.05,-23.92])bar(x,.1,3.46,low,.07);
      const notice=(x0,x1,y0,y1,seed)=>{const map=hk.canvas(128,Math.round(128*(y1-y0)/(x0-x1)),(k,W,H_)=>{const r=hk.rng("space-notice"+seed);k.fillStyle="#c4c9c8";k.fillRect(0,0,W,H_);k.fillStyle="#5d6a72";k.fillRect(0,0,W,H_*.09);for(let y=H_*.16;y<H_*.92;y+=9){if(r()<.18)continue;k.fillRect(W*.1,y,W*(.3+.5*r()),2.5);}});picture(g,map,x0-x1,y1-y0,[(x0+x1)/2,(y0+y1)/2,low((x0+x1)/2)-.035],N,.02);};
      notice(-18.71,-19.98,1.46,2.5,1);notice(-24.08,-24.88,1.6,2.96,2);notice(-25.02,-25.6,1.55,3.02,3);notice(-25.66,-26.36,1.55,3.0,4);notice(-26.45,-26.68,2.2,2.5,5);notice(-26.8,-27.12,1.95,2.45,6);notice(-30.72,-31.08,1.75,2.5,7);
      for(const [i,x] of [-28.1,-30.09,-32.06].entries())if(i!==1)poster(x,i);else poster(x-.02,i);
      function poster(x,i){picture(g,art([3,5,6][i],192,256,[["#3a2a1c","#120d0a","rgba(200,150,90,.22)","#c9a878"],["#1c2f4a","#0a0f18","rgba(110,150,190,.2)","#a9bccb"],["#203b33","#0a1110","rgba(130,180,150,.2)","#b7c7a5"]][i]),1.06,1.5,[x,2.36,low(x)],N,.05);}
      pane(M.sky,-33.21,-36.2,.12,3.35,low,.02);for(const x of [-33.21,-34.7,-36.2])bar(x,.1,3.36,low,.03,.03,M.steel);
    }
    // the great picture on the west end (2022-05-04), over a walk with lights in its ceiling
    picture(G.wing,sky(21,1024,672,["#0a1420","#04060c","rgba(190,140,50,.14)","#d9b258"]),10.8,7.1,[-45.12,6.98,3.5],-Math.PI/2+.015,.06);
    // ground floor in the west: tile, two posters in steel frames, an access door, a white door, dark stands (2022-05-04, 2023-01-11)
    const X=z=>lerp(-43.6,-43.2,(z+2.4)/20.8),west=(z,o=0)=>[X(z)-o,0,z],W_=-Math.PI/2+.019;
    const three=hk.canvas(512,832,(k,W,H_)=>{const tone=[["#2f5a4a","#101c3a","#b9a46a"],["#5a6b3a","#263018","#c7b58a"],["#16324a","#050b14","#8fb4c4"]];for(let i=0;i<3;i++){const y=i*H_/3,q=k.createLinearGradient(0,y,W,y+H_/3);q.addColorStop(0,tone[i][0]);q.addColorStop(1,tone[i][1]);k.fillStyle=q;k.fillRect(0,y,W,H_/3);k.fillStyle=tone[i][2];k.globalAlpha=.5;k.beginPath();k.ellipse(W*(.3+.2*i),y+H_*.19,W*(.34-.07*i),H_*.05,.25-.3*i,0,7);k.fill();k.globalAlpha=1;k.fillStyle=i===1?"#2d6f72":"#8a6a45";k.fillRect(0,y,W,H_*.036);k.fillRect(0,y+H_*.303,W,H_*.031);}});
    const table=hk.canvas(384,704,(k,W,H_)=>{k.fillStyle="#dfe0df";k.fillRect(0,0,W,H_);k.fillStyle="#1d2c52";k.fillRect(0,0,W,H_*.11);k.fillStyle="#2d7a72";k.fillRect(W*.08,H_*.13,W*.42,H_*.05);k.fillStyle="#9a6a3c";k.fillRect(W*.5,H_*.13,W*.42,H_*.05);k.fillStyle="#3a3a40";k.fillRect(W*.08,H_*.19,W*.84,H_*.025);k.fillRect(W*.08,H_*.555,W*.84,H_*.025);
      for(let y=0;y<6;y++)for(let x=0;x<7;x++){k.fillStyle=(x*5+y*3)%4===0?"#9a6a3c":(x+y)%3?"#2d7a72":"#c9ccce";k.fillRect(W*(.09+x*.119),H_*(.235+y*.047),W*.1,H_*.036);}k.lineWidth=7;for(let j=0;j<5;j++){k.strokeStyle=j<2?"#b4545c":"#6aa0a8";k.beginPath();k.arc(W*.36,H_*.80,24+j*12,.45*Math.PI,2.55*Math.PI-.5);k.stroke();}k.fillStyle="#8f9396";for(let j=0;j<16;j++)k.fillRect(W*.64,H_*(.70+j*.013),W*(.2+.06*(j%3)),2);});
    picture(g,three,1.02,1.68,[X(-1.45),1.72,-1.45],W_,.045);picture(g,table,.72,1.32,[X(-.05),1.74,-.05],W_,.045);
    const door=(z0,z1,y0,y1,m,o=.02)=>box(g,m,X(z0)-o,X(z0)+.1,y0,y1,z0,z1);door(-.16,.12,.42,.78,M.cabinet,.015);door(.62,1.5,.02,2.15,M.white,.03);
    M.stand=std("#1c2630",.35,.15);for(let i=0;i<6;i++){const z=2.6+i*1.45,x=X(z)-.75;box(g,M.stand,x-.17,x+.17,0,1.92,z-.37,z+.37);picture(g,art([8,1,7,10,12,9][i],192,384,[["#1d4a5a","#7a4a2a","#2a3f6a","#8aa0a8","#26304a","#20405a"][i],"#0a1018","rgba(150,170,150,.18)","#a8b0a0"]),.6,1.45,[x-.13,1.08,z],-Math.PI/2,.01);}
    for(const z of [4.2,9.6])box(g,M.lampHead,X(z)-.16,X(z),2.75,2.95,z-.11,z+.11);
  }

  // ---- south: louvred screens and glass bars under the hanging wall
  {
    // Measured on photograph 52: a white louvred fence from x = -11.9 to the dome, two of its panels solid doors; behind the
    // glass only a dark room, for no photograph shows more.
    const slats=[],posts=[],Zf=x=>x<-6.4?18.95:18.2,foot_=x=>x<-6.4?.08:.9,line=[[-11.9,.95],[-10.95,.95],[-10,.62],[-9.38,.95,1],[-8.43,.55],[-7.88,.95],[-6.35,.9],[-5.45,.55],[-4.9,.6,1],[-4.3,.55],[-3.7,1.05],[-2.65,1.05],[-1.6,1.05],[-.55,1.05],[.5,1.05],[1.55,1.05],[2.6,1.05]];
    for(const [x,w,solid] of line){const z=Zf(x),y0=foot_(x),y1=2.08;posts.push([x,z,y0,y1]);if(x+w<-6.3||x+w>2.6)posts.push([x+w,z,y0,y1]);if(solid)box(G.wing,M.louvre,x+.05,x+w-.03,y0+.06,y1-.03,z-.02,z+.02);else for(let y=y0+.1;y<y1-.06;y+=.115)slats.push([x+w/2,y,z,w-.05]);box(G.wing,M.louvre,x,x+w,y1-.03,y1+.02,z-.03,z+.03);}
    for(const [x,z,y0,y1] of posts)box(G.wing,M.louvre,x-.035,x+.035,y0,y1,z-.04,z+.04);
    const slat=many(G.wing,new T.BoxGeometry(1,.075,.012),M.louvre,slats.map(([x,y,z])=>[[x,y,z],0,.75]),"south_louvres"),q=new T.Matrix4(),e=new T.Vector3(),u=new T.Quaternion(),k=new T.Vector3();slats.forEach((v,i)=>{slat.getMatrixAt(i,q);q.decompose(e,u,k);k.x=v[3];q.compose(e,u,k);slat.setMatrixAt(i,q);});slat.computeBoundingBox();slat.computeBoundingSphere();
    const room=(x0,x1,z,y0)=>{const y1=HS.foot+.1;for(const [a,b] of [[x0,x1]]){const m=new T.Mesh(new T.PlaneGeometry(b-a,y1-y0),M.pane);m.position.set((a+b)/2,(y0+y1)/2,z);m.renderOrder=2;m.name="space_museum_south_glass";G.wing.add(m);}wall(G.wing,M.dim,[x0,z-3.4],[x1,z-3.4],y0,y1);flat(G.wing,M.dimFloor,[[x0,z-3.4],[x1,z-3.4],[x1,z],[x0,z]],y0+.005);
      for(let x=x0;x<=x1+.01;x+=1.45){rod(G.wing,M.lampHead,[x,y0,z],[x,y1,z],.032,4);}rod(G.wing,M.lampHead,[x0,y0+.03,z],[x1,y0+.03,z],.04,4);};
    room(-43.2,-21,18.4,-.05);for(const [x0,x1,z,y0] of [[-21,-6.4,18.4,-.05],[-6.4,5,17.9,.9]]){for(let x=x0;x<=x1+.01;x+=1.45)rod(G.wing,M.lampHead,[x,y0,z],[x,HS.foot+.1,z],.032,4);rod(G.wing,M.lampHead,[x0,y0+.03,z],[x1,y0+.03,z],.04,4);
      const o=new T.Mesh(new T.PlaneGeometry(x1-x0,HS.foot+.1-y0),M.pane);o.position.set((x0+x1)/2,(HS.foot+.1+y0)/2,z+.03);o.renderOrder=3;o.name="space_museum_south_glass_outside";G.wing.add(o);}for(let x=-38;x<-22;x+=7.2)rod(G.wing,M.dim,[x,-.05,16.6],[x,HS.foot+.1,16.6],.3,16);
    rod(G.wing,M.post,[-1.7,.9,18.6],[-1.7,HS.foot+.1,18.6],.13,12);
    // steel bars in the triangular ends of the roof light
    const a=[-10.2,10.9,20.1],b=[-6.5,15,16];for(const t of [.3,.55,.8]){const p=[lerp(a[0],-6.4,t),0,lerp(a[2],16.2,t)];rod(G.roof,M.steel,[p[0],H.roof+.8,p[2]],[p[0],lerp(a[1],b[1],t)-.05,p[2]],.045,4);}
    for(const t of [.25,.45,.65,.85]){const p=[-21.5+(5.2*(1-t)),lerp(H.roof,15,t),lerp(4.8,16.5,t)];rod(G.roof,M.steel,[p[0]-.05,H.roof,p[2]],[p[0]-.05,p[1],p[2]],.05,4);}
  }
  // The slope is a thin sheet over the open hall; left out of the baked darkness (opacity under 1), which would leak through it.
  M.slope.opacity=.999;
  // The lower half of the tiled slope: raised strips of uneven length, lying up and down the slope.
  {
    const lo=[[-16.3,H.roof,4.8],[-6.3,H.roof,9.4]],hi=[[-21.5,15.5,16.5],[-6.5,15.5,16]],P=(s,t,o)=>{const a=[0,1,2].map(k=>lerp(lo[0][k],hi[0][k],t)),b=[0,1,2].map(k=>lerp(lo[1][k],hi[1][k],t)),p=[0,1,2].map(k=>lerp(a[k],b[k],s));return [p[0]+.02*o,p[1]+o*.88,p[2]-o*.47];};
    const T0=[.02,.02,.05,.03,.1,.02,.08,.16,.1,.02,.06],T1=[.44,.34,.46,.3,.42,.27,.36,.47,.38,.3,.46];
    for(let i=0;i<11;i++){const s0=.06+i*.083,s1=s0+.045,t0=T0[i],t1=T1[i],o=.06,u=[[s0*12,t0*13],[s1*12,t0*13],[s1*12,t1*13],[s0*12,t1*13]];face(G.roof,M.slope,[P(s1,t0,o),P(s0,t0,o),P(s0,t1,o),P(s1,t1,o)],[u[1],u[0],u[3],u[2]]);
      for(const [a,b] of [[[s0,t0],[s0,t1]],[[s0,t1],[s1,t1]],[[s1,t1],[s1,t0]],[[s1,t0],[s0,t0]]])face(G.roof,M.edge,[P(...a,0),P(...b,0),P(...b,o),P(...a,o)],[[0,0],[1,0],[1,.11],[0,.11]]);}
  }
  {const lo=[[-16.3,H.roof,4.8],[-6.3,H.roof,9.4]],hi=[[-21.5,15.5,16.5],[-6.5,15.5,16]],P=(s,t,o)=>{const a=[0,1,2].map(k=>lerp(lo[0][k],hi[0][k],t)),b=[0,1,2].map(k=>lerp(lo[1][k],hi[1][k],t)),p=[0,1,2].map(k=>lerp(a[k],b[k],s));return [p[0]+.02*o,p[1]+o*.88,p[2]-o*.47];};   // the slot at its eastern foot
    face(G.roof,M.slot,[P(.985,.05,.015),P(.93,.05,.015),P(.93,.30,.015),P(.985,.30,.015)],[[0,0],[1,0],[1,1],[0,1]]);for(const [a,b] of [[[.985,.05],[.985,.30]],[[.93,.30],[.93,.05]],[[.985,.30],[.93,.30]]])face(G.roof,M.edge,[P(...a,0),P(...b,0),P(...b,.09),P(...a,.09)].reverse(),[[0,0],[1,0],[1,.1],[0,.1]]);}
  // Lines between the roof's bays.
  {for(let x=-40;x<-1;x+=4.2)flat(G.roof,M.line,[[x,-4],[x+.13,-4],[x+.13,x<-21.8||x>-6?14.5:4.2],[x,x<-21.8||x>-6?14.5:4.2]].filter(p=>p[0]<-3.6),H.roof+.03);for(let z=0;z<4.5;z+=4.2)flat(G.roof,M.line,[[-24,z],[-3.6,z],[-3.6,z+.13],[-24,z+.13]],H.roof+.032);}
  // A low kerb holds the lawn along the steps and the platform.
  {const e=[[-15.9,-24.5],[-11,-21.5],[-7.3,-18.5],[-9.9,-16.9]],q=offset(e,.14),y=[.16,.8,.8,.8];for(let i=1;i<e.length;i++){const a=[y[i-1],y[i]];wall(G.ground,M.brick,e[i],e[i-1],-.05,[a[1],a[0]]);wall(G.ground,M.brick,q[i-1],q[i],-.05,a);face(G.ground,M.brick,[[e[i][0],y[i],e[i][1]],[q[i][0],y[i],q[i][1]],[q[i-1][0],y[i-1],q[i-1][1]],[e[i-1][0],y[i-1],e[i-1][1]]],[[0,0],[.14,0],[.14,3],[0,3]]);}}
  // Floodlights in the grass; the banyan's hanging roots.
  {
    const spots=[[-20.6,.36,-13.2,.5],[-23.6,.3,-14.4,.9],[-19.4,.4,-10.8,.2],[-13.8,.5,-20.2,2.6]];M.spot=std("#a9aaa6",.5,.15);for(const [x,y,z,t] of spots){rod(G.garden,M.spot,[x,y-.1,z],[x,y+.2,z],.02,6);const d=[Math.sin(t),Math.cos(t)];rod(G.garden,M.spot,[x-d[0]*.09,y+.22,z-d[1]*.09],[x+d[0]*.09,y+.30,z+d[1]*.09],.075,10);rod(G.garden,M.lamp,[x+d[0]*.09,y+.30,z+d[1]*.09],[x+d[0]*.094,y+.302,z+d[1]*.094],.06,10);}
window.SpaceMuseumPlants({...api,group});
  }

  // ---- planting by the name wall (2020-11, 2021-07, 2022-10): clipped round bushes of several sizes, a Monstera on the wall's west end
  {
    const g=group(G.garden,"beds"),grow=near.grove({group:g,seed:"space-beds"},detail),r=hk.rng("space-bushes"),n3=new T.Vector3(),ball=new T.SphereGeometry(1,14,6,0,Math.PI*2,0,Math.PI/2);
    const bush=(x,z,y,w,d,h,tint)=>{const m=new T.Mesh(ball,M.inner);m.scale.set(w*.44,h*.92,d*.44);m.position.set(x,y,z);g.add(m);const n=Math.round((w*d+h*(w+d))*46);for(let i=0;i<n;i++){const v=(i+.5)/n,a=i*2.399963,q=Math.sqrt(1-v*v),k=.93+.10*r()+.055*Math.sin(a*2+x*7)+.045*Math.sin(v*9+a*3+z*5);n3.set(Math.cos(a)*q/(w/2),v/h,Math.sin(a)*q/(d/2)).normalize();const f=(.62+.5*v)*(.82+.36*r());grow.clip(new T.Vector3(x+Math.cos(a)*q*w/2*k,y+v*h*k,z+Math.sin(a)*q*d/2*k),n3.clone(),.24+.1*r(),tint.map(t=>t*f),r);}};
    M.inner=std("#1c2a12",.95);const green=[.74,.74,.52],deep=[.50,.56,.40],pale=[.98,.88,.50];
    bush(-11.35,-17.85,.62,1.7,1.4,1.0,green);bush(-13.55,-17.75,.60,2.0,1.6,.95,green);bush(-10.2,-18.35,.68,1.0,.95,.8,pale);bush(-15.2,-17.35,.52,1.4,1.2,.85,deep);bush(-16.7,-18.6,.42,1.5,1.4,1,deep);bush(-20.9,-17.2,.3,1.5,1.5,.95,green);bush(-21.8,-15.4,.25,1.2,1.2,.75,pale);
    const leaf=hk.canvas(256,256,(k,W,H_)=>{k.clearRect(0,0,W,H_);k.translate(W/2,H_*.04);k.fillStyle="#fff";k.beginPath();k.moveTo(0,20);k.bezierCurveTo(-60,-30,-135,40,-112,120);k.bezierCurveTo(-95,185,-40,215,0,240);k.bezierCurveTo(40,215,95,185,112,120);k.bezierCurveTo(135,40,60,-30,0,20);k.fill();k.globalCompositeOperation="destination-out";k.lineCap="round";for(const s of [-1,1])for(let i=0;i<5;i++){k.lineWidth=9+i%2*4;k.beginPath();k.moveTo(s*(30+4*i),58+i*32);k.quadraticCurveTo(s*80,50+i*34,s*140,72+i*38);k.stroke();}k.globalCompositeOperation="source-over";k.strokeStyle="#c9d2b4";k.lineWidth=5;k.beginPath();k.moveTo(0,20);k.lineTo(0,236);k.stroke();});
    M.monstera=std("#39592b",.5,0,{map:leaf,alphaTest:.5,side:T.DoubleSide});const pos=[],uv=[],col=[],b=NAME.b,a=NAME.a,l=Math.hypot(b[0]-a[0],b[1]-a[1]),t=[(b[0]-a[0])/l,(b[1]-a[1])/l],o=[-t[1],t[0]];
    for(let i=0;i<46;i++){const s=l-.2-1.9*Math.pow(r(),1.2)+(i%5===0?.5:0),y=1.15+1.55*(r()*.8+.2)*(1-.42*(l-s)/2),out=.12+.45*r(),c=new T.Vector3(a[0]+t[0]*s+o[0]*out,y,a[1]+t[1]*s+o[1]*out),size=.38+.34*r(),face=new T.Vector3(o[0]+(r()-.5)*.9,.35+.5*r(),o[1]+(r()-.5)*.9).normalize(),down=new T.Vector3(t[0]*(r()-.5)*1.4,-1,t[1]*(r()-.5)*1.4);down.addScaledVector(face,-down.dot(face)).normalize();const side=new T.Vector3().crossVectors(down,face),P=(u,v)=>c.clone().addScaledVector(side,(u-.5)*size).addScaledVector(down,(1-v)*size).addScaledVector(face,-.12*size*Math.abs(u-.5)*2),k=.55+.6*r();
      for(const [u0,u1] of [[0,.5],[.5,1]])for(const [u,v] of [[u0,0],[u1,0],[u1,1],[u0,0],[u1,1],[u0,1]]){const p=P(u,v);pos.push(p.x,p.y,p.z);uv.push(u,v);col.push(k,k,k);}}
    const q=new T.BufferGeometry();q.setAttribute("position",new T.Float32BufferAttribute(pos,3));q.setAttribute("uv",new T.Float32BufferAttribute(uv,2));q.setAttribute("color",new T.Float32BufferAttribute(col,3));q.computeVertexNormals();M.monstera.vertexColors=true;const m=new T.Mesh(q,M.monstera);m.name="space_museum_monstera";g.add(m);
    grow.plant("beds");
    // The round red plaque under the name (2021-07, 2025-12): the drawing on it is not legible, so only its colour and size.
    {const n=[-t[1],t[0]],at=o_=>[a[0]+t[0]*2.66+n[0]*o_,1.38,a[1]+t[1]*2.66+n[1]*o_];M.plaque=std("#b23a36",.45);const s_=o[0]*n[0]+o[1]*n[1]>0?1:-1;rod(g,M.plaque,at(0),at(s_*.025),.19,40);}
    // The lawn: thin in places, the soil showing (2020 and 2021; greener in October 2022).
    hk.shader(M.lawn,"space-lawn-v1",`{vec2 p=hkPos.xz;float a=lNoise(p*.55)*.5+lNoise(p*1.9+5.)*.3+lNoise(p*6.)*.2,b=lNoise(p*vec2(31.,37.))*.6+lNoise(p*83.)*.4,near=1.-smoothstep(12.,40.,length(vViewPosition));outgoingLight*=(1.+.5*(b-.5)*near)*(.82+.36*lNoise(p*.9+9.));outgoingLight=mix(outgoingLight,dot(outgoingLight,vec3(.4,.5,.1))*vec3(1.22,.94,.66)*1.0,smoothstep(.40,.66,a+.14*(b-.5)));}`,{},"float lHash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}float lNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(lHash(i),lHash(i+vec2(1.,0.)),f.x),mix(lHash(i+vec2(0.,1.)),lHash(i+1.),f.x),f.y);}");
  }
  // The blue wheelchair on a pale plate under the address (2020-10-28).
  {const m=hk.canvas(256,200,(k,W,H_)=>{k.fillStyle="#c9bda2";k.fillRect(0,0,W,H_);k.strokeStyle=k.fillStyle="#2f86c4";k.lineWidth=9;k.lineCap="round";k.beginPath();k.arc(118,28,10,0,7);k.fill();k.beginPath();k.moveTo(118,44);k.lineTo(121,86);k.lineTo(152,88);k.lineTo(166,122);k.lineTo(180,117);k.moveTo(119,62);k.lineTo(146,63);k.stroke();k.beginPath();k.arc(122,102,33,-2.5,.75,true);k.stroke();k.lineWidth=12;k.beginPath();k.moveTo(84,170);k.lineTo(160,170);k.stroke();k.beginPath();k.moveTo(156,152);k.lineTo(186,170);k.lineTo(156,188);k.fill();}),q=new T.Mesh(new T.BoxGeometry(.40,.31,.012),[0,0,0,0,1,0].map(i=>i?std("#ffffff",.5,0,{map:m}):M.notice));q.position.set(-2.06,.33,-28.69);q.rotation.y=Math.atan2(.034,-1);G.signs.add(q);}

  window.SpaceMuseumCrab.build({...api,group:group(G.art,"crab")});

  M.soffit.emissive=new T.Color("#b8917a");M.soffit.emissiveIntensity=.13;lights.push([M.soffit,.13,.34]);
  root.userData.night=on=>{for(const [m,day,night] of lights)m.emissiveIntensity=on?night:day;};
};
window.SpaceMuseumAge=({hk,M,groups,root,detail})=>{
  const aged=window.HK_PROPS.weather?.({hk});if(!aged)return;
  aged(M.wall,"tile",{runs:.22,foot:0,broad:.08,patch:.02,grain:.08,top:.3});aged(M.edge,"tile",{runs:.2,foot:0,broad:.06,patch:0,grain:.08,top:.4});aged(M.cap,"tile",{runs:.1,foot:0,broad:.06,patch:0,grain:.08,top:0});M.cap.roughness=1;aged(M.band,"tile",{runs:.12,foot:0,broad:.05,patch:0,grain:.05});
  aged(M.brick,"tile",{runs:.2,foot:.1,broad:.08,patch:.03,grain:.12,top:.3});aged(M.brown,"tile",{runs:.25,foot:.3,broad:.08,patch:.03,grain:.12,top:.3});aged(M.plaster,"paint",{runs:.3,foot:0,broad:.1,patch:.03,grain:.1});
  for(const m of [M.paving,M.step,M.soffit])aged(m,"shade");
  aged.finish(root);
};
