// Northern Star, the conventional double-ended ferry in the operator's measured comparison.
window.buildStarFerryVessel=k=>{
  const {T,map,spec,m,M,v,up,pi,tau,group,local,vessels,sea,box,beam,cylinder,mesh,inst,sign,surface,polygon,
    tube,solid,sphere,random,mix,smooth,clamp}=k;
  const {ferry}=spec,H=ferry.length/2,B=ferry.breadth/2;
  const shuttle=local("star_ferry_northern_star",vessels,ferry.x,0,ferry.z);
  const shell=group("star_ferry_double_ended_hull",shuttle),upper=group("star_ferry_upper_deck",shuttle),
    lower=group("star_ferry_lower_deck",shuttle),cabin=group("star_ferry_wheelhouses",shuttle),
    outfit=group("star_ferry_roof_outfit",shuttle);
  const rows=[[0,B],[4,4.284],[7.9,4.194],[10.9,3.977],[12.95,3.653],[14.55,3.111],[16.01,2.285],[17.09,1.216],[H,0.026]];
  const rnd=random(3061),paint=M("#dfddd0",.74,{metalness:.11}),snag=M("#b16747",.85),white=M("#fbf0dc",.75);
  function breadth(z){
    const p=Math.abs(z);
    for(let i=1;i<rows.length;i++)if(p<=rows[i][0]){
      const [a,R]=rows[i-1],[b,S]=rows[i];
      const x=clamp((p-a)/(b-a),0,1);
      return mix(R,S,x);
    }
    return rows.at(-1)[1];
  }
  const sheer=z=>.34*(Math.abs(z)/H)**4;
  const stations=Array.from({length:map?41:103},(_,i)=>mix(-H,H,i/((map?41:103)-1)));
  function board(out,p,level,scale=1,holes=[]){
    const ring=stations.map(z=>[breadth(z)*scale,z]).concat(stations.slice().reverse().map(z=>[-breadth(z)*scale,z]));
    const height=z=>level+sheer(z)*.94;
    const cutouts=holes.map(loop=>{
      const X=loop.map(o=>o[0]),Z=loop.map(o=>o[1]);
      return {left:Math.min(...X),right:Math.max(...X),lo:Math.min(...Z),hi:Math.max(...Z)};
    });
    const rows=[...new Set([...stations,...cutouts.flatMap(({lo,hi})=>[lo,hi])])].sort((a,b)=>a-b);
    for(let j=1;j<rows.length;j++){
      const z=rows[j-1],Z=rows[j],a=breadth(z)*scale,b=breadth(Z)*scale,center=(z+Z)*.5;
      const spans=[],intersections=cutouts.filter(c=>center>c.lo&&center<c.hi).sort((m,n)=>m.left-n.left);
      let A=-a,B=-b;
      for(const hole of intersections){
        spans.push([A,B,hole.left,hole.left]);A=B=hole.right;
      }
      spans.push([A,B,a,b]);
      for(const [x,X,e,E] of spans){
        const points=[v(x,height(z),z),v(e,height(z),z),v(E,height(Z),Z),v(X,height(Z),Z)];
        const uv=points.map(o=>[o.x*.91,o.z*.94]);
        surface(out,p,points,up,uv);
        surface(out,m.cream,points.map(o=>o.clone().add(v(0,-.086,0))),v(0,-1,0),uv);
      }
    }
    for(let i=1;i<ring.length;i++){
      const [x,z]=ring[i-1],[X,Z]=ring[i];
      const y=height(z),Y=height(Z);
      surface(out,p,[v(x,y-.09,z),v(X,Y-.09,Z),v(X,Y,Z),v(x,y,z)],v(x+X,0,z+Z).normalize());
    }
  }
  const waterSections=[
    [-2.19,.25,.94,m.hullWet],[-1.62,.55,.96,m.hullWet],[-.78,.79,.977,m.hullWet],
    [-.12,.91,.985,m.hullWet],[.13,.945,.992,m.waterline],[.76,.981,.999,m.hullLow],
    [1.03,1,1,m.hullUpper],[1.38,.998,1,m.hullUpper]
  ];
  // Use shared station vertices so the hull reflects light continuously between the frames.
  for(let j=1;j<waterSections.length;j++){
    const a=waterSections[j-1],b=waterSections[j],g=new T.BufferGeometry(),pts=[],uv=[],index=[];
    for(const s of [-1,1]){
      const start=pts.length/3;
      for(const [y,w,l] of [a,b])for(const z of stations){
        pts.push(s*breadth(z)*w,y+sheer(z)*(y>0?1:.28),z*l);
        uv.push(z*.34,y*.67);
      }
      const n=stations.length;
      for(let i=1;i<n;i++){
        const A=start+i-1,B=A+1,C=A+n,D=B+n;
        if(s>0)index.push(A,C,D,A,D,B);else index.push(A,D,C,A,B,D);
      }
    }
    g.setIndex(index);
    g.setAttribute("position",new T.Float32BufferAttribute(pts,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    g.computeVertexNormals();mesh(shell,b[3],g);
  }
  const companionways=[[[-1.24,-1.81],[-.115,-1.81],[-.115,.20],[-1.24,.20]],
    [[.115,-.21],[1.24,-.21],[1.24,1.81],[.115,1.81]]];
  board(lower,m.deckWood,ferry.lower,.99);
  board(upper,m.cleanDeck,ferry.upper,.978,companionways);
  const roof=group("star_ferry_vessel_roof",shuttle);
  const roofWeight=z=>Math.max(.959*breadth(z),2.13*smooth(Math.abs(z),15.9,16.7)*(1-smooth(Math.abs(z),17.25,H)));
  for(let i=1;i<stations.length;i++){
    const z=stations[i-1],Z=stations[i];
    const y=5.97+sheer(z)*.62,Y=5.97+sheer(Z)*.62;
    for(const s of [-1,1]){
      const a=s*roofWeight(z),b=s*roofWeight(Z);
      surface(roof,m.cream,[v(0,y+.104,z),v(a,y,z),v(b,Y,Z),v(0,Y+.104,Z)],up);
      surface(roof,m.cream,[v(0,y+.027,z),v(a,y-.089,z),v(b,Y-.089,Z),v(0,Y+.026,Z)],v(0,-1,0));
      beam(roof,m.railWhite,v(a,y-.042,z),v(b,Y-.042,Z),.051,.064);
    }
  }
  for(const s of [-1,1]){
    for(let i=1;i<stations.length;i++){
      const z=stations[i-1],Z=stations[i],y=sheer(z),Y=sheer(Z);
      const f=s*breadth(z),g=s*breadth(Z);
      beam(shell,m.blackRubber,v(f,1.047+y,z),v(g,1.047+Y,Z),.072,.086);
      if(Math.abs((z+Z)*.5)>1.30){
        const height=mix(.69,.83,smooth(Math.abs(Z),11,17.5));
        const n=v(s,0,Math.sign(z)*.29);
        surface(lower,m.hullUpper,[v(f*.985,ferry.lower+y,z),v(g*.985,ferry.lower+Y,Z),v(g*.985,ferry.lower+height+Y,Z),
          v(f*.985,ferry.lower+height+y,z)],n);
        if(!map)beam(lower,m.darkGreen,v(f*.983,ferry.lower+height+y,z),v(g*.983,ferry.lower+height+Y,Z),.035,.047);
      }
      const high=ferry.upper+.47;
      const a=f*.976,b=g*.976;
      surface(upper,m.hullUpper,[v(a,ferry.upper-.20+y*.84,z),v(b,ferry.upper-.20+Y*.84,Z),
        v(b,ferry.upper+.033+Y*.84,Z),v(a,ferry.upper+.031+y*.84,z)],v(s,0,0));
      if(Math.abs((z+Z)*.5)>1.20){
        const extra=smooth(Math.abs((z+Z)*.5),6.92,9.0)*.20;
        surface(upper,m.cream,[v(a,ferry.upper+.019+y*.88,z),v(b,ferry.upper+.019+Y*.88,Z),v(b,high+Y*.80+extra,Z),
          v(a,high+y*.80+extra,z)],v(s,0,Math.sign(z)*.31));
      }
    }

    for(const i of [-16.2,-15,-13.8,-12.5,-11.25,-9.9,-8.52,-6.95,-5.71,-4.39,-2.94,-1.5,1.5,2.94,4.39,5.71,6.95,8.52,9.9,11.25,12.5,13.8,15,16.2]){
      const y=sheer(i),X=s*breadth(i)*.974;
      const enclosed=Math.abs(i)>8.0,y0=ferry.upper+(enclosed?.63:.52)+y*.80;
      const roofY=5.90+sheer(i)*.62;
      box(upper,m.cream,X,(roofY+y0)*.5,i,enclosed?.092:.058,roofY-y0,enclosed?.123:.067);
      box(lower,m.cream,X*.963,(ferry.upper+ferry.lower)*.5+y,i,.102,ferry.upper-ferry.lower-.12,.105);
      if(enclosed){
        const Z=Math.abs(i)>15.2?i+.52:i+.61;
        const x0=X*.995,x1=s*breadth(Z)*.972;
        const h=.85+sheer(i)*.68;
        surface(upper,m.glass,[v(x0,4.92+y*.72,i+.062),v(x1,4.92+sheer(Z)*.71,Z),
          v(x1,4.92+h+sheer(Z)*.71,Z),v(x0,4.92+h+y*.72,i+.062)],v(s,0,0));
      }
    }
    
    const nacelle=group("star_ferry_vessel_side_openings",upper);
    for(const d of [-1,1]){
      // Rectangular quarter windows. Curved liners round into the wide open promenade at midships.
      let previous=8.45;
      for(let j=1;j<=8;j++){
        const U=mix(8.45,17.55,j/8);
        const z=d*previous,Z=d*U,x=s*breadth(z)*.970,X=s*breadth(Z)*.970;
        const y=sheer(z),Y=sheer(Z);
        surface(nacelle,m.cream,[v(x,4.38+y*.8,z),v(X,4.38+Y*.8,Z),v(X,4.94+Y*.75,Z),v(x,4.94+y*.75,z)],v(s,0,0));
        surface(nacelle,m.cream,[v(x,5.70+y*.69,z),v(X,5.70+Y*.69,Z),v(X,5.91+Y*.61,Z),v(x,5.91+y*.61,z)],v(s,0,0));
        previous=U;
      }
      const c=group("",upper);
      for(let j=0;j<13;j++){
        const a=j/13,Z=d*(7.55+a*1.18),z=d*(7.55+(j+1)/13*1.18);
        const lo=5.70-.99*(a**2.15);
        surface(c,m.cream,[v(s*breadth(Z)*.972,lo,Z),v(s*breadth(z)*.972,5.70-.99*((j+1)/13)**2.15,z),
          v(s*breadth(z)*.972,5.91,z),v(s*breadth(Z)*.972,5.91,Z)],v(s,0,0));
      }
      for(let j=0;j<2;j++){
        const y=4.35+j*.24;
        beam(upper,m.railWhite,v(s*4.14,y,d*1.61),v(s*4.10,y,d*8.2),.028,.030,tube);
      }
      for(const y of [5.76,5.87])beam(upper,m.cream,v(s*4.13,y,d*1.46),v(s*4.13,y,d*8.53),.057,.055);
    }

    const x=s*4.18;
    const doorZ=1.47;
    for(const level of [1.38,3.74]){
      box(shuttle,m.darkGreen,x,level+.07,0,.119,.16,doorZ*2.02);
      for(const z of [-doorZ,doorZ])box(shuttle,level>3?m.cream:m.darkGreen,x,level+1.10,z,.159,2.22,.164);
      if(!map)for(const y of [.42,1.08])
        beam(shuttle,m.net,v(x,level+y,-doorZ*.91),v(x,level+y,doorZ*.91),.019,.020,tube);
    }
    // Folding boarding grilles stack at the jambs.
    for(const k of [-1,1])for(const level of [ferry.lower,ferry.upper]){
      const signz=k*1.47;
      for(let j=0;j<5;j++)box(shuttle,level<2?m.darkGreen:m.cream,x+s*.035,level+.93,signz-k*j*.049,.030,1.75,.025);
      box(shuttle,m.iron,x+s*.055,level+.96,signz-k*.24,.062,.14,.057);
    }

    if(!map){
      const whiteRing=new T.TorusGeometry(.316,.057,8,22).rotateY(pi/2);
      const ringBand=new T.TorusGeometry(.316,.060,6,3,pi/7).rotateY(pi/2);
      const tyre=new T.TorusGeometry(.320,.130,8,17).rotateY(pi/2);
      for(const z of [-16.5,-15.62,-14.76,-13.90,-13.04,-12.18,-11.32,-10.46,-9.6,-8.73,-7.82,-6.86,-5.86,
        -4.89,-3.92,-2.93,-1.98,1.98,2.93,3.92,4.89,5.86,6.86,7.82,8.73,9.6,10.46,11.32,12.18,13.04,13.90,14.76,15.62,16.50]){
        const x=s*(breadth(z)*.971+.10),y=4.17+sheer(z)*.81;
        const angle=Math.atan((breadth(z+.10)-breadth(z-.10))*s*5);
        inst(upper,white,whiteRing,v(x,y,z),v(1,1,1),angle);
        if(Math.abs(z)>12.5){
          box(upper,m.rope,x,y-.04,z,.082,.69,.022,angle);
        }
      }
      for(const z of [-5.89,-3.32,3.34,5.90]){
        const x=s*(breadth(z)+.055);
        inst(lower,m.blackRubber,tyre,v(x,1.80,z),v(1,1,1));
        beam(lower,m.rope,v(x-s*.07,2.47,z-.076),v(x+s*.01,1.95,z),.022,.022,tube);
        box(lower,m.rust,x-s*.064,2.43,z-.065,.106,.082,.107);
      }
      for(const z of [-13.9,-9.4,-3.2,3.2,9.4,13.9]){
        inst(lower,snag,whiteRing,v(s*breadth(z)*.87,2.24,z),v(1.04,1.04,1.04));
        for(const angle of [0,pi])inst(lower,m.cream,ringBand,v(s*breadth(z)*.869,2.24,z),v(1.039,1.04,1.04),
          new T.Quaternion().setFromAxisAngle(v(1,0,0),angle));
      }
      for(const d of [-1,1]){
        const name=Array.from("A2971  NORTHERN STAR  北星");
        for(let j=0;j<name.length;j++){
          if(name[j]===" ")continue;
          const z=d*13.80+(j-(name.length-1)/2)*.17*(-s),derivative=(breadth(z+.055)-breadth(z-.055))/.11;
          const X=s*(breadth(z)*.985+.062),normal=Math.atan2(s,-derivative);
          sign(lower,name[j],X,1.88+sheer(z)*.94,z,.181,.220,
            {angle:normal,bg:null,ink:"#f0d298"});
        }
      }
    }
  }

  for(const d of [-1,1]){
    const front=group("star_ferry_curved_end_panels",upper);
    const face=Array.from({length:17},(_,i)=>{
      const X=mix(-2.14,2.14,i/16);
      return [X,d*(17.56-.270*Math.abs(X)**1.63)];
    });
    for(let j=1;j<face.length;j++){
      const [a,b]=face[j-1],[A,B]=face[j];
      const dir=v(0,0,d);
      surface(front,m.cream,[v(a,4.37,b),v(A,4.37,B),v(A,5.02,B),v(a,5.02,b)],dir);
      surface(front,m.cream,[v(a,5.70,b),v(A,5.70,B),v(A,6.076,B),v(a,6.076,b)],dir);
      surface(front,m.glass,[v(a,5.02,b),v(A,5.02,B),v(A,5.70,B),v(a,5.70,b)],dir);
      if(j%3===1)box(front,m.cream,a,5.378,b,.075,.79,.065);
    }
  }
  // Two fully fitted passenger decks, with reversible slat benches and distinct finishes.
  const interior=group("star_ferry_passenger_fittings",shuttle);
  function bench(p,x,y,z,width,finish,facing){
    for(let i=0;i<4;i++)
      box(p,finish,x,y+.445,z+(i-1.5)*.102,width,.046,.091);
    for(const s of [-1,1]){
      const X=x+s*width*.415;
      for(let j=0;j<3;j++){
        const Z=z-facing*(.13+j*.029);
        box(p,m.gold,X,y+.62+j*.069,Z+facing*.032,.033,.028,.018);
      }
      box(p,m.zinc,X,y+.643,z-facing*.236,.068,.28,.048);
      box(p,m.iron,X,y+.046,z,.093,.047,.409);
      for(const a of [-1,1])box(p,m.iron,X,y+.218,z+a*.148,.047,.419,.044);
      box(p,m.iron,X,y+.59,z-facing*.07,.049,.391,.057);
      beam(p,m.iron,v(X,y+.46,z-facing*.08),v(X,y+.75,z-facing*.23),.04,.039);
    }
    for(let i=0;i<3;i++)box(p,finish,x,y+.62+i*.069,z-facing*(.13+i*.029),width,.047,.051);
  }
  for(const level of [ferry.lower,ferry.upper]){
    if(map)break;
    const top=level>2,finish=top?m.upperBench:m.bench;
    for(const s of [-1,1]){
      for(let i=0;i<11;i++)for(const d of [-1,1]){
        const z=d*(2.22+i*1.00),W=top?2.60:2.49;
        bench(interior,s*1.98,level+sheer(z)*.94,z,W,finish,d*(i%3===0?1:-1));
      }
      for(let j=0;j<8;j++){
        const z=-10.5+j*3;
        cylinder(interior,m.iron,s*.92,level+2,z,.017,.31);
        beam(interior,m.gold,v(s*.92,level+1.86,z-1.51),v(s*.92,level+1.86,z+1.51),.019,.019,tube);
        if(j%2===0&&j!==2){
          const x=s*1.94;
          box(interior,m.darkGreen,x,level+1.935,z,1.52,.277,.041);
          sign(interior,"救生衣  LIFEJACKETS",x,level+1.935,z-.026,1.438,.211,{angle:pi});
          for(const d of [-1,1])cylinder(interior,m.iron,x+.59*d,level+2.103,z,.016,.14);
        }
      }
      for(const z of [-12.7,-7.96,-3.29,3.23,7.92,12.63])
        cylinder(interior,m.cream,s*1.42,level+1.12,z,.053,2.22);
      for(let j=0;j<11;j++){
        const z=(j-5)*2.52+(.19*s),y=level+2.11;
        box(interior,m.iron,s*1.30,y,z,.076,.087,1.16);
        box(interior,m.coldLamp,s*1.30,y-.065,z,.066,.058,1.045);
      }
    }
    for(let j=0;j<27;j++)box(interior,m.cream,0,level+2.205,(j-13)*1.116,breadth((j-13)*1.116)*1.74,.106,.087);
    for(let j=0;j<38;j++){
      const z=(j-18.5)*.759;
      box(interior,top?m.roof:m.black,0,level+sheer(z)*.9+.005,z,.918,.011,.018);
    }
    beam(interior,m.red,v(-1.30,level+2.15,-13.7),v(-1.30,level+2.15,13.7),.036,.036,tube);
  }
  for(const s of [-1,1]){
    const frame=local("star_ferry_end_wheelhouse",cabin,0,ferry.lower+sheer(14.3)*.94,14.2*s,s===1?0:pi);
    box(frame,m.cream,0,.77,0,3.92,1.51,2.36);
    box(frame,m.cream,0,1.94,.01,4.16,.17,2.59);
    for(const x of [-1.59,-.54,.54,1.59]){
      box(frame,m.blackout,x,1.382,1.186,.845,.726,.084);
      box(frame,m.glassCool,x,1.392,1.238,.741,.626,.027);
    }
    for(const x of [-1.97,1.97]){
      box(frame,m.glassCool,x,1.384,0,.103,.649,1.623);
      box(frame,m.cream,x,1.39,.04,.111,.72,.075);
    }
    if(!map){
      for(const x of [-1.38,-.46,.46,1.38]){
        box(frame,m.bench,x,1.026,-1.188,.708,1.91,.081);
        box(frame,m.glassDark,x,1.42,-1.234,.568,.689,.021);
        for(const y of [.793,1.795])box(frame,m.zinc,x,y,-1.240,.581,.048,.024);
      }
      box(frame,m.cream,0,1.955,-1.27,3.6,.19,.14);
      sign(frame,"上落船小心",0,1.949,-1.345,1.40,.168,{angle:pi,bg:null,ink:"#4d5148"});
      box(frame,m.iron,.72,.778,-.35,1.27,.103,.31);
      const wheel=new T.TorusGeometry(.276,.033,8,26);
      inst(frame,m.bench,wheel,v(.72,1.12,-.23),v(1,1,1));
      for(let i=0;i<8;i++){
        const t=i*tau/8;
        beam(frame,m.bench,v(.72,1.12,-.23),v(.72+Math.cos(t)*.327,1.12+Math.sin(t)*.327,-.23),.019,.019,tube);
      }
      sign(frame,"北星",0,.59,-1.287,1.02,.22,{angle:pi,ink:"#e8d9bb",bg:"#4b4e43"});
    }
  }
  if(!map){
    for(const [side,z] of [[1,-.88],[-1,.88]]){
      const frame=local("star_ferry_companionway",shuttle,side*.68,1.39,z,side<0?pi:0);
      for(let j=1;j<=10;j++)box(frame,m.cleanDeck,0,j*.218-.057,j*.241,1.01,.19,.256);
      for(const x of [-.53,.53]){
        beam(frame,m.iron,v(x,.08,.13),v(x,2.33,2.53),.073,.090);
        beam(frame,m.iron,v(x,.99,.19),v(x,3.10,2.50),.034,.034,tube);
      }
    }
  }

  const funnel=group("star_ferry_black_star_funnel",outfit);
  for(const [x,radius,z,y,h,mat] of [[0,.65,0,6.07,.24,m.black],[0,.661,0,6.60,1.10,m.funnel],[0,.682,0,7.27,.31,m.black],[0,.59,0,7.46,.129,m.black]]){
    inst(funnel,mat,solid,v(x,y,z),v(radius,h,radius*1.64));
  }
  cylinder(funnel,m.blackout,0,7.53,.218,.224,.24);
  cylinder(funnel,m.iron,0,7.53,-.244,.165,.21);
  for(const s of [-1,1])for(const z of [-.416,.416])
    sign(funnel,"★",s*.662,6.82,z,.376,.37,{angle:s*pi/2,ink:"#202a25",bg:null});
  for(const s of [-1,1]){
    const z=s*12.65;
    const cap=v(.13,11.18,z+s*.15);
    beam(outfit,m.cream,v(.13,6.13,z),cap,.048,.046,tube);
    beam(outfit,m.cream,v(.13,6.39,z),v(.13,7.51,z+s*.042),.093,.092,tube);
    beam(outfit,m.zinc,v(-.842,10.15,z+s*.11),v(.926,10.15,z+s*.11),.028,.029,tube);
    box(outfit,m.black,.14,11.205,z+s*.147,.286,.077,.102);
    box(outfit,m.zinc,.167,10.00,z+s*.07,.109,.183,.112);
    for(const d of [-1,1]){
      beam(outfit,m.net,v(.13,10.18,z+s*.10),v(d*2.78,6.00,z-s*5.72),.009,.009,tube);
      box(outfit,m.darkGreen,d*2.84,6.10,z-s*4.44,.222,.216,.219);
      box(outfit,d>0?m.greenLamp:m.redLamp,d*2.84,6.25,z-s*4.44,.17,.115,.165);
    }
    beam(outfit,m.net,v(.13,9.25,z+s*.07),v(0,6.29,z+s*4.6),.009,.009,tube);
    box(outfit,m.cream,0,6.182,z-s*2.84,1.08,.28,.98);
    for(const x of [-2.56,2.56])for(const a of [5.67,9.87]){
      const p=local("",outfit,x,6.16,s*a,0);
      for(const sign of [-1,1]){
        beam(p,m.iron,v(-.41,-.16,sign*.72),v(.41,-.16,sign*.72),.06,.06);
        beam(p,m.lamp,v(-.34,.02,sign*.69),v(.33,.02,sign*.69),.144,.14,tube);
      }
      for(let j=0;j<7;j++){
        const z=(j-3)*.258;
        beam(p,j%3===0?m.cream:m.red,v(-.49,0,z),v(.49,0,z),.143,.143,solid);
      }
      for(const x of [-.27,.27])beam(p,m.rope,v(x,.148,-.91),v(x,.148,.91),.029,.029,tube);
    }
  }
  if(!map){
    const ropeCoil=new T.TorusGeometry(.244,.036,7,20).rotateX(pi/2);
    for(const s of [-1,1]){
      for(const x of [-.98,.95]){
        for(let j=0;j<3;j++)inst(lower,m.rope,ropeCoil,
          v(x+.011*j,ferry.lower+sheer(15.9)+.071+j*.051,15.91*s),v(1.08+.1*j,1,1.13+.08*j));
        cylinder(lower,m.black,x,ferry.lower+sheer(15.9)+.22,16.57*s,.105,.423);
        cylinder(lower,m.iron,x,ferry.lower+sheer(15.9)+.446,16.57*s,.13,.069);
        beam(lower,m.net,v(-1.17,2.31,16.93*s),v(1.17,2.31,16.93*s),.027,.028,tube);
      }
      box(lower,m.yellow,.035,1.707,s*16.49,.44,.014,1.08);
    }
  }
  const wake=local("star_ferry_vessel_wake",sea,shuttle.position.x,.083,shuttle.position.z);
  if(!map){
    const shader=new T.ShaderMaterial({
      uniforms:{push:{value:0}},
      side:T.DoubleSide,transparent:true,depthWrite:false,
      vertexShader:`varying vec2 spot;
        void main(){spot=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:`varying vec2 spot;uniform float push;
        void main(){
          float x=abs(spot.x-.5)*2.0,d=spot.y;
          float edge=exp(-510.*pow(x-(.16+.72*d),2.));
          float core=exp(-31.*x*x/(1.+d*4.));
          float chop=.62+.21*sin(d*221.+x*61.)+.15*cos(d*137.+x*113.);
          float a=(edge*.28+core*.16)*chop*pow(max(0.,1.-d),1.7)*push;
          gl_FragColor=vec4(.73,.86,.83,a);
          #include <colorspace_fragment>
        }`
    });
    const plane=mesh(wake,shader,new T.PlaneGeometry(30,48).rotateX(-pi/2),false);
    plane.position.z=-29.0;plane.renderOrder=3;
    wake.userData.amount=shader.uniforms.push;
  }
  const insideLights=group("star_ferry_indoor_lights",shuttle);
  if(!map){
    for(const y of [3.42,5.66])for(const z of [4.22,9.87,13.4])
      k.lamp(insideLights,.46,y,z,y<4?11:8,"#f4e3bb",6.95);
  }
  let selected="harbour";
  function setView(id){
    selected=id;shuttle.position.set(ferry.x,0,ferry.z);shuttle.rotation.set(0,0,0.0);
    shuttle.visible=id!=="berth";
    insideLights.visible=!map&&(id==="lower"||id==="cabin");
    if(id==="vessel"){shuttle.position.x-=7.9;shuttle.position.z+=3.0;}
    wake.visible=id==="departure"&&!map;
    if(wake.userData.amount)wake.userData.amount.value=0;
    if(id==="arrival")advance(0);
  }
  function advance(seconds){
    if(map||!["departure","arrival"].includes(selected))return;
    const phase=(seconds+(selected==="arrival"?23.25:0))%38;
    const t=clamp(phase<=17?phase:34-phase,0,12.8);
    wake.visible=phase<=17&&t>.05;
    const f=smooth(t,0,12.8),ease=smooth(t,0,8.7);
    shuttle.position.set(ferry.x-22.5*ease,.035*Math.sin(t*2.36),ferry.z+70*f);
    shuttle.rotation.set(.007*Math.sin(t*1.35),-.34*Math.sin(f*pi),-.016*Math.sin(t*.96)*ease);
    wake.position.set(shuttle.position.x,.062,shuttle.position.z);
    wake.rotation.y=shuttle.rotation.y;
    wake.userData.amount.value=smooth(t,.50,3.4)*(1-smooth(t,10.1,12.8));
  }
  setView("harbour");
  return {setView,advance};
};
