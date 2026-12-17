// Planting is organized by the documented grove, show pines, embankments and pond margins.
window.plantNanLianGarden=(k,site)=>{
  const {T,m,plan,map,trees,grounds,local,group,inst,faceted,pole,beam,box,column,v,unit,pi,tau,random,
    mesh,skin,material,leafPalette,pointIn,distance,mix}=k;
  const {height,lawnFree}=site;
  const r=random(72627);
  const canopies=group("nan_lian_pine_canopies",trees),elm=group("nan_lian_elm_and_banyan_groves",trees);
  const low=group("nan_lian_shrubs_and_groundcover",trees),rocks=group("nan_lian_scholars_rocks",grounds);
  const waterPlants=group("nan_lian_lotus_and_fish",grounds);
  const loft=map?faceted:new T.IcosahedronGeometry(1,1);
  const wash=leafPalette;
  function disturbedRock(seed){
    const d=random(seed),g=new T.IcosahedronGeometry(1,1),pos=g.attributes.position,data=new Map();
    for(let j=0;j<pos.count;j++){
      const x=pos.getX(j),y=pos.getY(j),z=pos.getZ(j),key=[x,y,z].map(q=>q.toFixed(4)).join("/");
      if(!data.has(key))data.set(key,.77+d()*.48);
      const q=data.get(key),s=.09*Math.sin(y*12+z*13.6);
      pos.setXYZ(j,x*q+s*y,y*q,z*q+.18*y);
    }
    g.computeVertexNormals();return g;
  }
  const rugged=map?[faceted]:[35,211,349,600].map(disturbedRock);
  const stele=material("#adab96",.89,{map:m.rock.map,bumpMap:m.rock.bumpMap,bumpScale:.12});
  const moss=material("#667d49",.97,{map:m.gravel.map});
  function boulder(x,z,rX,rY,rZ,{y=height(x,z),color=m.rockGrey,turn=r()*tau,k=rocks,id}={}){
    const shape=rugged[id??Math.floor(r()*rugged.length)];
    inst(k,color,shape,v(x,y+rY*.45,z),v(rX,rY*.66,rZ),turn);
    if(!map&&rY>.7&&r()<.68){
      inst(k,moss,faceted,v(x+rX*.49,y+rY*.13,z+rZ*.29),v(rX*.57,rY*.2,rZ*.62),turn+.36);
    }
  }
  function pad(p,x,y,z,w,d,h,a,key){
    const color=wash[key%wash.length];
    inst(p,color,loft,v(x,y,z),v(w*.89,h*.64,d*.86),a);
    if(map)return;
    for(let j=0;j<9;j++){
      const t=tau*j/9+r()*.48;
      const dx=w*Math.cos(t)*(.51+r()*.27),dz=d*Math.sin(t)*(.51+r()*.23);
      const angle=Math.atan2(dz,dx),Y=y+(r()-.42)*h*.57;
      const leaf=wash[(key+(j%4===0?2:j%3===0?4:0))%wash.length];
      inst(p,leaf,faceted,v(x+dx,Y,z+dz),v(w*(.22+r()*.19),h*(.35+r()*.24),d*(.23+r()*.18)),angle);
    }
    for(let j=0;j<9;j++){
      const t=r()*tau,distance=r()**.65*.71,dx=Math.cos(t)*w*distance,dz=Math.sin(t)*d*distance;
      inst(p,wash[(key+(j%3))%wash.length],faceted,v(x+dx,y+h*(.40+r()*.25),z+dz),
        v(w*(.12+r()*.10),h*(.22+r()*.20),d*(.17+r()*.11)),a+dx);
    }
  }
  function pine(x,z,h,radius,angle,{base=height(x,z),shaped=true}={}){
    const frame=local("nan_lian_pruned_pine",canopies,x,base,z,angle),segments=[v(0,-.07,0)];
    const key=Math.floor(r()*3),lean=(r()-.24)*radius*.18,d=(r()-.5)*radius*.25;
    for(let i=1;i<5;i++){
      const t=i/4,twist=shaped?Math.sin(i*1.77)*.109*radius:0;
      segments.push(v(lean*t+twist,h*(.09+.91*t),d*t));
      beam(frame,i%2?m.bark:m.barkLite,segments[i-1],segments[i],h*(.038-i*.005),h*(.044-i*.006),pole);
    }
    const levels=shaped?5:4;
    for(let i=0;i<levels;i++){
      const t=.40+i*.54/(levels-1),branchAngle=i*2.42+(r()-.5)*1.55;
      const size=radius*(1.04-t*.51)*(.80+r()*.42);
      const center=v(lean*t,h*t,d*t),u=Math.cos(branchAngle),w=Math.sin(branchAngle);
      const end=center.clone().add(v(u*size*.78,h*.075,w*size*.78));
      const elbow=center.clone().lerp(end,.55).add(v(.07,-h*.038,-.06));
      beam(frame,m.bark,center,elbow,h*(.017-i*.0012),h*.013,pole);
      beam(frame,m.bark,elbow,end,h*(.0118-i*.001),h*.011,pole);
      const branch=end.clone().add(v(u*size*.24,h*.016,w*size*.24));
      beam(frame,m.barkLite,end,branch,h*.0079,h*.008,pole);
      pad(frame,branch.x,branch.y+h*.035,branch.z,size*.57,size*.46,Math.max(.22,h*.093),branchAngle,key+(i%3)*2);
      if(shaped||i%2===0){
        const d=branchAngle+(i%2===0?-.92:.96),X=Math.cos(d),Z=Math.sin(d);
        const E=elbow.clone().add(v(X*size*.46,h*(.087+i*.006),Z*size*.46));
        beam(frame,m.bark,elbow,E,h*.008,h*.008,pole);
        pad(frame,E.x,E.y+h*.022,E.z,size*.48,size*.394,Math.max(.23,h*.089),d,key+(i%2)*2);
      }
    }
    pad(frame,lean,h,d,radius*.42,radius*.34,h*.092,angle,key+2);
  }
  function shade(x,z,h,width,{banyan=false,base=height(x,z)}={}){
    const q=local(banyan?"nan_lian_chinese_banyan":"nan_lian_deciduous_tree",elm,x,base,z,r()*tau);
    const trunks=banyan?6:2;
    for(let j=0;j<trunks;j++){
      const a=j*tau/trunks;
      const A=v(Math.cos(a)*h*.065,0,Math.sin(a)*h*.054);
      const B=v(Math.cos(a+.15)*h*.040,h*.43,Math.sin(a-.07)*h*.05);
      const C=v(Math.cos(a)*h*.24,h*(.63+r()*.18),Math.sin(a)*h*.24);
      beam(q,j%2?m.barkLite:m.bark,A,B,h*(banyan?.032:.029),h*.027,pole);
      beam(q,m.bark,B,C,h*(banyan?.020:.017),h*.018,pole);
      if(banyan&&!map){
        for(let j=0;j<3;j++){
          const off=v(Math.cos(a)*h*(.022+j*.017),0,Math.sin(a)*h*(.028+j*.016));
          beam(q,m.barkLite,A.clone().addScaledVector(off,2.55),C.clone().add(off),h*.0065,h*.007,pole);
        }
      }
    }
    const count=banyan?16:10;
    for(let i=0;i<count;i++){
      const a=tau*i/count+r()*.37,reach=i%4===0?.35:.55+r()*.36;
      const dist=width*reach,y=h*(.73+r()*.30);
      const at=v(Math.cos(a)*dist,y,Math.sin(a)*dist);
      if(!map&&i%2===0)beam(q,m.bark,v(0,h*.5,0),at,h*.013,h*.015,pole);
      inst(q,wash[(i+2)%wash.length],loft,at,v(width*(.26+r()*.23),h*(.14+r()*.12),width*(.26+r()*.24)),a);
      if(!map&&i%2===0){
        inst(q,wash[(i+4)%wash.length],faceted,at.clone().add(v(.27,h*.09,.32)),v(width*.35,h*.12,width*.30),a);
      }
    }
  }
  const islandTrees=[
    [-12.0,16.7,2.55,1.25,.63],[-7.84,15.29,2.76,1.44,1.08],[-1.06,19.03,2.72,1.32,.75],
    [.44,23.08,2.84,1.32,1.97],[-1.62,27.57,2.83,1.26,2.92],[-5.52,30.08,2.72,1.36,1.47],
    [-12.50,26.26,2.95,1.38,-.76],[-14.84,21.24,2.67,1.40,2.17]
  ];
  for(const [x,z,h,d,a] of islandTrees)pine(x,z,h,d,a,{base:.69});
  const showPines=[
    [-24.01,5.21,4.12,2.86,1.09],[-21.65,1.52,4.39,3.59,1.77],[-15.89,-2.0,4.47,3.65,.49],
    [-8.30,3.86,3.07,2.04,1.33],[3.36,-3.83,3.35,2.11,-.65],[18.54,8.28,3.56,2.83,-.63],
    [16.16,20.69,3.8,3.25,1.09],[16.88,30.12,3.15,2.54,1.82],[-21.79,27.77,3.61,2.52,.66],
    [-28.03,19.36,4.73,3.44,.60],[-28.41,37.50,3.24,2.24,1.49],[-24.19,42.40,4.52,3.71,1.32],
    [3.33,41.06,3.81,2.31,1.13],[12.80,49.3,4.6,3.19,1.33],[31.6,29.4,4.73,3.39,.71],
    [46.07,21.78,5.48,3.73,1.05],[54.74,31.89,4.75,3.69,.32],[51.92,54.10,4.79,3.34,2.72],
    [64.12,47.54,3.09,1.74,-.4],[72.56,58.08,4.13,2.47,-.43],[99.23,69.76,3.77,2.16,1.62],
    [103.90,69.30,4.45,2.83,.51],[112.22,61.36,3.34,2.66,1.28],[118.42,46.25,4.67,2.69,.51],
    [118.55,53.03,3.42,2.36,.35],[148.25,42.22,3.60,2.86,.71],[152.13,62.09,3.72,2.23,-.4],
    [-47.18,-22.33,3.95,2.18,1.02],[-51.35,-20.93,4.53,2.31,1.51],[-52.98,-35.13,4.3,2.82,-.71],
    [-39.25,-20.9,5.75,3.83,1.36],[-41.35,-35.38,4.22,3.38,1.19],[-33.17,-29.12,3.79,2.81,1.07],
    [-25.74,-28.19,3.37,2.11,1.32],[-5.69,-28.64,5.30,3.77,.44],[2.13,-21.30,5.14,3.33,.57],
    [26.96,-14.17,5.09,3.05,1.3],[46.14,-3.35,5.95,4.19,-.50],[57.0,-1.90,4.57,3.29,.97]
  ];
  for(const [x,z,h,d,a] of showPines){
    if(lawnFree(x,z,.19))pine(x,z,h,d,a);
  }
  const groves=[
    [-47,-54,8,3.1],[-41,-51,8.8,3.39],[-44,-46,9.9,4.12],[-36,-48,8,3.07],
    [-56,-51,7.14,3.14],[-58,-44,7.37,3.24],[-33,-39,7.14,3.06],
    [89,79,6.48,3.75],[99,82,6.31,3.1],[104,76,5.58,2.97],[112.4,77.7,5.88,3.83],
    [133,45,6.08,3.45],[126,39,5.67,3.24],[142,59,7.21,4.15],[156,16,5.84,3.5]
  ];
  for(const [i,[x,z,h,w]] of groves.entries())if(lawnFree(x,z,.2))shade(x,z,h,w,{banyan:i<7});

  // Pale rocks outlined in the construction photographs, including the two in the Blue Pond.
  const prominent=[
    [63.52,48.84,1.52,1.00,.89,-1.11],[102.76,56.16,1.00,.86,.72,-1.15],[109.77,52.28,.63,.60,.75,-1.06],
    [109.8,46.5,1.8,1.54,.93,-.69],[79.4,42.69,1.53,1.11,.95,-.67],
    [-19.89,1.59,1.26,2.29,1.00,.23],[-15.47,2.21,.99,2.63,1.00,.36],[-12.01,4.43,1.36,1.93,.89,.20],
    [15.5,7.69,1.44,1.42,.85,.66],[13.3,13.99,1.16,1.68,1.17,.08],[-19.23,29,.65,.78,.58,.08],
    [122.3,37.15,2.3,1.85,1.20,.17],[119.63,40.01,1.9,1.31,1.21,.12],
    [136.21,61.64,1.92,2.25,1.19,1.56],[117.33,68.88,1.28,2.82,1.31,2.06],
    [-44.33,-21.65,1.95,2.49,1.38,2.10],[-52.14,-30.27,1.09,1.51,.84,1.46],[-38.89,-23.12,1.24,1.72,1.0,2.39]
  ];
  for(const [x,z,a,b,d,y] of prominent)boulder(x,z,a,b,d,{y,color:x>20&&z>60?m.rockRed:stele});
  for(let i=0;i<138;i++){
    const x=mix(-60,168,r()),z=mix(-65,104,r());
    if(!lawnFree(x,z,.44))continue;
    const h=.34+r()**2*1.14;
    boulder(x,z,.24+r()*.78,h,.28+r()*.71,{color:i%9===0?m.rockRed:i%3===0?stele:m.rockGrey});
  }
  // The larger stones in the dry garden alternate with raked light gravel.
  const dry=local("nan_lian_nine_mountains_and_eight_seas",grounds,-42.65,2.03,-12.82,-.17);
  const patch=Array.from({length:26},(_,i)=>{
    const t=i*tau/26;
    return [5.03*Math.cos(t)*(1+.11*Math.sin(t*4)),8.65*Math.sin(t)*(1+.081*Math.cos(t*3))];
  });
  mesh(dry,m.gravel,k.polygonGeometry(patch,.040,[],.99),false);
  for(let i=0;i<9;i++){
    const a=i*tau/9,z=i===0?.77:4.9*Math.sin(a),x=i===0?0:3.33*Math.cos(a),h=i===0?2.16:.46+r()*.85;
    inst(dry,i===0?m.rockRed:stele,rugged[i%rugged.length],v(x,h*.54,z),v(.79+r()*.46,h,.69+r()*.51),a);
    if(!map){
      for(let j=1;j<=3;j++){
        const g=new T.TorusGeometry(.62+j*.24,.019,4,18);
        g.rotateX(pi/2);
        const o=mesh(dry,m.curb,g,false);
        o.position.set(x,.044,z);
      }
    }
  }

  function shrub(x,z,w,h,tone){
    const y=height(x,z);
    const a=r()*tau;
    inst(low,wash[tone%wash.length],loft,v(x,y+h*.50,z),v(w,h*.66,w*.85),a);
    if(!map){
      for(let j=0;j<3;j++){
        const a=j*tau/3+r()*.6;
        inst(low,wash[(tone+j+2)%wash.length],faceted,
          v(x+Math.cos(a)*w*.48,y+h*.58,z+Math.sin(a)*w*.52),v(w*.55,h*.43,w*.48),a);
      }
    }
  }
  const rim=plan.boundary;
  const cover=plan.canopy,coverData=Uint8Array.from(atob(cover.class),c=>c.charCodeAt(0));
  function mappedCanopy(x,z){
    const X=Math.round((x-cover.x)/cover.step),Z=Math.round((z-cover.z)/cover.step);
    if(X<0||Z<0||X>=cover.width||Z>=cover.rows)return 0;
    const i=Z*cover.width+X;
    return (coverData[i>>2]>>((i&3)*2))&3;
  }
  // Tree belts are mapped from the ortho image and checked against the garden's named groves.
  for(let j=0;j<(map?480:1810);j++){
    const x=mix(-68,174,r()),z=mix(-72,112,r());
    if(!lawnFree(x,z,.84)||showPines.some(([a,b])=>(x-a)**2+(z-b)**2<5.2))continue;
    const cover=mappedCanopy(x,z),edge=distance(x,z,rim);
    if((x> -35&&x<21&&z>35&&z<52)||(x>77&&x<102&&z>62&&z<76)||(x< -46&&z< -16&&z> -34)){
      if(cover===2&&j%2===0)shrub(x,z,.54+r()*.61,.45+r()*.71,j%wash.length);
      continue;
    }
    if(cover===2&&(j%5===0||edge<13&&j%2===0))
      shade(x,z,4.2+r()*4.15,1.94+r()*2.19);
    else if(cover!==0&&(j%4===0||edge<11&&j%2===0))
      pine(x,z,2.7+r()*2.82,1.40+r()*1.44,r()*tau,{shaped:edge>11});
    else if(cover!==0||edge<7.2)
      shrub(x,z,.40+r()*1.22,.34+r()*1.09,j%wash.length);
  }
  for(let j=0;j<(map?340:820);j++){
    const x=mix(-68,174,r()),z=mix(-72,112,r());
    if(!lawnFree(x,z,.77))continue;
    const d=distance(x,z,rim),high=Math.sin(x*.08+z*.19)+Math.sin(x*.22-z*.052);
    if(d<9&&j%5===0)shade(x,z,4.28+r()*3.31,1.92+r()*1.3);
    else if(j%8===0&&high>.23)pine(x,z,2.6+r()*2.36,1.36+r()*1.4,r()*tau,{shaped:false});
    else if(d<13||high>-.36)shrub(x,z,.24+r()*.95,.27+r()*.85,j%wash.length);
  }
  if(!map){
    for(const [x,z,tone] of [[-30,6,m.pink],[-24,-2,m.pink],[-8.2,-7.3,m.lightPink],
      [26,37,m.cream],[54,32,m.pink],[117,35,m.lightPink],[132,54,m.pink],[143,72,m.cream],
      [-46,-20,m.pink],[1.0,48.4,m.lightPink],[88.4,77.7,m.lightPink]]){
      if(!lawnFree(x,z,.17))continue;
      shrub(x,z,.82,.70,4);
      for(let j=0;j<47;j++){
        const a=r()*tau,d=r()**.5*1.09;
        inst(low,j%7===0?m.lightPink:tone,faceted,v(x+Math.cos(a)*d,height(x,z)+.59+.30*r()-.27*d,z+Math.sin(a)*d),
          v(.09+r()*.07,.06+r()*.07,.083+r()*.071),a);
      }
    }
  }

  const leafGeo=new T.CircleGeometry(1,map?8:16,-pi*.91,pi*1.84);
  leafGeo.rotateX(-pi/2);
  const koiColors=["#b97545","#b2a279","#675f4b","#e1c4a0"].map(c=>material(c,.73));
  if(!map){
    const islandRing=plan.lotusIsland;
    for(let j=0;j<144;j++){
      const q=j%islandRing.length,[a,b]=[islandRing[q],islandRing[(q+1)%islandRing.length]],t=r();
      const x=mix(a[0],b[0],t)+(r()-.54)*2.03,z=mix(a[1],b[1],t)+(r()-.52)*2.09;
      if(!pointIn(x,z,plan.lotus)||pointIn(x,z,islandRing)||distance(x,z,[[-15,37],[8,2]],false)<2.10)continue;
      const size=.17+r()*.42,y=.056+(r()**2)*.24;
      inst(waterPlants,j%3===0?m.leafLight:m.leaf,leafGeo,v(x,y,z),v(size,1,size*.93),r()*tau);
      if(j%11===0){
        column(waterPlants,m.leaf,x,.15,z,.015,.262);
        for(let i=0;i<6;i++){
          const t=tau*i/6;
          inst(waterPlants,i%2?m.pink:m.lightPink,faceted,v(x+.07*Math.cos(t),.316,z+.07*Math.sin(t)),v(.078,.10,.073),t);
        }
      }
    }
    for(let j=0;j<27;j++){
      const x=mix(45,110,r()),z=mix(39,72,r());
      if(!pointIn(x,z,plan.blue)||distance(x,z,plan.blue)<2.8)continue;
      const y=-1.03+r()*.01,t=r()*tau;
      inst(waterPlants,koiColors[j%koiColors.length],faceted,v(x,y,z),v(.18,.056,.061),t);
      inst(waterPlants,koiColors[j%koiColors.length],faceted,v(x+.171*Math.cos(t),y,z-.171*Math.sin(t)),v(.084,.019,.065),t);
    }
  }
};
