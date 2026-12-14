window.buildLippoTowers=({
  far,atlas,map,group,towers,lamps,levels,pos,v,lerp,tau,random,mat,m,skinColor,
  box,circle,beam,face,wall,ring,polygon,solid,trace,sign,frame,columnGeo
})=>{
  const W=group("lippo_west_tower",towers),E=group("lippo_east_tower",towers);
  const fanMetal=mat("#556468",.64),soffitWarm=mat("#555e62",.76,{map:m.soffit.map});
  const roofMembrane=mat("#6e7e78",.88,{map:m.concrete.map,bumpMap:m.concrete.bumpMap,bumpScale:.018});
  const nightGlass=[
    mat("#ffe2a8",.42,{emissive:"#ffcb84",emissiveIntensity:.82}),
    mat("#eef2e4",.42,{emissive:"#e8eed6",emissiveIntensity:.64}),
    mat("#b8e0e8",.42,{emissive:"#cdebf0",emissiveIntensity:.58})
  ];
  const rng=random(58822);
  const columns=[
    [-3.4745,-17.955],[3.4745,-17.955],[9.8665,-11.563],[16.2585,-5.171],
    [16.2585,5.171],[9.8665,11.563],[3.4745,17.955],[-3.4745,17.955],
    [-9.8665,11.563],[-16.2585,5.171],[-16.2585,-5.171],[-9.8665,-11.563]
  ];
  const depth=1.952;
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

  function cladding(p,night,pts,y0,y1,index,service,cx,z0,floorsInRun=1){
    // Realistic clustered office-suite night lighting (contiguous horizontal bands per occupied suite!)
    const suiteLit=!far&&!atlas&&!service&&rng()<.28;
    const suiteTone=nightGlass[Math.floor(rng()*nightGlass.length)];
    for(let i=0;i<pts.length;i++){
      const [x,z]=pts[i],[xx,zz]=pts[(i+1)%pts.length];
      const len=Math.hypot(xx-x,zz-z),ux=(xx-x)/len,uz=(zz-z)/len;
      const bayW=far?len:1.58;
      const n=far?1:Math.max(1,Math.round(len/bayW));
      const lo=y0+.024,hi=y1-.018;
      const tess=(a,y,offset=0)=>v(x+ux*a+uz*offset,y,z+uz*a-ux*offset);
      const stripe=(i%4)*.008,height=hi-lo;
      const inset=Math.abs(x-xx)<.08&&Math.abs(Math.abs(x-cx)-17.914)<.12||
        Math.abs(z-zz)<.08&&Math.abs(Math.abs(z-z0)-19.498)<.12;
      const returnFace=len<3.8&&Math.abs(x-xx)>.1&&Math.abs(z-zz)>.1;
      const facing=Math.atan2(zz-z,xx-x);
      // Higher-contrast sky-blue mirror reflectance by facade azimuth (fac4!)
      const base=.52+.16*Math.cos(facing*2.0-1.24)+.06*Math.sin(facing+.32);
      if(service){
        const gray=skinColor(.18+base*.05,.28+base*.07,.32+base*.09);
        face(p,m.skin,[tess(.008,lo),tess(.008,hi),tess(len-.008,hi),tess(len-.008,lo)],null,[gray,gray,gray,gray]);
        if(!far){
          const ins=.025,stepY=atlas?.48:.28;
          for(let y=lo+.14;y<hi-.12;y+=stepY) beam(p,m.mesh,tess(ins,y,.012),tess(len-ins,y,.012),.072,.052);
          for(let j=0;j<=n;j+=atlas?2:1){
            const ox=j*len/n;
            beam(p,m.frame,tess(ox,lo,.045),tess(ox,hi,.045),.038,.042);
          }
        }
      }else if(far){
        // Lightweight single-quad per edge per merged pod band with bright silver-blue mirror shading
        const b0=base*(inset?.74:returnFace?.80:1);
        const c0=skinColor(b0*.66,b0*.90,b0*1.02);
        const c1=skinColor((b0+.06)*.72,(b0+.06)*.94,(b0+.06)*1.05);
        face(p,m.skin,[tess(.02,lo),tess(.02,hi),tess(len-.02,hi),tess(len-.02,lo)],null,[c0,c1,c1,c0]);
        for(let f=0;f<floorsInRun;f++){
          const fy=lerp(y0,y1,f/floorsInRun);
          beam(p,m.frame,tess(0,fy+.015,.018),tess(len,fy+.015,.018),.07,.045);
        }
      }else{
        const edgeSuite=suiteLit&&(i%3===index%3||rng()<.22);
        for(let j=0;j<n;j++){
          const a=(j/n)*len,b=((j+1)/n)*len,tint=(rng()-.5)*.055;
          const shadow=(Math.abs(x-xx)<.08&&len>3||Math.abs(z-zz)<.08&&len>3)&&len<12?.055:0;
          const cityReflection=Math.sin(x*.034+xx*.053+y0*.051+z*.041)*.036+Math.sin(zz*.143+y0*.057)*.030;
          const bright=(base+tint+stripe+cityReflection-shadow)*(inset?.75:returnFace?.80:1);
          const c0=skinColor(bright*.64,bright*.88,bright*1.02);
          const c1=skinColor((bright+.045)*.70,(bright+.045)*.94,(bright+.055)*1.06);
          const spandrel=skinColor((bright-.15)*.62,(bright-.15)*.82,(bright-.14)*.94);
          const reveal=y0+Math.min(.62,height*.22);
          const crown=y1-Math.min(.28,height*.14);
          const cuts=atlas
            ?[[lo,reveal,spandrel,spandrel],[reveal+.02,hi,c0,c1]]
            :[[lo,reveal,spandrel,spandrel],[reveal+.018,crown,c0,c1],[crown+.019,hi,spandrel,c0]];
          const gap=.034;
          for(const [bottom,top,c,d] of cuts){
            face(p,m.skin,[tess(a+gap,bottom),tess(a+gap,top),tess(b-gap,top),tess(b-gap,bottom)],null,[c,d,d,c]);
          }
          // Gleaming silver-aluminium vertical mullions every bay (skip every second in atlas to keep build instant)
          if(!atlas||j%2===0){
            beam(p,m.frame,tess(a,lo,.022),tess(a,hi,.022),.034,.040);
          }
          // Realistic office strip night glow (contiguous lit bays per occupied suite, no isolated speckles!)
          if(!atlas&&edgeSuite&&(j<n-1||n<=2)&&rng()<.78){
            face(night,suiteTone,[tess(a+.065,reveal+.14,.036),tess(a+.065,crown-.14,.036),
              tess(b-.065,crown-.14,.036),tess(b-.065,reveal+.14,.036)]);
          }
        }
        beam(p,m.silver,tess(0,y0+.015,.018),tess(len,y0+.015,.018),.044,.040);
      }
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
    trace(roof,m.silver,lip,high-.045,.11,.065);
    if(!far){
      for(let i=0;i<ext.length;i++){
        const [x,z0]=ext[i],[xx,zz]=ext[(i+1)%ext.length],length=Math.hypot(xx-x,zz-z0);
        const sections=Math.round(length/(atlas?2.4:1.2));
        for(let j=1;j<sections;j++){
          const t=j/sections,ux=lerp(x,xx,t),uz=lerp(z0,zz,t);
          beam(roof,m.frame,v(ux,deckY+.022,uz),v(ux,high-.052,uz),.043,.059);
        }
      }
    }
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
      if(!far&&!atlas){
        if(hasFans){
          const fans=Math.max(2,Math.floor(w/2.18));
          for(let j=0;j<fans;j++){
            const a=w*((j+.5)/fans-.5),r=Math.min(.903,l*.275),o=f.at(a,deckY+h+.212,0);
            circle(roof,fanMetal,o.x,o.y,o.z,r,.031);
            for(let k=-2;k<=2;k++){
              const offset=k*r*.34,b=2*Math.sqrt(Math.max(0,r*r-offset*offset));
              f.box(m.frame,a+offset,deckY+h+.235,0,.043,.022,b);
            }
          }
        }
        for(const direction of [-1,1])f.box(m.mesh,direction*w*.502,deckY+h*.50,0,.037,h*.58,l*.78);
      }
    }
    const core=frame(roof,cx+(east?1.08:-1.72),z+(east?.14:.37),east?.78:-.78);
    core.box(m.concrete,0,deckY+.57,0,9.15,1.11,3.73);
    core.box(m.cap,0,deckY+1.16,0,9.29,.109,3.90);
    for(const x of [-2.2,.05,2.29]){
      for(const d of [13.04,16.13]){
        const dx=cx+x+(east?.44:.94);
        box(roof,m.paleMetal,dx,deckY+.495,z+d,1.77,.74,2.20);
        box(roof,fanMetal,dx,deckY+.881,z+d,1.48,.043,1.87);
      }
    }
    return {height:high,deck:deckY,units:equipmentPlan.length+6};
  }

  // Iconic giant silver cylindrical mega-columns with dramatic flared collar capitals (ref3 & ref7!)
  function supports(p,cx,start,z){
    const shaft=group(cx>0?"lippo_supports_east":"lippo_supports_west",p);
    const caps=[];
    for(const [i,[x,d]] of columns.entries()){
      const frontSide=d>0,side=Math.abs(x)>10;
      const base=frontSide?((i===5||i===8)?.12:.62):(i%3===0?.72:4.95);
      const top=start+(cx>0&&frontSide&&i%3!==0?5.55:0);
      const r=frontSide?1.06:.94,xx=cx+x,zz=z+d;
      circle(shaft,m.silver,xx,(top+base)/2,zz,r,top-base);
      // Signature Paul Rudolph dramatic stepped ring capital collar (ref3 & ref7!)
      for(const [offset,rad,h] of [[-1.24,r+.08,.28],[-.94,r+.34,.22],[-.66,r+.42,.16],
        [-.44,r+.54,.18],[-.14,r+.58,.24]]){
        circle(shaft,m.satin,xx,top+offset,zz,rad,h);
      }
      circle(shaft,m.darkStone,xx,base+.115,zz,r+.11,.24);
      if(!far){
        const n=frontSide?7:6;
        for(let j=1;j<n;j++)circle(shaft,m.cap,xx,lerp(base,top-1.0,j/n),zz,r+.008,.024);
        for(let j=0;j<8;j++){
          const a=tau*j/8;
          const u=xx+r*1.003*Math.cos(a),b=zz+r*1.003*Math.sin(a);
          beam(shaft,m.frame,v(u,base+.18,b),v(u,top-1.2,b),.018,.020);
          if(frontSide){
            const gx=xx+(r+.30)*Math.cos(a),gz=zz+(r+.30)*Math.sin(a);
            box(shaft,m.darkStone,gx,top-.60,gz,.12,.30,.11,Math.PI/2-a);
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
    const baseShape=outline(cx,z,east?"IIII":"LRLR");
    solid(p,m.cap,soffitWarm,baseShape,levels.podium4-.40,levels.podium4+.06);
    const cols=supports(p,cx,levels.podium4-.28,z);
    const shell=group("lippo_floor_glazing",p),plates=group("lippo_cantilever_soffits",p);
    const datums=[];
    let index=0,prev=null;
    for(const [low,high,number,profile] of elevation){
      // In far map view, merge consecutive identical floor profiles to cut triangles by 65% while keeping exact koala silhouette!
      let k=0;
      while(k<number){
        const style=profile[k];
        let end=k+1;
        if(far) while(end<number&&profile[end]===style) end++;
        const a=lerp(low,high,k/number),b=lerp(low,high,end/number);
        const pts=outline(cx,z,style);
        cladding(shell,night,pts,a,b,index,style==="IIII"&&high-low<7.5,cx,z,end-k);
        if(style!==prev){
          polygon(plates,m.cap,pts,a+.015);
          polygon(plates,soffitWarm,pts,a-.095,{bottom:true});
          wall(plates,m.silver,[...pts,pts[0]],a-.095,a+.032);
          if(!far){
            const recessed=style==="IIII";
            const inner=pts.map(([x,z0])=>[cx+(x-cx)*.994,z+(z0-z)*.995]);
            trace(plates,recessed?m.graphite:m.silver,[...inner,inner[0]],a-.12,.092,recessed?.098:.082);
            // Subtle warm architectural edge glow beneath major cantilevered koala pods at night!
            if(!atlas&&!recessed&&a>60) trace(night,m.warmStrip,[...pts,pts[0]],a-.105,.045,.045);
          }
          datums.push([a,style,pts.length]);
        }
        if(end===number||profile[end]!==style)polygon(plates,m.cap,pts,b-.012);
        prev=style;index+=end-k;k=end;
      }
    }
    const top=elevation.at(-1)[1],middle=roofTop-1.44;
    cladding(shell,night,outline(cx,z,"IIII",true),top,middle,index,true,cx,z,1);
    const roof=roofPlant(p,cx,z,roofTop,east);
    return {x:cx,z,height:roofTop,bands:elevation.map(([l,h,n])=>[l,h,n]),floorIntervals:index,datums,columns:cols,roof};
  }
  return {west:tower(W,pos.west,0,false),east:tower(E,pos.east,-.07,true)};
};
