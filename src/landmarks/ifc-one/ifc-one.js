// 國際金融中心一期 · One International Finance Centre, Pelli and Rocco, 1998.
//
// Metres; +X, +Z follow the tower's own faces, the origin is the centre of its plan on the street.
// The plan and the height of every step are the mapped tiers of OpenStreetMap way 148554945 and
// its 41 parts (126, 148.5, 162, 175.5, 184.5, 193.5, 202.5 and 210 m, 4.5 m to a storey). Panes,
// rails, louvre bands and fins are counted on dated photographs; see studio/landmarks/ifc-one.md.
window.buildIfcOne=detail=>{
  const P=window.makeLandmarkParts("ifc-one",detail),{T,hk,root,far,pi,mat,box,beam,face,slab}=P;
  const group=name=>{const g=new T.Group();g.name="ifc-one_"+name;root.add(g);return g;};
  const wall=group("curtain-wall"),steps=group("steps"),crown=group("crown"),foot=group("lobby"),ground=group("ground");
  const STOREY=4.5,PITCH=1.5,HALF=12.9;
  // The tower hangs over a round stone base: top of the stone, underside of the tower, radius.
  const SILL=22.5,UNDER=31.5,ROUND=26.4;

  const coated=(low,high,share,vary,floor,offset)=>{const m=mat("#4d7088",.2,.15,{side:T.DoubleSide});hk.sky(m,{low,high,share,vary,pitch:PITCH,floor,offset,rise:.0003});return m;};
  const vision=coated("#213f56","#7b9fb5",.9,.15,STOREY,.75),spandrel=coated("#5b8092","#99b8c4",.85,.05,STOREY,.75);
  const rail=mat("#e2e2da",.42,.35),fin=mat("#c3c4c1",.45,.35),panel=mat("#cfc7ba",.62,.12),louvre=mat("#31291f",.8,.1);
  const drum=mat("#b9b5aa",.88,.02,{side:T.DoubleSide}),brown=mat("#4a3b2c",.6,.15),dark=mat("#24282a",.85,.05,{side:T.DoubleSide}),soffit=mat("#c9c7be",.8,.05,{side:T.DoubleSide});
  const marble=mat("#b58a5c",.18,.05),core=mat("#e2d8c5",.7,0,{side:T.DoubleSide}),lamp=mat("#fff2d8",.5,0,{emissive:"#ffe6b4",emissiveIntensity:.9});
  const hall=mat("#5d7681",.12,.15,{side:T.DoubleSide,...(far?{}:{transparent:true,opacity:.74,depthWrite:false})});
  hk.sky(hall,{low:"#101a21",high:"#587684",share:far?.7:.55,vary:.1,pitch:PITCH,floor:9});
  // Courses 3.75 m high parted by a double groove, slabs 1.3 m wide that differ in tone.
  if(!far)hk.shader(drum,"ifc-one-drum",`
    vec2 q=vec2(atan(hkPos.z,hkPos.x)*20.31,hkPos.y/3.75);float w=fwidth(hkPos.y)+.0001,g=fract(q.y+.5)*3.75-1.875;
    float line=max(1.-smoothstep(.02,.05+w,abs(g-.16)),1.-smoothstep(.02,.05+w,abs(g+.16)))*.05/(.05+w*.5);
    float seam=(1.-smoothstep(0.,.012+w,min(fract(q.x),1.-fract(q.x))*1.3))*.02/(.02+w);
    outgoingLight*=.93+.13*hkNoise(vec2(floor(q.x),floor(q.y+.5)))-.42*line-.3*seam;`);
  const deck=mat("#8d8f8c",.95,0),paving=mat("#8a8983",.95,0);
  if(!far){hk.satin(rail,.2);hk.satin(fin,.22);hk.masonry(panel,1.5,1.5,1);hk.masonry(paving,.6,.6,2);hk.masonry(deck,1.2,1.2,2);
    const aged=window.HK_PROPS.weather({hk,seed:"ifc-one"}),finish=hk.finish;
    aged(drum,"concrete",{runs:.34,broad:.09,foot:.3,patch:.03,top:.3});
    aged(panel,"paint",{runs:.3,broad:.06,patch:0,top:.25,stain:[.6,.57,.52]});aged(deck,"concrete",{runs:0,broad:.08,patch:.05,top:.2});aged(paving,"stone",{runs:0,broad:.05,top:.1});
    hk.finish=()=>{aged.finish(root);finish();};
  }

  // Height of each square of the plan. Cuts are the mapped setbacks; the plan is the same on all
  // four sides, so a square is named by its distance from the two axes.
  const cuts=[0,HALF,17.2,20.1,22.95,25.3];
  const tier=[[202.5,202.5,202.5,184.5,162],[202.5,193.5,175.5,148.5,0],[202.5,175.5,126,0,0],[184.5,148.5,0,0,0],[162,0,0,0,0]];
  const ring=v=>{for(let i=0;i<5;i++)if(v<cuts[i+1]-.01)return i;return -1;};
  const high=(x,z)=>{const a=ring(Math.abs(x)),b=ring(Math.abs(z));return a<0||b<0?0:tier[a][b];};

  // Dark louvres of the plant floors, on every wall that stands at that height.
  const bands=[[35.3,39.5],[121,125.9],[117.1,119],[193.2,196.9],[189.2,191.9]];
  // One flat piece of curtain wall from (ax,az) to (bx,bz), the building on its left hand.
  function curtain(ax,az,bx,bz,y0,y1){
    const L=Math.hypot(bx-ax,bz-az),dx=(bx-ax)/L,dz=(bz-az)/L,nx=-dz,nz=dx,turn=Math.atan2(-dz,dx);
    const at=(u,out=0)=>[ax+dx*u+nx*out,az+dz*u+nz*out],mid=at(L/2);
    const sheet=(m,u0,u1,a,b,out)=>{const p=at(u0,out),q=at(u1,out);face(wall,m,[p[0],a,p[1]],[q[0],a,q[1]],[q[0],b,q[1]],[p[0],b,p[1]]);};
    const line=(m,y,h,d)=>{const p=at(L/2,d/2);box(wall,m,p[0],y,p[1],L,h,d,turn);};
    sheet(vision,0,L,y0,y1,0);
    for(let f=Math.floor(y0/STOREY);f*STOREY<y1-.1;f++){
      const y=f*STOREY,a=Math.max(y0,y),b=Math.min(y1,y+2);if(b<=a)continue;
      sheet(spandrel,0,L,a,b,.03);
      for(const h of far?[0,2]:[0,.65,1.33,2])if(y+h>y0&&y+h<y1&&!(L>2&&bands.some(([p,q])=>y+h>p+.1&&y+h<q-.1)))line(rail,y+h,.1,.13);
    }
    const n=Math.max(1,Math.floor((L-.55)/PITCH)),edge=(L-n*PITCH)/2;
    if(L>2)for(const [a,b] of bands)if(a>=y0-.5&&b<=y1){sheet(louvre,edge,L-edge,a,b,.07);if(b-a>3)line(rail,(a+b)/2,.07,.16);}
    for(let i=0;i<=n;i++){const p=at(edge+i*PITCH,.2);box(wall,fin,p[0],(y0+y1)/2+.15,p[1],.13,y1-y0+.3,.44,turn);}
    for(const u of [.07,L-.07]){const p=at(u,.05);box(wall,fin,p[0],(y0+y1)/2+.15,p[1],.16,y1-y0+.3,.28,turn);}
    line(rail,y1+.2,.2,.24);
  }

  const lines=[...cuts.slice(1).map(c=>-c).reverse(),...cuts.slice(1)];
  const centre=i=>(lines[i]+lines[i+1])/2,cells=lines.length-1;
  const chamfer=(i,j)=>ring(Math.abs(centre(i)))===2&&ring(Math.abs(centre(j)))===2;
  // Walls across the plan: wherever a square stands higher than its neighbour.
  for(let i=0;i<=cells;i++)for(let j=0;j<cells;j++)for(const swap of [false,true]){
    const near=i?centre(i-1):-99,over=i<cells?centre(i):99,w=centre(j);
    const a=swap?high(w,near):high(near,w),b=swap?high(w,over):high(over,w);
    if(a===b)continue;
    // The corner squares are cut by a diagonal, which stands in for their two outer walls.
    const inside=a>b?i-1:i;if(Math.min(a,b)===0&&chamfer(inside,j))continue;
    const c=lines[i],s=lines[j],e=lines[j+1],y0=Math.max(UNDER,Math.min(a,b)),y1=Math.max(a,b);
    const flip=(a>b)!==swap,p=swap?[s,c]:[c,s],q=swap?[e,c]:[c,e],[from,to]=flip?[q,p]:[p,q];
    // The core shows as pale panels, not glass, where it clears the corner.
    if(y1>200&&y0>190){const X=(from[0]+to[0])/2,Z=(from[1]+to[1])/2;
      box(steps,panel,X,(y0+y1)/2,Z,swap?e-s:.3,y1-y0,swap?.3:e-s);continue;}
    curtain(...from,...to,y0,y1);
  }
  for(const sx of [-1,1])for(const sz of [-1,1]){
    const a=[17.2*sx,20.1*sz],b=[20.1*sx,17.2*sz];
    curtain(...(sx*sz>0?[...a,...b]:[...b,...a]),UNDER,126);
    slab(steps,deck,[[17.2*sx,17.2*sz],a,b],125.7,.35);
  }
  // Flat tops of the setbacks.
  for(let i=0;i<cells;i++)for(let j=0;j<cells;j++){
    const h=high(centre(i),centre(j));if(!h||chamfer(i,j))continue;
    box(steps,deck,centre(i),h-.1,centre(j),lines[i+1]-lines[i]-.1,.2,lines[j+1]-lines[j]-.1);
  }

  // Underside of the tower.
  {const p=[];for(const [sx,sz] of [[1,1],[-1,1],[-1,-1],[1,-1]]){const c=[[25.3,12.9],[22.95,12.9],[22.95,17.2],[20.1,17.2],[17.2,20.1],[17.2,22.95],[12.9,22.95],[12.9,25.3]].map(([x,z])=>[x*sx,z*sz]);p.push(...(sx*sz>0?c:c.reverse()));}
    slab(foot,soffit,p,UNDER-.35,.3);}

  // ---- The round base: stone below, the glazed office lobby and its columns above ----
  // Angles are measured from the photograph of 2018-09-17, which looks at the corner between -x and -z.
  const at=(r,a,y)=>[Math.cos(a)*r,y,Math.sin(a)*r],rad=pi/180;
  const arc=(g,m,r,a0,a1,y0,y1,step=far?7.5:2.5)=>{const n=Math.max(1,Math.round((a1-a0)/step));
    for(let i=0;i<n;i++){const a=(a0+(a1-a0)*i/n)*rad,b=(a0+(a1-a0)*(i+1)/n)*rad;face(g,m,at(r,a,y0),at(r,a,y1),at(r,b,y1),at(r,b,y0));}};
  const disc=(g,m,r,y,step=far?7.5:2.5)=>{for(let d=0;d<360;d+=step)face(g,m,[0,y,0],at(r,(d+step)*rad,y),at(r,d*rad,y),[0,y,0]);};
  // [middle of the opening, half its width in degrees, foot, head]
  const holes=[[292,5.5,11.6,15],[260,5.5,11.6,15],[301,5,0,6.4],[272,4,0,6.4],[164,9,6.6,13.6]].map(([a,h,...y])=>[a-h,a+h,...y]);
  const turns=[...new Set([0,360,...holes.flatMap(h=>h.slice(0,2))])].sort((a,b)=>a-b);
  for(let i=1;i<turns.length;i++){const a=turns[i-1],b=turns[i],c=(a+b)/2;let y=0;
    for(const h of holes.filter(h=>h[0]<c&&c<h[1]).sort((p,q)=>p[2]-q[2])){if(h[2]>y)arc(foot,drum,ROUND,a,b,y,h[2]);y=h[3];}
    arc(foot,drum,ROUND,a,b,y,SILL);}
  for(const [a,b,y0,y1] of holes){
    arc(foot,dark,ROUND-1.2,a,b,y0,y1);
    for(const t of [a,b])face(foot,drum,at(ROUND,t*rad,y0),at(ROUND,t*rad,y1),at(ROUND-1.2,t*rad,y1),at(ROUND-1.2,t*rad,y0));
    for(const y of [y0+.02,y1])for(let t=a;t<b-.01;t+=(b-a)/4)face(foot,drum,at(ROUND,t*rad,y),at(ROUND-1.2,t*rad,y),at(ROUND-1.2,(t+(b-a)/4)*rad,y),at(ROUND,(t+(b-a)/4)*rad,y));
    if(!far&&y0>8&&y1>14.5)for(const f of [.33,.67]){const p=at(ROUND-1.1,(a+(b-a)*f)*rad,(y0+y1)/2);box(foot,rail,...p,.08,y1-y0,.12,-(a+(b-a)*f)*rad);}
  }
  // The footbridge from the west lands under a sloping sheet of green glass.
  {const a=164*rad,m=mat("#8fb5a6",.2,.1,{side:T.DoubleSide,transparent:true,opacity:.6,depthWrite:false}),w=8*rad;
    face(foot,m,at(ROUND,a-w,14.4),at(ROUND,a+w,14.4),at(ROUND+3.4,a+w*.9,12.6),at(ROUND+3.4,a-w*.9,12.6));
    for(const s of [-1,0,1])beam(foot,rail,at(ROUND,a+s*w,14.35),at(ROUND+3.4,a+s*w*.9,12.55),.1,.2);}
  disc(foot,marble,ROUND-.7,SILL-.25);
  for(let i=0;i<(far?48:144);i++){const n=far?48:144,a=i*2*pi/n,b=(i+1)*2*pi/n;face(foot,drum,at(ROUND,a,SILL),at(ROUND-1,a,SILL),at(ROUND-1,b,SILL),at(ROUND,b,SILL));face(foot,drum,at(ROUND-1,a,SILL-.25),at(ROUND-1,b,SILL-.25),at(ROUND-1,b,SILL),at(ROUND-1,a,SILL));}
  // Glass bows out under each corner of the tower and stands back behind two columns on each face.
  for(let k=0;k<4;k++){
    const mid=45+k*90,face0=k*90;
    const run=(r,a0,a1,step)=>{arc(foot,hall,r,a0,a1,SILL,UNDER-.05,step);const n=Math.round((a1-a0)/step);
      for(let i=0;i<=n;i+=far?2:1){const a=(a0+i*(a1-a0)/n)*rad,p=at(r+.06,a,(SILL+UNDER)/2);box(foot,rail,...p,.2,UNDER-SILL-.1,.09,-a);}
      for(const [y,h,m] of [[SILL+.45,.9,brown],[SILL+.95,.1,rail],[SILL+5.2,.1,rail],[SILL+6.2,.1,rail],[SILL+7,.1,rail]])for(let i=0;i<n;i++){const a=(a0+(i+.5)*(a1-a0)/n)*rad,p=at(r+.02,a,y);box(foot,m,...p,.1,h,2*r*Math.sin((a1-a0)/n/2*rad),-a);}};
    run(25,mid-23,mid+23,3.2857);run(21.4,face0-22,face0+22,4);
    for(const s of [-1,1]){const a=mid+s*23,p=at(25,a*rad,SILL),q=at(21.4,(face0+(s<0?22:68))*rad,SILL);face(foot,hall,p,q,[q[0],UNDER-.05,q[2]],[p[0],UNDER-.05,p[2]]);
      const c=at(24.6,(face0+s*14.5)*rad,0);P.tube(foot,drum,c[0],(SILL+UNDER)/2,c[2],.95,UNDER-SILL,.95,far?10:28);}
  }
  // Inside: the cream core with its lit soffit, as photographed in 2014 and 2022.
  box(foot,core,0,(SILL+UNDER)/2,0,24,UNDER-SILL-.4,24);
  if(!far)for(let i=0;i<60;i++){const a=i*pi/30,p=at(18.6,a,UNDER-.38);box(foot,lamp,...p,2.6,.07,.1,-a);}

  // Nine curved blades stand on each face, one to every second pane and a half; the two at the ends
  // are broad panels that run down past the roof.
  const blade=(thick,foot)=>{
    const s=new T.Shape();s.moveTo(15.7,foot);s.lineTo(20.45,foot);s.lineTo(20.45,202.6);
    s.quadraticCurveTo(19.6,206.8,17.5,211.3);s.lineTo(17.1,211.3);s.lineTo(15.7,204);s.closePath();
    const g=new T.ExtrudeGeometry(s,{depth:thick,bevelEnabled:false,curveSegments:far?4:10});g.translate(0,0,-thick/2);return g;
  };
  const thin=blade(.34,201.6),broad=blade(.55,196.2);
  for(let k=0;k<4;k++){
    const r=k*pi/2,c=Math.cos(r),s=Math.sin(r);
    for(let i=0;i<9;i++){const u=-HALF+i*HALF/4,end=i===0||i===8,v=u*(end?.985:1);
      P.emit(crown,end?panel:fin,end?broad:thin,-v*s*-1,0,v*c,1,1,1,-r);}
    // Rails of the cleaning cradle, tied from blade to blade.
    for(const [d,y] of [[17.6,206.2],[17.2,208]]){const q=u=>[d*c+u*s*-1,y,d*s+u*c];beam(crown,rail,q(-HALF),q(HALF),.12);}
  }

  for(let d=0;d<360;d+=far?15:5){const a=d*rad,b=(d+(far?15:5))*rad;face(ground,paving,at(ROUND-.5,a,.02),at(ROUND-.5,b,.02),at(ROUND+3.2,b,.02),at(ROUND+3.2,a,.02));}
  const views={orbit:{target:[0,104,0],theta:.62,phi:1.42,distance:420,fieldOfView:36},
    crown:{target:[0,186,0],theta:.55,phi:1.45,distance:120,fieldOfView:40},
    corner:{target:[14,150,14],theta:.78,phi:1.62,distance:85,fieldOfView:44},
    base:{target:[0,21,0],theta:-2.6,phi:1.52,distance:92,fieldOfView:44},
    street:{target:[0,22,20],theta:.5,phi:1.6,distance:80,fieldOfView:56}};
  return P.done(views);
};
