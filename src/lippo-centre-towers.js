window.buildLippoTowers=({
  map,group,towers,lamps,levels,pos,v,lerp,tau,random,mat,m,skinColor,
  box,circle,beam,face,wall,ring,polygon,solid,trace,sign,frame,columnGeo
})=>{
  const W=group("lippo_west_tower",towers),E=group("lippo_east_tower",towers);
  const fanMetal=mat("#596869",.68),soffitWarm=mat("#696d68",.79,{map:m.soffit.map});
  const roofMembrane=mat("#72837a",.89,{map:m.concrete.map,bumpMap:m.concrete.bumpMap,bumpScale:.018});
  const nightGlass=[
    mat("#ffe0a6",.74,{emissive:"#ffc88c",emissiveIntensity:.66}),
    mat("#e2dec8",.72,{emissive:"#e6e2ca",emissiveIntensity:.50}),
    mat("#aed5d9",.71,{emissive:"#d2efed",emissiveIntensity:.47})
  ];
  const rng=random(58822);
  const columns=[
    [-3.4745,-17.955],[3.4745,-17.955],[9.8665,-11.563],[16.2585,-5.171],
    [16.2585,5.171],[9.8665,11.563],[3.4745,17.955],[-3.4745,17.955],
    [-9.8665,11.563],[-16.2585,5.171],[-16.2585,-5.171],[-9.8665,-11.563]
  ];
  const depth=1.952;
  // Each letter gives the measured type of return at one tip, clockwise from Drake Street.
  // Full, central recess, leading/trailing projection, short recesses, and inset service floors.
  function edgesForTip(half,type){
    const b=half;
    if(type==="F")return [[-b,0],[b,0]];
    if(type==="I")return [[-b+depth*.32,depth],[b-depth*.32,depth]];
    if(type==="C")return [[-b,0],[-b+1.425,0],[-b+1.425+depth,depth],
      [b-1.425-depth,depth],[b-1.425,0],[b,0]];
    if(type==="L")return [[-b,0],[-b+1.425,0],[-b+1.425+depth,depth],[b+depth*.52,depth]];
    if(type==="R")return edgesForTip(b,"L").map(([a,d])=>[-a,d]).reverse();
    if(type==="l")return [[-b,0],[-b+1.423,0],[-b+1.423+depth,depth],[-b+2.92+depth,depth],[-b+2.92+2*depth,0],[b,0]];
    return edgesForTip(b,"l").map(([a,d])=>[-a,d]).reverse();
  }
  function outline(cx,z,profile,roof=false){
    const hx=roof?21.02:19.866,hz=roof?21.28:21.45;
    return [...profile].flatMap((t,i)=>{
      const h=(i%2===0?7.411:8.99)-(roof?.82:0);
      return edgesForTip(h,t).map(([u,d])=>{
        if(i===0)return [cx+u,z-hz+d];
        if(i===1)return [cx+hx-d,z+u];
        if(i===2)return [cx-u,z+hz-d];
        return [cx-hx+d,z-u];
      });
    });
  }
  // North elevation bands. Intermediate outline changes use the nearest
  // matching General Building Plan, keyed to individual floor plates.
  const westPlan=[
    [29.00,65.92,11,["LRLR","LRLR","CCCC","CCCC","CCCC","CCCC","rLrL","rLrL","rLrL","rLrL","LRLR"]],
    [65.92,71.41,2,["IIII","IIII"]],
    [71.41,112.12,12,["lRlR","lRlR","lRlR","CCCC","CCCC","CCCC","CCCC","rLrL","rLrL","rLrL","LRLR","LRLR"]],
    [112.12,117.68,2,["IIII","IIII"]],
    [117.68,154.25,11,["lRlR","lRlR","lRlR","CCCC","CCCC","CCCC","CCCC","rLrL","rLrL","LRLR","LRLR"]],
    [154.25,166.10,4,["IIII","IIII","IIII","IIII"]],
  ];
  const eastPlan=[
    [29.00,34.81,2,["IIII","IIII"]],
    [34.81,71.58,11,["lRlR","lRlR","CCCC","CCCC","CCCC","CCCC","rLrL","rLrL","rLrL","RLRL","RLRL"]],
    [71.58,77.43,2,["IIII","IIII"]],
    [77.43,117.74,12,["lRlR","lRlR","lRlR","CCCC","CCCC","CCCC","CCCC","CCCC","rLrL","rLrL","RLRL","RLRL"]],
    [117.74,123.49,2,["IIII","IIII"]],
    [123.49,160.58,11,["lRlR","lRlR","CCCC","CCCC","CCCC","CCCC","CCCC","rLrL","rLrL","RLRL","RLRL"]],
    [160.58,179.65,6,["IIII","IIII","IIII","IIII","IIII","IIII"]],
  ];
  function cladding(p,night,pts,y0,y1,index,service,cx,z0){
    for(let i=0;i<pts.length;i++){
      const [x,z]=pts[i],[xx,zz]=pts[(i+1)%pts.length];
      const len=Math.hypot(xx-x,zz-z),ux=(xx-x)/len,uz=(zz-z)/len;
      const n=Math.max(1,Math.round(len/1.48)),lo=y0+.027,hi=y1-.021;
      const tess=(a,y,offset=0)=>v(x+ux*a+uz*offset,y,z+uz*a-ux*offset);
      const stripe=(i%4)*.006,height=hi-lo;
      const inset=Math.abs(x-xx)<.08&&Math.abs(Math.abs(x-cx)-17.914)<.12||
        Math.abs(z-zz)<.08&&Math.abs(Math.abs(z-z0)-19.498)<.12;
      const returnFace=len<3.8&&Math.abs(x-xx)>.1&&Math.abs(z-zz)>.1;
      const facing=Math.atan2(zz-z,xx-x);
      const base=.47+.118*Math.cos(facing*2.0-1.24)+.045*Math.sin(facing+.32);
      if(service){
        const gray=skinColor(.162+base*.04,.236+base*.06,.244+base*.07);
        face(p,m.skin,[tess(.008,lo),tess(.008,hi),tess(len-.008,hi),tess(len-.008,lo)],null,[gray,gray,gray,gray]);
        if(!map){
          const inset=.025;
          for(let y=lo+.13;y<hi-.12;y+=.241){
            beam(p,m.mesh,tess(inset,y,.010),tess(len-inset,y,.010),.076,.056);
          }
          for(let j=0;j<=n;j++){
            const x=j*len/n;
            beam(p,m.frame,tess(x,lo,.048),tess(x,hi,.048),.036,.041);
          }
        }
      }else for(let j=0;j<n;j++){
        const a=(j/n)*len,b=((j+1)/n)*len,tint=(rng()-.5)*.063;
        const shadow=(Math.abs(x-xx)<.08&&len>3||Math.abs(z-zz)<.08&&len>3)&&len<12?.058:0;
        const softness=(rng()-.5)*.025;
        const cityReflection=Math.sin(x*.034+xx*.053+y0*.051+z*.041)*.030+
          Math.sin(zz*.143+y0*.057)*.027;
        const bright=(base+tint+stripe+cityReflection-shadow)*(inset?.78:returnFace?.82:1);
        const c0=skinColor(bright*.67,bright*.88,bright*.93);
        const c1=skinColor((bright+softness+.03)*.70,(bright+softness)*.90,(bright+.04)*.96);
        const shade=skinColor((bright-.09)*.70,(bright-.09)*.90,(bright-.09)*.97);
        const reveal=y0+Math.min(.60,height*.215);
        const crown=y1-Math.min(.303,height*.16);
        const cuts=map?[[lo,hi,c0,c1]]:[[lo,reveal,shade,shade],[reveal+.018,crown,c0,c1],[crown+.019,hi,shade,c0]];
        const gap=map?.031:.036;
        for(const [bottom,top,c,d] of cuts){
          face(p,m.skin,[tess(a+gap,bottom),tess(a+gap,top),tess(b-gap,top),tess(b-gap,bottom)],null,[c,d,d,c]);
        }
        if(!map){
          const trim=rng()<.11?m.gasket:m.frame;
          beam(p,trim,tess(a,lo,.020),tess(a,hi,.020),.032,.039);
          beam(p,m.gasket,tess(a,crown,.025),tess(b,crown,.025),.038,.041);
          if(rng()<.078){
            const c=nightGlass[Math.floor(rng()*nightGlass.length)];
            face(night,c,[tess(a+.072,reveal+.14,.035),tess(a+.072,crown-.16,.035),
              tess(b-.072,crown-.16,.035),tess(b-.072,reveal+.14,.035)]);
            if(j%3===0)beam(night,m.gasket,tess((a+b)*.5,reveal+.15,.051),tess((a+b)*.5,crown-.16,.051),.041,.037);
          }
        }
      }
      const strip=map?.057:.039;
      beam(p,m.frame,tess(0,y0+.013,.013),tess(len,y0+.013,.013),strip,.033);
      if(!map&&index%3===0)beam(p,m.gasket,tess(0,y1-.019,.026),tess(len,y1-.019,.026),.032,.029);
    }
  }
  function roofPlant(p,cx,z,high,east){
    const roof=group(east?"lippo_roof_east":"lippo_roof_west",p);
    const deckY=high-1.44;
    const ext=outline(cx,z,"IIII",true),inner=ext.map(([x,a])=>[cx+(x-cx)*.974,z+(a-z)*.974]);
    solid(roof,roofMembrane,soffitWarm,ext,deckY-.35,deckY);
    const lip=[...ext,ext[0]],innerLip=[...inner,inner[0]];
    wall(roof,m.cap,lip,deckY,high);
    wall(roof,m.paleMetal,innerLip.toReversed(),deckY,high);
    polygon(roof,m.cap,ext,high,{holes:[inner]});
    trace(roof,m.paleMetal,lip,high-.045,.102,.054);
    for(let i=0;i<ext.length;i++){
      const [x,z0]=ext[i],[xx,zz]=ext[(i+1)%ext.length],length=Math.hypot(xx-x,zz-z0);
      const sections=Math.round(length/(map?2.8:1.1));
      for(let j=1;j<sections;j++){
        const t=j/sections,ux=lerp(x,xx,t),uz=lerp(z0,zz,t);
        beam(roof,m.frame,v(ux,deckY+.022,uz),v(ux,high-.052,uz),.043,.059);
      }
    }
    // Centres and principal diagonals traced from the registered current orthophoto.
    const equipmentPlan=east?[
      [-9.5,-5.1,3.07,2.62,.81,.78,false],[-5.40,-9.23,5.58,3.45,1.11,-.78,true],
      [-1.65,-13.1,5.51,3.53,1.14,-.78,true],[6.77,-9.89,4.76,2.82,1.06,-.78,false],
      [11.21,-5.61,4.20,2.87,.89,-.78,false],[7.73,1.05,6.15,3.65,1.12,.78,false],
      [1.86,8.12,6.86,3.53,1.07,.78,false],[-5.03,2.59,5.53,3.22,.87,-.78,false],
      [-10.02,6.81,5.89,3.78,1.10,-.78,true],[-13.7,1.26,2.29,1.91,.76,.78,false]
    ]:[
      [-10.68,-4.39,4.76,2.94,1.04,.78,false],[-6.43,-5.30,4.06,2.73,.95,.78,false],
      [-.82,-9.14,5.86,3.60,1.10,.78,true],[6.16,-8.88,5.17,3.53,1.11,.78,true],
      [9.42,-5.34,5.01,3.46,1.14,.78,true],[13.25,-5.42,2.71,2.59,.82,.78,false],
      [-6.58,2.52,6.63,3.86,1.13,-.78,false],[-.90,8.13,6.71,4.05,1.10,-.78,false],
      [7.11,10.65,6.77,3.92,1.13,-.78,false],[12.22,6.71,5.52,3.55,1.12,.78,true],
      [8.07,2.81,4.90,3.25,.85,.78,false]
    ];
    for(const [x,d,w,l,h,turn,hasFans] of equipmentPlan){
      const f=frame(roof,cx+x,z+d,turn);
      f.box(m.darkStone,0,deckY+.07,0,w+.15,.27,l+.17);
      f.box(m.paleMetal,0,deckY+.16+h*.5,0,w,h,l);
      f.box(m.silver,0,deckY+.16+h,0,w+.105,.088,l+.076);
      if(!map){
        if(hasFans){
          const fans=Math.max(2,Math.floor(w/2.18));
          for(let j=0;j<fans;j++){
            const a=w*((j+.5)/fans-.5),r=Math.min(.903,l*.275),o=f.at(a,deckY+h+.212,0);
            circle(roof,fanMetal,o.x,o.y,o.z,r,.031);
            for(let k=-3;k<=3;k++){
              const offset=k*r*.238,b=2*Math.sqrt(r*r-offset*offset);
              f.box(m.frame,a+offset,deckY+h+.235,0,.043,.022,b);
            }
          }
        }else{
          f.box(m.frame,0,deckY+h+.219,0,.044,.021,l*.97);
          for(const u of [-.26,.26])f.box(m.frame,w*u,deckY+h+.219,0,.043,.021,l*.97);
        }
        for(const direction of [-1,1])f.box(m.mesh,direction*w*.502,deckY+h*.50,0,.037,h*.58,l*.78);
      }
    }
    const core=frame(roof,cx+(east?1.08:-1.72),z+(east?.14:.37),east?.78:-.78);
    core.box(m.concrete,0,deckY+.57,0,9.15,1.11,3.73);
    core.box(m.cap,0,deckY+1.16,0,9.29,.109,3.90);
    for(const s of [-1,1]){
      core.box(m.silver,s*2.53,deckY+1.22,0,.046,.06,3.78);
      core.box(m.graphite,0,deckY+.62,s*1.907,1.07,1.03,.038);
    }
    for(const x of [-2.2,.05,2.29]){
      for(const d of [13.04,16.13]){
        const dx=cx+x+(east?.44:.94);
        box(roof,m.paleMetal,dx,deckY+.495,z+d,1.77,.74,2.20);
        box(roof,fanMetal,dx,deckY+.881,z+d,1.48,.043,1.87);
        if(!map)for(let k=0;k<7;k++)box(roof,m.frame,dx+(k-3)*.205,deckY+.906,z+d,.022,.023,1.82);
      }
    }
    if(!map){
      for(const [x,z0,a,b] of [[-9,1,-9,12],[-9,12,-3,12],[4,-12,10,-12],[10,-12,10,-4],[9,6,4,6],[4,6,4,10]]){
        const u=v(cx+x,deckY+.25,z+z0),w=v(cx+a,deckY+.25,z+b);
        beam(roof,m.satin,u,w,.098,.081,columnGeo);
        for(let i=1;i<Math.ceil(u.distanceTo(w)/1.66);i++){
          const foot=u.clone().lerp(w,i/Math.ceil(u.distanceTo(w)/1.66));
          box(roof,m.graphite,foot.x,deckY+.097,foot.z,.236,.172,.214);
        }
      }
    }
    return {height:high,deck:deckY,units:equipmentPlan.length+6};
  }
  function supports(p,cx,start,z){
    const shaft=group(cx>0?"lippo_supports_east":"lippo_supports_west",p);
    const caps=[];
    for(const [i,[x,d]] of columns.entries()){
      const frontSide=d>0,side=Math.abs(x)>10;
      const base=frontSide?((i===5||i===8)?.12:.62):(i%3===0?.72:4.95);
      const top=start+(cx>0&&frontSide&&i%3!==0?5.55:0);
      const r=frontSide?1.04:.92,xx=cx+x,zz=z+d;
      circle(shaft,m.silver,xx,(top+base)/2,zz,r,top-base);
      for(const [offset,rad,h] of [[-1.17,r+.064,.29],[-.88,r+.297,.22],[-.637,r+.342,.15],
        [-.445,r+.46,.167],[-.142,r+.485,.22]]){
        circle(shaft,m.satin,xx,top+offset,zz,rad,h);
      }
      circle(shaft,m.darkStone,xx,base+.115,zz,r+.103,.23);
      if(!map){
        const n=frontSide?7:6;
        for(let j=1;j<n;j++)circle(shaft,m.cap,xx,lerp(base,top-.90,j/n),zz,r+.005,.020);
        for(let j=0;j<8;j++){
          const a=tau*j/8;
          const u=xx+r*1.001*Math.cos(a),b=zz+r*1.001*Math.sin(a);
          beam(shaft,m.frame,v(u,base+.18,b),v(u,top-1.16,b),.015,.018);
          if(frontSide){
            const gx=xx+(r+.25)*Math.cos(a),gz=zz+(r+.25)*Math.sin(a);
            box(shaft,m.darkStone,gx,top-.575,gz,.114,.289,.107,Math.PI/2-a);
          }
        }
      }
      if(frontSide||side)caps.push([xx,top,zz]);
    }
    return caps;
  }
  function tower(p,cx,z,east){
    const night=group(east?"lippo_east_office_lights":"lippo_west_office_lights",lamps);
    const elevation=east?eastPlan:westPlan,roofTop=east?186:172;
    const baseShape=outline(cx,z,establish(east));
    solid(p,m.cap,soffitWarm,baseShape,levels.podium4-.40,levels.podium4+.06);
    const columns=supports(p,cx,levels.podium4-.28,z);
    const shell=group("lippo_floor_glazing",p),plates=group("lippo_cantilever_soffits",p);
    const datums=[];
    let index=0,prev=null;
    for(const [low,high,number,profile] of elevation){
      for(let k=0;k<number;k++){
        const a=lerp(low,high,k/number),b=lerp(low,high,(k+1)/number);
        const style=profile[k],pts=outline(cx,z,style);
        cladding(shell,night,pts,a,b,index,style==="IIII"&&high-low<7.5,cx,z);
        // Setbacks remain exposed as actual top faces. Insets have their own wall and slab edge.
        if(style!==prev){
          polygon(plates,m.cap,pts,a+.013);
          polygon(plates,soffitWarm,pts,a-.092,{bottom:true});
          wall(plates,m.cap,[...pts,pts[0]],a-.094,a+.027);
          if(!map){
            const recessed=style==="IIII";
            const inner=pts.map(([x,z0])=>[cx+(x-cx)*.994,z+(z0-z)*.995]);
            trace(plates,recessed?m.graphite:m.silver,[...inner,inner[0]],a-.123,.090,recessed?.098:.078);
          }
          datums.push([a,style,pts.length]);
        }
        if(k+1===number||profile[k+1]!==style)polygon(plates,m.cap,pts,b-.012);
        prev=style;index++;
      }
    }
    const top=elevation.at(-1)[1];
    const middle=roofTop-1.44;
    cladding(shell,night,outline(cx,z,"IIII",true),top,middle,index,true,cx,z);
    const roof=roofPlant(p,cx,z,roofTop,east);
    return {x:cx,z,height:roofTop,bands:elevation.map(([l,h,n])=>[l,h,n]),floorIntervals:index,datums,columns,roof};
  }
  function establish(east){return east?"IIII":"LRLR";}
  return {west:tower(W,pos.west,0,false),east:tower(E,pos.east,-.07,true)};
};
