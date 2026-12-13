// Timber halls, courtyards and pavilion roofs built in their own local frames.
window.buildNanLianArchitecture=(k,site)=>{
  const {T,map,root,architecture,context,grounds,plan,m,material,v,unit,box,column,beam,skin,mesh,inst,faceted,pole,
    local,group,sign,pi,tau,mix,random,spotlight}=k;
  const {height}=site,seeded=random(571);
  const theta=-.50;
  const tileBar=new T.CylinderGeometry(1,1,1,map?4:7,1,true);
  function shapedRing(p,paint,points,Y,depth){
    const shape=points.map(q=>[q.x,q.z]);
    mesh(p,paint,k.polygonGeometry(shape,Y),true);
    for(let i=0;i<points.length;i++){
      const a=points[i],b=points[(i+1)%points.length];
      const n=v(b.z-a.z,0,a.x-b.x).normalize();
      skin(p,paint,[v(a.x,Y-depth,a.z),v(b.x,Y-depth,b.z),v(b.x,Y,b.z),v(a.x,Y,a.z)],null,n);
    }
  }
  function brackets(p,x,y,z,yaw,scale,gold=false){
    const q=local("",p,x,y,z,yaw),warm=gold?m.gold:m.timber,rim=gold?m.brightGold:m.timberLite,dark=gold?m.darkGold:m.timberDark;
    box(q,dark,0,.058*scale,0,.33*scale,.14*scale,.34*scale);
    box(q,warm,0,.15*scale,.084*scale,.71*scale,.105*scale,.30*scale);
    box(q,warm,0,.24*scale,.25*scale,.29*scale,.115*scale,.85*scale);
    box(q,rim,0,.325*scale,.44*scale,.66*scale,.124*scale,.26*scale);
    for(const s of [-1,1]){
      box(q,dark,s*.24*scale,.236*scale,.078*scale,.19*scale,.145*scale,.23*scale);
      box(q,warm,s*.28*scale,.392*scale,.43*scale,.18*scale,.107*scale,.25*scale);
    }
  }
  function curvedTile(p,point,breadth,ribPaint,rimPaint,withRafters){
    const tiles=Math.ceil(breadth/(map?.75:.184));
    const segments=map?3:8;
    for(let i=0;i<=tiles;i++){
      const u=i/tiles;
      const radius=map?.042:.041;
      for(let j=1;j<=segments;j++){
        const a=point(u,(j-1)/segments),b=point(u,j/segments);
        beam(p,i%6===0?ribPaint:rimPaint,a.add(v(0,.04,0)),b.add(v(0,.04,0)),radius,radius,tileBar);
      }
      if(!map){
        const a=point(u,0),b=point(u,.088);
        beam(p,rimPaint,a.clone().add(v(0,.04,0)),b.clone().add(v(0,.04,0)),.057,.057,pole);
        if(withRafters&&i%2===0)beam(p,m.timberDark,a.add(v(0,-.086,0)),b.add(v(0,-.087,0)),.056,.069);
      }
    }
  }
  function tiledSurface(p,point,mat,rowCount=14){
    const along=map?6:rowCount,up=map?6:13;
    for(let a=0;a<along;a++)for(let b=0;b<up;b++){
      const u=a/along,U=(a+1)/along,t=b/up,V=(b+1)/up;
      const ps=[point(u,t),point(U,t),point(U,V),point(u,V)];
      skin(p,mat,ps,[[u*4,t*3.2],[U*4,t*3.2],[U*4,V*3.2],[u*4,V*3.2]],unit);
    }
  }
  function roofBox(p,w,d,y,rise,{paint=m.tile,gloss=false,gabled=true,hip=.39}={}){
    const ridge=w*hip,corners=[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]];
    const heads=[[-ridge,0],[ridge,0],[ridge,0],[-ridge,0]];
    for(let i=0;i<4;i++){
      const j=(i+1)%4,[x,z]=corners[i],[X,Z]=corners[j],[a]=heads[i],[b]=heads[j];
      const wing=i%2===0||!gabled?0:.34;
      const point=(u,t)=>{
        const edge=(Math.abs(2*u-1)**3)*Math.min(.54,d*.083);
        const cusp=(.70*t*t+.30*t);
        const gable=wing*Math.sin(t*pi)*(.5-Math.abs(u-.5))*.75;
        const innerX=i%2===0?mix(a,b,u):a+Math.sign(a)*gable;
        return v(mix(mix(x,X,u),innerX,t),y+rise*cusp+edge*(1-t)**4,mix(mix(z,Z,u),0,t));
      };
      tiledSurface(p,point,paint);
      if(i%2===0||!map)curvedTile(p,point,i%2===0?w:d,paint===m.thatch?m.thatch:m.tileCap,paint===m.thatch?m.thatch:m.tile,!map);
      for(let j=1;j<=(map?5:19);j++){
        const n=map?5:19,u=j/n,h=(j-1)/n;
        const q=point(u,0),r=point(h,0);
        beam(p,gloss?m.brightGold:m.tileDeep,r.clone().add(v(0,-.029,0)),q.clone().add(v(0,-.029,0)),.098,.090);
        beam(p,gloss?m.gold:m.timber,r.clone().add(v(0,-.123,0)),q.clone().add(v(0,-.123,0)),.10,.09);
      }
      for(let j=1;j<=12;j++){
        const a=point(0,(j-1)/12).add(v(0,.112,0)),b=point(0,j/12).add(v(0,.112,0));
        beam(p,m.tileDeep,a,b,.11,.109,pole);
      }
    }
    const Ridge=(x,t)=>v(x,y+rise+.13+.206*t**2,0);
    for(let i=1;i<=18;i++){
      const a=(i-1)/18,b=i/18;
      beam(p,m.tileDeep,Ridge(mix(-ridge,ridge,a),2*a-1),Ridge(mix(-ridge,ridge,b),2*b-1),.13,.123,pole);
    }
    for(const s of [-1,1]){
      inst(p,gloss?m.gold:m.tileDeep,faceted,v(s*(ridge+.07),y+rise+.32,0),v(.12,.32,.12),.57*s);
    }
  }
  function rail(p,x0,x1,z,y,{paint=m.timber,spacing=.76,h=.9}={}){
    const n=Math.ceil((x1-x0)/spacing);
    for(const a of [.12,h*.54,h]){
      box(p,paint,(x0+x1)*.5,y+a,z,x1-x0,a===h?.084:.060,.085);
    }
    for(let j=0;j<=n;j++){
      const x=mix(x0,x1,j/n);
      box(p,paint,x,y+h*.48,z,.077,h,.079);
      if(!map&&j<n){
        const g=(x1-x0)/n;
        for(const j of [.31,.67])box(p,paint,x+g*j,y+.344,z,.044,.36,.042);
      }
    }
  }
  function facade(p,w,dep,eave,bays,{open=false,entry=false,frontRail=false,paint=m.timber,signText=null}={}){
    const size=w/bays,hw=w*.5,hd=dep*.5,y=eave-.45;
    for(const z of [-hd,hd]){
      for(let i=0;i<=bays;i++){
        const x=-hw+i*size;
        column(p,m.stoneDark,x,.102,z,.18,.205);
        column(p,paint,x,(y+.16)*.5,z,.123,y-.07);
        if(!map)brackets(p,x,y-.26,z,z<0?pi:0,.92);
        if(i===bays)continue;
        const X=x+size*.5;
        if(open)continue;
        const wallZ=z-signum(z)*.11;
        const doorway=z>0&&entry&&Math.abs(X)<size*.62;
        const glassZ=wallZ+signum(z)*.03;
        const h=doorway?2.21:1.60,base=doorway?0.0:.57;
        if(!doorway)box(p,paint,X,.285,wallZ,size-.245,.57,.073);
        if(!doorway)box(p,m.glass,X,base+h*.52,wallZ,size-.286,h*.86,.056);
        else {
          box(p,m.darkGold,X-size*.28,1.21,wallZ,size*.20,2.32,.088);
          box(p,m.darkGold,X+size*.28,1.21,wallZ,size*.20,2.32,.088);
        }
        if(!map&&!doorway)for(let j=0;j<6;j++){
          box(p,m.timberDark,X+size*(j-2.5)*.114,base+h*.52,glassZ,.040,h*.88,.048);
        }
        if(!doorway)for(const t of [.11,.34,.66,.91]){
          box(p,paint,X,base+h*t,glassZ,size-.232,.049,.057);
        }
        box(p,paint,X,eave-.72,wallZ,size-.225,.21,.13);
      }
      box(p,paint,0,y-.10,z,w+.28,.20,.235);
      box(p,m.timberLite,0,y+.107,z,w+.17,.08,.24);
    }
    for(const s of [-1,1]){
      for(let i=1;i<=2;i++)column(p,paint,s*hw,y/2,-hd+i*dep/3,.119,y);
      if(!open)box(p,paint,s*(hw-.15),(y-.24)*.5,0,.14,y-.24,dep-.24);
      box(p,paint,s*hw,y-.11,0,.24,.20,dep+.19);
    }
    if(frontRail)rail(p,-hw+.08,hw-.08,hd+.47,.16,{paint,spacing:1.44,h:1.01});
    if(signText){
      box(p,m.timberDark,0,eave-.71,hd+.163,2.14,.49,.105);
      sign(p,signText,2.01,.39,0,eave-.71,hd+.221,{base:"#996c49",ink:"#e3c594"});
    }
  }
  function signum(v){return v<0?-1:1;}
  function hall(parent,name,x,y,z,w,d,eave,rise,options={}){
    const {turn=theta,paint=m.timber,roof=m.tile,steps=false,open=false,frontRail=false,signText=null,bays=5,base=true,hip=.39}=options;
    const p=local(name,parent,x,y,z,turn),g=group(name+"_timber",p);
    if(base){
      box(p,m.granite,0,-.36,0,w+.76,.74,d+.90);
      box(p,m.pale,0,-.027,0,w+1.08,.15,d+1.22);
    }
    facade(g,w,d,eave,bays,{open,entry:steps,frontRail,paint,signText});
    const over=options.overhang??1.00;
    roofBox(group(name+"_roof",p),w+over*2,d+over*2,eave,rise,{paint:roof,gabled:true,hip});
    if(steps)for(let i=0;i<4;i++)box(p,m.granite,0,-.05-i*.15,d*.5+.74+i*.31,Math.min(w*.42,4.7),.18,.37);
    return p;
  }
  function circle(n,r,y,twist=0){
    return Array.from({length:n},(_,i)=>v(r*Math.cos(twist+tau*i/n),y,r*Math.sin(twist+tau*i/n)));
  }
  function octWall(p,r0,y0,y1,rim,basement=false){
    const corners=circle(8,r0,0,pi/8);
    for(let i=0;i<8;i++){
      const a=corners[i],b=corners[(i+1)%8],mid=a.clone().lerp(b,.5),W=a.distanceTo(b),angle=Math.atan2(b.x-a.x,b.z-a.z);
      const roofEndA=v(a.x,y1,a.z),roofEndB=v(b.x,y1,b.z);
      beam(p,rim,roofEndA,roofEndB,.18,.20);
      beam(p,m.gold,v(a.x,y0+.16,a.z),v(b.x,y0+.16,b.z),.142,.15);
      column(p,m.brightGold,a.x,(y0+y1)*.5,a.z,basement?.126:.098,y1-y0);
      const panel=local("",p,mid.x,y0,mid.z,angle+pi/2);
      box(panel,m.darkGold,0,(y1-y0)*.49,.021,W-.25,y1-y0-.095,.072);
      for(let k=0;k<2;k++){
        const x=(k-.5)*(W-.38)/2;
        box(panel,m.gold,x,(y1-y0)*.37,.069,(W-.48)*.48,(y1-y0)*.57,.050);
        box(panel,m.brightGold,x,(y1-y0)*.785,.068,(W-.53)*.47,(y1-y0)*.217,.050);
        if(!map){
          const pad=(W-.52)*.47;
          for(let j=0;j<6;j++)box(panel,m.darkGold,x+(j-2.5)*pad*.144,(y1-y0)*.761,.107,.040,(y1-y0)*.155,.031);
          for(const z of [-1,1])box(panel,m.brightGold,x+z*pad*.52,(y1-y0)*.43,.110,.040,(y1-y0)*.72,.046);
          box(panel,m.brightGold,x+pad*.25,(y1-y0)*.42,.115,.045,.11,.041);
        }
      }
      if(!map){
        brackets(p,mid.x,y1-.18,mid.z,angle-pi/2,.82,true);
        brackets(p,a.x*.96,y1-.11,a.z*.96,-Math.atan2(a.z,a.x)+pi/2,.83,true);
      }
    }
  }
  function octRoof(p,R,r,y,h){
    const A=circle(8,R,0,pi/8),B=circle(8,r,0,pi/8);
    for(let i=0;i<8;i++){
      const a=A[i],b=A[(i+1)%8],c=B[i],d=B[(i+1)%8];
      const pnt=(u,t)=>{
        const q=a.clone().lerp(b,u).lerp(c.clone().lerp(d,u),t);
        q.y=y+h*(.27*t+.73*t*t)+.54*Math.abs(2*u-1)**3*(1-t)**3;
        return q;
      };
      tiledSurface(p,pnt,m.tileDeep);curvedTile(p,pnt,a.distanceTo(b),m.tileDeep,m.tileCap,true);
      const count=map?8:21;
      for(let j=1;j<=count;j++){
        const C=pnt((j-1)/count,0),D=pnt(j/count,0);
        beam(p,m.brightGold,C,D,.090,.105);
        beam(p,m.gold,C.clone().add(v(0,-.147,0)),D.clone().add(v(0,-.147,0)),.119,.174);
      }
      for(let j=1;j<=15;j++){
        const c=pnt(0,(j-1)/15).add(v(0,.081,0)),d=pnt(0,j/15).add(v(0,.081,0));
        beam(p,m.gold,c,d,.086,.101,pole);
      }
      const end=pnt(0,0);
      beam(p,m.brightGold,end.clone().multiply(v(1,.999,1)),v(end.x*1.045,end.y+.35,end.z*1.045),.105,.122,pole);
      inst(p,m.gold,faceted,end.clone().multiply(v(1.027,1,1.027)).add(v(0,.243,0)),v(.108,.177,.11),i*pi/4);
    }
  }
  const landmark=local("nan_lian_pavilion_of_absolute_perfection",architecture,-6.59,.72,22.32,-.49);
  shapedRing(landmark,m.stoneDark,circle(8,3.95,0,pi/8),.45,.45);
  shapedRing(landmark,m.granite,circle(8,3.67,0,pi/8),.61,.16);
  shapedRing(landmark,m.darkGold,circle(8,3.40,0,pi/8),.79,.20);
  octWall(landmark,2.85,.78,3.41,m.gold,true);
  octRoof(group("nan_lian_pavilion_waist_eaves",landmark),5.51,2.66,3.61,1.18);
  shapedRing(landmark,m.darkGold,circle(8,3.23,0,pi/8),4.78,.31);
  shapedRing(landmark,m.brightGold,circle(8,3.14,0,pi/8),4.94,.12);
  octWall(landmark,2.52,4.94,7.51,m.brightGold);
  for(let i=0;i<8;i++){
    const a=pi/8+i*tau/8,b=a+tau/8;
    const pos=(t,y)=>v(2.90*Math.cos(t),y,2.90*Math.sin(t));
    for(const y of [5.02,5.29,5.52])beam(landmark,m.gold,pos(a,y),pos(b,y),.062,.073);
    for(let q=0;q<7;q++){
      const A=pos(a,0).lerp(pos(b,0),q/7);
      box(landmark,m.brightGold,A.x,5.24,A.z,.058,.47,.062);
    }
  }
  octRoof(group("nan_lian_pavilion_upper_eaves",landmark),5.2,.32,7.71,1.59);
  const cap=group("nan_lian_gilded_finial",landmark);
  const shape=[[.23,9.13],[.51,9.18],[.51,9.27],[.35,9.38],[.26,9.52],[.34,9.62],[.30,9.74],
    [.44,9.81],[.47,9.92],[.37,10.00],[.29,10.17],[.35,10.28],[.26,10.41],[.095,10.57],[0,10.70]];
  mesh(cap,m.brightGold,new T.LatheGeometry(shape.map(([x,y])=>new T.Vector2(x,y)),map?10:32));
  for(let i=0;i<8;i++){
    const a=(i+.5)*tau/8,z=Math.sin(a),x=Math.cos(a);
    inst(cap,m.gold,faceted,v(x*.43,9.93,z*.43),v(.12,.16,.10),-a);
    inst(cap,m.brightGold,faceted,v(x*.27,10.36,z*.27),v(.067,.12,.073),-a);
  }
  for(const s of [-1,1]){
    box(landmark,m.darkGold,0,7.02,s*2.447,1.38,.43,.067);
    sign(landmark,"圓滿閣",1.27,.33,0,7.02,s*2.486,{angle:s<0?pi:0,base:"#c98a3f",ink:"#644023"});
  }
  spotlight(-9,4.8,25.5,42,"#ffba6e",18);
  spotlight(-1.6,5.9,21.3,34,"#ffd386",15);
  spotlight(-8.90,1.37,19.62,19.8,"#ffb85d",12);

  function archedBridge(name,points,rise,wide,plinth,north){
    const [a,b]=points,dx=b[0]-a[0],dz=b[1]-a[1],L=Math.hypot(dx,dz);
    const frame=local(name,architecture,a[0],0,a[1],Math.atan2(dx,dz)),N=Math.ceil(L/(map?.80:.28));
    const end=Math.max(.71,Math.min(1.27,height(a[0],a[1])+.055));
    const deckY=t=>mix(end,.82,t)+rise*Math.sin(t*pi)**1.25;
    const side=wide*.46;
    for(let i=1;i<=N;i++){
      const f=(i-.5)/N,x=f*L,dy=deckY(f);
      const pitch=Math.atan2(deckY(i/N)-deckY((i-1)/N),L/N);
      const q=new T.Quaternion().setFromAxisAngle(v(1,0,0),-pitch);
      inst(frame,i%11===0?m.red:m.redTrim,k.cube,v(0,dy,x),v(wide,.125,L/N+.025),q);
      for(const s of [-1,1]){
        const z0=(i-1)*L/N,z1=i*L/N;
        for(const dy of [-.32,-.14,.37,.74,1.08]){
          const xo=s*(Math.abs(dy)<.35?side*.82:side);
          beam(frame,dy===1.08?m.redTrim:dy<0?m.redShade:m.red,v(xo,deckY((i-1)/N)+dy,z0),v(xo,deckY(i/N)+dy,z1),
            dy===-.32?.18:dy===1.08?.13:.075,dy<0?.17:.115);
        }
        if(i%3===0)box(frame,m.red,s*side,dy+.49,x,.105,1.03,.11);
      }
    }
    const major=Math.ceil(L/2.36);
    for(let i=0;i<=major;i++)for(const s of [-1,1]){
      const x=s*side,z=i*L/major,y=deckY(i/major),cap=i===0||i===major;
      box(frame,m.red,x,y+.29,z,.20,1.42,.21);
      box(frame,m.redShade,x,y+.88,z,.27,.14,.27);
      column(frame,m.copper,x,y+1.04,z,cap?.133:.105,.205);
      inst(frame,m.copper,faceted,v(x,y+1.20,z),v(cap?.181:.109,cap?.17:.092,cap?.181:.109),.5);
      if(cap&&!map){
        const c=north?m.copper:m.darkGold;
        inst(frame,c,faceted,v(x,y+1.34,z),v(.10,north?.19:.104,.102),0);
      }
    }
    for(const z of [0,L]){
      const y=deckY(z/L);
      box(frame,m.granite,0,(y+plinth)*.5,z,wide+.43,y-plinth,.58);
      box(frame,m.rockGrey,0,plinth+.05,z,wide+.64,.14,.73);
    }
    return frame;
  }
  archedBridge("nan_lian_zi_bridge",[[4.8,2.7],[-2.9,15.5]],1.73,2.76,-.32,true);
  archedBridge("nan_lian_wu_bridge",[[-14.1,35.6],[-10.22,27.5]],.80,2.44,-.30,false);

  // A generously glazed core sits behind the open veranda facing the Blue Pond.
  const tea=local("nan_lian_pine_teahouse",architecture,93.0,.30,32.6,-.51);
  hall(tea,"nan_lian_tea_main_hall",1,0,-6.08,23.95,7.25,3.75,2.17,{turn:0,bays:7,signText:"松茶榭",steps:false});
  hall(tea,"nan_lian_tea_east_wing",13.18,-.13,1.09,12.98,3.48,2.63,1.06,{turn:pi/2,bays:4});
  hall(tea,"nan_lian_tea_west_wing",-11.73,-.14,1.07,12.52,3.37,2.59,1.06,{turn:pi/2,bays:4,open:true});
  const veranda=hall(tea,"nan_lian_teahouse_pond_veranda",.42,-.07,8.22,29.5,3.5,2.54,1.14,{turn:0,bays:11,
    open:true,frontRail:true,base:false,overhang:.65});
  box(veranda,m.timberDark,0,-.18,0,30.71,.36,4.70);
  for(let j=0;j<12;j++)for(const z of [-1.55,1.58]){
    column(veranda,m.timberDark,(j-5.5)*2.49,-.62,z,.145,1.24);
  }
  box(tea,m.gravel,.52,-.04,1.49,18.74,.16,8.92);
  for(const [x,s,h,z] of [[-5.3,1,1.74,1.0],[-3.6,.87,2.61,1.48],[-2.1,.77,1.12,2.3],[2.6,1.19,1.58,1.89],[6.29,.89,2.1,-.03]]){
    inst(tea,m.rock,faceted,v(x,h*.38,z),v(s,h*.63,s*.76),x);
  }
  for(let i=0;i<9;i++){
    const x=(i-4)*3.15;
    box(veranda,m.deck,x,.041,1.47,2.76,.055,.75);
    box(veranda,m.timber,x,.56,.82,.95,.103,.57);
    for(const s of [-1,1]){
      box(veranda,m.timberDark,x+s*.41,.28,.82,.080,.55,.49);
    }
    if(!map)for(let j=0;j<3;j++)column(veranda,m.pale,x+(j-1)*.24,.647,.86,.060,.070);
  }

  const fragrance=local("nan_lian_fragrance_hall",architecture,22.4,1.01,79.8,theta);
  hall(fragrance,"nan_lian_fragrance_main_hall",0,.17,8.02,23.0,7.31,4.07,2.41,{turn:0,bays:5,signText:"香海軒"});
  hall(fragrance,"nan_lian_fragrance_entrance",0,.23,-7.29,20.6,3.8,3.14,1.52,{turn:pi,bays:7,open:true,steps:true,signText:"香海軒"});
  for(const s of [-1,1]){
    hall(fragrance,"nan_lian_fragrance_corridor",s*9.53,.08,.79,13.65,2.22,2.61,.93,{turn:s*pi/2,open:true,bays:6,overhang:.66});
    box(fragrance,m.granite,s*9.45,-.13,.5,3.33,.25,14.1);
  }
  box(fragrance,material("#8b9a54",.91,{map:m.gravel.map}),0,-.055,.78,14.3,.15,10.84);
  for(const [x,z,w,h,d] of [[-5,3.4,1.6,1.62,1.16],[4.6,-2.8,1.3,2.79,1.31],[3.1,3,1.9,.73,1.05]]){
    inst(fragrance,m.rockGrey,faceted,v(x,h*.43,z),v(w,h*.62,d),x);
  }
  if(!map)for(const [x,z] of [[-6,-3],[-1,3],[5.7,.3]]){
    const lamp=local("nan_lian_fragrance_stone_lantern",fragrance,x,.03,z);
    box(lamp,m.granite,0,.48,0,.24,.90,.24);
    box(lamp,m.granite,0,.98,0,.50,.15,.48);
    box(lamp,m.shadow,0,1.173,0,.35,.26,.35);
    box(lamp,m.granite,0,1.35,0,.55,.15,.55);
    box(lamp,m.granite,0,1.46,0,.33,.15,.33);
  }

  hall(architecture,"nan_lian_timber_architecture_gallery",-18.7,2.01,-40.5,24.28,10.72,4.02,2.44,
    {steps:true,signText:"中國木結構建築藝術館",bays:7});
  hall(architecture,"nan_lian_timber_gallery_side",-27.5,2.0,-47.75,13.16,7.45,3.41,1.50,{bays:4,turn:theta});
  hall(architecture,"nan_lian_rockery_hall",62.6,2.07,-9.7,27.72,6.18,3.25,1.74,{signText:"石館",steps:true,bays:8});
  hall(architecture,"nan_lian_tang_gallery",101.95,2.24,4.63,35.6,6.87,3.42,1.68,{turn:-.067,signText:"唐風小築",steps:true,bays:9});
  hall(architecture,"nan_lian_tang_gallery_annex",132.93,2.32,5.60,13,6.77,3.15,1.54,{turn:-.067,bays:4});
  hall(architecture,"nan_lian_waterside_rest",77.2,1.11,69.4,6.48,4.71,2.54,1.25,{turn:theta,open:true,bays:2,signText:"槐亭"});
  hall(architecture,"nan_lian_hui_lian_pavilion",36.45,2.46,13.62,4.05,3.54,2.41,1.21,{turn:-.43,open:true,bays:2});
  hall(architecture,"nan_lian_grass_pavilion",-24.03,3.36,52.13,4.01,4.00,2.34,1.18,{turn:-.38,roof:m.thatch,open:true,bays:2});

  const pavilionBridge=local("nan_lian_covered_pavilion_bridge",architecture,123.75,.16,54.93,-.055);
  box(pavilionBridge,m.stoneDark,0,-.40,0,3.22,.64,13.7);
  box(pavilionBridge,m.granite,0,-.045,0,3.40,.19,14.08);
  const over=hall(pavilionBridge,"nan_lian_covered_bridge_roof",0,.08,0,7.22,3.94,2.74,1.47,
    {turn:pi/2,open:true,frontRail:true,roof:m.shingle,bays:3,base:false});
  roofBox(group("nan_lian_covered_bridge_upper_hip",over),6.83,4.03,4.13,.93,{paint:m.shingle});
  for(const s of [-1,1]){
    const railSide=local("",pavilionBridge,s*1.48,.10,0,pi/2);
    rail(railSide,-6.95,6.95,0,0,{spacing:1.34,h:.97});
  }

  const gate=local("nan_lian_black_head_gate",architecture,-57.87,1.12,-25.4,-pi/2);
  for(const s of [-1,1]){
    column(gate,m.granite,s*2.59,.29,0,.29,.54);
    box(gate,m.timberDark,s*2.59,2.25,0,.43,4.36,.40);
    for(const z of [-.246,.246])box(gate,m.timberLite,s*2.59,2.19,z,.25,3.80,.08);
    column(gate,m.copper,s*2.59,4.52,0,.246,.14);
    inst(gate,m.copper,faceted,v(s*2.59,4.72,0),v(.261,.225,.261),.6);
    box(gate,m.timber,s*3.84,1.0,0,2.08,1.92,.22);
    rail(gate,s<0?-8.22:4.96,s<0?-4.96:8.22,.03,.05,{spacing:.28,h:1.77});
    for(let j=0;j<7;j++){
      box(gate,m.timberLite,s*(2.99+j*.29),1.05,.129,.052,1.65,.064);
    }
  }
  box(gate,m.timber,0,3.35,0,5.79,.36,.42);
  box(gate,m.timberDark,0,3.79,0,5.41,.52,.39);
  box(gate,m.redShade,0,4.08,0,6.06,.18,.53);
  sign(gate,"南蓮園池",2.17,.43,0,3.80,.233,{base:"#4e3d35",ink:"#b8a674"});
  sign(gate,"南蓮園池",2.17,.43,0,3.80,-.233,{angle:pi,base:"#4e3d35",ink:"#b8a674"});
  for(const s of [-1,1]){
    inst(gate,m.gold,faceted,v(s*1.70,3.79,.249),v(.22,.18,.033),.26);
    for(let j=0;j<3;j++){
      box(gate,m.timberLite,s*(.59+j*.63),3.27,.252,.29,.091,.08);
    }
  }
  const screen=local("nan_lian_entry_screen_wall",architecture,-65.74,.63,-24.1,-pi/2);
  box(screen,m.granite,0,.23,0,5.59,.46,.65);
  box(screen,m.timber,0,1.47,0,5.44,2.12,.26);
  box(screen,m.timberDark,0,2.80,0,3.12,.63,.31);
  for(let j=0;j<26;j++)box(screen,m.timberLite,(j-12.5)*.202,1.47,.153,.048,2.05,.049);
  roofBox(group("nan_lian_screen_cap",screen),3.95,1.1,3.17,.28,{hip:.42});
  const entranceSign=local("nan_lian_welcome_sign",architecture,-47.7,height(-47.7,-29.1),-29.1,-pi/2-.16);
  box(entranceSign,m.pale,0,.26,0,1.64,.51,.73);
  box(entranceSign,m.timberDark,0,1.76,0,1.28,2.84,.25);
  for(const s of [-1,1])box(entranceSign,m.timberLite,s*.58,1.84,.119,.14,2.82,.105);
  sign(entranceSign,"南蓮園池",.93,2.32,0,1.84,.191,{base:"#945f48",ink:"#497263",vertical:true});
  roofBox(group("nan_lian_sign_bracket_roof",entranceSign),2.11,1.11,3.34,.45,{hip:.32});

  const mill=local("nan_lian_watermill",architecture,154.8,1.23,30.0,-.11);
  hall(mill,"nan_lian_thatched_mill_house",1.53,.03,.34,7.74,6.1,3.16,1.76,
    {turn:-pi/2,roof:m.thatch,paint:m.timberLite,bays:3,signText:"水車磨坊"});
  for(let i=0;i<13;i++)box(mill,m.timberLite,-2.76,.32+i*.208,.18,.078,.164,6.4);
  const wheel=local("nan_lian_working_waterwheel",mill,-3.50,1.66,1.5);
  const radius=2.02,waterWheelWood=m.timberDark;
  const ringGeo=new T.TorusGeometry(radius,.072,map?5:8,map?27:70);
  ringGeo.rotateY(pi/2);
  for(const s of [-1,1]){
    const ring=mesh(wheel,waterWheelWood,ringGeo);
    ring.position.x=s*.35;
  }
  for(let i=0;i<22;i++){
    const a=i*tau/22,A=(i+1)*tau/22;
    const point=(r,x,j=a)=>v(x,Math.cos(j)*r,Math.sin(j)*r);
    for(const s of [-1,1]){
      beam(wheel,m.timberLite,point(.27,s*.35),point(1.965,s*.35),.071,.070);
      if(i%2===0&&!map)beam(wheel,m.timber,point(.88,s*.35),point(1.59,s*.35,A),.055,.068);
    }
    const blade=group("",wheel);
    blade.rotation.x=a;box(blade,m.timberLite,0,1.965,0,.82,.097,.39);
    box(blade,m.timberDark,0,2.008,.136,.832,.091,.096);
    beam(wheel,m.timber,point(1.38,-.35),point(2.0,.35,A),.062,.061);
  }
  beam(wheel,m.timberDark,v(-.73,0,0),v(.89,0,0),.186,.18,pole);
  for(const dx of [-4.03,-2.93]){
    box(mill,m.timberDark,dx,.71,1.55,.23,1.87,.41);
    box(mill,m.timber,dx,1.36,1.55,.45,.22,.62);
    box(mill,m.stoneDark,dx,-.18,1.55,.86,.37,.91);
  }
  box(mill,m.timberDark,-3.42,2.30,-.64,.65,.175,3.22);
  box(mill,m.timberLite,-3.68,2.43,-.64,.10,.20,3.22);
  box(mill,m.timberLite,-3.14,2.43,-.64,.10,.20,3.22);

  const restaurant=local("nan_lian_dragon_gate_waterfall_terrace",architecture,160.8,1.26,52.18,.23);
  box(restaurant,m.stoneDark,0,1.54,0,13.02,3.1,26.65);
  box(restaurant,m.granite,.33,3.20,.0,13.53,.26,27.26);
  box(restaurant,m.glass,-6.53,1.33,.4,.069,1.85,13.0);
  box(restaurant,m.timberDark,-6.57,2.93,.39,.20,.17,13.1);
  for(const side of [-1,1])for(let j=0;j<17;j++){
    const x=-6.49+seeded()*1.85,z=side*(6.84+seeded()*5.55);
    const height=1.6+seeded()**1.2*2.83;
    inst(restaurant,j%5===0?m.rock:m.rockGrey,faceted,v(x,height*.46,z),v(.26+seeded()*.80,height*.69,.48+seeded()*.37),seeded()*tau);
  }
  for(let j=0;j<26;j++){
    const x=mix(-5.8,6,seeded()),z=mix(-11.8,11.8,seeded());
    if(Math.abs(x)<3.4&&Math.abs(z+3.6)<4.9)continue;
    inst(restaurant,k.leafPalette[j%k.leafPalette.length],faceted,v(x,3.57,z),v(.46+seeded()*.58,.42,.65+seeded()*.52),seeded()*tau);
  }
  hall(restaurant,"nan_lian_wisdom_pavilion",-.36,3.42,-3.6,5.24,5.13,2.64,1.64,
    {turn:.31,open:true,bays:2,signText:"智慧亭",hip:.12});
  box(restaurant,m.rockGrey,0,3.42,8.8,5.64,.21,7.04);
  for(const z of [-10,10])box(restaurant,m.plaster,-6.63,1.31,z,.59,2.55,2.47);
  // Water drops over the restaurant's western glazed wall, and over rocks at the Lotus Pond.
  const cascades=group("nan_lian_waterfalls",grounds);
  const falling=new T.ShaderMaterial({side:T.DoubleSide,transparent:true,depthWrite:false,
    uniforms:{time:{value:0}},
    vertexShader:"varying vec2 uvF; void main(){uvF=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",
    fragmentShader:`uniform float time; varying vec2 uvF;
      float stripes(float u){return .5+.5*sin(u);}
      void main(){
        float a=stripes(uvF.x*275.0+4.0*sin(uvF.y*14.0+uvF.x*21.0));
        float b=stripes(uvF.x*509.0+uvF.y*22.0+time*4.1);
        float f=pow(a*.65+b*.35,1.6);
        float froth=(1.0-smoothstep(.0,.18,uvF.y))*.33+smoothstep(.94,1.0,uvF.y)*.18;
        gl_FragColor=vec4(mix(vec3(.24,.40,.42),vec3(.73,.82,.79),f),.14+f*.39+froth);
        #include <colorspace_fragment>
      }`
  });
  function falls(p,x,y,z,w,h,turn){
    if(map)return;
    const o=mesh(p,falling,new T.PlaneGeometry(w,h),false);
    o.position.set(x,y,z);o.rotation.y=turn;
    o.renderOrder=2;
  }
  falls(restaurant,-6.76,1.75,.41,13.3,2.96,-pi/2);
  const westFalls=local("nan_lian_lotus_rock_cascade",cascades,-16.67,.06,2.1,.24);
  for(let j=0;j<21;j++){
    const x=(seeded()-.5)*6.35,z=-.19-seeded()*.86,w=.23+seeded()*.8,H=.54+seeded()*1.65;
    inst(westFalls,j%3?m.rockGrey:m.rock,faceted,v(x,H*.60,z),v(w,H*.71,.58+seeded()*.88),seeded()*tau);
  }
  falls(westFalls,.05,.89,.64,3.79,1.68,0);
  falls(westFalls,-.21,.51,1.04,4.30,.81,.023);

  // The northward axis leaves the garden along the broad stone link over Fung Tak Road.
  const crossing=local("nan_lian_fung_tak_link",architecture,29.3,5.19,-39.1,theta);
  box(crossing,m.granite,0,-.79,0,20.6,1.40,34.7);
  box(crossing,m.pale,0,.025,0,21.0,.24,35.2);
  for(const s of [-1,1]){
    box(crossing,m.granite,s*9.9,.51,0,.41,.81,35.2);
    for(let j=0;j<11;j++)box(crossing,m.pale,s*10.03,.68,(j-5)*3.36,.63,.99,.44);
  }
  for(const s of [-1,1]){
    for(let j=0;j<6;j++){
      box(crossing,m.stoneDark,s*3.18,.11,(j-2.5)*4.56,1.49,.24,2.28);
      box(crossing,m.plaster,s*3.18,.25,(j-2.5)*4.56,1.59,.18,2.33);
    }
    box(crossing,m.granite,s*7.19,-2.16,-13.85,1.87,3.87,2.13);
  }
  for(let j=0;j<24;j++){
    const y=5.12-j*.145,z=17.3+j*.332;
    box(crossing,m.granite,0,y-5.19,z,9.28,.192,.369);
  }
  for(const s of [-1,1]){
    beam(crossing,m.granite,v(s*4.99,.47,16.83),v(s*4.99,-3.05,25.27),.61,.42);
    box(crossing,m.pale,s*4.99,-3.11,25.28,.72,1.26,.71);
  }
  const entry=local("nan_lian_chi_lin_san_mun",context,40.0,5.36,-64.78,theta);
  box(entry,m.granite,0,-.36,-5.0,63.70,1.42,23.9);
  box(entry,m.granite,0,-2.05,-6.74,60.4,2.22,22.28);
  box(entry,m.stoneDark,0,-3.34,-7.70,54.5,1.31,21.98);
  for(const s of [-1,1])for(let j=0;j<9;j++){
    const x=s*(13.8+j*1.94),z=4.84+Math.sin(j*.77)*.62;
    box(entry,m.pale,x,-.35,z,1.84,.34,.51);
    box(entry,m.stoneDark,x,-1.56,z-.136,1.83,2.10,.24);
  }
  box(entry,m.pale,0,.046,5.13,24.7,.19,12.60);
  box(entry,m.granite,0,-1.36,3.57,22.70,2.1,10.59);
  box(entry,m.granite,0,-2.91,4.63,21.24,2.22,8.12);
  hall(entry,"nan_lian_chi_lin_mountain_gate",0,.64,0,20.67,9.13,4.65,2.96,{turn:0,bays:5,steps:true,signText:"志蓮淨苑"});
  for(const s of [-1,1]){
    hall(entry,"nan_lian_chi_lin_front_wing",s*21.3,.49,.36,17.5,6.23,3.69,1.99,{turn:0,bays:6});
    const platform=local("nan_lian_chi_lin_lotus_court_hint",entry,s*11.4,.18,-17.4);
    box(platform,m.pale,0,-.29,0,17.7,.67,12.1);
    box(platform,m.water,0,.044,0,12.0,.053,6.16);
    box(entry,m.granite,s*17.4,-.49,-11.7,16.4,.79,14.52);
  }

  return {setTime(time){
    wheel.rotation.x=-time*.53;
    falling.uniforms.time.value=time;
  }};
};
