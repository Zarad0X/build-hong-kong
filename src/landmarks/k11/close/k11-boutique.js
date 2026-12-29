// Shops behind real glass: a small lit room with a few things in it, for looking in from the pavement. Knows nothing of the building
// it stands in: it takes THREE, a group and plan points in metres, and can move to src/shared as it is.
//
//   const shops=window.K11Boutique({T,group,random});
//   shops.room({front:[[x,z],[x,z]],y:[.2,3.6],depth:4,kind:"clothes",tone:"#f1efea"});   // front: left to right as seen from outside,
//   shops.finish("name");                                                                  // two or three points; three turn a corner
//   shops.light(1)                                                                         // 0 day … 1 night
//
// kinds   clothes  white walls, a steel frame with hanging clothes, shoes on a few thin shelves
//         bags     one lit wall of three long shelves, plinths in front
//         table    panelled wall, a long table with folded things, dressed figures, round lamps
//         atrium   a deep hall: tiers of curved balconies in warm wood, a big pale globe hanging in the middle, points of light
//         veil     a pleated voile close behind the glass with one lit case in it: for shops whose inside no photograph shows
// The light is painted on (unlit materials, every face with its own tone), so the room looks the same in sun and shade.
window.K11Boutique=({T,group,random})=>{
  const P=[],C=[],BOX=[],FIG=[],ORB=[],col=new T.Color(),r=random;
  const quad=(pts,tones,color)=>{col.set(color);for(const i of [0,1,2,0,2,3]){P.push(...pts[i]);const t=tones[i];C.push(col.r*t,col.g*t,col.b*t);}};
  function room({front,y:[y0,y1],depth=4,kind="clothes",tone="#efece5",floor="#a39a8d",accent="#b08d5e",density=1}){
    const a=front.at(-2),b=front.at(-1),L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/L,(b[0]-a[0])/L],into=p=>[p[0]-n[0]*depth,p[1]-n[1]*depth],q0=front.length>2?front[0]:into(front[0]),q1=into(b),
      W=Math.hypot(q1[0]-q0[0],q1[1]-q0[1]),u=[(q1[0]-q0[0])/W,(q1[1]-q0[1])/W],v=[-u[1],u[0]],H=y1-y0,turn=Math.atan2(v[0],v[1]);
    const at=(s,d)=>[q0[0]+u[0]*s+v[0]*d,q0[1]+u[1]*s+v[1]*d];
    const box=(s,y,d,w,h,t,color,tilt=0)=>{const [x,z]=at(s,d);BOX.push([x,y0+y+h/2,z,w,h,t,turn+tilt,color]);};
    const figure=(s,d,color,h=1.8)=>{const [x,z]=at(s,d);FIG.push([x,y0,z,h,h,h,turn+(r()-.5),color]);};
    if(kind==="atrium"){tone="#4a3023";floor="#7a6852";}
    // shell: back wall, two sides, floor, ceiling with a run of lamps
    const up=([x,z],y)=>[x,y,z],wall=(p,q,l)=>quad([up(p,y0),up(q,y0),up(q,y1),up(p,y1)],l.map((t,i)=>t*(i<2?.55:1)),tone);
    // darker towards the corners, joints between the panels of the back wall
    for(let i=0;i<6;i++){const f=t=>[q0[0]+u[0]*W*t/6,q0[1]+u[1]*W*t/6],e=t=>.62+.36*Math.sin(3.1416*(.12+.76*t/6));wall(f(i),f(i+1),[e(i),e(i+1),e(i+1),e(i)]);}
    if(front.length<3)wall(front[0],q0,[.85,.55,.55,.85]);wall(q1,b,[.55,.85,.85,.55]);
    for(let s=1.2;s<W-.6;s+=1.2)box(s,0,.012,.018,H,.02,"#8f8b84");
    const lie=(y,pts,t,color)=>{for(let i=1;i<pts.length-1;i++){const f=[pts[0],pts[i],pts[i+1]].map(p=>up(p,y));if(y>y0+.5)f.reverse();col.set(color);for(const p of f){P.push(...p);C.push(col.r*t,col.g*t,col.b*t);}}};
    const plan=[...front.map(p=>[p[0]-n[0]*.02,p[1]-n[1]*.02]),q1,...(front.length<3?[q0]:[])];lie(y0+.01,plan,.8,floor);lie(y1-.01,plan,.95,tone);
    if(kind!=="atrium")for(let s=.9;s<W-.4;s+=1.5)for(const d of [.9,depth-1.1])if(d<depth-.5)box(s,H-.05,d,.5,.04,.09,"#fffaf0");
    const CLOTH=["#1e1f22","#26282d","#33373f","#3f4b5f","#5d6a7c","#141416","#d9d5cb","#8d8171","#2b2a2a"],pick=l=>l[Math.floor(r()*l.length)],STEEL="#a9adae";
    if(kind==="clothes"){
      const rail=Math.min(4.2,W*.5),s0=.45,h=Math.min(2.3,H-.5);
      for(const d of [.55,1.35])for(const s of [s0,s0+rail/2,s0+rail])box(s,0,d,.03,h,.03,STEEL);
      for(const d of [.55,1.35])for(const y of [h,1.62])box(s0+rail/2,y,d,rail,.03,.03,STEEL);
      for(let s=s0+.12;s<s0+rail-.1;s+=.085/density)if(r()<.88){const l=.62+r()*.5;box(s,1.58-l,.95,.06,l,.5,pick(CLOTH),(r()-.5)*.2);}
      for(let j=0;j<4;j++){const y=.5+j*.56;if(y>H-.4)break;const s1=s0+rail+.7,w=W-s1-.4;if(w<.8)break;box(s1+w/2,y,.22,w,.035,.36,"#f8f7f3");for(let s=s1+.22;s<s1+w-.15;s+=.36)if(r()<.8*density){const c=pick(CLOTH);box(s,y+.035,.26,.12,.13,.29,c);if(r()<.6)box(s+.15,y+.035,.26,.12,.11,.29,c);}}
      box(s0+rail+1.6,0,depth-1.3,1.5,.42,.5,"#7d5a43");box(W-.55,0,1.6,.5,1.05,.5,"#e9e6df");
    }else if(kind==="bags"){
      for(let s=0,m=Math.max(1,Math.round(W/2.6));s<=m;s++)box(.15+(W-.3)*s/m,0,.22,.09,H-.25,.44,accent);box(W/2,0,.03,W-.4,H-.3,.03,"#a8a193");
      for(let j=0;j<3;j++){const y=.75+j*.72;if(y>H-.5)break;box(W/2,y,.2,W-.8,.05,.34,"#d8cbb6");box(W/2,y-.03,.36,W-.8,.025,.02,"#ffe8bf");
        for(let s=.8;s<W-.6;s+=.78+r()*.3)if(r()<.8*density){const w=.32+r()*.16,h=.24+r()*.12,c=pick(["#6b4a32","#25211f","#a88052","#8b2f2a","#d7c7ab","#3f4a3b"]);box(s,y+.05,.22,w,h,.13,c);for(const e of [-.3,.3])box(s+e*w,y+.05+h,.22,.015,.1,.015,c);box(s,y+.14+h,.22,w*.6,.015,.015,c);}}
      for(let s=1.3;s<W-.8;s+=2.3){box(s,0,depth-1.5,.6,.95,.6,"#e6ddcd");box(s,.95,depth-1.5,.3,.24,.15,pick(["#6b4a32","#25211f","#a88052"]));}
    }else if(kind==="table"){
      for(let s=.2;s<W-.1;s+=.6)box(s,0,.04,.02,H,.04,"#4b3a2b");const w=Math.min(3.6,W*.5);box(W*.42,.78,depth*.5,w,.06,1.05,accent);for(const e of [-.45,.45])box(W*.42+e*w,0,depth*.5,.08,.78,.9,accent);
      for(let s=-.42;s<.43;s+=.12)for(const d of [-.28,.24])if(r()<.85*density)for(let j=0,m=1+Math.floor(r()*4),c=pick(["#c9bfae","#5b6470","#8a7763","#e7e2d8","#39424a"]);j<m;j++)box(W*.42+s*w,.84+j*.05,depth*.5+d,.3,.045,.3,c);
      figure(W*.82,depth*.62,pick(["#4a4f57","#b9a88f","#7a3f35"]));figure(W*.82+.75,depth*.45,pick(["#d9d3c6","#2c3036"]));if(W>7)figure(W*.08,depth*.6,"#a9a08f");
      for(const e of [-.3,0,.3]){box(W*.42+e*w,H-.8,depth*.5,.012,.8,.012,"#333");box(W*.42+e*w,H-.98,depth*.5,.24,.18,.24,"#fff0d2");}
    }else if(kind==="atrium"){
      const R=Math.min(W*.56,depth*.42),cx=W/2,cd=depth*.5,RED=["#7d3d22","#8f4a2a","#6b3119","#9a5531"];
      // four broad ribbons of red-brown wood, each swinging out of line with the next, a dark storey between them, a string of lights under each
      for(let j=0;j<4;j++){const y=2.5+j*1.9;if(y>H-.3)break;for(let i=0;i<=23;i++){const t=-.6+4.35*i/23,q=1+.13*Math.sin(t*2+j*1.7),s=cx+Math.cos(t)*R*1.35*q,d=cd-Math.sin(t)*R*.85*q;if(s<.1||s>W-.1||d<.1)continue;const a=Math.PI/2-t+3.14,h=.85+.35*Math.sin(t*1.6+j*2.1);box(s,y+.25*Math.sin(t*1.3+j),d,.82,h,.14,RED[(i>>1)+j&3],a);box(s,y+.25*Math.sin(t*1.3+j)-.05,d,.82,.05,.2,"#3a1c10",a);if(i&1)box(s,y+.25*Math.sin(t*1.3+j)-.14,d,.07,.07,.07,"#fff0cf",a);}}
      for(const s of [.4,W-.4])for(const d of [2.4,6])box(s,0,d,.45,H,.45,"#4a2415");ORB.push([...at(cx+.6,cd+.4),y0+H*.62,1.55]);for(let i=0;i<70;i++)box(.4+r()*(W-.8),2.4+r()*(H-2.8),.6+r()*(depth-1.4),.045,.045,.045,"#fff3d6");
      box(cx,0,cd,2.2,.8,1.1,"#8c6a4a");for(let i=0;i<4;i++)figure(1+r()*(W-2),2+r()*(depth-4),pick(CLOTH),1.7);
    }else{                                             // veil
      const d=depth-.28,k=Math.round(W*4),g=[W*.5-.75,W*.5+.75];for(let i=0;i<k;i++){const s=[W*i/k,W*(i+1)/k],f=j=>j&1?.05:-.03;if(s[0]>g[0]&&s[1]<g[1]){continue;}const [p,q]=s.map((t,j)=>at(t,d+f(i+j)));quad([up(p,y0),up(q,y0),up(q,y1),up(p,y1)],[.7,.8,.92,.84].map((t,j)=>t*((i+(j===1||j===2))&1?1:.86)),tone);}
      box(W/2,.0,d-.5,1.5,.9,.8,"#cbb48c");box(W/2,.9,d-.85,1.5,H-.9,.05,"#fff1d6");for(const e of [-.4,0,.42]){box(W/2+e,.9,d-.4,.14,.16+r()*.2,.14,"#8f7444");}
    }
  }
  // near white when unlit rooms stand in the sun outside, brighter at night
  const skin=new T.MeshBasicMaterial({vertexColors:true}),light=v=>skin.color.setScalar(.84+.34*v);light(0);
  function finish(name="boutique"){
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(P,3));g.setAttribute("color",new T.Float32BufferAttribute(C,3));g.computeVertexNormals();const shell=new T.Mesh(g,skin);shell.name=name+"_rooms";group.add(shell);
    const tone=(q,f)=>{const n=q.attributes.normal,c=[];for(let i=0;i<n.count;i++){const t=f(n.getX(i),n.getY(i),n.getZ(i),q.attributes.position.getY(i));c.push(t,t,t);}q.setAttribute("color",new T.Float32BufferAttribute(c,3));return q;};
    const many=(q,L,s)=>{if(!L.length)return;const m=new T.InstancedMesh(q,skin,L.length),o=new T.Object3D();L.forEach(([x,y,z,w,h,d,a,c],i)=>{o.position.set(x,y,z);o.rotation.set(0,a,0);o.scale.set(w,h,d);o.updateMatrix();m.setMatrixAt(i,o.matrix);m.setColorAt(i,col.set(c));});m.name=name+s;group.add(m);};
    many(tone(new T.BoxGeometry(1,1,1),(x,y,z)=>y>.5?1.15:y<-.5?.45:z>.5?1:z<-.5?.6:.74),BOX,"_things");
    if(ORB.length){const q=new T.IcosahedronGeometry(1,2),c=[],n=q.attributes.position.count;for(let i=0;i<n;i+=3){const t=[.45,.75,1,1.25][Math.floor(r()*4)];for(let j=0;j<3;j++)c.push(...(j?[.32*t,.62*t,.58*t]:[1.1*t,.86*t,.48*t]));}q.setAttribute("color",new T.Float32BufferAttribute(c,3));many(q,ORB.map(([x,z,y,s])=>[x,y,z,s,s,s,0,"#ffffff"]),"_globes");}
    // a dressed figure, one metre tall: foot, stem, coat, shoulders, neck, head
    many(tone(new T.LatheGeometry([[.1,0],[.1,.01],[.012,.02],[.012,.3],[.12,.3],[.1,.5],[.075,.62],[.115,.76],[.1,.81],[.03,.835],[.03,.86],[.045,.9],[.04,.96],[0,1]].map(p=>new T.Vector2(...p)),9),(x,y,z,h)=>(.72+.28*z+.1*y)*(h>.83?1.5:1)),FIG,"_figures");
  }
  return {room,finish,light,material:skin};
};
