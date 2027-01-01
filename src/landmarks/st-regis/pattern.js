// The folded walls of the St. Regis, bay by bay. Read off the Lands Department's model (every wall square on, in metres)
// and checked against photographs of 2021 and 2022. Metres; y 0 is the street, 3.9 mPD.
//
// A bay has a post on its left (L), its right (R), both (B: peak of the lintel to the right; b: to the left) or none (N).
// Two bays that meet without a post make one window. The posts wander from storey to storey, and no two sides are alike.
window.ST_REGIS={
  // Lines between the storeys of the tower: a tall foot, three high storeys, seventeen of rooms and a high one on top.
  tower:{levels:[12.3,22.15,27.15,32.15,37.15,...Array.from({length:17},(_,i)=>37.15+(i+1)*70/17),114.2],
    box:[-12.35,8.4,-37.1,-2.95],
    sides:{
      west:{at:[-37.1,-31.2,-25.55,-19.95,-14.35,-8.75,-2.95],rows:"LLLRLL RLRLLR LLLRRL RRLLRR LLRRLR RRLLRL RLRRLR LRLLRL RLLRLL RLRLLL LLLRRR RRLLRR LLRRLR RRLLRL RLRRLR LRLLRL RLLRLL RLRLLR LLLRRL LRLLRR NNRRLR",
        foot:[[1.15,.5],[.6,1.15],[1.15,.55],[.55,1.15],[1.15,.55],[.55,1.1]]},
      east:{at:[2.95,8.75,14.35,19.95,25.5,31.2,37.1],rows:"RRLRRR LRRLRL RLLRRR LLRRLR LRLLRR RLRRLL LRLLRL RLRRLR RRLRRL RRRLRL LLLRRR RLRRLR LRLLRR RLRRLL LRLLRL RLRRLR RRLRRL LRRLRL RLLRRR LLRRLR LRLLRL",
        foot:[[1.3,.55],[.55,1.15],[1.15,.55],[.55,1.1],[1.3,.6],[.5,.85]]},
      // Behind the low block the lowest storeys of this side are out of sight: only the posts at its two ends are known.
      south:{at:[-12.35,-7.45,-1.95,3.1,8.4],rows:"LRRR LRRR LRLR RRLL LLRR RRLL LLLL LRLR RLLL RRRL LLLR RRLL LLRR RRLL LLLL LRLR RLLL LRRL RLLR RRLL LLBL",
        foot:[[1.1,0],[0,1.1],[1.1,0],[0,1.1]]},
      north:{at:[-8.4,-4,2,7.5,12.35],rows:"LRRL RLLR LRRL RRLL LLRR RRLL RLRR LRLR RLRL RRLL LLRR RRLL LLRR RRLL RLRR LRLR RRRL RLLR LLRR LRLR RLBR",
        foot:[[1.2,0],[0,1.2],[1.4,0],[0,1.4]],wide:[-8.4,-4]}}},
  low:{levels:[12.3,17.75,23.1,28.45,33.8],box:[-13.45,17.6,4.35,30.7],
    sides:{
      south:{at:[-13.45,-8.4,-3.15,2.15,7.45,12.5,17.6],rows:"RLRLLR LLLRRL BRLBbR RBRLLB"},
      west:{at:[4.35,9.65,14.95,20.35,25.65,30.7],rows:"RLRLL LLLRR BRLBb RBRLB"},
      // East: outlines only, the picture on the official model is smeared there. North: what shows beside the tower.
      east:{at:[-30.7,-25.5,-20.1,-14.7,-9.4,-4.35],rows:"RLRLR LLRLL LLRLR RRLLN"},
      north:{at:[-17.6,-12.75,-7.45],rows:"LN RL LL BR"}}},
  // Post, lintel and folds. No drawing is known: the folds were solved from the cameras of photographs of March and August
  // 2021 and January 2022, height and depth together, so that looking up from the street does not pass for height.
  // rise: where the lintel comes to its peak, as a share of its own height. knee: how far a post stands out at its fold.
  tall:{post:1.15,wide:1.5,drop:1.13,out:.27,rise:.53,knee:.33,glass:-.14,peak:.675},
  broad:{post:1.15,drop:1.24,out:.3,rise:.5,knee:.32,glass:-.16,peak:.72},
  // Height of the fold of a post between floor and window head: not the same on every side, nor for low and high storeys.
  fold:{foot:.52,lower:.63,rooms:.59,hall:{west:.69,other:.57},low:{south:.52,other:.57}}
};

// Collects triangles by material. Every point is [x,y,z]; UVs are metres along the surface.
window.stRegisSheets=T=>{
  const bags=new Map();
  const bag=m=>{if(!bags.has(m))bags.set(m,{p:[],uv:[],seam:[]});return bags.get(m);};
  const flat=(a,b,c)=>{const u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];
    return [Math.abs(u[1]*v[2]-u[2]*v[1]),Math.abs(u[2]*v[0]-u[0]*v[2]),Math.abs(u[0]*v[1]-u[1]*v[0])];};
  const s={
    // joints: which of the sides bc, ca, ab are panel joints. tone: how light this sheet is beside its neighbours.
    tri(m,a,b,c,joints,tone=1){
      const g=bag(m),n=flat(a,b,c),uv=n[1]>n[0]&&n[1]>n[2]?q=>[q[0],q[2]]:n[0]>n[2]?q=>[q[2],q[1]]:q=>[q[0],q[1]];
      g.p.push(...a,...b,...c);g.uv.push(...uv(a),...uv(b),...uv(c));
      if(joints){const two=Math.hypot(...n),far=(p,q)=>two/Math.max(.01,Math.hypot(p[0]-q[0],p[1]-q[1],p[2]-q[2])),h=[far(b,c),far(c,a),far(a,b)].map((d,i)=>joints[i]?d:-1);
        for(let k=0;k<3;k++)g.seam.push(...h.map((d,i)=>d<0?9:i===k?d:0),tone);}
      else g.seam.push(9,9,9,tone,9,9,9,tone,9,9,9,tone);
    },
    quad(m,a,b,c,d){s.tri(m,a,b,c);s.tri(m,a,c,d);},
    // Faces left out are named by their side: w e b(ottom) t(op) n s.
    box(m,x0,x1,y0,y1,z0,z1,not=""){
      const q=(k,...p)=>{if(!not.includes(k))s.quad(m,...p);};
      q("s",[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]);q("n",[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]);
      q("e",[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]);q("w",[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]);
      q("t",[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]);q("b",[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]);
    },
    up(m,x0,x1,z0,z1,y){s.quad(m,[x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0]);},
    down(m,x0,x1,z0,z1,y){s.quad(m,[x0,y,z0],[x1,y,z0],[x1,y,z1],[x0,y,z1]);},
    // A wall from p to q as one sees it from outside, left to right.
    wall(m,p,q,y0,y1){s.quad(m,[p[0],y0,p[1]],[q[0],y0,q[1]],[q[0],y1,q[1]],[p[0],y1,p[1]]);},
    into(group,{seams}={}){
      for(const [m,g] of bags){if(!g.p.length)continue;const geo=new T.BufferGeometry();
        geo.setAttribute("position",new T.Float32BufferAttribute(g.p,3));geo.setAttribute("uv",new T.Float32BufferAttribute(g.uv,2));
        if(m===seams)geo.setAttribute("seam",new T.Float32BufferAttribute(g.seam,4));
        geo.computeVertexNormals();const mesh=new T.Mesh(geo,m);mesh.name=m.name||"";mesh.castShadow=mesh.receiveShadow=true;group.add(mesh);}
      bags.clear();
    }
  };
  return s;
};

// One bay, W wide, between two storey lines b and t. A lintel of four triangles comes to a peak `out` in front of the
// wall: the upper one looks at the sky, the lower ones at the street. Each post is folded about one knee; below the knee
// a triangle looks down. face(u,y,d): a point u along the wall, y up, d in front of it.
window.stRegisBay=(s,mats,face,{W,b,t,left,right,peak,drop,out,rise,fold,knee,glass,transom,panes,rest,ends=[0,0],blind,far})=>{
  const g=t-drop,P=(u,y,d=0)=>face(u,y,d),A=P(peak*W,g+rise*drop,out),N0=P(0,t),N1=P(W,t),G0=P(left,g),G1=P(W-right,g),{shell,frame,pane,shade}=mats;
  const tone=k=>1+.035*Math.sin(k*12.9898+W*78.233+b*37.719);
  s.tri(shell,N0,A,N1,[1,1,1],tone(1));s.tri(shell,N0,G0,A,[1,1,1],tone(2));s.tri(shell,N1,A,G1,[1,1,1],tone(3));s.tri(shell,G0,G1,A,[1,1,1],tone(4));
  const post=(w,turn)=>{                                         // turn: seen in a mirror, for the post on the right
    if(!w)return;const Q=turn?(u,y,d)=>P(W-u,y,d):P,tri=(p,q,r,j,k)=>turn?s.tri(shell,p,r,q,[j[0],j[2],j[1]],tone(k)):s.tri(shell,p,q,r,j,tone(k));
    const middle=w<.7?0:.45*w,foot=rest??b,M=Q(middle,foot+fold*(g-foot),knee),top=Q(0,t),B0=Q(0,foot),B1=Q(w,foot),G=Q(w,g);
    tri(B0,B1,M,[1,1,1],5);tri(B1,G,M,[0,1,1],6);tri(G,top,M,[1,0,1],6);if(middle)tri(top,B0,M,[1,1,1],7);
    if(rest){                                                    // the lower half of a tall post: a triangle that looks up, and two sides
      const K=Q(middle,b+window.ST_REGIS.fold.lower*(rest-b),knee),E=Q(middle,b,knee*.5),C0=Q(0,b),C1=Q(w,b);
      tri(B0,K,B1,[1,1,1],8);tri(B1,K,C1,[1,1,0],9);tri(K,E,C1,[0,1,1],9);if(middle){tri(B0,C0,K,[1,1,1],10);tri(C0,E,K,[1,0,1],10);}
    }
  };
  post(left,false);post(right,true);
  // The opening: a ledge, a soffit and two cheeks back to the glass.
  const a=left||ends[0],c=W-(right||ends[1]),q=(m,...p)=>s.quad(m,...p);
  q(frame,P(left,b+.06),P(W-right,b+.06),P(W-right,b+.06,glass),P(left,b+.06,glass));
  if(!far){q(frame,P(left,g,glass),P(W-right,g,glass),P(W-right,g),P(left,g));
    if(left)q(frame,P(left,b),P(left,b,glass),P(left,g,glass),P(left,g));if(right)q(frame,P(W-right,b,glass),P(W-right,b),P(W-right,g),P(W-right,g,glass));}
  const cuts=[a,...panes.filter(u=>u>a+.35&&u<c-.35),c];
  for(let i=0;i+1<cuts.length;i++){const x0=cuts[i]+(i||left?.03:0),x1=cuts[i+1]-.03,bands=[b+.05,...(blind?blind(i):[]),g-.02];
    for(let j=0;j+1<bands.length;j++)q(j%2?shade:pane,P(x0,bands[j],glass),P(x1,bands[j],glass),P(x1,bands[j+1],glass),P(x0,bands[j+1],glass));}
  const bar=(x0,x1,y0,y1)=>{const d=glass+.055;q(frame,P(x0,y0,d),P(x1,y0,d),P(x1,y1,d),P(x0,y1,d));if(far)return;
    q(frame,P(x0,y0,glass),P(x0,y0,d),P(x0,y1,d),P(x0,y1,glass));q(frame,P(x1,y0,d),P(x1,y0,glass),P(x1,y1,glass),P(x1,y1,d));q(frame,P(x0,y1,d),P(x1,y1,d),P(x1,y1,glass),P(x0,y1,glass));};
  cuts.forEach((u,i)=>{if((i===0&&left)||(i===cuts.length-1&&right)){if(!far)bar(i?u-.035:u,i?u:u+.035,b,g);return;}bar(i?u-.026:u,i&&i===cuts.length-1?u:u+.026,b,g);});
  if(!far){bar(a,c,b,b+.06);bar(a,c,g-.05,g);}
  if(rest)bar(a,c,rest-.04,rest+.04);
  for(const [i,y] of transom){const n=i<0?cuts.length-1+i:i;if(n>=0&&n+1<cuts.length)bar(cuts[n],cuts[n+1],y-.035,y+.035);}
};

// The opening sashes: [pane, height of the bar], a pane below 0 counted from the right. By the photographs of each side.
window.stRegisSashes=({wall,n,c,k,b,t,bays,rooms,top})=>{
  const y=b+1.08,left=c==="L";
  if(top)return [[0,b+1.1],[1,t-3.2],[-1,b+1.1]];
  if(wall==="north")return k<1?[]:n===0?[[left?-1:0,y]]:[[left?0:-1,y]];
  if(!rooms)return [];
  if(wall==="south")return n===0?(left?[[0,y],[-1,y]]:[[-1,y]]):n===bays-1?(left?[[0,y]]:[[0,y],[-1,y]]):[];
  return wall==="west"&&n===bays-1?[]:[[left?0:-1,y]];
};

// All bays of one side. start [x,z] is its left end seen from outside, along [dx,dz] the way to the right.
window.stRegisSide=(s,mats,{wall,side,levels,size,start,along,kind,far,dice})=>{
  const out=[-along[1],along[0]],face=(u,y,d)=>[start[0]+along[0]*u+out[0]*d,y,start[1]+along[1]*u+out[1]*d],at=side.at,rows=side.rows.split(" "),tower=kind==="tower";
  const bays=at.length-1,width=(n,i)=>side.wide?.includes(at[n+i])?size.wide:size.post;
  levels.slice(0,-1).forEach((b,k)=>{const t=levels[k+1],foot=tower&&k===0,top=tower&&k===levels.length-2,rooms=tower&&k>3&&!top,row=rows[tower?k-1:k];
    for(let n=0;n<bays;n++){const u=at[n]-at[0],W=at[n+1]-at[n],c=foot?"":row[n],has=q=>c===q||c==="B"||c==="b";
      const left=foot?side.foot[n][0]:has("L")?width(n,0):0,right=foot?side.foot[n][1]:has("R")?width(n,1):0;
      const peak=foot?(left>right?.6:.4):c==="L"||c==="B"?size.peak:c==="R"||c==="b"?1-size.peak:n?.72:.36,mid=foot?[left+(W-left-right)*(.36+.1*dice(kind,n,at[0]))]:wall==="north"&&n===0&&tower?[left+(W-left-right)*.5]:c==="L"?[left+1.22,W-1.17]:c==="R"?[1.17,W-right-1.22]:c==="N"?[1.2,W-1.17]:[left+(W-left-right)*.42];
      const F=window.ST_REGIS.fold,fold=foot?F.foot:rooms||top?F.rooms:(tower?F.hall:F.low)[wall]??(tower?F.hall:F.low).other;
      const blinds=foot&&wall==="west"?()=>[17.3,18.25]:!tower&&k<2?i=>dice(kind,k,n,i,at[0])<.68?[t-size.drop-(k?.95:.85),t-size.drop-.03]:[]:null;
      stRegisBay(s,{...mats,pane:mats[foot?"foot":rooms||top?"room":tower?"hall":"low"]},(x,y,d)=>face(u+x,y,d),{W,b,t,left,right,peak,panes:mid,drop:top?2.05:size.drop,out:size.out,rise:size.rise,fold,knee:size.knee,glass:size.glass,
        transom:tower?stRegisSashes({wall,n,c,k,b,t,bays,rooms,top}):[],rest:foot?17.25:undefined,ends:[n===0?-size.glass:0,n===bays-1?-size.glass:0],blind:blinds,far});
    }});
};
