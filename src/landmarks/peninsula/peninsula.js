// The Peninsula Hong Kong · Salisbury Road, Tsim Sha Tsui
//
// Metres; y = 0 is 3.5 m above datum, +Z looks at Salisbury Road and the harbour, +X is Nathan Road, -X Hankow Road, -Z Middle Road.
// Outlines, storeys, windows, awning, terrace and helipads are measured on the Lands Department's 3D model (Open3Dhk); depths, mouldings,
// materials and lettering are read off dated photographs. Both are listed in studio/landmarks/peninsula.md.
// The 1928 building is symmetrical about x = MID, the 1994 tower about x = 0. The near parts are in close/peninsula-close.js.
window.buildPeninsula=detail=>{
  const T=window.THREE,far=detail==="map",root=new T.Group(),hk=window.makeHKFinishes(root,detail),PI=Math.PI;
  const std=(color,roughness=.85,metalness=0,more={})=>new T.MeshStandardMaterial({color,roughness,metalness,...more});
  const names=["hotel","tower","roof","court","shops","ground"],groups={};
  for(const n of far?["hotel"]:names){groups[n]=new T.Group();groups[n].name="peninsula_"+n;root.add(groups[n]);}
  if(far)for(const n of names)groups[n]=groups.hotel;
  const {hotel,tower,roof,court,shops}=groups;

  // ---- one mesh per material: polygons are gathered here and built at the end. `mirror(m)` draws the other half about x = m.
  const sheets=new Map(),plain=new Set();let axis=null;   // seen from afar, all plain colours are one mesh
  function face(g,m,points,uv){
    if(axis!==null){points=points.map(([x,y,z])=>[2*axis-x,y,z]).reverse();uv=uv&&[...uv].reverse();}
    const solid=far&&plain.has(m),key=solid?"solid":g.name+m.uuid;if(!sheets.has(key))sheets.set(key,{g,m:solid?M.solid:m,p:[],uv:[],c:solid?[]:null});
    const s=sheets.get(key),[a,b]=points,d=[b[0]-a[0],b[2]-a[2]],l=Math.hypot(...d)||1;
    for(let i=1;i<points.length-1;i++)for(const n of [0,i,i+1]){const q=points[n];s.p.push(...q);s.c?.push(...m.color.toArray());s.uv.push(...(uv?uv[n]:[((q[0]-a[0])*d[0]+(q[2]-a[2])*d[1])/l,q[1]]));}
  }
  const both=(about,draw)=>{for(const a of [null,about]){axis=a;draw(a===null?1:-1);}axis=null;};
  function block(g,m,x0,x1,y0,y1,z0,z1,skip=""){
    const f=(k,...q)=>skip.includes(k)||face(g,m,q);
    f("s",[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]);f("n",[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]);
    f("w",[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]);f("e",[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]);
    f("t",[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]);f("u",[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]);
  }
  // A flat polygon of [x,z] corners, whichever way round they are given; `holes` likewise.
  function flat(g,m,pts,y,up=true,holes=[]){
    const v=a=>a.map(p=>new T.Vector2(p[0],-p[1])),all=[...pts,...holes.flat()];
    for(const t of T.ShapeUtils.triangulateShape(v(pts),holes.map(v))){
      const q=t.map(i=>[all[i][0],y,all[i][1]]),n=(q[1][0]-q[0][0])*(q[2][2]-q[0][2])-(q[1][2]-q[0][2])*(q[2][0]-q[0][0]);
      const r=(n<0)===up?q:q.reverse();face(g,m,r,r.map(p=>[p[0],p[2]]));
    }
  }
  // A wall from p to q, left to right as seen from outside: at(t,y,d) is t metres from the left, d metres out of the wall.
  function wall(p,q){
    const L=Math.hypot(q[0]-p[0],q[1]-p[1]),u=[(q[0]-p[0])/L,(q[1]-p[1])/L],n=[-u[1],u[0]],at=(t,y,d=0)=>[p[0]+u[0]*t+n[0]*d,y,p[1]+u[1]*t+n[1]*d];
    return {L,u,n,at,p,q,turn:Math.atan2(n[0],n[1]),of:c=>(c-(Math.abs(u[0])>.5?p[0]:p[1]))/(Math.abs(u[0])>.5?u[0]:u[1]),
      pane(g,m,a,b,y0,y1,d=0,uv){face(g,m,[at(a,y0,d),at(b,y0,d),at(b,y1,d),at(a,y1,d)],uv);},
      bar(g,m,a,b,y0,y1,d0,d1,skip=""){          // a bar on the wall from d0 out to d1; skip: e ends, t top, u underside, f front
        if(!skip.includes("f"))this.pane(g,m,a,b,y0,y1,d1);
        if(!skip.includes("e")){face(g,m,[at(a,y0,d0),at(a,y0,d1),at(a,y1,d1),at(a,y1,d0)]);face(g,m,[at(b,y0,d1),at(b,y0,d0),at(b,y1,d0),at(b,y1,d1)]);}
        if(!skip.includes("t"))face(g,m,[at(a,y1,d1),at(b,y1,d1),at(b,y1,d0),at(a,y1,d0)]);
        if(!skip.includes("u"))face(g,m,[at(a,y0,d0),at(b,y0,d0),at(b,y0,d1),at(a,y0,d1)]);
      },
      // The wall between a and b, y0 and y1, with openings {a,b,y0,y1,arch}: `arch` ends in a half circle.
      holed(g,m,a,b,y0,y1,holes,d=0){
        const ys=[...new Set([y0,y1,...holes.flatMap(h=>[h.y0,h.y1])])].filter(y=>y>=y0&&y<=y1).sort((i,j)=>i-j);
        for(let i=0;i<ys.length-1;i++){
          const lo=ys[i],hi=ys[i+1];if(hi-lo<1e-4)continue;
          let t=a;for(const h of holes.filter(h=>h.y0<hi-1e-4&&h.y1>lo+1e-4).sort((i,j)=>i.a-j.a)){if(h.a-t>1e-3)this.pane(g,m,t,h.a,lo,hi,d);t=Math.max(t,h.b);}
          if(b-t>1e-3)this.pane(g,m,t,b,lo,hi,d);
        }
        for(const h of holes)if(h.arch){const c=(h.a+h.b)/2,r=(h.b-h.a)/2,s=h.y1-r,N=12;for(let i=0;i<N;i++){const e=PI*(1-i/N),f=PI*(1-(i+1)/N),P=[c+r*Math.cos(e),s+r*Math.sin(e)],Q=[c+r*Math.cos(f),s+r*Math.sin(f)];face(g,m,[at(...P,d),at(...Q,d),at(Q[0],h.y1,d),at(P[0],h.y1,d)]);}}
      }};
  }
  // The part of a round-headed opening above its springing, as a fan of `N` slices.
  const lunette=(w,g,m,c,s,r,d,N=12)=>{for(let i=0;i<N;i++){const e=PI*(1-i/N),f=PI*(1-(i+1)/N);face(g,m,[w.at(c,s,d),w.at(c+r*Math.cos(f),s+r*Math.sin(f),d),w.at(c+r*Math.cos(e),s+r*Math.sin(e),d)]);}};
  // A strip between two lines of points.
  const strip=(g,m,A,B,U,v0=0,v1=1)=>{for(let i=0;i<A.length-1;i++)face(g,m,[A[i],A[i+1],B[i+1],B[i]],U&&[[U[i],v0],[U[i+1],v0],[U[i+1],v1],[U[i],v1]]);};
  const along=P=>{const s=[0];for(let i=1;i<P.length;i++)s.push(s[i-1]+Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));return s;};
  const arc=(x,z,r,a0,a1,n)=>Array.from({length:n+1},(_,i)=>{const a=a0+(a1-a0)*i/n;return [x+r*Math.cos(a),z+r*Math.sin(a)];});
  // A flat bulge of depth h between a and b on the line z (or x) = c.
  const bulge=(a,b,c,h,n)=>Array.from({length:n+1},(_,i)=>{const t=i/n,e=2*t-1;return [a+(b-a)*t,c+h*(1-e*e)];});

  // ---- materials: colours from the photographs named in the note
  const rooms=far?null:window.HK_PROPS.rooms({hk,seed:"peninsula"}),clad=window.HK_PROPS.cladding({hk,across:45,roofs:40,seed:"peninsula"}),lived=(m,look)=>{rooms?.(m,"hotel",look);return m;};
  const stone=(c,size,more={})=>clad.tile(std(c),{color:c,grout:"#8d8c85",size,joint:9,bond:.5,vary:.05,...more});
  const pic=(w,h,paint,more={})=>{const map=hk.canvas(w,h,paint);map.wrapS=map.wrapT=T.RepeatWrapping;map.anisotropy=8;return std("#ffffff",.85,0,{map,...more});};
  const WALL="#cfcdc3",TRIM="#d9d6cc",glassy=(c,look,more={})=>clad.glass(lived(std(c,.12,.1),look),{sky:"#5a6167",up:"#4a5056",town:"#2b2f33",mirror:far?.4:.14,pane:[1.2,2.1],at:[0,0],joint:0,line:"#2a2c2e",tilt:.12,bow:.1,...more});
  const M={
    wall:stone(WALL,[1150,510]),low:stone("#cbc9c0",[14000,520],{joint:40,grout:"#6f6d66",bond:0,vary:.02}),trim:std(TRIM,.8),
    white:stone("#cfcec6",[16000,600],{joint:80,grout:"#85847c",bond:0,relief:30}),cap:std("#cfccc4",.75),
    glass:glassy("#24282b",{lit:.1,hang:[.3,.1,.02,.05],mirror:.1,cloth:["#8f8a7e","#a39d90","#7e7a70","#948d80"],glass:"#6b6a62",power:.6,lamp:"#ffd5a0"}),tglass:clad.glass(lived(std("#23282c",.12,.1),{lit:.0,power:.0,lamp:"#ffae5a",hang:[.14,.06,.05,.03],cell:[1.9,3.3],mirror:.1,cloth:["#77746c","#8b877d","#6d6a63","#7c786e"],glass:"#66655d"}),{sky:"#4a4c57",up:"#393a44",town:"#1e1e25",mirror:far?.45:.2,pane:[1.2,3.3],at:[0,46.1],joint:far?70:0,line:"#a9adab",tilt:.08,bow:.08}),
    dark:std("#3b3f43",.6,.15),bronze:std("#62584c",.55,.15),black:std("#26211e",.5,.15),steel:std("#b9bcba",.45,.35),
    green:std("#1f8a6b",.85),navy:std("#2a5a86",.85),teal:std("#28544f",.8,0,{side:T.DoubleSide}),teal2:std("#38685f",.8,0,{side:T.DoubleSide}),brown:std("#4a2a1d",.55),dish:std("#d7d9d6",.6,0,{side:T.DoubleSide}),cove:std("#d3c8b4",.75,0,far?{}:{emissive:new T.Color("#8f7f66"),emissiveIntensity:.16}),slate:std("#767d79",.9),plant:std("#5c5f61",.85),timber:std("#8f7f6d",.85),
    dim:far?null:clad.glass(std("#191b1c",.12,.1),{sky:"#4b5155",up:"#33383b",town:"#1c1f21",mirror:.2,pane:[1,1.5],at:[0,0],joint:0,line:"#222",tilt:.2,bow:.2}),
    dark2:clad.glass(std("#1c2f31",.12,.1),{sky:"#7b9698",up:"#4d6a6d",town:"#233b3d",mirror:.36,pane:[1.35,6],at:[0,0],joint:far?0:40,line:"#7d8683",tilt:.1,bow:.12}),
    hedge:std("#33421f",.95),pave:far?std("#656461",.95):clad.tile(std("#62615e",.9),{color:"#62615e",grout:"#3a3936",size:[105,105],joint:9,vary:.16})
  };
  // Greek key and small square flowers in turn, in shallow relief: two of each in one picture
  const key=(c,w,h)=>{c.fillStyle="#cbc9c0";c.fillRect(0,0,w,h);const u=w/32,Y=y=>h*(.16+.68*y);c.lineWidth=u*1.5;c.strokeStyle="#a5a298";
    for(const o of [0,16]){const X=x=>(o+x)*u;c.beginPath();for(const [x,y] of [[0,1],[4,1],[4,.42],[2,.42]])c.lineTo(X(x),Y(y));c.moveTo(X(1),Y(0));for(const [x,y] of [[8.6,0],[8.6,1],[6.3,1],[6.3,.4]])c.lineTo(X(x),Y(y));c.stroke();c.strokeRect(X(10.7),Y(0),4*u,h*.68);c.fillStyle="#dddbd3";c.fillRect(X(11.9),Y(.27),1.7*u,h*.3);}};
  M.key=pic(256,128,key);
  // the awning: one light and one dark stripe in half a metre, faded a little towards the edge
  const stripes=(c,w,h)=>{c.fillStyle="#abc9d9";c.fillRect(0,0,w,h);c.fillStyle="#2d6190";c.fillRect(0,0,w*.28,h);for(let i=0;i<60;i++){c.fillStyle=`rgba(${i%2?"20,40,60":"255,255,255"},.05)`;c.fillRect((i*37)%w,0,1+(i%3),h);}};
  M.awning=pic(64,64,stripes,{side:T.DoubleSide});

  M.solid=std("#ffffff",.8,0,{vertexColors:true});for(const k of ["trim","cap","dark","black","steel","green","navy","teal","brown","cove","slate","plant","timber","hedge"])plain.add(M[k]);

  // ---- where everything is
  const MID=.1,X0=-41.3,X1=41.5,S=32.73,N=-32.57,IE=23.86,IW=2*MID-IE,C=6.72,VX=17.68,VZ=13.24,VS=32.5,ROW=[15.72,20.05,24.4,28.72];
  const DD=[-1.17,-.2,.2,1.17];                                             // the two lights of a double window
  const W={
    south:wall([IW,C],[IE,C]),courtE:wall([IE,C],[IE,S]),courtW:wall([IW,S],[IW,C]),east:wall([X1,S],[X1,N]),west:wall([X0,N],[X0,S]),
    pavE:wall([IE,S],[X1,S]),pavW:wall([X0,S],[IW,S]),northE:wall([X1,N],[23.75,N]),northW:wall([-23.78,N],[X0,N]),
    back:wall([23.75,-30.86],[-23.78,-30.86]),backLow:wall([X1,N],[X0,N])
  };
  // centres of the windows on each long wall: d double, s single, the same on four storeys
  const LIST={
    south:{d:[-21.7,-13.9,-9.85,-1.75,2.4,10.45,14.5,22.6],s:[-18.85,-16.85,-6.65,-4.65,5.35,7.4,17.6,19.6]},
    courtE:{d:[8.65,16.7,21,29.4],s:[11.65,13.7,23.9,25.9]},
    east:{d:[28.7,23.3,14.7,10.45,1.85,-2.35,-10.9,-15.1,-23.7,-29.7],s:[20.15,18.05,7.3,5.15,-5.5,-7.65,-18.35,-20.45,-26.8]},
    west:{d:[-29.75,-23.2,-14.7,-10.5,-1.9,2.35,10.85,15.1,23.6,28.9],s:[-26.9,-20,-17.95,-7.25,-5.15,5.55,7.65,18.3,20.4]},
    northE:{d:[38.0,27.1],s:[]},northW:{d:[-27.1,-38.2],s:[]}
  };
  LIST.courtW=LIST.courtE;
  const TOPS={south:{n:23,a:-22.95,p:2.0716},courtE:{list:[7.7,9.7,11.7,13.75,15.75,17.75,19.8,21.8,23.8,25.85,28.15,30.25,32.1]},east:{n:30,a:30.72,p:-2.115},west:{n:30,a:-30.6,p:2.115}};
  TOPS.courtW=TOPS.courtE;
  const openings=name=>{
    const w=W[name],out=[],L=LIST[name];
    for(const y of ROW){
      for(const c of L.d){const t=w.of(c);out.push({a:t+DD[0],b:t+DD[1],y0:y,y1:y+2.03},{a:t+DD[2],b:t+DD[3],y0:y,y1:y+2.03});}
      for(const c of L.s){const t=w.of(c);out.push({a:t-.4,b:t+.4,y0:y+.47,y1:y+2.03});}
    }
    const q=TOPS[name];if(q)for(const c of q.list??Array.from({length:q.n},(_,i)=>q.a+i*q.p)){const t=w.of(c);if(t>.6&&t<w.L-.5)out.push({a:t-.58,b:t+.58,y0:33.15,y1:35.25,top:true});}
    return out;
  };

  // ---- the 1928 building
  // First floor: big windows; ground floor: round-headed ones. {c: centre, k: kind}
  const FIRST={east:[29.8,22.9,15.6,9.4,3.75,-16.85,-22.45,-28.5],west:[-29.1,-21.75,-15.6,-9.3,-2.9,3.5,10,16.35,22.75,29.2],pavE:[27.2,38.3],pavW:[-38.1,-27.05],northE:[38.1,32.4,27],northW:[-27.05,-33.1,-38.2]};
  const ARCH={east:[28.65,22.35,15.2,8.8,-16,-23.05,-28.8],west:[-28.8,-22.2,-15.4,-9.2,10.1,15.9,23.2,28.9],pavE:[27.2,38.2],pavW:[-38.0,-27.0],northE:[38.1,26.9],northW:[-27,-38.2]};
  const DOOR={pavE:[32.8],pavW:[-32.6],northE:[32.5],northW:[-33.1]};
  const R=1.5,SPRING=4.98,SILL=2.1;
  const upper=["south","courtE","courtW","east","west"];
  // far: a flat wall with its windows lying on it; near: real openings, filled by the close script
  const near=!far&&window.PeninsulaClose?window.PeninsulaClose({T,hk,M,std,pic,stone,clad,rooms,face,both,block,flat,wall,lunette,strip,along,arc,bulge,groups,root,W,LIST,TOPS,ROW,DD,FIRST,ARCH,DOOR,R,SPRING,SILL,openings,key,stripes,verandahWalls:[wall([-VX+.2,VZ],[VX,VZ]),wall([VX,VZ],[VX,VS]),wall([-VX+.2,VS],[-VX+.2,VZ])],MID,X0,X1,S,N,IE,IW,C,VX,VZ,VS}):null;
  if(far){
    const put=(w,g,holes)=>{for(const h of holes)w.pane(g,M.glass,h.a,h.b,h.y0,h.arch?h.y1-(h.b-h.a)/2:h.y1,.03);for(const h of holes)if(h.arch)lunette(w,g,M.glass,(h.a+h.b)/2,h.y1-(h.b-h.a)/2,(h.b-h.a)/2,.03,6);};
    for(const n of upper){const w=W[n],y=n==="south"||n[0]==="c"?14.85:8.55;w.pane(hotel,M.wall,0,w.L,y,37.7);put(w,hotel,openings(n));
      for(const c of LIST[n].d){const t=w.of(c);for(const r of ROW){w.pane(hotel,M.trim,t-1.65,t+1.65,r+2.42,r+2.68,.12);w.pane(hotel,M.trim,t-1.65,t+1.65,r-.22,r-.04,.12);}}}
    for(const n of ["pavE","pavW"]){const w=W[n],m=w.of(n==="pavE"?32.8:-32.6);w.pane(hotel,M.wall,0,w.L,8.55,37.7);
      const h=[];for(const y of ROW){for(const e of [-6.55,-4.35,4.35,6.55])h.push({a:m+e-.57,b:m+e+.57,y0:y,y1:y+2});h.push({a:m-1.55,b:m+1.55,y0:y+.1,y1:y+2.35});}
      for(const e of [-6.55,-4.35,4.35,6.55])h.push({a:m+e-.5,b:m+e+.5,y0:32.8,y1:34.5});h.push({a:m-1.4,b:m+1.4,y0:32.6,y1:34.35,arch:true},{a:m-1,b:m+1,y0:9,y1:12.5});put(w,hotel,h);
      for(const y of [14.05,18.4,22.75,27.1])w.pane(hotel,M.trim,m-2.25,m+2.25,y,y+.75,.1);}
    for(const n of ["northE","northW"]){const w=W[n],m=w.of(n==="northE"?32.5:-33.1);w.pane(hotel,M.wall,0,w.L,8.55,37.7);const h=openings(n);for(const y of ROW)h.push({a:m-1.15,b:m+1.15,y0:y-.1,y1:y+2.85});for(const e of [-5.5,0,5.5])for(const s of [-1,1])h.push({a:m+e+s*.85-.55,b:m+e+s*.85+.55,y0:33.1,y1:35.8});put(w,hotel,h);}
    for(const [n,a] of Object.entries(FIRST)){const w=W[n];put(w,hotel,a.map(c=>({a:w.of(c)-1.25,b:w.of(c)+1.25,y0:9.7,y1:12.75})));}
    for(const n of ["east","west","pavE","pavW"]){const w=W[n];w.pane(hotel,M.low,0,w.L,0,8.55);}W.backLow.pane(hotel,M.low,0,W.backLow.L,0,8.55);
    for(const [n,a] of Object.entries(ARCH)){const w=W[n];put(w,hotel,a.map(c=>({a:w.of(c)-R,b:w.of(c)+R,y0:SILL,y1:SPRING+R,arch:true})));for(const c of a)w.pane(hotel,M.black,w.of(c)-1.65,w.of(c)+1.65,4.65,5.4,.3);}
    W.backLow.pane(hotel,M.wall,17.75,65.28,8.55,15.3);flat(hotel,M.slate,[[23.75,N],[-23.78,N],[-23.78,-30.86],[23.75,-30.86]],14.22);
    // the flat-fronted middle of Nathan Road and Hankow Road, the doors, Middle Road
    for(const [n,a,b,c,e] of [["east",6.6,-13.6,.3,.45],["west",-6,7.5,.3,.45]]){const w=W[n],p=Math.min(w.of(a),w.of(b)),q=Math.max(w.of(a),w.of(b));w.pane(hotel,M.trim,p,q,0,7.95,.05);w.pane(hotel,M.glass,p+.7,q-.5,1,3.9,.08);w.pane(hotel,M.glass,p+.7,q-.5,5.7,7,.08);w.pane(hotel,M.black,p+.4,q-.4,4.1,4.9,.25);}
    const B=W.backLow;for(const [a,b,y] of [[23.6,21,4.6],[20.2,13.7,4.6],[13,9.7,4.2],[5.2,-5.5,7.6],[-11.2,-14.6,4.2],[-15.6,-17.3,4.6],[-18.7,-20.3,4.6]])B.pane(hotel,M.dark,B.of(a),B.of(b),.4,y,.04);
    for(const c of [18.7,13.5,8,-9.5,-14.6,-19.6,-25.3])B.pane(hotel,M.dark,B.of(c)-1.35,B.of(c)+1.35,9.7,12.95,.04);B.pane(hotel,M.glass,B.of(4),B.of(-6.3),9.5,13.1,.04);
  }
  // cornice on the street and court sides: x and z of the wall's corners, going round the U
  const ring=(d,open=0)=>[[23.75+open,N-d],[X1+d,N-d],[X1+d,S+d],[IE-d,S+d],[IE-d,C+d],[IW+d,C+d],[IW+d,S+d],[X0-d,S+d],[X0-d,N-d],[-23.78-open,N-d]];
  const band=(g,m,d0,y0,d1,y1,u)=>{const a=ring(d0),b=ring(d1),s=u&&along(a);strip(g,m,a.map(p=>[p[0],y0,p[1]]).reverse(),b.map(p=>[p[0],y1,p[1]]).reverse(),u&&s.map(v=>v/u).reverse(),0,1);};
  band(hotel,M.trim,.12,31.68,.12,31.72);band(hotel,M.key,.12,31.75,.12,32.3,1.15);band(hotel,M.trim,0,31.45,.12,31.75);band(hotel,M.trim,.12,32.3,.42,32.32);band(hotel,M.trim,.42,32.32,.42,32.48);band(hotel,M.trim,.42,32.48,0,32.5);
  band(hotel,far?M.trim:M.wall,.06,35.9,.12,36.0);band(hotel,M.trim,.12,36,.12,36.25);band(hotel,M.trim,.12,36.25,0,36.28);
  band(hotel,M.trim,0,37.76,1.6,37.78);
  band(hotel,M.trim,1.6,37.76,1.68,38.02);band(hotel,M.trim,1.68,38.02,1.88,38.1);band(hotel,M.trim,1.88,38.1,1.88,38.42);
  band(hotel,M.cap,1.88,38.42,0,38.5);band(hotel,M.cap,0,38.5,-.75,38.5);
  // the ends of the two wings beside the tower
  for(const [x,s] of [[23.75,-1],[-23.78,1]]){const p=[x,N],q=[x,-30.8],w=s<0?wall(p,q):wall(q,p);w.pane(hotel,M.wall,0,w.L,14.2,37.7);const e=[[x,37.76,N],[x,37.76,N-1.6],[x,38.02,N-1.68],[x,38.42,N-1.88],[x,38.5,N]];face(hotel,M.trim,s>0?e:[...e].reverse());}
  // first band with its key, on the three streets
  const low=(d)=>[[IE,S+d],[X1+d,S+d],[X1+d,N-d],[X0-d,N-d],[X0-d,S+d],[IW,S+d]],lb=(m,d0,y0,d1,y1,u)=>{const a=low(d0),b=low(d1),s=u&&along(a);strip(hotel,m,a.map(p=>[p[0],y0,p[1]]),b.map(p=>[p[0],y1,p[1]]),u&&s.map(v=>v/u),0,1);};
  lb(M.trim,0,7.45,.18,7.6);lb(M.trim,.18,7.6,.18,7.86);lb(M.trim,.18,7.86,.45,7.95);lb(M.key,.45,7.95,.45,8.5,.92);lb(M.trim,.45,8.5,0,8.56);

  // roofs of the two wings, the same mirrored
  both(MID,()=>{
    block(roof,M.cap,24.4,40.95,38.45,39.15,-32.2,32.3,"u");block(roof,M.plant,25.55,39.8,39.15,40.3,-30.9,19.9,"ut");
    const well=[[26.6,19.95],[38.75,19.95],[38.75,28],[26.6,28]],o=[[24.4,-32.1],[41.03,-32.1],[41.03,30.3],[24.4,30.3]],i=[[25.55,-30.9],[39.85,-30.9],[39.85,29.07],[25.55,29.07]];
    flat(roof,M.dark,o,40.3,false,[well]);flat(roof,M.slate,o,41,true,[i]);flat(roof,M.slate,i,41.75,true,[well]);flat(roof,M.slate,well,37.9);for(let k=0;k<4;k++){const a=well[k],b=well[(k+1)%4],w=wall(b,a);w.pane(roof,M.plant,0,w.L,37.9,k===0?41.75:k===2?40.1:40.6);}
    for(const [r,m,y0,y1] of [[o,M.dark,40.3,41],[i,M.dark,41,41.75]])for(let k=0;k<4;k++){const a=r[(k+1)%4],b=r[k];wall(a,b).pane(roof,m,0,Math.hypot(a[0]-b[0],a[1]-b[1]),y0,y1);}
    block(roof,M.dark,25.8,39.7,41.75,42.8,18.95,19.95,"u");
    face(roof,M.timber,[[26.6,40.1,28],[38.75,40.1,28],[38.75,42.45,20.2],[26.6,42.45,20.2]]);for(const x of [26.6,38.75]){const q=[[x,40.1,28],[x,42.45,20.2],[x,40.1,20.2]];face(roof,M.dark,q);face(roof,M.dark,[...q].reverse());}
    block(roof,M.slate,24.1,30.9,41.7,42.8,-6.8,.28,"u");block(roof,M.plant,29.1,36.9,41.75,42.28,-24,-14,"u");
    block(roof,M.slate,15.72,25.6,37.8,41,-10.4,C-.06,"u");block(roof,M.trim,15.7,IE,38.5,39.1,C-.1,C+.02,"u");
    if(far){block(roof,M.trim,15.7,IE,40.55,41,C-.3,C+.12);wall([15.7,C],[IE,C]).pane(roof,M.dark,0,IE-15.7,39.1,40.55,-.02);}
    flat(roof,M.cap,[[-0.2+MID,C],[15.8,C],[15.8,6.3],[-0.2+MID,6.3]],38.5);
  });
  flat(roof,M.timber,[[-13.6,-4.2],[14.2,-4.2],[14.2,4.9],[-13.6,4.9]],37.86);flat(roof,M.slate,[[-15.7,-10.4],[15.75,-10.4],[15.75,6.3],[-15.7,6.3]],37.8);wall([15.75,6.3],[-15.7,6.3]).pane(roof,M.wall,0,31.4,37.8,38.5);
  // the conservatory of the terrace: a curved front of glass under a flat roof, the stairs on both sides
  {const P=arc(0,-24.2,18.1,PI*.6095,PI*.3905,far?6:12).map(p=>[p[0],p[1]]);for(let i=0;i<P.length-1;i++)wall(P[i],P[i+1]).pane(roof,M.glass,0,Math.hypot(P[i+1][0]-P[i][0],P[i+1][1]-P[i][1]),39.8,44.6);
    block(roof,M.cap,-8.35,8.4,44.65,45.35,-10.4,-3.85);block(roof,M.slate,-8.6,8.6,37.8,39.8,-10.4,-6.6,"u");
    both(0,()=>{wall([6.2,-6.8],[6.2,-10.4]).pane(roof,M.glass,0,3.6,39.8,44.65);wall([6.4,-10.1],[15.7,-10.1]).pane(roof,M.dark2,0,9.3,39.9,44.5);});}
  if(far)for(const [x0,x1,z0,z1] of [[-12,12.5,5.2,6.2],[-13.9,-13.1,-4.4,4.7],[-15.5,-14.5,-6,0]])block(roof,M.hedge,x0,x1,37.8,38.7,z0,z1,"u");

  // ---- the verandah round the court, its awning on one long line, and the porch
  const F=[];
  {const front=[[MID,15.55],[2.1,15.55],[3.2,15.3],[4.2,14.8],[5.05,14.25],[7.4,14.25],...bulge(7.4,11.1,14.25,.55,far?4:8).slice(1),[13.3,14.25],...arc(17,14.3,3.7,PI,PI/2,far?5:10).slice(1),[17,20.5]];
    for(const [a,b] of [[20.5,24.2],[27.2,31]])front.push(...bulge(a,b,0,.75,far?4:8).map(([z,h])=>[17-h,z]),b===24.2?[17,27.2]:[17,33.4]);
    F.push(...front.filter((p,i)=>!i||Math.hypot(p[0]-front[i-1][0],p[1]-front[i-1][1])>.01));}
  const PER=.47,YR=14.55,YF=12.95,YB=11.95,RX=20.42,RZ=10.42;
  const EDGE=[[17,33.4],[19.7,33.4],...bulge(19.7,24.7,33.4,.5,far?4:8).slice(1)];
  both(MID,()=>{
    const s=[...F],drop=d=>YR+(YF-YR)*Math.min(1,d/3.8);
    // sloping cloth: strips run away from the wall and meet on a mitre in the corner
    for(let i=0;i<s.length-1;i++){
      const [a,b]=[s[i],s[i+1]],mid=(a[0]+b[0])/2,side=mid>14.6&&(a[1]+b[1])/2>16.55;
      if(!side){const u=[a[0]/PER,b[0]/PER];face(court,M.awning,[[a[0],YF,a[1]],[b[0],YF,b[1]],[b[0],YR,RZ],[a[0],YR,RZ]],[[u[0],0],[u[1],0],[u[1],1],[u[0],1]]);}
      else{const u=[a[1]/PER,b[1]/PER],end=z=>Math.min(z,31);if(a[1]>=31)continue;face(court,M.awning,[[a[0],YF,a[1]],[b[0],YF,end(b[1])],[RX,YR,end(b[1])],[RX,YR,a[1]]],[[u[0],0],[end(b[1])/PER,0],[end(b[1])/PER,1],[u[0],1]]);}
    }
    const k=s.findIndex((p,i)=>i&&(p[0]+s[i-1][0])/2>14.6&&(p[1]+s[i-1][1])/2>16.55)-1,m=s[k],corner=[RX,YR,RZ],tip=[m[0],YF,m[1]],bend=[17,drop(3.42),14];
    face(court,M.awning,[tip,bend,[m[0],YR,RZ]],[[m[0]/PER,0],[17/PER,0],[m[0]/PER,1]]);face(court,M.awning,[bend,corner,[m[0],YR,RZ]],[[17/PER,0],[RX/PER,1],[m[0]/PER,1]]);
    face(court,M.awning,[bend,tip,[RX,YR,m[1]]],[[14/PER,0],[m[1]/PER,0],[m[1]/PER,1]]);face(court,M.awning,[corner,bend,[RX,YR,m[1]]],[[RZ/PER,1],[14/PER,0],[m[1]/PER,1]]);
    // the piece in front of the pavilion
    face(court,M.awning,[[17,YF,31],[17,YF,33.4],[RX,YR,31]],[[31/PER,0],[33.4/PER,0],[31/PER,1]]);
    for(let i=0;i<EDGE.length-1;i++){const a=EDGE[i],b=EDGE[i+1],top=x=>[Math.min(23.86,Math.max(RX,x)),YR,31];face(court,M.awning,[[a[0],YF,a[1]],[b[0],YF,b[1]],top(b[0]),top(a[0])],[[a[0]/PER,0],[b[0]/PER,0],[b[0]/PER,1],[a[0]/PER,1]]);}
    const E=[...s,...EDGE.slice(1)],q=along(E).map(v=>v/PER);if(far)strip(court,M.awning,E.map(p=>[p[0],YB,p[1]]),E.map(p=>[p[0],YF,p[1]]),q,0,1);else near?.valance(E,q,YF,YB);
    // flat green roof with its edge
    flat(court,M.green,[[MID,C],[IE,C],[IE,31],[RX,31],[RX,RZ],[MID,RZ]],14.85);strip(court,M.navy,[[MID,YR,RZ],[RX,YR,RZ],[RX,YR,31],[IE,YR,31]],[[MID,14.85,RZ],[RX,14.85,RZ],[RX,14.85,31],[IE,14.85,31]]);
    // the slab under it, its underside seen from the court
    const U=[...s.filter(p=>p[1]<33.3),[17,33.3],[23.8,33.3]].map(([x,z])=>x>=17?[Math.max(x,17.35),z]:[x,z-.35]);
    flat(court,M.trim,[...U,[23.8,VZ],[MID,VZ]],12.05,false);
    if(far){const w=wall([MID,VZ],[VX,VZ]),v=wall([VX,VZ],[VX,VS]),e=wall([VX,VS],[IE,VS]);for(const x of [w,v,e]){x.pane(court,M.low,0,x.L,0,8.55);x.pane(court,M.glass,0,x.L,9,12);x.pane(court,M.trim,0,x.L,8.55,9.6,.05);}
      const o=(w,c,m,n,r,y0,y1)=>{w.pane(court,M.black,w.of(c)-r,w.of(c)+r,y0,y1-r,.03);lunette(w,court,M.black,w.of(c),y1-r,r,.03,6);};for(const c of [3.05,9.3,15.2])o(w,c,0,0,1.4,1,6.45);
      for(const c of [16,22.4,28.85]){o(v,c,0,0,1.4,2.1,6.6);const t=v.of(c);face(court,M.teal,[v.at(t-1.9,4.25,1.6),v.at(t+1.9,4.25,1.6),v.at(t+1,6.4,.4),v.at(t-1,6.4,.4)]);face(court,M.teal,[v.at(t+1.9,4.25,1.6),v.at(t+1.9,4.25,0),v.at(t+1,6.4,.4)]);face(court,M.teal,[v.at(t-1.9,4.25,0),v.at(t-1.9,4.25,1.6),v.at(t-1,6.4,.4)]);}
      const K=[[MID,14.5],[2.6,14.4],[4.35,13.8],[4.6,13.65],[13.85,13.65],...arc(VX,VZ,3.95,PI*.97,PI*.53,4),[VX-.4,17.6],[VX-.4,32.9],[IE,32.9]],kk=along(K).map(v=>v/.92);strip(court,M.key,K.map(p=>[p[0],7.95,p[1]]),K.map(p=>[p[0],8.55,p[1]]),kk);flat(court,M.trim,[...K,[IE,VZ],[MID,VZ]],7.95,false);flat(court,M.trim,[...K,[IE,VZ],[MID,VZ]],8.55);
      const V=K.filter(p=>p[1]<14.6&&p[0]<4.6),Q=K.filter(p=>p[0]>13.8&&p[1]<17.5&&p[1]>13.7);for(const a of [V,Q])strip(court,M.trim,a.map(p=>[p[0],8.55,p[1]]),a.map(p=>[p[0],9.9,p[1]]));}
  });
  // the porch
  block(court,near?M.canopy:M.dark,-7.55,7.35,5.28,6.2,VZ,20.5,near?"u":"");if(far)both(-.1,()=>block(court,M.dark,6.35,7.05,.9,5.3,14.2,15,"ut"));

  // ---- the tower
  const TX=22.45,TZ=-10.42,TN=-30.84,SX=29.38,ZA=-14.18,ZB=-27.02,NX=24.3,TROW=Array.from({length:17},(_,k)=>99.55-3.3*k).filter((y,k)=>k!==9),COL=[8.45,13.85,19.1];
  const tw={s1:wall([-TX,TZ],[-5.03,TZ]),s2:wall([5.03,TZ],[TX,TZ]),n:wall([NX,TN],[-NX,TN])};
  const TWIN=[];for(const y of TROW)for(const c of COL)TWIN.push({c,y0:y-1.88,y1:y});for(const c of COL)TWIN.push({c,y0:101.1,y1:105.8,tall:true},{c,y0:69,y1:69.85,small:true});
  const tholes=w=>[1,-1].flatMap(s=>TWIN.map(o=>({...o,t:w.of(s*o.c)}))).filter(o=>o.t>0&&o.t<w.L).map(o=>{const h=o.small?.44:1.36;return {...o,a:o.t-h,b:o.t+h};});
  for(const w of [tw.s1,tw.s2]){const h=tholes(w);if(far){w.pane(tower,M.white,0,w.L,41,107.1);for(const o of h){w.pane(tower,M.glass,o.a,o.b,o.y0,o.y1,.03);if(!o.small){w.pane(tower,M.trim,o.a-.2,o.b+.2,o.y0-.3,o.y0,.12);if(!o.tall)w.pane(tower,M.trim,o.a-.2,o.b+.2,o.y1,o.y1+.28,.12);}}}else near.stoneWall(w,tower,41,107.1,h);}
  {const w=tw.n,h=tholes(w),LOW=[[18.65,1.55],[13.2,1.5],[7.95,1.42],[-8.6,1.42],[-13.85,1.42],[-18.9,1.42]];
    const rows=[[15.5,18.35],[19.35,22.65],[23.7,26.55],[27.85,31.2],[32.2,35.25],[35.85,37]];
    for(const [y0,y1] of rows){for(const [c,r] of LOW)h.push({a:w.of(c)-r,b:w.of(c)+r,y0,y1,low:true});h.push({a:w.of(3.65),b:w.of(-4.1),y0:y0-.05,y1:y1+.05,big:true});}
    for(const [a,b] of [[14.6,6.5],[-7.2,-15.35]])h.push({a:w.of(a),b:w.of(b),y0:39.7,y1:44.8,loggia:true});for(const c of [18.5,-18.9])h.push({a:w.of(c)-1.45,b:w.of(c)+1.45,y0:39.6,y1:44.8,door:true});h.push({a:w.of(3.65),b:w.of(-4.1),y0:39.6,y1:44.8,big:true});
    h.push({a:w.of(5.1),b:w.of(-5.45),y0:45.95,y1:106,spine:true});
    if(far){w.pane(tower,M.white,0,w.L,14.6,107.1);for(const o of h)w.pane(tower,o.spine?M.tglass:M.glass,o.a,o.b,o.y0,o.y1,.03);}else near.northWall(w,h);}
  // flanks, shoulders and their corner boxes of glass
  both(0,()=>{
    wall([TX,TZ],[TX,ZA]).pane(tower,M.white,0,TZ-ZA,41,115.7);wall([TX,ZA],[SX,ZA]).pane(tower,M.white,0,SX-TX,41,111.6);wall([SX,ZA],[SX,ZB]).pane(tower,M.white,0,ZA-ZB,41,111.6);wall([SX,ZB],[NX,ZB]).pane(tower,M.white,0,SX-NX,41,111.6);
    wall([NX,ZB],[NX,TN]).pane(tower,M.white,0,ZB-TN,15,115.7);flat(tower,M.slate,[[TX,ZA],[SX,ZA],[SX,ZB],[TX,ZB]],110.8);
    for(const w of [wall([SX-.45,ZB+.45],[SX-.45,ZA-.45]),wall([TX,ZB+.45],[SX-.45,ZB+.45]),wall([SX-.45,ZA-.45],[TX,ZA-.45])])w.pane(tower,M.white,0,w.L,110.8,111.6);
    flat(tower,M.cap,[[TX,ZA],[SX,ZA],[SX,ZB],[TX,ZB]],111.6,true,[[[TX,ZA-.45],[SX-.45,ZA-.45],[SX-.45,ZB+.45],[TX,ZB+.45]]]);
    block(tower,M.white,TX,26.2,110.8,115.7,-24.86,-18.65,"tuw");wall([TX,ZA],[TX,-18.65]).pane(tower,M.white,0,4.47,111,115.7);wall([TX,-24.86],[TX,ZB]).pane(tower,M.white,0,2.16,111,115.7);wall([TX,ZB],[NX,ZB]).pane(tower,M.white,0,0,111,111.1);wall([NX,ZB],[TX,ZB]).pane(tower,M.white,0,NX-TX,111,115.7);
    // [front wall, side wall] of the south-east and north-east box
    for(const [za,zb,s] of [[-13.6,-16.2,1],[-27.65,-25.05,-1]]){const f=s>0?wall([25.62,za],[30,za]):wall([30,za],[25.62,za]),e=s>0?wall([30,za],[30,zb]):wall([30,zb],[30,za]),z0=Math.min(za,zb),z1=Math.max(za,zb);
      f.pane(tower,M.tglass,0,f.L,45.1,109.7);e.pane(tower,M.tglass,0,e.L,45.1,109.7);const r=s>0?wall([25.62,ZA],[25.62,za]):wall([25.62,za],[25.62,ZB]);r.pane(tower,M.dark,0,r.L,45.1,109.7);const k=s>0?wall([30,zb],[SX,zb]):wall([SX,zb],[30,zb]);k.pane(tower,M.dark,0,k.L,45.1,109.7);
      flat(tower,M.dark,[[25.62,z0],[30,z0],[30,z1],[25.62,z1]],45.1,false);block(tower,M.cap,25.55,30.05,109.7,110.2,z0-.05,z1+.05);near?.cornerBox(f,e,s);}
  });
  // the glass spine: a flat bay in front of a recess
  for(const [a,b] of [[[-5.03,TZ],[-5.03,-11.58]],[[5.03,-11.58],[5.03,TZ]]]){const w=wall(a,b);w.pane(tower,M.white,0,w.L,41,115.7);}
  wall([-5.03,-11.58],[5.03,-11.58]).pane(tower,M.dark2,0,10.06,45.4,47.9);
  {const w=wall([-4.78,-9.65],[4.78,-9.65]);w.pane(tower,M.tglass,0,w.L,47.9,99.4);both(0,()=>{const e=wall([4.78,-9.65],[4.78,-11.58]);e.pane(tower,M.tglass,0,e.L,47.9,99.4);});flat(tower,M.dark,[[-4.78,-9.65],[4.78,-9.65],[4.78,-11.58],[-4.78,-11.58]],47.9,false);near?.spine(w);}
  block(tower,M.cap,-5,5,99.95,100.7,-11.58,-9.33);block(tower,M.cap,-2.63,2.7,100,100.75,-9.33,-8.55);block(tower,M.cap,-2.25,2.26,101,101.6,-9.7,-8.9);block(tower,M.dark,-4.9,4.9,99.4,99.95,-11.58,-9.7,"t");
  // ---- the crown: two halls of curved glass in deep openings, and between them a dark recess
  {const w=wall([-5.03,-11.58],[5.03,-11.58]);w.pane(tower,M.dark2,0,w.L,100.7,105);w.pane(tower,M.dark,0,w.L,105,109.3,.25);w.pane(tower,M.dark2,0,w.L,109.3,112.4);w.pane(tower,M.dark,0,w.L,112.4,115.7);
    const D=[7,20.4,107.1,-12.9];both(0,()=>{
      wall([TX,TZ],[TX,TZ-.01]);const p=wall([5.03,TZ],[6.15,TZ]),q=wall([21.3,TZ],[TX,TZ]);p.pane(tower,M.white,0,p.L,107.1,115.7);q.pane(tower,M.white,0,q.L,107.1,115.7);
      wall([6.15,TZ],[D[0],D[3]]).pane(tower,M.white,0,2.62,107.1,115.7);const e=wall([D[1],D[3]],[21.3,TZ]);e.pane(tower,M.white,0,e.L,107.1,115.7);
      flat(tower,M.cap,[[6.15,TZ],[21.3,TZ],[D[1],D[3]],[D[0],D[3]]],107.1);
      const P=arc(13.7,-23.05,12.15,PI*.686,PI*.314,far?8:16);for(let i=0;i<P.length-1;i++){const f=wall(P[i],P[i+1]);f.pane(tower,M.dark2,0,f.L,107.1,112.2);f.pane(tower,M.dark,0,f.L,112.2,115.7,-.1);if(!far){f.bar(tower,M.steel,0,f.L,110.2,110.34,0,.12,"e");f.bar(tower,M.cap,0,f.L,111.9,112.2,-.1,.3,"e");f.bar(tower,M.dark,0,.05,107.1,112,0,.06,"tu");}}
    });
    // north: flat glass across the three
    const n=wall([20.2,-28.4],[-20.35,-28.4]);n.pane(tower,M.dark2,0,n.L,107.1,115.7);for(const [a,b] of [[NX,20.2],[-20.35,-NX]]){const k=wall([a,TN],[b,TN]);k.pane(tower,M.white,0,k.L,107.1,115.7);}
    for(const [a,b] of [[[20.2,TN],[20.2,-28.4]],[[-20.35,-28.4],[-20.35,TN]]]){const k=wall(a,b);k.pane(tower,M.white,0,k.L,107.1,115.7);}
    for(const s of [-1,1]){const a=s*5.4,b=s*6.6;block(tower,M.white,Math.min(a,b),Math.max(a,b),107.1,115.7,TN,-28.4,"tu");}flat(tower,M.cap,[[-20.35,TN],[20.2,TN],[20.2,-28.4],[-20.35,-28.4]],107.1);}
  // the winged roof: a thin edge, a coved underside, a notch front and back
  {const O=[[2.13,-29.75],[2.13,-33.06],[26.57,-33.06],[26.57,-6.5],[2.13,-6.5],[2.13,-10.7]],I=[[5.03,-28.4],[5.03,-30.84],[23.4,-30.84],[23.4,-10.42],[5.03,-10.42],[5.03,-11.58]];
    const NC=far?3:9,ringAt=i=>{const a=PI/2*i/NC,k=1-Math.cos(a);return {y:113.75+1.95*Math.sin(a),p:O.map((p,j)=>[I[j][0]+(p[0]-I[j][0])*k,I[j][1]+(p[1]-I[j][1])*k])};},st=(m,A,ya,B,yb)=>strip(tower,m,A.map(p=>[p[0],ya,p[1]]).reverse(),B.map(p=>[p[0],yb,p[1]]).reverse());
    const shrink=(P,d)=>[[P[0][0]+d,P[0][1]-0],[P[1][0]+d,P[1][1]+d],[P[2][0]-d,P[2][1]+d],[P[3][0]-d,P[3][1]-d],[P[4][0]+d,P[4][1]-d],[P[5][0]+d,P[5][1]]];
    const O2=shrink(O,.4);
    both(0,()=>{st(M.cap,O,115.7,O,116.2);st(M.cap,O,116.2,O2,116.22);st(M.cap,O2,116.22,O2,116.62);for(let i=0;i<NC;i++){const a=ringAt(i),b=ringAt(i+1);st(M.cove,a.p,a.y,b.p,b.y);}flat(tower,M.cap,[[-0,-29.75],...O2,[0,-10.7]],116.5);
      face(tower,M.cap,[[0,115.7,-10.7],[2.13,115.7,-10.7],[2.53,116.62,-10.7],[0,116.62,-10.7]]);face(tower,M.cap,[[2.13,115.7,-29.75],[0,115.7,-29.75],[0,116.62,-29.75],[2.53,116.62,-29.75]]);
      face(tower,M.cove,[[0,113.75,-11.58],[5.03,113.75,-11.58],[2.13,115.7,-10.7],[0,115.7,-10.7]]);face(tower,M.cove,[[5.03,113.75,-28.4],[0,113.75,-28.4],[0,115.7,-29.75],[2.13,115.7,-29.75]]);});
    // the two landing pads. Their paint is laid out in the hotel's own axes.
    const paint=west=>(c,w,h)=>{const k=w/25.2,X=x=>(x+12.6)*k,Y=X;c.fillStyle="#dcdad4";c.fillRect(0,0,w,h);c.fillStyle="#2f9a77";c.beginPath();c.arc(X(0),X(0),12.35*k,0,7);c.fill();
      for(let i=0;i<260;i++){const a=i*2.4,r=Math.sqrt(i/260)*11;c.fillStyle=i%2?"rgba(190,235,215,.07)":"rgba(10,70,50,.06)";c.beginPath();c.arc(X(r*Math.cos(a)),Y(r*Math.sin(a)),(.4+i%5*.35)*k,0,7);c.fill();}
      c.strokeStyle="rgba(20,70,55,.45)";c.lineWidth=.05*k;for(let i=0;i<12;i++){const a=(i+.5)*PI/6;c.beginPath();c.moveTo(X(3*Math.cos(a)),Y(3*Math.sin(a)));c.lineTo(X(10.5*Math.cos(a)),Y(10.5*Math.sin(a)));c.stroke();}for(const r of [5.9,9]){c.beginPath();for(let i=0;i<=12;i++){const a=(i+.5)*PI/6;c.lineTo(X(r*Math.cos(a)),Y(r*Math.sin(a)));}c.stroke();}
      const O=west?[.55,0]:[-.1,.15];c.strokeStyle="#f2b23b";c.lineWidth=1.1*k;c.beginPath();c.arc(X(O[0]),Y(O[1]),4.65*k,0,7);c.stroke();
      const bars=(x0,y0,x1,y1,n)=>{const L=Math.hypot(x1-x0,y1-y0),d=[(x1-x0)/L,(y1-y0)/L];c.strokeStyle="#ecc65a";c.lineWidth=.5*k;for(let i=0;i<n;i++){const t=(i+.4)*L/n,p=[x0+d[0]*t,y0+d[1]*t];c.beginPath();c.moveTo(X(p[0]-d[1]*.65),Y(p[1]+d[0]*.65));c.lineTo(X(p[0]+d[1]*.65),Y(p[1]-d[0]*.65));c.stroke();}};
      const say=(t,x,y,turn,size,ink,wide)=>{c.save();c.translate(X(x),Y(y));c.rotate(turn);c.fillStyle=ink;c.textAlign="center";c.textBaseline="middle";c.font=`600 ${size*1.36*k}px Arial,sans-serif`;if(wide)c.scale(wide*k/c.measureText(t).width,1);c.fillText(t,0,0);c.restore();};
      const H=(x,y,a)=>{c.save();c.translate(X(x),Y(y));c.rotate(a);c.fillStyle="#f1f3ee";for(const s of [-1,1])c.fillRect(-2*k,(s*1.02-.36)*k,4*k,.72*k);c.fillRect(-.36*k,-1.02*k,.72*k,2.04*k);for(const s of [-1,1])for(const e of [-2.9,-1,1,2.9])c.fillRect((e-.18)*k,(s*2.2-.18)*k,.36*k,.36*k);c.restore();};
      if(west){bars(-2.6,-4,-6.1,-8.4,7);bars(6.2,-.9,11.9,-.9,7);H(.1,-.1,.54);say("THE PENINSULA",4.1,6.1,PI-.53,1.55,"#f1f3ee",13.6);say("07t",-2.3,-7.1,PI-.6,1.7,"#ecc65a");say("1",6.7,-3.1,-.5,1.5,"#ecc65a");say("1",-6,2.7,PI-.5,1.5,"#ecc65a");}
      else{bars(-11.5,-.45,-5.6,-.45,7);H(-.15,.35,.54);say("THE PENINSULA",-3.45,-5.55,-.51,1.55,"#f1f3ee",13.9);say("07t",4.2,7,-.52,1.7,"#ecc65a");say("2",5.7,-3.85,PI/2-.5,1.5,"#ecc65a");say("2",-6,4.25,PI-1.05,1.5,"#ecc65a");}};
    const net=(c,w,h)=>{c.clearRect(0,0,w,h);for(let i=0;i<4;i++)for(let j=0;j<4;j++){c.fillStyle=(i+j)%2?"rgba(27,110,98,1)":"rgba(158,204,190,1)";c.fillRect(i*w/4,j*h/4,w/4,h/4);}c.strokeStyle="#dfe6e0";c.lineWidth=w/40;c.strokeRect(0,0,w,h);};
    const mesh=pic(64,64,net,{side:T.DoubleSide});
    for(const [west,x,z,y,rim] of [[true,-13.75,-19.3,117.27,12.75],[false,13.75,-19.75,116.68,12.45]]){
      const map=hk.canvas(far?512:2048,far?512:2048,paint(west));map.anisotropy=8;const disk=std("#ffffff",.9,0,{map}),n=far?32:64,P=arc(x,z,rim,0,2*PI,n);
      face(tower,disk,[...P].reverse().map(p=>[p[0],y,p[1]]),[...P].reverse().map(p=>[(p[0]-x+12.6)/25.2,1-(p[1]-z+12.6)/25.2]));strip(tower,M.cap,P.map(p=>[p[0],west?116:116.5,p[1]]).reverse(),P.map(p=>[p[0],y,p[1]]).reverse());
      const gap=west?[[-.12,.12],[3.86,4.12]]:[[2.92,3.36]],a0=PI/12;for(let i=0;i<14;i++){const a=a0+i*2*PI/14,b=a+2*PI/14,c=(a+b)/2%(2*PI);if(gap.some(([g,h])=>c>g-.02&&c<h+.02||c-2*PI>g&&c-2*PI<h))continue;const q=(r,e,yy)=>[x+r*Math.cos(e),yy,z+r*Math.sin(e)];face(tower,mesh,[q(10.5,a,y+.02),q(10.5,b,y+.02),q(11.45,b,y+1.2),q(11.45,a,y+1.2)],[[0,0],[3,0],[3,.8],[0,.8]]);}
    }
    block(tower,M.cap,-1.22,1.06,116.5,117.25,-25.83,-22.4,"u");block(tower,M.steel,-1.3,1.4,116.5,117.6,-17.6,-15,"u");}

  // letters on the wall of the court, one at a time as measured
  const letters=window.HK_PROPS.lettering({hk,seed:"peninsula"},detail);
  {const y=23.72,z=C+.02,L={T:1.02,H:1,E:.98,P:1,N:1.08,I:.2,S:.98,U:1.05,L:.98,A:1.2};
    for(const [t,x] of [["T",-13.85],["H",-11.65],["E",-9.25],["P",-3.2],["E",-.9],["N",1.5],["I",3.45],["N",5.3],["S",7.65],["U",9.95],["L",12.3],["A",14.85]])letters({text:t,font:"Arial,sans-serif",weight:700,at:[x,y,z],height:1.08,width:L[t],depth:.14,off:.12,colour:"#23262a"});}
  letters({text:"THE PENINSULA",font:'"Times New Roman",serif',weight:400,spacing:.3,at:[-.1,5.76,20.52],height:.4,width:6.75,depth:.05,off:.03,colour:"#c79b5b",...near?.sign});

  near?.finish({F,EDGE,letters,tw,TROW,COL});
  letters.finish(shops);
  for(const {g,m,p,uv,c} of sheets.values()){
    const q=new T.BufferGeometry();q.setAttribute("position",new T.Float32BufferAttribute(p,3));q.setAttribute("uv",new T.Float32BufferAttribute(uv,2));if(c)q.setAttribute("color",new T.Float32BufferAttribute(c,3));q.computeVertexNormals();
    const o=new T.Mesh(q,m);o.castShadow=o.receiveShadow=true;o.name=g.name+"_"+(Object.keys(M).find(k=>M[k]===m)??"part");g.add(o);
  }
  root.userData.detailViews={
    hotel:{target:[0,55,0],theta:-.397,phi:1.45,span:151,frameWidth:133,mobile:{span:157,frameWidth:118}},
    court:{target:[0,20,16],theta:.024,phi:1.854,distance:63,fieldOfView:54,mobile:{distance:95,fieldOfView:57}},
    drive:{target:[0,5,12],theta:.62,phi:1.66,distance:27,fieldOfView:52,mobile:{distance:36,fieldOfView:58}},
    lobby:{target:[2.5,5.6,4],theta:1.65,phi:1.84,distance:11,fieldOfView:78},
    lions:{target:[-6.2,2.4,17],theta:.6,phi:1.62,distance:6.5,fieldOfView:48},
    veranda:{target:[-14.5,10.4,15],theta:.55,phi:1.6,distance:15,fieldOfView:50},
    pavilion:{target:[32,24,32],theta:.5,phi:1.85,distance:44,fieldOfView:58},
    arcade:{target:[34,5.6,32],theta:.6,phi:1.7,distance:22,fieldOfView:56},
    nathan:{target:[41,10,0],theta:1.2,phi:1.7,distance:44,fieldOfView:60},
    hankow:{target:[-41,10,0],theta:-1.2,phi:1.7,distance:44,fieldOfView:60},
    middle:{target:[1,8,-33],theta:2.72,phi:1.7,distance:30,fieldOfView:66},
    crown:{target:[0,108,-12],theta:.3,phi:1.7,distance:60,fieldOfView:52},
    terrace:{target:[0,39,0],theta:.35,phi:.95,distance:34,fieldOfView:52},
    roof:{target:[0,112,-19],theta:.24,phi:.619,span:39,frameWidth:62},
    rear:{target:[0,48,-7],theta:-2.71,phi:1.2,span:148,frameWidth:147},
    night:{target:[0,47,3],theta:.07,phi:1.52,span:145,frameWidth:125,lightScale:[.38,.27,.36]}
  };
  rooms?.finish(root);hk.finish();near?.age();
  const GLOW=near?.glow??[];
  root.userData.setPreviewView=v=>{const dark=v==="night";hk.strength.value=dark?.12:1;if(rooms?.night)rooms.night.value=dark?1:0;for(const [m,day,night] of GLOW)m.emissiveIntensity=dark?night:day;if(near)for(const o of near.wash)o.visible=dark;};
  root.userData.toLocal=hk.toLocal;
  return root;
};
