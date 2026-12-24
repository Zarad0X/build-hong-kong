/* Central Star Ferry Pier (Pier 7), Central Pier 8 (Hong Kong Maritime Museum) and the pier building with the clock tower.
 * Opened in 2006; the museum moved into Pier 8 in 2013.
 * Origin half way between the piers. +X is west (Pier 7), +Z runs out into the harbour (22.2 degrees east of north).
 * Metres. y 0 is the water, 2.6 the piers and the promenade (the map's ground), 4.7 the street side and the
 * ground floor of the clock building: the garden and the steps make up the difference.
 * This file holds everything the three tiers share. What only shows close to is in close/.
 */
window.buildCentralFerry=function buildCentralFerry(detail="studio"){
  const T=window.THREE,root=new T.Group();
  root.name="central_star_ferry_pier_complex";
  const hk=window.makeHKFinishes(root,detail),{far,atlas}=hk,onMap=far||atlas;
  const PI=Math.PI,TAU=2*PI,v=(x,y,z)=>new T.Vector3(x,y,z),UP=v(0,1,0);
  const grp=(name,p=root)=>{const g=new T.Group();g.name=name;p.add(g);return g;};

  // Column lines measured in the photograph from Pier 8 (2019) and tied to the clock building in the one of 2014:
  // five bays, the gable over the berth, six bays, the last one short.
  const S={
    deck:2.6,l2:5.95,l3:9.1,l4:12.3,eave:13.5,ridge:18.2,base:4.7,
    px:49.05,hw:13.5,col:12.95,z0:-20.7,zs:-12.6,zn:56.2,end:57.2,fender:59.2,
    gable:19.52,gableW:2.95,
    cols:[-12.6,-6.73,-.86,5.01,10.88,16.75,22.3,28.17,34.04,39.91,45.78,51.65,56.2],
    slope:(18.2-13.6)/14.55,
    well:{x0:52.4,x1:60.4,z0:-50.8,z1:-47.2},slot:{u0:9.35,u1:11.75,z0:19.52-14.6,z1:19.52+14.6},
    tower:-48.1,boat:[30.05,19.52]
  };
  // Lettering over the arch: narrow heavy capitals set close along a circle, each turned to the centre.
  S.serif='"Hoefler Text",Georgia,"Times New Roman",serif';S.song='"Songti TC","Noto Serif CJK TC","Noto Serif TC","PMingLiU",serif';
  S.arc=(word,draw,r=5.72,spread=86)=>{[...word].forEach((ch,i)=>{if(ch===" ")return;const a=(90+spread/2-spread*(i+(i>6?-.25:.0))/(word.length-1.25))*Math.PI/180;draw(ch,Math.cos(a)*r,Math.sin(a)*r,a-Math.PI/2,ch==="I"?.62:.60);});};
  // Heights of the clock building were solved from the street photograph with its floor at 2.6; it stands 2.1 higher.
  const Y=y=>y+2.1;

  const pier7=grp("central_ferry_pier7"),pier8=grp("central_ferry_pier8"),hall=grp("central_ferry_ctb_clock"),
    boat=grp("central_ferry_vessel"),land=grp("central_ferry_promenade"),sea=grp("central_ferry_harbour_water"),
    night=grp("central_ferry_night_lighting");

  const std=(color,roughness=.8,opt={})=>new T.MeshStandardMaterial({color,roughness,...opt});
  const two={side:T.DoubleSide};
  const m={
    cream:std("#d9d0ba",.86),white:std("#eceae2",.84),sage:std("#a2b08d",.84),stone:std("#8f9088",.9),
    gutter:std("#49665a",.6),darkFascia:std("#4a5d55",.62),coping:std("#d6caa6",.86),
    roof:std("#478a90",.82,two),roofBox:std("#467c82",.7),slab:std("#c6c4ba",.86),disc:std("#c6c4ba",.88),discWest:std("#eceae2",.86),deck:std(far?"#8b8d85":"#c6c4ba",.88),
    rail:std("#587a80",.55),capital:std("#cfd0ba",.84),frame:std("#2e403b",.55),steel:std("#b9bdbc",.4),greySteel:std("#7c8482",.6),
    fender:std("#26262a",.95),void:std("#1b1f20",1),concrete:std("#a39d8f",.92),
    tile:std("#9f988f",.85),terrace:std("#7d827b",.88),brick:std("#855d4b",.9),granite:std("#b3aca2",.85),
    asphalt:std("#6b6e6f",.95),road:std(far?"#4b5250":"#827e74",.95),soil:std("#4d4537",1),
    charcoal:std("#3d4246",.8),cobalt:std("#2a76ad",.45),paleBlue:std("#5b9cc8",.4),grey:std("#a9aba8",.86),
    glassPier:std("#2a3a3d",.2,two),glassMuseum:std("#25404e",.18,two),glassBox:std("#5d7672",.2,two),
    glassClerestory:std("#649f97",.3,two),glassWarm:std("#4d5a58",.3),
    canopy:std("#2c574b",.3,{transparent:!far,opacity:far?1:.88,depthWrite:far,...two}),
    red:std("#b3262b",.55),blue:std("#1f3f93",.5),
    hull:std("#37674c",.5),boatWhite:std("#efeee8",.6),boatDark:std("#28302f",.7),timber:std("#735a43",.8),
    dial:std("#f4f1e6",.5,{emissive:"#fff0c4",emissiveIntensity:0}),
    lamp:std("#f6f1df",.5,{emissive:"#ffe9bd",emissiveIntensity:.25}),
    leaf:std("#4b6d38",.95),leafDark:std("#2f4d30",.95),bark:std("#857c70",.95)
  };
  // Close to, the big arches and the round-headed windows show the rooms behind them.
  m.glassArch=far?m.glassPier:std("#ffffff",.2);m.glassWin=far?m.glassPier:std("#1f2b29",.2,{emissive:"#dfe9d2",emissiveIntensity:0});
  if(!far){hk.glass("arch",m.glassArch,.07,16,.78);hk.glass("window",m.glassWin,.10,16,.37);}
  // The same reflecting surfaces, under the same names, in every tier.
  hk.glass("pier",m.glassPier,.16,16,1.2);
  hk.glass("museum",m.glassMuseum,.13,16,1.4);
  hk.glass("clerestory",m.glassClerestory,.17,22,1.5);
  hk.glass("box",m.glassBox,.16,16,1.2);
  hk.glass("shop",m.glassWarm,.03,14,1.6);

  // ---- Shapes. Repeats are instanced; flat pieces of one material in one group become one mesh.
  const cube=new T.BoxGeometry(1,1,1),cyl=new T.CylinderGeometry(1,1,1,far?8:18),rod=new T.CylinderGeometry(1,1,1,far?5:8,1,true),
    // Four sides, no ends: balusters and thin bars.
    bar=new T.BoxGeometry(1,1,1),
    flare=new T.CylinderGeometry(Math.SQRT1_2,Math.SQRT1_2*.52,1,4,1).rotateY(PI/4).toNonIndexed();
  flare.computeVertexNormals();
  const plinth=new T.CylinderGeometry(Math.SQRT1_2*.62,Math.SQRT1_2,1,4,1).rotateY(PI/4).toNonIndexed();
  plinth.computeVertexNormals();
  bar.setIndex([...bar.index.array].filter((_,i)=>i<12||i>=24));
  const shim=new T.Object3D(),batches=new Map(),flats=new Map();
  function put(p,g,mat,x,y,z,sx,sy,sz,rot=0){
    if(Math.min(Math.abs(sx),Math.abs(sy),Math.abs(sz))<1e-4)return;
    const key=p.uuid+g.uuid+mat.uuid;
    if(!batches.has(key))batches.set(key,{p,g,mat,list:[]});
    shim.position.set(x,y,z);shim.scale.set(sx,sy,sz);
    if(typeof rot==="number")shim.rotation.set(0,rot,0);else shim.quaternion.copy(rot);
    shim.updateMatrix();batches.get(key).list.push(shim.matrix.clone());
  }
  // Box by its limits, and by centre and size.
  const span=(p,mat,x0,x1,y0,y1,z0,z1)=>put(p,cube,mat,(x0+x1)/2,(y0+y1)/2,(z0+z1)/2,Math.abs(x1-x0),Math.abs(y1-y0),Math.abs(z1-z0));
  const box=(p,mat,x,y,z,w,h,d,rot=0)=>put(p,cube,mat,x,y,z,w,h,d,rot);
  const post=(p,mat,x,z,y0,y1,r,g=cyl)=>put(p,g,mat,x,(y0+y1)/2,z,r,y1-y0,r);
  const turn=new T.Quaternion(),dirv=v();
  function beam(p,mat,a,b,w,d=w,g=cube){
    dirv.copy(b).sub(a);const len=dirv.length();if(len<1e-4)return;
    dirv.divideScalar(len);
    // Keep the section upright: local z stays level.
    const side=Math.abs(dirv.y)>.999?v(1,0,0):v().crossVectors(dirv,UP).normalize(),deep=v().crossVectors(side,dirv);
    turn.setFromRotationMatrix(new T.Matrix4().makeBasis(side,dirv,deep));
    put(p,g,mat,(a.x+b.x)/2,(a.y+b.y)/2,(a.z+b.z)/2,w,len,d,turn);
  }
  function face(p,mat,pts,toward){
    const key=p.uuid+mat.uuid;
    if(!flats.has(key))flats.set(key,{p,mat,pos:[],idx:[]});
    if(toward){
      const n=v().subVectors(pts[1],pts[0]).cross(v().subVectors(pts[2],pts[0]));
      if(n.lengthSq()<1e-10&&pts[3])n.subVectors(pts[2],pts[0]).cross(v().subVectors(pts[3],pts[0]));
      if(n.dot(toward)<0)pts=[...pts].reverse();
    }
    const o=flats.get(key),b=o.pos.length/3;
    for(const q of pts)o.pos.push(q.x,q.y,q.z);
    for(let i=2;i<pts.length;i++)o.idx.push(b,b+i-1,b+i);
  }
  // A convex slab between two matching outlines.
  function solid(p,mat,a,b,ends=true){
    const c=v();for(const q of[...a,...b])c.add(q);c.divideScalar(a.length*2);
    const out=pts=>{const q=v();for(const s of pts)q.add(s);return q.divideScalar(pts.length).sub(c);};
    for(let i=0;i<a.length;i++){const j=(i+1)%a.length,pts=[a[i],a[j],b[j],b[i]];face(p,mat,pts,out(pts));}
    if(ends){face(p,mat,a,out(a));face(p,mat,b,out(b));}
  }
  // Extrude an outline in [x,y] between two z, or in [z,y] between two x.
  const alongZ=(p,mat,o,z0,z1)=>solid(p,mat,o.map(([x,y])=>v(x,y,z0)),o.map(([x,y])=>v(x,y,z1)));
  const alongX=(p,mat,o,x0,x1)=>solid(p,mat,o.map(([z,y])=>v(x0,y,z)),o.map(([z,y])=>v(x1,y,z)));
  const plan=(p,mat,o,y0,y1)=>solid(p,mat,o.map(([x,z])=>v(x,y0,z)),o.map(([x,z])=>v(x,y1,z)));
  // A moulding: profile of [out, y] from bottom to top, run along a path of [x, z] with mitred corners.
  // `side` 1 puts the outside on the right of the direction of travel seen from above.
  function mould(p,mat,profile,path,{closed=false,side=1}={}){
    const n=path.length,norm=(a,b)=>{const x=b[0]-a[0],z=b[1]-a[1],l=Math.hypot(x,z);return[-z/l*side,x/l*side];};
    const at=(i,out,y)=>{
      const prev=closed||i>0?norm(path[(i+n-1)%n],path[i]):null,next=closed||i<n-1?norm(path[i],path[(i+1)%n]):null;
      const a=prev??next,b=next??prev,d=1+a[0]*b[0]+a[1]*b[1];
      return v(path[i][0]+(a[0]+b[0])/d*out,y,path[i][1]+(a[1]+b[1])/d*out);
    };
    for(let i=0;i<(closed?n:n-1);i++){
      const j=(i+1)%n,o=norm(path[i],path[j]);
      for(let k=0;k<profile.length-1;k++){
        const[a,ya]=profile[k],[b,yb]=profile[k+1];
        face(p,mat,[at(i,a,ya),at(j,a,ya),at(j,b,yb),at(i,b,yb)],v(o[0]*(yb-ya),a-b,o[1]*(yb-ya)));
      }
    }
  }
  const rect=(x0,x1,z0,z1)=>[[x0,z0],[x1,z0],[x1,z1],[x0,z1]];
  // Green railing: square balusters at 170 mm, heavier posts with a cap. It may climb.
  function rail(p,a,b,{h=1.08,mat=m.rail,pitch=.17,posts=2.2,low=.12}={}){
    const up=y=>v(0,y,0),len=Math.hypot(b.x-a.x,b.z-a.z),q=v();
    if(len<.05)return;
    const go=y=>beam(p,mat,a.clone().add(up(y)),b.clone().add(up(y)),.06,.05,bar);
    go(h);go(low);
    const yaw=-Math.atan2(b.z-a.z,b.x-a.x),np=Math.max(1,Math.round(len/(far?posts*2:posts)));
    for(let i=0;i<=np;i++){
      q.copy(a).lerp(b,i/np);put(p,cube,mat,q.x,q.y+(h+.08)/2,q.z,.085,h+.08,.085,yaw);
      if(!far)put(p,flare,mat,q.x,q.y+h+.10,q.z,.13,.05,.13,yaw);
    }
    if(far)return;
    const n=Math.round(len/pitch);
    for(let i=1;i<n;i++){q.copy(a).lerp(b,i/n);put(p,bar,mat,q.x,q.y+(h+low)/2,q.z,.026,h-low,.026,yaw);}
  }

  // ---- Columns: a flared pale green foot, a white shaft and, on the tall ones, a green ring near the top.
  const feet=[];
  function column(p,x,z,y0,y1,{r=.33,foot=1.12,ring=0,drum=false}={}){
    post(p,m.white,x,z,y0+(foot?foot*.8:0),y1,r);
    if(foot){
      if(far)put(p,plinth,m.sage,x,y0+foot/2,z,r*3.2,foot,r*3.2);
      else feet.push([p,x,y0,z,r/.33,foot/1.12]);
    }
    if(drum){post(p,m.capital,x,z,ring-.1,ring+.12,r*1.62);post(p,m.white,x,z,ring+.12,y1,r*1.18);if(!far)post(p,m.capital,x,z,ring-.2,ring-.1,r*1.3);}
    else if(ring)for(const[dy,k,h]of far?[[0,1.5,.2]]:[[0,1.22,.10],[.12,1.5,.13],[.25,1.32,.09]])post(p,m.sage,x,z,ring+dy-h/2,ring+dy+h/2,r*k);
  }

  // ---- 1. The two finger piers
  const cornice=[[0,12.3],[.1,12.3],[.1,12.55],[.28,12.62],[.28,12.86],[.5,12.96],[.5,13.12],[.86,13.3]],
    gutter=[[.86,13.3],[.98,13.3],[1.05,13.56],[.9,13.56]];
  function pier(p,cx,museum){
    const X=u=>cx+u,{deck,l2,l3,l4,ridge,hw,col,zs,zn,end,gable,gableW,slope}=S;
    const roofY=u=>ridge-Math.abs(u)*slope;
    // Deck on black timber piles. The south end, under the stairs, has no fender and shows the dark below.
    const deckLine=[[-14.05,-14],[14.05,-14],[14.05,55.4],[11.4,58.7],[-11.4,58.7],[-14.05,55.4]];
    plan(p,m.concrete,deckLine.map(([x,z])=>[X(x),z]),deck-.42,deck);
    span(p,m.concrete,X(-14.05),X(14.05),deck-.42,deck,-20.7,-14);
    plan(p,m.void,deckLine.map(([x,z])=>[X(x*.965),z<0?z:z-.6]),-1.2,deck-.42);
    const line=[[14.3,-14.2],[14.3,55.5],[11.5,58.95],[-11.5,58.95],[-14.3,55.5],[-14.3,-14.2]],step=far?2.3:.76;
    for(let i=0;i<line.length-1;i++){
      const[a,b]=[line[i],line[i+1]],len=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.round(len/step),rot=Math.atan2(b[0]-a[0],b[1]-a[1]);
      for(let j=0;j<=n;j++){
        const x=a[0]+(b[0]-a[0])*j/n,z=a[1]+(b[1]-a[1])*j/n;
        if(Math.abs(z-gable)<2.1&&i!==2)continue;
        box(p,m.fender,X(x),.62,z,.3,3.64,.3,rot);
      }
    }
    // Pairs of taller piles stand every few bays; the ferries lean on them.
    if(!far)for(const s of[-1,1])for(const t of[-3.4,8,25.9,34.8,44,53])for(const k of[-.48,.48]){
      span(p,m.fender,X(s*14.2),X(s*14.6),-1,3.15,t+k-.17,t+k+.17);box(p,m.fender,X(s*14.4),3.2,t+k,.52,.13,.46);
    }
    // Floors. The one at 9.1 is level with the link bridge; a ramp goes down through it to the upper deck of Pier 7.
    // On Pier 7 the floor at 5.95 is cut along both sides for the gangways that fall to the berths.
    const slot=S.slot,floor2=(mat,y0,y1,x,za,zb)=>{
      if(museum){span(p,mat,X(-x),X(x),y0,y1,za,zb);return;}
      span(p,mat,X(-x),X(x),y0,y1,za,slot.z0);span(p,mat,X(-x),X(x),y0,y1,slot.z1,zb);span(p,mat,X(-slot.u0),X(slot.u0),y0,y1,slot.z0,slot.z1);
      if(x>slot.u1)for(const s of[-1,1])for(const[a,b]of[[slot.z0,gable-2.4],[gable+2.4,slot.z1]])span(p,mat,X(s*slot.u1),X(s*x),y0,y1,a,b);
    };
    S.floor2=floor2;
    // Pier 7: slabs end behind the columns of the north front, in the shade, so that the front reads as dark openings.
    const edge=museum?m.slab:m.deck,back=museum?0:.55;
    floor2(edge,l2-.3,l2-.02,hw,zs-1.2,end-.5);floor2(museum?m.white:m.deck,l2-.5,l2-.3,hw-1,zs-1.2,end-1.6);
    const lip=[[0,l2-.2],[.12,l2-.18],[.12,l2-.1],[.2,l2-.07],[.2,l2+.02],[-.4,l2+.02]];
    if(museum)mould(p,m.sage,lip,rect(X(-hw),X(hw),zs-1.2,end-.5).reverse(),{closed:true,side:1});
    else{
      mould(p,m.sage,lip,[[X(-hw),gable-2.4],[X(-hw),zs-1.2],[X(hw),zs-1.2],[X(hw),gable-2.4]],{side:1});
      mould(p,m.sage,lip,[[X(hw),gable+2.4],[X(hw),end-.5],[X(-hw),end-.5],[X(-hw),gable+2.4]],{side:1});
    }
    const hole=museum?null:[2.9,-1.5];
    const floor3=(mat,y0,y1,x,z1)=>{
      if(!hole){span(p,mat,X(-x),X(x),y0,y1,zs-1.2,z1);return;}
      span(p,mat,X(-x),X(-hole[0]),y0,y1,zs-1.2,z1);span(p,mat,X(hole[0]),X(x),y0,y1,zs-1.2,z1);
      span(p,mat,X(-hole[0]),X(hole[0]),y0,y1,hole[1],z1);
    };
    // A thin edge behind the columns; the deeper part of the slab stays in the shade. The museum's dark walls pass in
    // front of its floor.
    floor3(edge,l3-(museum?.3:.22),l3,museum?12.1:hw-.55,end-.8-back);floor3(museum?m.white:m.deck,l3-.62,l3-(museum?.3:.22),museum?11.9:hw-2,end-.8-back*4);
    span(p,museum?m.white:m.deck,X(-hw+.4),X(hw-.4),l4-.35,l4-.02,zs-1.2,end-.6-back);
    // Giant columns stand on the first floor, short ones below it.
    for(const z of S.cols)for(const s of[-1,1]){
      const jamb=Math.abs(z-gable)<3;
      if(jamb){
        span(p,m.white,X(s*(col-.4)),X(s*(col+.62)),deck,9.35,z-.42,z+.42);
        if(!far)for(const y of[deck,l2])span(p,m.sage,X(s*(col-.5)),X(s*(col+.72)),y,y+.55,z-.52,z+.52);
        continue;
      }
      column(p,X(s*col),z,deck,l2-.25,{r:.32});
      column(p,X(s*col),z,l2,l4,{r:.35,foot:1.2,ring:11.35});
    }
    for(const u of[-6.45,0,6.45]){
      column(p,X(u),zn,deck,l2-.25,{r:.32});
      if(!museum)column(p,X(u),zn,l2,l4,{r:.35,foot:1.2,ring:11.35});
      else column(p,X(u),zn,l2,l3,{r:.33,foot:1.2});
    }
    // Entablature, broken by the gables over the two berths and by the porches of the south stairs.
    for(const s of[-1,1]){
      const e=X(s*(hw-.1)),side=s;
      for(const[prof,mat]of[[cornice,m.sage],[gutter,m.gutter]]){
        mould(p,mat,prof,[[e,zs-.2],[e,gable-gableW]],{side:-side});
        mould(p,mat,prof,[[e,gable+gableW],[e,end-.1],[cx,end-.1]],{side:-side});
      }
      span(p,m.sage,X(s*(hw-.1)),X(s*(hw-.75)),12.3,13.5,zs-.2,end-.1);
    }
    span(p,m.sage,X(-hw+.1),X(hw-.1),12.3,13.5,end-.7,end-.1);

    // Roof: a wide slope of ribbed sheet, a dark louvred gap, and a raised glazed monitor along the ridge.
    const mw=6,m0=-11.4,m1=50.2,eave=hw+.98;
    for(const s of[-1,1]){
      const at=(u,y,z)=>v(X(s*u),y,z),up=v(s,3,0);
      face(p,m.roof,[at(eave,roofY(eave),zs-.2),at(eave,roofY(eave),end),at(0,ridge,end),at(0,ridge,zs-.2)],up);
      face(p,m.roof,[at(8.6,roofY(8.6),-18.1),at(8.6,roofY(8.6),zs-.2),at(0,ridge,zs-.2),at(0,ridge,-18.1)],up);
      face(p,m.void,[at(mw,roofY(mw),m0),at(mw,roofY(mw),m1),at(mw,16.95,m1),at(mw,16.95,m0)],v(s,0,0));
      face(p,m.glassClerestory,[at(mw+.3,16.95,m0-.3),at(mw+.3,16.95,m1+.3),at(0,19.05,m1+.3),at(0,19.05,m0-.3)],up);
      beam(p,m.white,at(mw+.3,16.93,m0-.3),at(mw+.3,16.93,m1+.3),.12,.14);
      for(let z=m0;z<=m1+.01;z+=(m1-m0)/(far?8:20))span(p,m.white,X(s*(mw+.02)),X(s*(mw+.2)),roofY(mw+.2),16.92,z-.07,z+.07);
      for(const z of[m0,m1])face(p,m.white,[at(mw,roofY(mw),z),at(mw,16.95,z),at(0,19.0,z),at(0,ridge,z)],v(0,0,z>0?1:-1));
    }
    beam(p,m.white,v(cx,19.1,m0-.3),v(cx,19.1,m1+.3),.2,.12);

    // End gables with tan copings that stand clear of the sheet.
    for(const[z,s,y0]of[[end,1,13.5],[-18.3,-1,l4]]){
      const w=s>0?hw+.8:hw-.2,t=.55,y=u=>roofY(u)+.32,mat=museum&&s>0?m.grey:m.white,o=[[X(-w),y0],[X(w),y0],[X(w),y(w)],[cx,y(0)],[X(-w),y(w)]];
      alongZ(p,mat,o,z-s*t,z);
      for(const k of[-1,1])alongZ(p,m.coping,[[X(k*(w+.25)),y(w+.25)-.3],[X(k*(w+.25)),y(w+.25)+.1],[cx,y(0)+.1],[cx,y(0)-.3]],z-s*(t+.08),z+s*.14);
    }
    // The gable over each berth: a house-shaped panel that stands in front of the entablature.
    for(const s of[-1,1]){
      const x0=X(s*(hw-.3)),x1=X(s*(hw+.72)),g=gableW,apex=15.45,mat=museum?m.grey:m.cream;
      alongX(p,mat,[[gable-g,9.35],[gable+g,9.35],[gable+g,13.55],[gable,apex],[gable-g,13.55]],x0,x1);
      for(const k of[-1,1]){
        alongX(p,m.sage,[[gable+k*(g+.12),13.35],[gable+k*(g+.12),13.72],[gable,apex+.32],[gable,apex-.05]],X(s*(hw+.6)),X(s*(hw+.98)));
        face(p,m.roof,[v(X(s*(hw+.9)),13.68,gable+k*(g+.15)),v(X(s*(hw+.9)),apex+.26,gable),v(X(s*8.2),apex+.26,gable),v(X(s*(hw-.2)),13.68,gable+k*(g+.15))],v(0,2,k));
      }
      if(!museum){
        // Dark fanlight over a framed white panel.
        const fan=new T.Mesh(new T.CircleGeometry(1.9,far?12:28,0,PI),m.glassPier);
        fan.position.set(X(s*(hw+.78)),11.95,gable);fan.rotation.y=s*PI/2;p.add(fan);
        span(p,m.white,x1,X(s*(hw+.78)),9.9,11.55,gable-1.75,gable+1.75);
      }else{
        const disc=new T.Mesh(new T.CircleGeometry(s>0?.98:1.12,far?14:32),s>0?m.discWest:m.disc);
        disc.position.set(X(s*(hw+1.03)),13.05,gable);disc.rotation.y=s*PI/2;p.add(disc);
      }
    }
    // Porch over the head of each stair, facing out sideways.
    for(const s of[-1,1]){
      const a=-18.3,b=-12.45,c=(a+b)/2,x1=X(s*(hw+.9)),x0=X(s*7.4),e=14.75,apex=16.75;
      const t=.42;
      span(p,m.white,x0,x1,l4,e,a,a+t);span(p,m.white,x0,x1,l4+.9,e,b-t,b);
      for(const k of[-1,1]){
        const zz=k<0?a-.12:b+.12;
        alongX(p,m.coping,[[zz,e-.1],[zz,e+.32],[c,apex+.32],[c,apex-.1]],X(s*(hw+.35)),X(s*(hw+1.12)));
        alongX(p,m.white,[[zz,e-.22],[zz,e-.1],[c,apex-.1],[c,apex-.22]],x0,x1);
        face(p,m.roof,[v(X(s*(hw+.36)),e+.16,zz),v(X(s*(hw+.36)),apex+.2,c),v(X(s*3),apex+.2,k<0?Math.max(c,-17.6):c),v(X(s*8),e+.16,k<0?-17.62:zz)],v(0,2,k));
        span(p,m.coping,X(s*(hw+.35)),X(s*(hw+1.1)),k<0?l4:l4+.9,e,zz-k*.0,zz-k*.5);
      }
      span(p,m.white,x0,X(s*7.2),l4,16.3,a+t,b-t);span(p,m.frame,X(s*7.3),X(s*7.44),l4,l4+2.2,c-.95,c+.95);
      // Flat roof between stair and bridge, on the corner pillar and a round column.
      const flat=rect(Math.min(X(s*6.7),X(s*12.4)),Math.max(X(s*6.7),X(s*12.4)),-20.9,-18.5);
      span(p,m.white,flat[0][0],flat[1][0],l4+.15,l4+.4,-20.9,-18.5);
      mould(p,m.sage,cornice.map(([o,y])=>[o*.6,12.62+(y-12.3)*.55]),[...flat].reverse(),{closed:true});
      mould(p,m.gutter,[[.5,13.2],[.6,13.2],[.64,13.42],[-3,13.42]],[...flat].reverse(),{closed:true});
      post(p,m.white,X(s*11),-19.6,deck,12.5,.36);
      span(p,m.white,X(s*6.7),X(s*7.6),deck,12.5,-20.85,-19.95);
      stair(p,X,s);
    }
    // From far away the floors need something dark behind the columns.
    if(far){
      if(museum){
        span(p,m.charcoal,X(-12.2),X(12.2),deck,12.3,zs-.6,55.9);
        for(let i=0;i<12;i++)if(i!==5)for(const s of[-1,1]){
          const a=S.cols[i]+.9,b=S.cols[i+1]-.9,x=X(s*12.2),o=X(s*12.32);
          span(p,s<0?m.cobalt:m.charcoal,x,o,l2+.1,8.9,a,b);span(p,m.paleBlue,x,o,8.9,9.7,a,b);span(p,m.glassMuseum,x,o,9.7,12.1,a,b);
        }
        span(p,m.cobalt,X(-12.35),X(12.35),l3-.32,l3+.45,55.9,57.75);span(p,m.glassBox,X(-12.35),X(12.35),l3+.45,12.3,55.9,57.7);
        face(p,m.glassPier,[[-2.9,14.15],[2.9,14.15],[2.9,15.75],[0,16.75],[-2.9,15.75]].map(([x,y])=>v(X(x),y,end+.03)),v(0,0,1));
      }else{
        span(p,m.frame,X(-9.6),X(9.6),l3,l4-.3,2,54);span(p,m.greySteel,X(-5),X(5),l2,l3-.6,2,44);span(p,m.greySteel,X(-4.2),X(4.2),deck,l2-.5,-4.5,40);
        for(const[z,s,r]of[[end,1,2.9],[-18.3,-1,2.45]]){const fan=new T.Mesh(new T.CircleGeometry(r,12,0,PI),m.glassPier);fan.position.set(cx,14,z+s*.04);if(s<0)fan.rotation.y=PI;p.add(fan);}
      }
    }
    // Link bridge from the upper floor of the pier building: a closed corridor below, an open terrace on top.
    const b0=-39.6,b1=zs-1.2;
    // The underside arches a little; each part of it is a slab of its own.
    const arch=[[b0,1.35],[-35.5,.85],[-30,.72],[-24.5,.9],[-20.9,1.5],[-19.6,1.5]];
    for(let i=0;i<arch.length-1;i++){const[a,ya]=arch[i],[b,yb]=arch[i+1];alongX(p,m.white,[[a,l3],[a,l3-ya],[b,l3-yb],[b,l3]],X(-6.9),X(6.9));}
    if(museum)span(p,m.white,X(-6.9),X(6.9),l3-.62,l3,-19.6,b1);
    else for(const s of[-1,1])span(p,m.white,X(s*2.9),X(s*6.9),l3-.62,l3,-19.6,b1);
    span(p,m.white,X(-6.95),X(6.95),l4-.5,l4,b0,b1);
    for(const s of[-1,1]){
      for(let i=0;i<5;i++){
        const z=-37.8+i*4.15;
        post(p,m.white,X(s*6.7),z,l3,l4-.5,.14);
        if(!far)post(p,m.white,X(s*6.7),z,l4-.85,l4-.74,.2);
      }
      for(const y of[l3,l4])rail(p,v(X(s*6.72),y,b0+.3),v(X(s*6.72),y,-21));
    }
    if(!museum){
      // The ramp down to the upper waiting hall.
      alongX(p,m.white,[[-21.4,l3],[-21.4,l3-.3],[-1.6,l2-.32],[-1.6,l2]],X(-2.8),X(2.8));
    }
  }

  // Stairs at the four south corners: under glass from the promenade to the first floor, then twice back
  // and forth round half-round landings. X maps pier metres, s is the side of the pier.
  function flight(p,X,s,u0,u1,z0,y0,z1,y1,{rails=[u0,u1],mid=0}={}){
    // Sloping slab with a deep edge; the steps are cut into it.
    const d=.34,a=Math.min(X(s*u0),X(s*u1)),b=Math.max(X(s*u0),X(s*u1)),k=Math.sign(z1-z0);
    const o=[[z0,y0],[z1,y1],[z1+k*.25,y1],[z1+k*.25,y1-d],[z1,y1-d-.12],[z0,y0-d-.12]];
    alongX(p,m.white,o,a,b);
    if(!far){
      const n=Math.round((y1-y0)/.158),dz=(z1-z0)/n,h=(y1-y0)/n;
      for(let i=0;i<n;i++)span(p,m.tile,a+.14,b-.14,y0+h*i-.02,y0+h*(i+1),z0+dz*i,z0+dz*(i+1));
    }
    for(const u of rails)rail(p,v(X(s*(u+(u===u0?.07:-.07))),y0,z0),v(X(s*(u+(u===u0?.07:-.07))),y1,z1),{pitch:.19});
  }
  function stair(p,X,s){
    const {deck,l2,l3,l4}=S,yard=-13.8,south=-17.6;
    // From the promenade, with a landing half way.
    flight(p,X,s,11.2,13.5,-20.5,deck,-17.25,4.28);
    span(p,m.white,X(s*11.2),X(s*13.5),3.94,4.28,-17.25,-15.9);
    for(const u of[11.27,13.43])rail(p,v(X(s*u),4.28,-17.25),v(X(s*u),4.28,-15.9),{pitch:.19});
    flight(p,X,s,11.2,13.5,-15.9,4.28,-12.9,l2);
    // Glass roof on green posts, following the climb.
    const g=(u,y,z)=>v(X(s*u),y,z);
    face(p,m.canopy,[g(10.9,5.05,-21),g(13.85,4.95,-21),g(13.85,8.2,-14.3),g(10.9,8.3,-14.3)],v(0,1,0));
    face(p,m.canopy,[g(10.9,5.05,-21),g(13.85,4.95,-21),g(13.85,4.85,-21.5),g(10.9,4.95,-21.5)],v(0,1,0));
    for(const u of[11,13.75]){
      beam(p,m.frame,g(u,4.92,-21.1),g(u,8.17,-14.4),.09,.13);
      for(const z of[-20.9,-18.6,-16.3,-14.5]){const y=deck+Math.max(0,(z+20.5)/7.6*3.35);post(p,m.frame,X(s*u),z,Math.max(deck,y-.3),4.92+(z+21.1)*.485,.055,rod);}
    }
    // Floors beside the stairs, then the two half-round landings.
    for(const y of[l2,l3,l4])span(p,m.white,X(s*6.9),X(s*13.4),y-.4,y,yard,S.zs+.1);
    [[7.52,l2,l3],[10.7,l3,l4]].forEach(([y,from,to])=>{
      const cx=11,r=2.55,n=far?6:16,z=south,pts=[[X(s*(cx-r)),z]];
      for(let i=0;i<=n;i++)pts.push([X(s*(cx-r*Math.cos(PI*i/n))),z-.55-r*Math.sin(PI*i/n)*.92]);
      pts.push([X(s*(cx+r)),z]);
      plan(p,m.white,pts,y-.36,y);
      const inner=pts.map(([x,q])=>[x+(X(s*cx)-x)*.3,q+(z-q)*.3]);
      solid(p,m.white,inner.map(([x,q])=>v(x,y-.62,q)),pts.map(([x,q])=>v(x,y-.36,q)),true);
      for(let i=0;i<pts.length-1;i++)rail(p,v(pts[i][0]*.985+X(s*cx)*.015,y,pts[i][1]*.985+z*.015),v(pts[i+1][0]*.985+X(s*cx)*.015,y,pts[i+1][1]*.985+z*.015),{posts:9,pitch:.19});
      flight(p,X,s,8.5,10.75,yard,from,south,y);
      flight(p,X,s,11.25,13.5,south,y,yard,to);
    });
  }
  pier(pier7,S.px,false);
  pier(pier8,-S.px,true);

  // ---- 2. The pier building: clock pavilion with two long wings
  const F=S.base,front=[[-59.1,-1],[-36.9,1]];
  {
    const p=hall;
    // Ground floor on square piers with stepped grey stone feet.
    for(const x of[-13.55,-6.05,6.05,13.55])for(const z of[-58.4,-52.4,-43.6,-37.6]){
      const w=Math.abs(z+48)>8?1.25:1.05;
      box(p,m.stone,x,F+.2,z,w+.72,.4,w+.72);box(p,m.stone,x,F+.52,z,w+.46,.26,w+.46);box(p,m.stone,x,F+.74,z,w+.24,.2,w+.24);
      span(p,m.cream,x-w/2,x+w/2,F+.8,Y(6.1),z-w/2,z+w/2);
      if(!far){
        // Sunk white panels on every side.
        for(const[dx,dz]of[[1,0],[-1,0],[0,1],[0,-1]])box(p,m.white,x+dx*(w/2+.012),(F+1+Y(5.8))/2,z+dz*(w/2+.012),dx?.03:w-.34,Y(5.8)-F-1,dz?.03:w-.34);
        mould(p,m.cream,[[0,Y(5.7)],[.1,Y(5.78)],[.1,Y(6)],[.2,Y(6.1)]],rect(x-w/2,x+w/2,z-w/2,z+w/2).reverse(),{closed:true});
      }
    }
    // Upper floor: two blocks that step forward, and the higher middle between them.
    const block=rect(5.4,14.25,-59.1,-36.9),mid=rect(-5.75,5.75,-57.6,-38.4);
    for(const s of[-1,1]){
      span(p,m.white,s*5.4,s*14.25,Y(5.75),Y(13.9),-59.1,-36.9);
    }
    span(p,m.cream,-5.6,5.6,Y(5.75),Y(7.75),-57.6,-38.4);
    span(p,m.cream,-5.6,5.6,Y(13.4),Y(16),-57.45,-38.55);
    span(p,m.void,-5.4,5.4,Y(7.7),Y(13.6),-56.2,-39.8);
    // Tall middle seen above the terraces.
    for(const s of[-1,1])span(p,m.cream,s*5.3,s*5.75,Y(13.8),Y(16),-57.6,-38.4);
    const flip=o=>[...o].reverse(),blocks=[block,block.map(([x,z])=>[-x,z])];
    const wingCap=[[0,13.2],[.1,13.2],[.1,13.32],[.3,13.42],[.3,13.56],[.62,13.72],[.62,13.88],[-.6,13.94]].map(([o,y])=>[o,Y(y)]);
    const midCap=[[0,15.42],[.1,15.42],[.1,15.52],[.28,15.62],[.28,15.74],[.62,15.9],[.62,16.04],[-.6,16.1]].map(([o,y])=>[o,Y(y)]);
    // Two green string courses with a white band between them run round the building.
    const strings=[[0,6.05],[.16,6.1],[.16,6.34],[.06,6.48],[0,6.48]],upper=[[0,7.28],[.1,7.3],[.2,7.42],[.2,7.66],[0,7.76]];
    const loop=[[-14.25,-59.1],[-5.4,-59.1],[-5.4,-57.6],[5.4,-57.6],[5.4,-59.1],[14.25,-59.1],[14.25,-36.9],[5.4,-36.9],[5.4,-38.4],[-5.4,-38.4],[-5.4,-36.9],[-14.25,-36.9]];
    for(const o of[strings,upper])mould(p,m.sage,o.map(([a,y])=>[a,Y(y)]),flip(loop),{closed:true});
    for(const b of blocks)mould(p,m.sage,wingCap,b[0][0]>0?flip(b):b,{closed:true});
    mould(p,m.sage,midCap,flip(mid),{closed:true});
    for(const s of[-1,1])span(p,m.terrace,s*5.5,s*14,Y(13.86),Y(13.95),-58.9,-37.1);
    span(p,m.terrace,-5.7,5.7,Y(15.98),Y(16.08),-57.4,-38.6);
    // From across the water the red letters are one printed sheet, so that they stay letters and not dots.
    const lettering=far&&new T.MeshStandardMaterial({roughness:.6,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,map:hk.canvas(912,480,(c,w)=>{
      c.scale(80,80);c.fillStyle=c.strokeStyle="#b3262b";c.textAlign="center";c.textBaseline="middle";c.lineJoin="round";
      S.arc("CENTRAL PIER",(ch,x,y,roll,wide)=>{c.save();c.translate(5.7+x,7.75-y);c.rotate(-roll);c.scale(wide,1);c.font=`900 1.5px ${S.serif}`;c.lineWidth=.08;c.fillText(ch,0,.05);c.strokeText(ch,0,.05);c.restore();});
      c.font=`900 .95px ${S.song}`;c.lineWidth=.07;[..."中環碼頭"].forEach((ch,i)=>{c.fillText(ch,5.7+(i-1.5)*1.95,.95);c.strokeText(ch,5.7+(i-1.5)*1.95,.95);});
    })});
    for(const[z,dir]of front){
      const zc=z-dir*1.5,at=d=>z+dir*d;
      // The big arch: a wall with a round-headed hole, a deep reveal, and glass behind two broad mullions.
      const wall=new T.Shape();wall.moveTo(-5.75,Y(7.75));wall.lineTo(5.75,Y(7.75));wall.lineTo(5.75,Y(15.5));wall.lineTo(-5.75,Y(15.5));wall.closePath();
      const hole=new T.Path(),R=4.78,cy=Y(7.87);hole.moveTo(R,cy);hole.absarc(0,cy,R,0,PI,false);hole.closePath();wall.holes.push(hole);
      const sheet=new T.Mesh(new T.ShapeGeometry(wall,far?8:24),m.cream);sheet.position.z=zc;if(dir<0){sheet.rotation.y=PI;}p.add(sheet);
      const n=far?12:40,ring=(r0,r1,za,zb,mat)=>{for(let i=0;i<n;i++){
        const a=PI*i/n,b=PI*(i+1)/n,q=(r,t,d)=>v(r*Math.cos(t),cy+r*Math.sin(t),d),c=v(-Math.cos((a+b)/2),-Math.sin((a+b)/2),0);
        face(p,mat,[q(r0,a,za),q(r0,b,za),q(r0,b,zb),q(r0,a,zb)],c);
        face(p,mat,[q(r0,a,zb),q(r0,b,zb),q(r1,b,zb),q(r1,a,zb)],v(0,0,dir));
        face(p,mat,[q(r1,a,zc),q(r1,b,zc),q(r1,b,zb),q(r1,a,zb)],c.clone().negate());
      }};
      ring(4.78,5.12,zc-dir*.5,zc+dir*.13,m.sage);ring(4.62,4.78,zc-dir*.5,zc-dir*.18,m.cream);
      const glass=new T.Mesh(new T.CircleGeometry(4.75,far?14:40,0,PI),m.glassArch);
      glass.position.set(0,cy,zc-dir*.42);if(dir<0)glass.rotation.y=PI;p.add(glass);
      for(const x of[-2.3,2.3]){const h=Math.sqrt(4.7**2-x*x);box(p,m.cream,x,cy+h/2,zc-dir*.32,.26,h,.2);}
      span(p,m.cream,-4.9,4.9,cy-.14,cy+.06,zc-dir*.42,zc+dir*.12);
      if(far){
        const o=new T.Mesh(new T.PlaneGeometry(11.4,6),lettering);o.position.set(0,cy+4.75,zc+dir*.15);if(dir<0)o.rotation.y=PI;p.add(o);
      }
      // Side blocks: round-headed window between tall panels, green piers at the corners.
      for(const s of[-1,1]){
        for(const x of[5.77,13.88])box(p,m.sage,s*x,(Y(7.7)+Y(13.25))/2,at(.05),.74,Y(13.25)-Y(7.7),.14);
        const g=new T.Shape(),w=.74,hh=3.02;g.moveTo(-w,0);g.lineTo(w,0);g.lineTo(w,hh);g.quadraticCurveTo(0,hh+.52,-w,hh);g.closePath();
        const win=new T.Mesh(new T.ShapeGeometry(g,far?3:10),m.glassWin);win.position.set(s*9.75,Y(8.2),at(.03));if(dir<0)win.rotation.y=PI;p.add(win);
        if(far){box(p,m.cream,s*9.75,Y(12.3),at(.03),7.4,.5,.06);box(p,m.cream,s*7.95,Y(10.6),at(.03),.4,5,.06);box(p,m.cream,s*11.6,Y(10.6),at(.03),.4,5,.06);}
      }
    }
    // Square piers with flared caps mark the corners of both terraces.
    const caps=[];
    for(const z of[-58.45,-37.55])for(const x of[-13.65,-5.9,5.9,13.65])caps.push([x,z,13.9,15.15,15.85]);
    for(const z of[-57.1,-38.9])for(const x of[-5.75,5.75])caps.push([x,z,16.05,17.5,18.2]);
    for(const[x,z,a,b,c]of caps){
      span(p,m.sage,x-.27,x+.27,Y(a),Y(c-.45),z-.27,z+.27);
      put(p,flare,m.sage,x,Y(c-.29),z,1.18,.34,1.18);box(p,m.sage,x,Y(c-.06),z,1.26,.13,1.26);
    }
    const line=(y,list)=>{for(let i=0;i<list.length-1;i++)rail(p,v(list[i][0],Y(y),list[i][1]),v(list[i+1][0],Y(y),list[i+1][1]));};
    for(const s of[-1,1]){
      line(13.95,[[s*6.3,-58.7],[s*13.25,-58.7]]);line(13.95,[[s*6.3,-37.3],[s*13.25,-37.3]]);line(13.95,[[s*13.95,-58.05],[s*13.95,-37.95]]);
      line(16.1,[[s*5.6,-56.7],[s*5.6,-39.3]]);
    }
    for(const z of[-57.3,-38.7])line(16.1,[[-5.35,z],[5.35,z]]);

    // Clock tower: louvred base, stepped plinth, chamber with chamfered green corners, four dials.
    const tz=S.tower,h=2,ch=.42,oct=k=>{const a=h*k,b=a-ch;return[[b,-a],[a,-b],[a,b],[b,a],[-b,a],[-a,b],[-a,-b],[-b,-a]].map(([x,z])=>[x,z+tz]);};
    span(p,m.cream,-1.95,1.95,Y(16),Y(18.15),tz-1.95,tz+1.95);
    mould(p,m.sage,[[0,18.05],[.32,18.18],[.32,18.4],[.2,18.5],[.2,18.85],[0,19.02]].map(([o,y])=>[o,Y(y)]),flip(oct(1)),{closed:true});
    plan(p,m.white,oct(1),Y(18),Y(22.4));
    for(const[sx,sz]of[[1,1],[1,-1],[-1,1],[-1,-1]])
      plan(p,m.sage,[[1.42,2.05],[2.05,1.42],[2.05,1.2],[1.2,1.2],[1.2,2.05]].map(([x,z])=>[x*sx,z*sz+tz]),Y(18.95),Y(22.4));
    for(let i=0;i<4;i++){
      const a=i*PI/2,sn=Math.sin(a),cs=Math.cos(a),at=(u,d)=>[u*cs+d*sn,tz-u*sn+d*cs];
      for(const u of[-1.15,0,1.15]){const[x,z]=at(u,1.97);box(p,m.greySteel,x,Y(17.05),z,.82,1.55,.06,a);}
      if(far){
        for(const[r,d,mat]of[[1.55,2.05,m.sage],[1,2.09,m.dial]]){const c=new T.Mesh(new T.CircleGeometry(r,20),mat),[x,z]=at(0,d);c.position.set(x,Y(20.85),z);c.rotation.y=a;p.add(c);}
        for(const[r,l,w]of[[.32,.62,.1],[-.3,.8,.08]]){const[x,z]=at(r*.3,2.11);box(p,m.frame,x,Y(20.85)+l*.3*Math.sign(r),z,w,l,.02,a);}
      }
    }
    if(far){
      box(p,m.sage,0,Y(22.75),tz,4.5,.7,4.5);put(p,flare,m.sage,0,Y(23.45),tz,5.9,.7,5.9);
      put(p,new T.SphereGeometry(1,12,5,0,TAU,0,PI/2),m.white,0,Y(23.8),tz,2.35,2.1,2.35);
      post(p,m.greySteel,0,tz,Y(25.8),Y(29.1),.05,rod);
    }

    // Wings: tall round columns, an open gallery on the upper floor and hipped ribbed roofs.
    for(const s of[-1,1]){
      const x0=17.9,x1=63,z0=-56.7,z1=-39.3,U=x=>s*x,xs=[U(x0),U(x1)].sort((a,b)=>a-b);
      if(s>0)span(p,m.white,U(14.25),U(x1),Y(6.15),Y(7),z0,z1);
      else{
        // An escalator climbs through the east end (10 December 2026).
        const{x0:a,x1:b,z0:c,z1:d}=S.well;
        span(p,m.white,U(14.25),U(a),Y(6.15),Y(7),z0,z1);span(p,m.white,U(b),U(x1),Y(6.15),Y(7),z0,z1);span(p,m.white,U(a),U(b),Y(6.15),Y(7),z0,c);span(p,m.white,U(a),U(b),Y(6.15),Y(7),d,z1);
      }
      span(p,m.white,U(x0),U(x1),Y(9.9),Y(10.1),z0+.2,z1-.2);
      // The low piece that ties the wing to the pavilion.
      span(p,m.darkFascia,U(14.25),U(x0),Y(9.55),Y(10.65),z0+.25,z1-.25);
      const eave=[[0,10],[.12,10],[.12,10.3],[.4,10.42],[.4,10.72],[.72,10.86],[.72,11.06],[1.02,11.22],[1.08,11.38],[.7,11.38]].map(([o,y])=>[o,Y(y)]);
      mould(p,m.darkFascia,eave,rect(xs[0],xs[1],z0,z1).reverse(),{closed:true});
      span(p,m.white,xs[0],xs[1],Y(10),Y(11.1),z0,z0+.5);span(p,m.white,xs[0],xs[1],Y(10),Y(11.1),z1-.5,z1);
      const o=1.02,e=Y(11.36),r=Y(13.4),hz=(z0+z1)/2,dz=(z1-z0)/2+o,xa=U(x0-o),xb=U(x1+o),ra=U(x0-o+dz),rb=U(x1+o-dz);
      face(p,m.roof,[v(xa,e,z0-o),v(xb,e,z0-o),v(rb,r,hz),v(ra,r,hz)],v(0,4,-1));
      face(p,m.roof,[v(xa,e,z1+o),v(xb,e,z1+o),v(rb,r,hz),v(ra,r,hz)],v(0,4,1));
      face(p,m.roof,[v(xb,e,z0-o),v(xb,e,z1+o),v(rb,r,hz)],v(s,4,0));face(p,m.roof,[v(xa,e,z0-o),v(xa,e,z1+o),v(ra,r,hz)],v(-s,4,0));
      for(const[a,b]of[[v(xa,e,z0-o),v(ra,r,hz)],[v(xa,e,z1+o),v(ra,r,hz)],[v(xb,e,z0-o),v(rb,r,hz)],[v(xb,e,z1+o),v(rb,r,hz)],[v(ra,r,hz),v(rb,r,hz)]])beam(p,m.white,a.setY(a.y+.05),b.setY(b.y+.05),.26,.1);
      for(let i=0;i<=7;i++){
        const x=U(x0+1.1+(x1-x0-2.2)*i/7);
        // The way out to the bridge is wider: no column on its axis, its neighbours moved apart.
        for(const z of[z0-.05,z1+.05]){
          if(z>-48&&i===5)continue;
          column(p,z>-48&&(i===4||i===6)?U(S.px+(i-5)*5.8):x,z,F,Y(10),{r:.36,foot:0,ring:Y(9.02),drum:true});
        }
        if(!far)for(const z of[z0+4.2,z1-4.2])column(p,x,z,F,Y(6.2),{r:.4,foot:0});
      }
      for(const z of[z0+.12,z1-.12]){
        // The gallery is open to the bridge on the harbour side.
        if(z>-48){rail(p,v(U(14.6),Y(7),z),v(U(42),Y(7),z));rail(p,v(U(56.1),Y(7),z),v(U(x1-.2),Y(7),z));}
        else rail(p,v(U(14.6),Y(7),z),v(U(x1-.2),Y(7),z));
      }
      rail(p,v(U(x1-.12),Y(7),z0+.2),v(U(x1-.12),Y(7),z1-.2));
      // Shops behind the galleries: glass and timber, no names. The middle of the west wing is an open hall.
      for(const[a,b]of[[18.6,36.5],[60.5,62.4]]){
        if(b-a<3){if(s>0)span(p,m.white,U(a),U(b),Y(7),Y(9.9),-51,-45);continue;}
        span(p,m.glassWarm,U(a),U(b),Y(7),Y(9.6),-52.9,-43.1);span(p,m.white,U(a-.1),U(b+.1),Y(9.35),Y(9.9),-53,-43);
        // Under the wings the ground floor is an open colonnade round one plain white block (2015, 2023).
        span(p,m.white,U(21),U(31.5),F,Y(6.2),-51.2,-45);
      }
    }
    // Glass canopy along the street front, stepping in over the middle.
    {
      const y0=Y(7.72),y1=Y(6.5),w=16.5,zw=-59.1,ze=-62.35,q=(x,y,z)=>v(x,y,z);
      const parts=[[-w,-5.2,zw,ze],[-5.2,5.2,-57.7,ze+.75],[5.2,w,zw,ze]];
      for(const[a,b,zi,zo]of parts){
        const la=a===-w?1.9:0,rb=b===w?1.9:0;
        face(p,m.canopy,[q(a+la,y0,zi),q(b-rb,y0,zi),q(b,y1,zo),q(a,y1,zo)],v(0,2,-1));
        if(la)face(p,m.canopy,[q(a+la,y0,zi),q(a,y1,zo),q(a,y1,zi)],v(-1,1,0));
        if(rb)face(p,m.canopy,[q(b-rb,y0,zi),q(b,y1,zo),q(b,y1,zi)],v(1,1,0));
        beam(p,m.frame,q(a,y1-.03,zo),q(b,y1-.03,zo),.12,.2);
        const n=Math.round((b-a)/(far?3.6:1.85));
        for(let i=0;i<=n;i++){const t=i/n,x=a+la+(b-rb-a-la)*t,x2=a+(b-a)*t;beam(p,i%2?m.greySteel:m.frame,q(x,y0+.02,zi),q(x2,y1+.02,zo),.07,.1);}
      }
      if(!far)for(const x of[-5.2,5.2])face(p,m.canopy,[q(x,y0,-57.7),q(x,y0,zw),q(x,y1,ze),q(x,y1,ze+.75)],v(-x,0,0));
    }
  }

  // ---- 3. Ferry at the east berth of Pier 7: outline and heights shared by both versions
  const[bx,bz]=S.boat,HB=[[0,4.28],[4,4.28],[7.9,4.19],[10.9,3.98],[12.95,3.65],[14.55,2.98],[16.01,2.03],[17.09,1.0],[17.8,.03]];
  const half=z=>{z=Math.abs(z);for(let i=1;i<HB.length;i++)if(z<=HB[i][0]){const[a,b]=[HB[i-1],HB[i]],t=(z-a[0])/(b[0]-a[0]);return a[1]+(b[1]-a[1])*t;}return .03;};
  const sheer=z=>.78*(Math.abs(z)/17.8)**2.3;
  // A band of the ship's side from y0 to y1, set in by `inset`, between two stations.
  function strake(mat,y0,y1,inset,z0,z1,step=1.2){
    const n=Math.max(1,Math.ceil((z1-z0)/step));
    for(const s of[-1,1])for(let i=0;i<n;i++){
      const a=z0+(z1-z0)*i/n,b=z0+(z1-z0)*(i+1)/n,q=(z,y)=>v(bx+s*Math.max(.02,half(z)-inset),y+sheer(z),bz+z);
      face(boat,mat,[q(a,y0),q(b,y0),q(b,y1),q(a,y1)],v(s,0,0));
    }
  }
  function deckPlate(mat,y,inset,z1,step=1.2,face1=1){
    const n=Math.ceil(2*z1/step);
    for(let i=0;i<n;i++){const a=-z1+2*z1*i/n,b=-z1+2*z1*(i+1)/n,w=z=>Math.max(.02,half(z)-inset),q=(s,z)=>v(bx+s*w(z),y+sheer(z),bz+z);
      face(boat,mat,[q(-1,a),q(1,a),q(1,b),q(-1,b)],v(0,face1,0));}
  }
  if(far){
    strake(m.hull,-.3,2.3,0,-17.8,17.8,2.6);strake(m.boatDark,2.3,3.4,.5,-15,15,4);strake(m.hull,3.35,3.8,.02,-16.6,16.6,2.6);
    strake(m.boatWhite,3.8,5.9,.05,-16.4,16.4,2.6);strake(m.boatDark,4.7,5.45,.03,-15,-5.6,3);strake(m.boatDark,4.7,5.45,.03,5.6,15,3);strake(m.boatDark,4.6,5.45,.03,-4.4,4.4,3);
    deckPlate(m.boatWhite,5.95,-.1,16.4,2.6);
    post(boat,m.boatWhite,bx,bz,6,7.3,.72);post(boat,m.boatDark,bx,bz,7.3,7.75,.74);
    for(const s of[-1,1]){for(const u of[-1,1])box(boat,m.red,bx+u*2.2,6.3,bz+s*5,1.1,.4,4.6);post(boat,m.boatWhite,bx,bz+s*12.6,5.9,10.6,.06,rod);}
  }

  // ---- 4. Ground: quay, brick promenade, sloping garden and the higher street side
  {
    const p=land,d=S.deck,g0=-28.1,g1=-33.6;
    span(p,m.concrete,-70.6,71.6,-1.2,d-.02,-22.4,-20.7);
    span(p,m.brick,-70.6,71.6,d-.4,d,-34,-21.6);
    if(onMap){span(p,m.concrete,-71.4,-70.6,-1.2,d-.02,-38.5,-20.7);span(p,m.concrete,71.6,72.4,-1.2,d-.02,-38.5,-20.7);}
    for(const[a,b]of[[-70.6,-64.6],[64.6,71.6]])span(p,m.brick,a,b,d-.4,d,-38.5,-34);
    for(const x of[-64.7,64.7])span(p,m.concrete,x-.1,x+.1,onMap?-1.2:d,F+.02,onMap?-63.4:-38.6,g1);
    // The street side, with a retaining wall towards the garden.
    span(p,m.terrace,-64.6,64.6,d-.5,F,-59.6,g1);
    span(p,m.concrete,-64.6,64.6,F-.02,F+.14,g1-.22,g1+.04);
    span(p,m.brick,-64.6,64.6,d-.5,F-.03,-63.4,-59.6);
    span(p,m.asphalt,-64.6,64.6,d-.5,F-.17,-64,-63.4);
    if(onMap){
      // The map is flat and lies at the level of the promenade: Man Kwong Street and the plazas at both ends slope down
      // to it, so that no wall stands towards the street.
      // The east corner is drawn in, clear of the plaza of the observation wheel.
      const top=F-.17,low=d+.02,z0=-64,z1=-73;
      face(p,m.road,[v(-64.6,top,z0),v(64.6,top,z0),v(64.6,low,z1),v(-56,low,z1)],UP);
      for(const[x,x1,xe]of[[-64.6,-67.6,-56],[64.6,72.4,64.6]]){
        const s=Math.sign(x),wide=s*72.4;
        face(p,m.road,[v(x,top,z0),v(xe,low,z1),v(x1,low,z0)],UP);
        face(p,m.brick,[v(x,F-.03,-63.4),v(x1,low,-63.4),v(wide,low,-38.5),v(x,F-.03,-38.5)],UP);face(p,m.brick,[v(x,top,z0),v(x1,low,z0),v(x1,low,-63.4),v(x,F-.03,-63.4)],UP);
        face(p,m.concrete,[v(x,F-.03,-38.5),v(wide,low,-38.5),v(x,low,-38.5)],v(0,0,1));
      }
    }
    // Garden between the two levels, cut by the steps under the bridges and two narrow flights at the pavilion.
    const gaps=[[-55.6,-42.5],[-11,-8.4],[8.4,11],[42.5,55.6]],edges=[-64.6,...gaps.flat(),64.6];
    for(let i=0;i<edges.length;i+=2)if(edges[i+1]-edges[i]>1){
      const[a,b]=[edges[i],edges[i+1]];
      alongX(p,m.soil,[[g1,d],[g1,F-.55],[g0-.3,d+.38],[g0-.3,d]],a+.02,b-.02);
      span(p,m.granite,a,b,d,d+.46,g0-.3,g0);
      for(const x of[a,b])alongX(p,m.granite,[[g1,d],[g1,F-.2],[g0,d+.6],[g0,d]],x-.14,x+.14);
      if(far){alongX(p,m.leaf,[[g1,F-.6],[g1+.2,F+.35],[-31,F-.2],[g0-.5,d+1],[g0-.4,d+.3]],a+.4,b-.4);}
    }
    if(far){
      // Rows of dark junipers and the royal palms in front of the wings.
      const cone=new T.ConeGeometry(1,1,5,1,true),crown=new T.ConeGeometry(1,1,8,1,true);
      for(let x=-63;x<63.5;x+=2.1){
        if(gaps.some(([a,b])=>x>a-.7&&x<b+.7))continue;
        const h=2+.9*Math.abs(Math.sin(x*3.7));put(p,cone,m.leafDark,x,d+.9+h/2,-30.6+.5*Math.sin(x*5),.62,h,.62,x);
      }
      // Spreading trees on the street side of the east wing.
      for(const[x,r]of[[-22.5,4.4],[-32,4.8],[-42,4.2]]){post(p,m.bark,x,-61.8,F,F+5,.2,rod);put(p,new T.IcosahedronGeometry(1,1),m.leaf,x,F+6.6,-61.6,r,1.7,r*.82);}
      for(const s of[-1,1])for(const x of[16.6,21.2,27.9,31.7,37.4,60.4]){post(p,m.bark,s*x,-34.8,F,F+8.2,.17,rod);put(p,crown,m.leaf,s*x,F+9,-34.8,2.3,1.5,2.3,x);}
    }
    for(const[a,b]of gaps){
      const n=14,wide=b-a>5,run=wide?.4:.36,h=(F-d)/n,top=wide?-35.2:g1;
      if(far)alongX(p,m.granite,[[top-n*0,F],[top+n*run,d],[top,d]],a,b);
      else for(let i=0;i<n;i++)span(p,m.granite,a,b,d-.1,F-h*i,top+run*i,top+run*(i+1));
      if(wide)span(p,m.brick,a,b,d-.1,F+.004,-37,top);
    }
    // Railing on the terrace, seat-high granite blocks along the quay.
    for(const[a,b]of[[-64.4,-55.7],[-42.4,-11.1],[-8.3,8.3],[11.1,42.4],[55.7,64.4]])rail(p,v(a,F+.12,g1-.1),v(b,F+.12,g1-.1),{h:1});
    const quay=[[-70.5,-63.2],[-34.9,34.9],[63.2,71.4]];
    if(far)for(const[a,b]of quay)alongX(p,m.granite,[[-21.7,d],[-21.55,d+.55],[-20.8,d+.55],[-20.7,d-.3]],a,b);
    S.quay=quay;S.garden={g0,g1,edges};
  }

  // ---- 5. Close work
  const kit={T,root,hk,far,atlas,onMap,S,Y,F,m,std,v,UP,PI,TAU,pier7,pier8,hall,boat,land,sea,night,feet,
    cube,cyl,rod,bar,flare,plinth,put,span,box,post,beam,face,solid,alongX,alongZ,plan,mould,rect,rail,column,flight,strake,deckPlate,half,sheer,bx,bz};
  const close=far?null:window.centralFerryClose(kit);

  for(const{p,g,mat,list}of batches.values()){
    const o=new T.InstancedMesh(g,mat,list.length);
    list.forEach((q,i)=>o.setMatrixAt(i,q));
    o.computeBoundingBox();o.computeBoundingSphere();p.add(o);
  }
  for(const{p,mat,pos,idx}of flats.values()){
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();
    p.add(new T.Mesh(g,mat));
  }
  hk.finish();
  close?.settle();
  root.userData.mapDatum=-S.deck;

  const day=[1,1,1],warm=[1.03,.99,.94];
  root.userData.detailViews={
    harbour:{target:[2,10.5,8],theta:-.30,phi:1.28,span:80,frameWidth:130,lightScale:day,
      mobile:{theta:-.26,phi:1.2,span:128,frameWidth:134}},
    clock:{target:[0,16.2,-46],theta:.42,phi:1.36,distance:38,fieldOfView:50,lightScale:warm,
      mobile:{theta:.38,phi:1.32,distance:48,fieldOfView:54}},
    street:{target:[1,14.2,-52],theta:2.62,phi:1.47,distance:50,fieldOfView:48,lightScale:warm,
      mobile:{theta:2.7,phi:1.44,distance:62,fieldOfView:56}},
    pier7:{target:[33,6.6,18.5],theta:-1.12,phi:1.40,distance:46,fieldOfView:50,lightScale:day,
      mobile:{theta:-1.05,phi:1.36,distance:58,fieldOfView:58}},
    concourse:{target:[49.05,10.1,-42],theta:3.14,phi:1.50,distance:13,fieldOfView:66,lightScale:warm,
      mobile:{distance:13.5,fieldOfView:78}},
    pier8:{target:[-55,8,20],theta:-.98,phi:1.40,distance:54,fieldOfView:50,lightScale:day,
      mobile:{theta:-.92,phi:1.36,distance:82,fieldOfView:56}},
    roof:{target:[0,9,2],theta:-.46,phi:.74,span:124,frameWidth:142,lightScale:day,
      mobile:{theta:-.38,phi:.66,span:160,frameWidth:156}},
    night:{target:[-2,13,-34],theta:-.42,phi:1.36,distance:62,fieldOfView:52,lightScale:[.20,.23,.34],exposure:1.14,
      mobile:{theta:-.36,phi:1.32,distance:78,fieldOfView:58}}
  };
  root.userData.setPreviewView=view=>{
    const dark=view==="night";
    night.visible=!onMap&&dark;sea.visible=!onMap;
    hk.strength.value=dark?.16:1;
    m.dial.emissiveIntensity=dark?.42:0;m.lamp.emissiveIntensity=dark?1.9:.25;
    close?.setView(view,dark);
  };
  if(close?.tick)root.userData.tick=close.tick;
  root.userData.setPreviewView(atlas?"mapExterior":"harbour");
  // The harbour appears with the first chosen view; until then the bounds are those of the piers.
  sea.visible=false;
  return root;
};
