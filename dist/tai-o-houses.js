// Tai O waterfront construction. The layout is in the bridge's local east/south frame.
window.buildTaiOFrontage=api=>{
  const {
    T,map,data,timber,town,context,trails,nightLights,v,area,box,beam,tube,inst,
    frame,quad,plane,sign,surfacedPath,seeded,color,paint,round,treeLeaf,landY,
    roofPaint,wallPaint,wood,agedWood,paleWood,rusty,white,dark,black,trim,steel,blueEdge,pane,
    paneDark,greenPane,warm,under,bark,vine,plastics,laundry,stone,paving,wet,darkRed
  }=api;
  const rustRoof=paint("#ad785d","tin");
  const carton=paint("#a9926a","wood");
  const grill=paint("#90928a","tin",.7);
  const shutter=paint("#657c60","tin");
  const deck=paint("#867762","wood");
  const cream=color("#eee3ca");
  const enamel=color("#c9ba8e",.64);
  const drain=color("#8a897b",.86);
  const darkFabric=color("#414548",.93,{side:T.DoubleSide});
  const glassTint=color("#93aaa3",.39);
  const awnings=[roofPaint.blue,roofPaint.light,roofPaint.green,darkFabric,roofPaint.red].map(base=>{
    const material=base.clone();
    material.side=T.DoubleSide;
    return material;
  });
  const stripedCanopies=["#aeb6a9","#588186","#a59477"].map(tone=>{
    const base=paint(tone,"tin");
    base.side=T.DoubleSide;
    return base;
  });
  const fish=color("#ac8970",.95);
  const redSign=color("#a94938",.74);
  const rafter=color("#74665b",.91);
  const clamp=T.MathUtils.clamp;

  function windowUnit(f,x,y,z,w,h,style={}){
    const {sash=white,glass=pane,n=2,guard=false,shade=false}=style;
    f.box(dark,x,y,z,w+.13,h+.14,.041);
    f.box(glass,x,y,z+.032,w,h,.041);
    for(const s of [-1,1]){
      f.box(sash,x+s*w*.5,y,z+.061,.054,h+.089,.051);
      f.box(sash,x,y+s*h*.5,z+.061,w+.079,.052,.051);
    }
    for(let j=1;j<n;j++){
      const u=x+w*(j/n-.5);
      f.box(sash,u,y,z+.058,.042,h,.043);
      if(!map)f.box(trim,u+.063,y-.05,z+.087,.017,.106,.028);
    }
    if(h>1.55||guard)f.box(sash,x,y+.03,z+.060,w,.044,.051);
    if(!map&&guard){
      for(let q=-w/2+.105;q<w/2;q+=.11)f.box(trim,x+q,y,z+.093,.013,h-.06,.021);
    }
    if(shade)f.box(drain,x,y+h*.5+.105,z+.162,w+.27,.068,.33);
    f.box(sash,x,y-h*.5-.043,z+.093,w+.16,.040,.17);
  }
  function aircon(f,x,y,z,w=.66){
    f.box(cream,x,y,z,w,.40,.337);
    f.box(grill,x-.13,y,z+.171,w*.59,.304,.016);
    f.box(black,x+w*.35,y+.064,z+.174,.067,.019,.013);
    beam(f.p,drain,f.point(x+.24,y-.19,z+.08),f.point(x+.24,y-.62,z-.10),.028,.028,round);
    f.box(rafter,x,y-.232,z+.006,w-.044,.073,.302);
  }
  function pitchedAwning(f,x,y,z,w,d,material){
    const left=x-w/2,right=x+w/2;
    quad(f.p,material,f.point(left,y,z),f.point(left,y-.29,z+d),f.point(right,y-.29,z+d),f.point(right,y,z),
      [[0,0],[0,1],[1,1],[1,0]]);
    f.box(material,x,y-.346,z+d,w,.176,.042);
    for(const side of [left+.12,right-.12]){
      beam(f.p,drain,f.point(side,y-.29,z+d),f.point(side,y-.624,z+.026),.022,.023);
    }
  }
  function door(f,x,y,z,w=.79,h=1.85,sash=white,fill=paneDark){
    f.box(black,x,y+h/2,z,w+.08,h+.05,.055);
    f.box(fill,x,y+h/2,z+.037,w,h,.041);
    for(const s of [-1,1])f.box(sash,x+s*w*.5,y+h/2,z+.062,.064,h,.046);
    f.box(sash,x,y+h-.022,z+.06,w+.08,.055,.051);
    f.box(trim,x+.32*w,y+.83,z+.092,.025,.103,.022);
  }

  function roof(f,m,w,d,y,type,rng){
    const half=w*.50,front=d*.5,back=-d*.5;
    const rise=type==="gable"?Math.min(.31*d,1.48):type==="lean"?.57+d*.022:0;
    const profile=type==="gable"?[[back,y],[.091*d,y+rise],[front,y-.035]]:
      [[back,y+rise],[front,y-.047]];
    const pieces=map?3:Math.max(5,Math.ceil(w/1.35));
    for(let s=1;s<profile.length;s++){
      const [a,h]=profile[s-1],[b,k]=profile[s], run=Math.hypot(b-a,k-h);
      for(let i=0;i<pieces;i++){
        const x=-half+w*i/pieces,z=-half+w*(i+1)/pieces;
        const material=(!map&&i===pieces-2&&rng()<.28)?roofPaint.light:m;
        quad(f.p,material,f.point(x,h,a),f.point(x,k,b),f.point(z,k,b),f.point(z,h,a),
          [[0,0],[0,run/2.8],[1,run/2.8],[1,0]]);
        if(!map&&type!=="flat"){
          const fade=rng();
          if(fade>.24)beam(f.p,fade>.90?rusty:rafter,f.point(x,h+.024,a),f.point(x,k+.024,b),.025,.027);
        }
      }
      for(const edge of [-half,half]){
        beam(f.p,type==="flat"?drain:m,f.point(edge,h-.032,a),f.point(edge,k-.032,b),.087,.075);
      }
    }
    if(type==="gable"){
      beam(f.p,m,f.point(-half,y+rise+.030,.091*d),f.point(half,y+rise+.03,.091*d),.069,.155);
      for(const x of [-half,half]){
        const pts=[f.point(x,y-.087,back),f.point(x,y-.087,front),f.point(x,y+rise,.091*d)];
        if(x>0)pts.reverse();
        quad(f.p,white,pts[0],pts[1],pts[2],pts[2],[[0,0],[1,0],[.55,1],[.55,1]]);
      }
    }
    beam(f.p,drain,f.point(-half,y-.099,front),f.point(half,y-.099,front),.088,.090,round);
    if(!map&&rng()>.32){
      const x=(rng()-.5)*w*.52,z=(rng()-.53)*d*.6;
      const high=type==="gable"?y+rise*(1-Math.abs(z-.091*d)/(front-.091*d)):y+rise*(.5-z/d);
      f.box(rafter,x,high+.122,z,1.02,.235,.78);
      f.box(rng()<.30?rustRoof:roofPaint.zinc,x,high+.245,z,1.14,.043,.88,.01);
    }
    return y+rise;
  }
  function pot(f,x,y,z,k,rng){
    const q=f.point(x,y+.14,z),height=.31+rng()*.29;
    tube(f.p,k%3===0?carton:plastics[k%plastics.length],q.x,q.y,q.z,.145+rng()*.11,.29);
    beam(f.p,bark,f.point(x,y+.23,z),f.point(x+.03,y+height+.24,z+.02),.022,.022,round);
    for(let i=0;i<4;i++){
      const dx=(rng()-.5)*.45,dz=(rng()-.5)*.41;
      inst(f.p,treeLeaf,vine[(k+i)%vine.length],f.point(x+dx,y+height+.19+rng()*.19,z+dz),
        v(.145+rng()*.15,.14+rng()*.12,.14+rng()*.15),rng()*4);
    }
  }
  function workFront(f,w,platform,z,y,rng,index){
    const open=index%5===0||index%6===0;
    const section=w*.47;
    f.box(deck,0,y-.091,z,w+.09,.158,platform);
    f.box(agedWood,0,y-.229,z,w+.20,.165,.123);
    for(const x of [-section,-section*.33,section*.38,section]){
      f.box(agedWood,x,y-.25,z,.099,.26,platform+.24);
    }
    for(const side of [-1,1]){
      const x=side*section,back=z-platform*.51,front=z+platform*.51;
      for(const n of [back,front])f.box(paleWood,x,y+.45,n,.093,.99,.092);
      f.box(paleWood,x,y+.91,z,.093,.062,platform+.053);
    }
    for(const [a,b] of [[-section,-.46],[.50,section]]){
      if(open&&a>0)continue;
      const front=z+platform*.49;
      f.box(index%4===1?steel:paleWood,(a+b)/2,y+.89,front,b-a,.057,.075);
      const count=map?3:Math.ceil((b-a)/.182);
      for(let i=0;i<=count;i++)f.box(index%4===1?trim:wood,a+(b-a)*i/count,y+.45,front,.039,.865,.045);
    }
    if(map)return;
    const edge=z+platform*.529;
    const bottom=index%3===0?-.86:-.51,rise=y-bottom;
    const ladderX=index%4===0?sideSign(index)*w*.32:.01;
    for(const x of [ladderX-.26,ladderX+.26]){
      beam(f.p,agedWood,f.point(x,bottom,edge+.72),f.point(x,y+.175,edge-.104),.063,.112);
    }
    for(let j=.28;j<rise;j+=.274){
      const t=j/rise;
      beam(f.p,paleWood,f.point(ladderX-.28,bottom+j,edge+.70-.81*t),f.point(ladderX+.28,bottom+j,edge+.70-.81*t),.059,.121);
    }
    if(index%3!==1){
      const tx=sideSign(index)*w*.24;
      f.box(paleWood,tx,y+.42,z+.03,.98,.095,.53);
      for(const s of [-1,1])f.box(agedWood,tx+s*.39,y+.18,z+.08,.055,.40,.044);
      for(let j=0;j<3;j++){
        const b=f.point(tx-.33+j*.29,y+.51,z+.035);
        tube(f.p,plastics[(index+j)%plastics.length],b.x,b.y,b.z,.11,.095);
      }
    }
    if(index%4!==2)pot(f,-section+.19,y,z-.018,index,rng);
    for(let j=0;j<2+(index%3);j++){
      const x=(rng()-.50)*w*.71,n=z+(rng()-.47)*platform*.63;
      f.box(j%2?carton:plastics[index%plastics.length],x,y+.15,n,.30+rng()*.29,.26,.28+rng()*.29);
    }
    if(index%4===0||index%7===2){
      const y0=y+1.89;
      beam(f.p,drain,f.point(-section,y0,z+.16),f.point(section,y0-.08,z+.16),.017,.017,round);
      for(let j=0;j<5;j++){
        const x=w*(-.39+.172*j);
        const t=y0-.035-j*.009,k=t-.41-rng()*.25,m=laundry[(index+j)%laundry.length];
        quad(f.p,m,f.point(x,t,z+.156),f.point(x-.019,k,z+.19),f.point(x+.30,k-.017,z+.21),f.point(x+.32,t,z+.153));
      }
    }
    if(index%6===3){
      const net=frame(f.p,...[f.point(w*.23,0,edge).x,f.point(w*.23,0,edge).z],f.a);
      for(let j=0;j<4;j++){
        net.box(wood,0,y+.5+j*.16,0,.59,.021,.034);
        for(let i=-.24;i<.26;i+=.085)net.box(fish,i,y+.43+j*.16,.014,.027,.117,.031);
      }
    }
  }
  function sideSign(index){return index%2===0?1:-1;}

  function house(r,index,{onWater=true,group=timber}={}){
    const [x,z,w,d,angle,datum,stories,siding,cap,kind]=r;
    const y=onWater?datum:Math.max(datum,landY(x,z)-.026);
    const central=Math.hypot(x,z)<85;
    const rng=seeded(index*31+117),f=frame(group,x,z,angle);
    const width=w*.925,depth=d*.929;
    const houseH=(onWater?2.86:3.03)*stories-.20+rng()*.32;
    const material=wallPaint[siding],front=depth/2,platform=onWater?(.88+rng()*.80):0;
    f.box(onWater?under:stone,0,y-.199,0,width+.04,.406,depth+.012);
    // Deep-recessed doors sit at the waterfront edge of the house.
    const bay=(index%3-1)*width*.195,bayW=Math.min(1.08,width*.23);
    const left=(bay-bayW/2-width*.5)*.5,right=(bay+bayW/2+width*.5)*.5;
    if(onWater){
      f.box(material,0,y+houseH/2,-.22,width,houseH,depth-.442);
      f.box(material,left,y+houseH/2,front-.11,bay-bayW/2+width*.5,houseH,.22);
      f.box(material,right,y+houseH/2,front-.11,width*.5-bay-bayW/2,houseH,.22);
      f.box(material,bay,y+(houseH+1.95)*.5,front-.11,bayW,houseH-1.95,.22);
      door(f,bay,y+.026,front-.186,bayW-.045,1.885,index%4===1?cream:trim);
    }else{
      f.box(material,0,y+houseH/2,0,width,houseH,depth);
      door(f,bay,y+.026,front+.008,bayW-.045,1.982,index%4===1?cream:trim);
    }
    const roofline=roof(f,roofPaint[cap],w,d,y+houseH+.119,kind,rng);
    f.box(paleWood,0,y+houseH+.016,front+.049,width+.11,.087,.09);
    if(onWater||!map){
      const side=siding==="wood"||siding==="brown"?paleWood:index%4===1?blueEdge:white;
      for(const x1 of [-width*.46,width*.46]){
        f.box(side,x1,y+houseH/2,front+.027,.073,houseH,.054);
        f.box(side,x1,y+houseH*.48,-depth*.485,.061,houseH*.96,.057);
      }
      for(let floor=0;floor<stories;floor++){
        const level=y+2.94*floor;
        const u=sideSign(index)*width*.244;
        windowUnit(f,u,level+1.61,front+.021,Math.min(width*.41,1.88),1.03+rng()*.38,
          {sash:side,glass:index%4===0?greenPane:pane,n:index%3===0?3:2,guard:index%4===3,shade:index%3===1});
        if(width>4.85&&Math.abs(u-bay)>.92){
          windowUnit(f,-u,level+1.66,front+.019,.78,.99,{sash:side,glass:paneDark,n:2});
        }
        if(!map){
          const s=frame(group,f.point(width*.502,0,0).x,f.point(width*.502,0,0).z,angle+Math.PI/2);
          windowUnit(s,(rng()-.51)*depth*.42,level+1.71,.003,Math.min(depth*.27,1.84),1.05,{sash:side,n:3});
          if(index%3!==2)aircon(f,sideSign(index+1)*width*.33,level+.74,front+.205);
        }
      }
      if(!onWater&&central){
        for(const direction of [-1,1]){
          const edge=f.point(width*direction*.501,0,0);
          const face=frame(group,edge.x,edge.z,angle+direction*Math.PI/2);
          const opposite=f.point(0,0,-front);
          const back=frame(group,opposite.x,opposite.z,angle+Math.PI);
          const faces=direction<0?[[face,depth]]:[[face,depth],[back,width]];
          for(const [facing,w1] of faces){
            const bays=Math.max(1,Math.floor(w1/2.76)),spacing=w1/bays;
            const hardware=siding==="mint"?greenPane:siding==="pink"?trim:cream;
            for(let j=0;j<bays;j++){
              const u=(j+.50)*spacing-w1/2;
              if(facing===face&&j===1&&direction<0){
                door(facing,u,y+.039,.012,Math.min(1.91,spacing*.70),2.02,hardware,j%2===1?shutter:paneDark);
                pitchedAwning(facing,u,y+2.39,.008,Math.min(2.72,spacing*.99),.76,stripedCanopies[index%3]);
                facing.box(stone,u,y+.01,.182,1.58,.111,.38);
              }else{
                windowUnit(facing,u,y+1.65,.014,Math.min(1.65,spacing*.68),1.31,{sash:hardware,guard:j%3===0,shade:j%2===1});
              }
              for(let i=1;i<stories;i++){
                const level=y+2.93*i;
                windowUnit(facing,u,level+1.62,.013,Math.min(1.80,spacing*.64),1.46,{sash:hardware,n:i%2===0?3:2,guard:j%4===1});
                if(j%4===1&&direction<0)aircon(facing,u+Math.min(.81,spacing*.33),level+.58,.175,.59);
              }
            }
          }
        }
      }
    }
    if(onWater){
      const pts=[-width*.50,-width*.03,width*.46],ns=[-depth*.45,depth*.18,front+platform*.61];
      const foot=-2.02;
      for(const n of ns){
        for(const u of pts){
          const bottom=f.point(u+(rng()-.5)*.30,foot,n+(rng()-.5)*.42);
          const top=f.point(u,y-.10,n);
          const m=(index+Math.round(u*150))%6===0?stone:index%3===0?paleWood:agedWood;
          beam(group,m,bottom,top,.126+rng()*.095,.116+rng()*.096,(index%3===1)?round:undefined);
          if(!map)beam(group,wet,bottom.clone().lerp(top,.19),bottom.clone().lerp(top,.59),.126,.135,round);
        }
      }
      if(!map||index%2===0){
        for(const u of [pts[0],pts[2]]){
          beam(group,wood,f.point(u+.040,-.53,ns[1]),f.point(u,y-.21,ns[2]),.105,.079);
          beam(group,agedWood,f.point(u-.054,.042,ns[2]),f.point(u+.08,y-.17,ns[1]),.084,.103);
        }
        beam(group,paleWood,f.point(pts[0],y-.36,ns[2]),f.point(pts[2],y-.36,ns[2]),.12,.119);
        beam(group,agedWood,f.point(pts[0],.40,ns[2]),f.point(pts[2],y-.46,ns[2]),.091,.087);
      }
      const centre=front+platform*.49;
      workFront(f,width,platform,centre,y,rng,index);
      if(index%5!==1){
        const u=width*.5*(index%2===0?.91:.93);
        for(const s of [-1,1]){
          beam(group,index%4===0?steel:agedWood,f.point(u*s,y,front+platform*.94),f.point(u*s,y+2.16,front+platform*.94),.064,.075);
        }
        const canopyFront=front+platform+.18;
        quad(group,awnings[index%awnings.length],f.point(-width*.51,y+2.43,front-.11),f.point(-width*.51,y+2.14,canopyFront),
          f.point(width*.51,y+2.14,canopyFront),f.point(width*.51,y+2.43,front-.11),[[0,0],[0,1],[1,1],[1,0]]);
        beam(group,drain,f.point(-width*.5,y+2.119,canopyFront),f.point(width*.5,y+2.119,canopyFront),.051,.061);
        if(index%3===0)f.box(warm,0,y+2.075,front+.59,.39,.044,.069);
      }
      if(!map){
        const edge=f.point(width*.47,0,front);
        beam(group,drain,f.point(width*.47,roofline-(kind==="gable"?.7:.4),front+.07),v(edge.x,y-.39,edge.z+.089),.036,.037,round);
        if(index%4===0){
          const n0=front+platform+.06;
          const torus=new T.TorusGeometry(.218,.064,6,13);
          inst(group,torus,black,f.point(-width*.32,y-.43,n0),v(1,1,1),angle);
        }
      }
      return {f,y,width,outer:front+platform*.52};
    }else if(!map&&stories>1){
      f.box(roofPaint.felt,0,y+3.29,front+.25,width*.82,.122,.61);
      for(const u of [-width*.395,width*.397])f.box(trim,u,y+3.71,front+.47,.048,.79,.046);
      f.box(white,0,y+4.08,front+.47,width*.824,.057,.053);
    }
    if(!map&&index%3!==2&&onWater){
      const n=front+.2,p=f.point(index%2===0?width*.19:-width*.23,y+1.35,n);
      box(nightLights,warm,p.x,p.y,p.z,.61,.49,.024,angle);
    }
  }
  const stiltFrames=data.stilt.map((record,i)=>house(record,i));
  data.context.forEach(([id,...record])=>house(record,id%721,{onWater:false,group:context}));
  for(const [start,stop] of [[0,13],[21,34],[35,41],[42,44],[45,49],[50,55]]){
    for(let i=start;i<stop;i++){
      const a=stiltFrames[i],b=stiltFrames[i+1],dir=i>=35&&i<=49?-1:1;
      const start=a.f.point(a.width*.44*dir,a.y,a.outer),end=b.f.point(-b.width*.44*dir,b.y,b.outer);
      if(start.distanceTo(end)>4.1)continue;
      surfacedPath(timber,[start.toArray(),end.toArray()],.87,paleWood,wood);
      const support=start.clone().lerp(end,.51);
      beam(timber,agedWood,v(support.x,-1.21,support.z),support,.132,.103,round);
      if(!map){
        beam(timber,wood,start.clone().add(v(0,.86,.34*dir)),end.clone().add(v(0,.84,.34*dir)),.043,.062);
        beam(timber,wood,support.clone().add(v(0,-.22,.35*dir)),support.clone().add(v(0,.88,.35*dir)),.044,.051);
      }
    }
  }

  const heritage=area("tai_o_market_street_no_1",town);
  const yellowBlock=area("tai_o_market_street_2_and_4",town);
  const coralBlock=area("tai_o_wing_on_corner",town);
  const mintBlock=area("tai_o_market_street_east",town);
  const baseY=2.76;
  const limestone=paint("#ddd8c9","paint");
  const chalk=color("#dfdbce",.74);
  const yellow=paint("#d9a941","paint");
  const yellowTrim=color("#edc671",.75);
  const doorWood=color("#7e6a52",.76);
  const ivory=color("#e2d9bd",.78);
  const pebble=paint("#898a81","tin");
  const brick=paint("#ad8474","brick");
  const darkerMetal=color("#586156",.58,{metalness:.23});
  const greenWindow=paint("#4f725a","paint",.62);
  function haveVeranda(f,points,y,slab,railing){
    const shape=points.map(([x,z])=>f.point(x,0,z)).map(({x,z})=>[x,z]);
    const free=shape.slice(0,-2);
    plane(f.p,slab,shape,y);
    for(let i=0;i<free.length-1;i++){
      const [x,z]=free[i],[xx,zz]=free[i+1];
      const a=v(x,y,z),b=v(xx,y,zz);
      beam(f.p,slab,a.clone().add(v(0,-.115,0)),b.clone().add(v(0,-.115,0)),.233,.18);
      for(const h of [.077,.90]){
        beam(f.p,railing,a.clone().add(v(0,h,0)),b.clone().add(v(0,h,0)),h<.2?.08:.107,.137);
      }
      const count=Math.max(1,Math.round(a.distanceTo(b)/(map?.48:.161)));
      for(let k=0;k<count;k++){
        const p=a.clone().lerp(b,k/count);
        box(f.p,railing,p.x,y+.477,p.z,.049,.846,.054,f.a);
      }
    }
  }
  function lattice(f,x,y,z,w,h){
    f.box(ivory,x,y+h,z,w,.077,.118);
    f.box(ivory,x,y+.05,z,w,.115,.119);
    const repeat=Math.ceil(w/(map?.73:.27));
    for(let i=0;i<=repeat;i++){
      const x0=x+w*(i/repeat-.5);
      f.box(ivory,x0,y+h/2,z,.074,h,.091);
      if(!map&&i<repeat){
        for(let k=0;k<3;k++){
          const a=f.point(x0+.049,y+.12+k*.25,z+.020),b=f.point(x0+w/repeat-.028,y+.279+k*.25,z+.020);
          beam(f.p,ivory,a,b,.037,.049);
          beam(f.p,ivory,v(a.x,b.y,a.z),v(b.x,a.y,b.z),.035,.050);
        }
      }
    }
  }
  // Pre-war house with the creek-facing pediment and rounded cantilever
  // veranda turning continuously onto Tai O Market Street.
  {
    const f=frame(heritage,-13.2,-17.33,.111),w=13.0,d=6.7;
    f.box(limestone,0,baseY+3.85,0,w,7.70,d);
    for(const y of [3.22,6.15,9.30,10.46]){
      for(const side of [-1,1]){
        f.box(chalk,0,y,side*d*.5,w+.38,.13,.23);
        f.box(chalk,side*w*.5,y,0,.23,.137,d+.35);
      }
    }
    const pediment=frame(heritage,-13.2,-17.33,.111-Math.PI/2);
    roof(pediment,pebble,d+.58,w+.66,10.49,"gable",seeded(320));
    const n=d*.5+.064,top=10.47;
    // The pediment has a broad shallow triangle with a raised moulding.
    const a=f.point(-w*.509,top,n),b=f.point(w*.509,top,n),c=f.point(-.29,top+2.29,n);
    quad(heritage,limestone,a,b,c,c,[[0,0],[1,0],[.48,1],[.48,1]]);
    for(const [l,r] of [[a,c],[c,b],[a,b]])beam(heritage,white,l.clone().add(v(0,0,.070)),r.clone().add(v(0,0,.070)),.164,.157);
    for(const x of [-5.28,-3.15,-1.05,1.04,3.18,5.32]){
      windowUnit(f,x,8.02,d*.5+.015,.83,1.89,{sash:chalk,glass:doorWood,n:2,guard:true});
      f.box(chalk,x,8.99,d*.5+.067,1.03,.079,.120);
    }
    const s=frame(heritage,f.point(w/2,0,0).x,f.point(w/2,0,0).z,.111+Math.PI/2);
    for(const x of [-2.40,-.35,1.66])windowUnit(s,x,8.04,0,.89,1.87,{sash:chalk,glass:doorWood,n:2,guard:true});
    haveVeranda(f,[[-6.21,4.20],[-5.80,4.68],[4.48,4.68],[5.34,4.59],[6.04,4.37],
      [6.89,3.84],[7.36,3.20],[7.62,2.47],[7.63,-1.88],[7.42,-2.68],
      [6.50,-2.77],[6.46,3.28],[-6.37,3.28]],6.73,chalk,ivory);
    for(const x of [-5.57,-3.42,-1.05,1.15,3.42,5.62]){
      f.box(ivory,x,6.58,3.51,.153,.51,.60);
      f.box(chalk,x,9.94,3.41,.173,.43,.24);
    }
    for(const x of [-5.38,-3.25,-1.13,.91,3.0,5.12]){
      const glass=x>0?pane:doorWood;
      windowUnit(f,x,4.48,d*.5+.010,x>0?.98:1.10,1.38,{sash:ivory,glass,n:2});
    }
    door(f,4.35,baseY,d*.5+.04,1.12,2.23,ivory,pane);
    if(!map){
      for(const x of [-2.51,-.73,1.28,2.76]){
        windowUnit(s,x,4.46,.034,.871,1.41,{sash:ivory,glass:pane,n:2,guard:x<0});
      }
      sign(f,3.89,5.54,d*.5+.042,3.94,.39,["FROZEN FACTORY"],{paper:"#83b8bb",ink:"#7b463c"});
      f.box(roofPaint.light,3.71,5.53,3.69,5.25,.091,.62);
      aircon(f,-4.90,5.96,3.59);
      aircon(s,-1.42,4.48,.16);
      sign(s,1.67,4.49,.092,.29,.27,["1"],{paper:"#d3cca6",ink:"#5b564b"});
    }
  }

  // The standing yellow block appeared after the original Nos. 2–4 were
  // replaced. The two long openwork balconies are separate from its windows.
  {
    const f=frame(yellowBlock,7.08,-26.04,.194),w=15.42,d=9.41;
    f.box(yellow,0,baseY+4.95,0,w,9.90,d);
    f.box(yellowTrim,0,12.74,0,w+.75,.39,d+.68);
    f.box(ivory,0,12.941,0,w+.88,.095,d+.80);
    f.box(roofPaint.felt,0,13.038,0,w-.42,.147,d-.33);
    f.box(yellow,0,13.34,-.46,7.78,.60,3.36);
    f.box(yellowTrim,0,13.68,-.46,8.22,.106,3.78);
    for(const y of [6.02,9.21]){
      const face=d*.5+1.11;
      f.box(yellowTrim,0,y-.121,face-.519,w+.47,.27,1.23);
      f.box(ivory,0,y-.256,face-.013,w+.49,.09,.17);
      lattice(f,0,y,face,w+.18,.88);
      for(const side of [-1,1]){
        const q=f.point(w*.505*side,0,d*.5+.50),end=frame(yellowBlock,q.x,q.z,.194+side*Math.PI/2);
        lattice(end,0,y,0,1.11,.87);
      }
    }
    for(const y of [4.59,7.77,11.02]){
      for(const x of [-6.18,-3.59,-1.52,.53,2.73,5.82]){
        windowUnit(f,x,y,d*.5+.016,x===.53?.79:1.09,y>10?1.35:1.53,
          {sash:x<-5||x>5?ivory:greenWindow,glass:x<-5?paneDark:greenPane,n:2,guard:x>4});
      }
    }
    if(!map){
      for(const x of [-3.65,.44,5.61])aircon(f,x,7.26,d*.5+.24);
      for(const x of [-6.9,-2.5,2.12,6.81])pot(f,x,baseY,d*.5+.48,2,seeded(522+x*100|0));
      const left=f.point(-w/2,0,0),g=frame(yellowBlock,left.x,left.z,.194-Math.PI/2);
      for(const y of [4.51,7.89,11.01]){
        for(const u of [-3.3,-.80,1.68,3.68])windowUnit(g,u,y,.027,.90,1.45,
          {sash:ivory,glass:greenPane,n:2,guard:y<5});
      }
      door(g,-.25,baseY+.08,.024,1.39,2.09,ivory,greenWindow);
      pitchedAwning(g,-.32,5.22,.019,3.33,.74,stripedCanopies[0]);
    }
  }
  {
    const f=frame(mintBlock,20.54,-27.99,.226),w=9.1,d=8.8;
    f.box(wallPaint.mint,0,baseY+4.17,0,w,8.34,d);
    f.box(ivory,0,11.25,0,w+.51,.35,d+.37);
    f.box(wallPaint.white,0,11.70,-.61,4.51,.59,3.67);
    f.box(roofPaint.light,0,12.0,-.61,4.81,.091,3.93);
    for(const y of [5.34,8.28]){
      f.box(cream,0,y,4.89,w+.22,.217,1.08);
      f.box(greenWindow,0,y+.46,5.22,w+.15,.073,.083);
      for(let i=0;i<=Math.floor(w/.24);i++)f.box(greenWindow,-w*.505+i*.24,y+.225,5.22,.037,.47,.073);
      for(const x of [-3.40,-1.04,1.49,3.43])windowUnit(f,x,y+1.33,4.44,.93,1.87,
        {sash:ivory,glass:greenPane,n:2,guard:true,shade:y>7});
    }
    if(!map)aircon(f,3.01,3.92,4.59);
  }
  {
    const f=frame(coralBlock,10.56,17.40,2.969),w=10.28,d=8.50;
    f.box(wallPaint.coral,0,baseY+3.34,0,w,6.68,d);
    f.box(cream,0,9.57,0,w+.42,.31,d+.33);
    f.box(roofPaint.light,0,9.76,0,w+.22,.096,d+.24);
    const front=d*.5+.037;
    for(const y of [4.72,7.47])for(const x of [-3.64,-1.26,1.19,3.64]){
      windowUnit(f,x,y,front,x===3.64?1.26:1.62,1.55,{sash:white,glass:glassTint,n:2});
    }
    f.box(cream,0,3.33,front+.121,w+.35,.19,.22);
    door(f,2.76,baseY,front+.079,1.045,2.02,ivory);
    const out=d*.5+.41;
    for(const x of [-4.91,-2.48,.02,2.47,4.90]){
      f.box(trim,x,10.34,out,.089,1.44,.079);
      if(!map)f.box(glassTint,x-.97,10.02,out+.010,1.86,.64,.018);
      f.box(trim,x,10.76,out-.62,.064,2.19,.065);
    }
    f.box(roofPaint.gray,0,11.30,1.30,w+.42,.108,6.51);
    f.box(trim,0,10.42,out,w+.08,.069,.060);
    f.box(cream,0,9.86,out-.074,w+.42,.199,.28);
    const corner=f.point(w*.502,0,0),side=frame(coralBlock,corner.x,corner.z,2.969+Math.PI/2);
    for(const y of [4.62,7.48]){
      for(const x of [-3.04,-.94,1.41,3.14])windowUnit(side,x,y,.012,
        x<0?1.31:1.57,1.52,{sash:white,glass:glassTint,n:2});
    }
    side.box(cream,0,6.04,.041,d+.29,.136,.175);
    pitchedAwning(side,-.22,5.32,.041,d*.96,1.13,roofPaint.blue);
    door(side,1.22,baseY,.032,1.26,2.11,ivory,glassTint);
    if(!map){
      aircon(f,2.67,5.72,front+.147);
      aircon(f,-3.68,5.65,front+.18);
    }
    const setback=frame(town,16.82,13.32,3.02);
    setback.box(wallPaint.paper,0,4.0,0,4.09,2.72,4.20);
    roof(setback,roofPaint.blue,4.40,4.40,5.38,"lean",seeded(706));
    door(setback,-.54,2.64,2.12,1.0,1.91);
  }
  {
    const f=frame(town,91.67,-11.83,.236);
    f.box(brick,0,4.45,0,9.45,3.49,6.8);
    f.box(ivory,0,6.28,0,9.76,.25,7.09);
    f.box(roofPaint.light,0,6.45,0,9.29,.065,6.59);
    for(const x of [-3.32,-1.33,1.18]){
      windowUnit(f,x,5.11,3.47,1.0,.66,{sash:trim,glass:greenPane,guard:true});
    }
    door(f,2.96,2.71,3.47,1.20,2.16,trim,darkerMetal);
    for(const x of [-2.31,-.98,.54]){
      f.box(wallPaint.white,x,6.74,-.84,.47,.62,.68);
      f.box(roofPaint.light,x,7.09,-.84,.59,.095,.78);
    }
  }

  // Alleys and market stalls that open right off the bridge approach.
  const marketRoad=data.lanes.market.slice().reverse().map(([x,z])=>[x,2.88,z]);
  surfacedPath(trails,marketRoad,3.8,paving);
  const routeSouth=[[-.26,2.90,15.00],[1.8,2.83,22.5],[3.9,2.78,30.0],[6.85,2.83,51.8],
    [12.2,3.20,61.9],[17.4,3.58,71.1]];
  surfacedPath(trails,routeSouth,3.5,paving);
  surfacedPath(trails,[[12.0,2.92,-35.8],[26.0,2.87,-39.0],[43.3,2.83,-44.4],
    [65.1,2.80,-49.14],[83,2.81,-54.6],[101.4,2.91,-64.0],[112.9,2.99,-68.4]],3.36,paving);
  if(!map){
    for(const [k,width] of [["wing_on_east",3.24],["kat_hing",2.98],["embankment",3.67],["kat_hing_back",2.68],["service",3.94]]){
      const points=data.lanes[k].map(([x,z])=>[x,Math.max(2.69,landY(x,z)+.051),z]);
      surfacedPath(trails,points,width,paving);
    }
  }
  if(!map){
    const dryGoods=area("tai_o_market_stalls",town);
    for(const [i,z] of [-22.51,-27.23,-32.8,-38.31,-43.45,-49.02].entries()){
      const centre=-1.99+(z+23)*.151,side=i%2?1:-1;
      const f=frame(dryGoods,centre+side*1.46,z,-side*Math.PI/2+.15);
      const table=i%2===0?carton:paleWood;
      f.box(table,0,3.74,0,3.12,.10,1.09);
      f.box(agedWood,0,3.399,-.32,2.89,.083,.51);
      f.box(table,0,3.61,.415,2.89,.202,.07);
      for(const x of [-1.27,1.28]){
        f.box(agedWood,x,3.31,-.36,.079,.78,.075);
        f.box(agedWood,x,3.31,.37,.079,.78,.075);
        f.box(drain,x,4.11,.57,.044,2.52,.049);
      }
      pitchedAwning(f,0,5.17,-.69,3.34,1.65,stripedCanopies[i%stripedCanopies.length]);
      for(let j=0;j<14;j++){
        const q=f.point(-1.23+j*.185,4.31+(j%3)*.07,.51);
        tube(dryGoods,fish,q.x,q.y,q.z,.055,.483+(j%3)*.054);
        const jar=f.point(-1.25+j*.187,3.92,-.12+(j%3)*.12);
        tube(dryGoods,j%2===0?enamel:carton,jar.x,jar.y,jar.z,.061,.25);
        box(dryGoods,darkRed,jar.x,jar.y+.129,jar.z,.116,.041,.114);
      }
      for(let j=0;j<6;j++){
        f.box(carton,-1.26+j*.485,3.96,.30,.36,.13,.337);
        f.box(fish,-1.26+j*.485,4.046,.30,.306,.073,.288);
      }
      for(const x of [-1.19,1.11])f.box(cream,x,3.07,.16,.46,.30,.36);
      if(i===1||i===4)sign(f,0,5.36,.12,2.21,.365,
        i===1?["大澳蝦醬"]:["鹹魚海味"],{paper:"#d9caa3",ink:"#984636"});
    }
  }

  return {onWater:data.stilt.length,streets:data.context.length};
};
