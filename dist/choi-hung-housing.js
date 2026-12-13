window.buildChoiHungHousing=({
  T,map,buildings,plan,stats,m,tex,mat,group,frame,rect,shape,slab,perimeter,face,box,line,beam,fence,random,label,v,cylinder
})=>{
  const roundedPaint=mat("#ddd4c3",.91,{map:m.white.map,bumpMap:m.white.bumpMap,bumpScale:.019});
  const shade=mat("#b2b6a9",.94),brick=mat("#b77a68",.89,{map:m.white.map});
  const ventilator=mat("#646b67",.63,{metalness:.28});
  const faded=mat("#82796c",.91,{map:m.warmed.map});
  const flatTex=new Map();
  const high=plan.filter(b=>b.kind==="x"||b.kind==="z");
  const low=plan.filter(b=>b.kind==="low");
  const palettes=[
    [0,1,2,3,4],[0,1,2,3,8],[0,5,2,3,4],[0,1,6,3,4],
    [0,1,2,3,8],[0,1,2,3,4],[0,5,2,3,4],[0,1,2,3,4]
  ];
  const nBay=7,treeHeight=3.64;
  const bandIndex=(b,story)=>palettes[b.palette][Math.min(4,Math.floor(story/4))];
  const area=outline=>outline.reduce((sum,a,i)=>{
    const b=outline[(i+1)%outline.length];return sum+a[0]*b[1]-b[0]*a[1];
  },0);
  const atGround=(o,b)=>b.base+Math.max(0,o);
  const bandColors=["#c9a382","#e4deb9","#c0d2bd","#a9c6d4","#c8bccd","#cebfa4","#b3c5ad","#ba8881","#d0c8c3"];

  function bayCells(length,core,n=nBay){
    const level=[];
    const wg=(length/2-core/2)/n;
    for(const s of [-1,1]){
      for(let i=0;i<n;i++){
        const a=core/2+i*wg;
        const shape=i===0||i===3?[[0,.33,false],[.33,1,true]]:[[0,.66,true],[.66,1,false]];
        for(const [r,R,wide] of shape){
          const u=s*(a+wg*r),U=s*(a+wg*R);
          level.push({x:Math.min(u,U),X:Math.max(u,U),wide,red:!wide&&(i===0||i===n-1)});
        }
      }
    }
    return level.sort((a,b)=>a.x-b.x);
  }
  function mapElevation(f,spec,w,h,storeys,facade,low=false){
    const key=`${storeys}:${facade?spec.palette%5:"plain"}:${low}`;
    if(!flatTex.has(key)){
      const palette=facade?palettes[spec.palette]:[8,8,8,8,8];
      const tx=tex(1024,low?256:512,(g,W,H)=>{
        const rnd=random(986+spec.palette),floorHeight=H/(storeys+.13),core=low?0:52,cells=bayCells(W,core,low?10:7);
        g.fillStyle="#d8d2c2";g.fillRect(0,0,W,H);
        for(let i=0;i<storeys;i++){
          const y=H-(i+1)*floorHeight;
          const tone=palette[Math.min(4,Math.floor(i/4))],bg=bandColors[tone];
          for(const cell of cells){
            const x=cell.x+W/2+1.8,u=cell.X-cell.x-3.2;
            g.fillStyle=cell.wide?bg:(i===0&&!low?"#a29988":"#c6c3b5");
            g.fillRect(x,y+floorHeight*.16,u,floorHeight*.68);
            const wy=y+floorHeight*.15,wh=floorHeight*(cell.wide?.24:.47);
            const k=cell.wide?5:3;
            for(let j=0;j<k;j++){
              g.fillStyle=["#4d5f61","#697375","#727470","#425455","#929a8d","#626f68"][Math.floor(rnd()*6)];
              g.fillRect(x+u*j/k,wy,u/k-1.2,wh);
            }
            if(!cell.wide&&rnd()<.37){
              g.fillStyle="#a8a79c";g.fillRect(x+u*.61,y+floorHeight*.46,u*.25,floorHeight*.25);
              g.fillStyle="#696a63";g.fillRect(x+u*.66,y+floorHeight*.50,u*.16,floorHeight*.14);
            }
          }
          if(core){
            g.fillStyle=facade?"#a96353":"#888b77";
            g.fillRect(W/2-core/2+2,y+floorHeight*.15,core-4,floorHeight*.71);
            g.fillStyle="#dbd5c6";
            for(let n=1;n<12;n++)g.fillRect((W-core)/2+core*n/12,y+floorHeight*.13,1.8,floorHeight*.74);
          }
        }
      },false);
      flatTex.set(key,mat("#f3eee1",.86,{map:tx}));
    }
    face(f.p,flatTex.get(key),[f.at(-w/2,0,0),f.at(w/2,0,0),f.at(w/2,h,0),f.at(-w/2,h,0)],
      [[0,0],[1,0],[1,1],[0,1]]);
  }
  function plaque(f,u,y,d,spec,w=4.4){
    f.box(m.paleBlue,u,y,d-.037,w,.99,.088);
    label(f,u,y,d+.009,w-.10,.88,[spec.name,spec.en.toUpperCase()],{color:"#3c4946",factor:.72});
  }
  function household(f,cell,y,h,b,front,r,detailed){
    const x=cell.x+.087,X=cell.X-.087,u=(x+X)*.5,w=X-x,wide=cell.wide,redCore=cell.red&&front;
    const plinth=wide?(b.low?.94:h*.61):h*.248;
    const top=h-.105,glassHigh=top-plinth;
    const finish=redCore?m.lattice:wide?m.band[b.tint]:r()<.19?roundedPaint:m.white;
    const glaze=m.panes[Math.floor(r()*m.panes.length)];
    f.box(finish,u,y+plinth*.50,.013,w,plinth-.008,.244);
    f.box(m.warmed,u,y+plinth-.006,.006,w+.011,.049,.262);
    f.box(m.dark,u,y+(top+plinth)*.50,-.252,w,glassHigh,.021);
    const count=wide?5:3;
    const sashWidth=w/count;
    for(let i=0;i<count;i++){
      const U=x+(i+.5)*sashWidth,dy=wide&&((i===0||i===4)&&r()<.30)?.078:0;
      const clr=r()<.32?m.panes[Math.floor(r()*m.panes.length)]:glaze;
      f.box(clr,U,y+plinth+glassHigh*.50+dy*.08,-.173+dy,sashWidth-.030,glassHigh-.048,.036);
      if(detailed&&r()<.36){
        const apron=r()<.30?m.cloth[Math.floor(r()*m.cloth.length)]:roundedPaint;
        f.box(apron,U+sashWidth*.07,y+plinth+glassHigh*.58,-.150+dy,sashWidth*(.26+r()*.49),glassHigh*(.22+r()*.45),.011);
      }
    }
    if(!detailed){
      if(!wide&&r()<.34){
        const ax=u+(r()-.5)*w*.51,ay=y+plinth+.33;
        f.box(roundedPaint,ax,ay,.067,.61,.439,.34);
        f.box(ventilator,ax,ay,.249,.32,.296,.024);
      }
      return;
    }
    const frameTint=r()<.18?m.railing:m.metal;
    for(let i=0;i<=count;i++)f.box(frameTint,x+i*sashWidth,y+(top+plinth)*.50,-.136,.024,glassHigh,.066);
    f.box(frameTint,u,y+top-.024,-.139,w,.033,.077);
    f.box(frameTint,u,y+plinth+.033,-.139,w,.036,.077);
    if(!wide&&r()<.53){
      const n=9;
      for(let i=1;i<n;i++)f.box(frameTint,x+w*i/n,y+(top+plinth)*.50,-.009,.019,glassHigh-.061,.024);
      f.box(frameTint,u,y+plinth+.17,-.008,w,.019,.025);
    }
    if((!wide&&r()<.55)||(wide&&r()<.22)){
      const ax=u+(r()>.47?-1:1)*w*.27,ay=y+plinth+(wide?.18:.42);
      f.box(roundedPaint,ax,ay,.046,.61,.441,.38);
      f.box(faded,ax,ay-.251,.013,.72,.046,.38);
      f.box(m.foil,ax,ay,.256,.571,.410,.053);
      f.box(ventilator,ax,ay,.288,.318,.293,.024);
      for(let k=-3;k<=3;k++)f.box(m.metal,ax,ay+k*.039,.303,.292,.014,.010);
      f.box(m.metal,ax+.220,ay,.278,.099,.267,.064);
      f.box(m.rust,ax-.207,ay-.270,.044,.045,.116,.40);
      const cableX=ax+.337;
      line(f,m.railing,[ax+.287,ay-.044,.080],[cableX,y+.072,.018],.014,.015,cylinder);
    }
    if(!wide&&r()<.32){
      const a=x+.16,b=X-.16,gy=y+plinth+.208,d=.365+r()*.18;
      const clothN=2+Math.floor(r()*4);
      line(f,m.railing,[a,gy-.18,.135],[a,gy,d],.022);
      line(f,m.railing,[b,gy-.18,.135],[b,gy,d],.022);
      line(f,m.railing,[a,gy,d],[b,gy,d],.021);
      for(let j=0;j<clothN;j++){
        const col=m.cloth[Math.floor(r()*m.cloth.length)],gap=(b-a)/clothN,c=a+(j+.52)*gap;
        const drop=.18+r()*.52,half=gap*(.27+r()*.17),bend=r()*.066;
        const points=[f.at(c-half,gy,d),f.at(c+half,gy-.008,d),f.at(c+half*.89,gy-drop,d+bend),f.at(c-half*.86,gy-drop+.03,d+bend*.66)];
        face(f.p,col,points);face(f.p,col,points,null,true);
      }
    }
    if(r()<.095){
      const ax=x+.18+r()*(w-.36);
      f.box(m.rust,ax,y+.021,.158,.028,.062,.182);
      f.box(m.warmed,ax,y-plinth*.08,.142,.058,.16,.160);
    }
  }
  function core(f,span,y,h,accent,quality){
    const step=span/12;
    if(quality){
      for(let k=0;k<=12;k++)f.box(m.white,(k-6)*step,y+h*.5,.08,.058,h,.241);
      for(let k=0;k<10;k++)f.box(accent,0,y+(k+.51)*h/10,.018,span,h/10*.26,.213);
      for(let k=0;k<12;k++)if(k%3===1)f.box(accent,(k-5.50)*step,y+h*.50,.026,.038,h,.128);
    }else{
      f.box(accent,0,y+h*.50,.024,span,h,.24);
      for(let k=-5;k<=5;k++)f.box(m.warmed,k*step,y+h*.50,.158,.046,h,.041);
    }
  }
  function handRailOnPath(p,outline,y,rail){
    for(let i=0;i<outline.length;i++){
      const [x,z]=outline[i],[X,Z]=outline[(i+1)%outline.length],d=Math.hypot(x-X,z-Z);
      if(d<.2)continue;
      beam(p,rail,v(x,y+.63,z),v(X,y+.63,Z),.036,.036);
      if(!map){
        beam(p,rail,v(x,y+.36,z),v(X,y+.36,Z),.028,.028);
        for(let j=0;j<d;j+=1.72){
          const r=j/d,xx=x+(X-x)*r,zz=z+(Z-z)*r;
          box(p,rail,xx,y+.334,zz,.031,.660,.031);
        }
      }
    }
  }
  function tarServices(f,w,d,top,j){
    const metal=m.foil,blocks=[
      [[0.0,1.7,5.45,5.50,2.40],[-w*.33,-d*.16,3.0,3.1,1.35],[w*.36,d*.07,1.85,2.6,.74]],
      [[-.65,-.3,5.64,6.65,2.33],[w*.28,d*.12,2.61,2.2,1.40],[-w*.35,-d*.12,2.7,3.55,.91]],
      [[.09,1.7,5.23,7.18,2.28],[w*.24,d*.14,1.91,2.3,1.13],[-w*.30,d*.14,2.06,3.2,.96]]
    ][j%3];
    for(const [x,z,a,b,h] of blocks){
      f.box(m.white,x,top+h*.5,z,a,h,b);
      f.box(m.grey,x,top+h+.04,z,a+.14,.126,b+.15);
      if(!map){
        f.box(m.metal,x+.14,top+h*.37,z+b/2+.027,.639,h*.57,.061);
        f.box(m.dark,x-.38,top+h*.59,z-b/2-.015,.573,.23,.072);
        f.box(m.railing,x+.42,top+h+.16,z+b*.27,.56,.154,.612);
      }
    }
    if(!map){
      for(const [z,color] of [[-.27*d,m.foil],[.27*d,m.rust],[.34*d,m.railing]]){
        line(f,color,[-w*.46,top+.27,z],[w*.46,top+.27,z],.055,.055,cylinder);
        for(let x=-w*.45;x<w*.47;x+=3.9)f.box(m.grey,x,top+.11,z,.405,.22,.422);
      }
      for(const x of [-w*.435,w*.435]){
        line(f,m.metal,[x,top+.25,-d*.36],[x,top+.25,d*.38],.044,.044,cylinder);
        for(const z of [d*.09,d*.27,-d*.35])f.box(m.grey,x,top+.062,z,.49,.16,.49);
      }
    }
  }

  function tower(o){
    const p=group("choi_hung_"+o.id,buildings),a=o.kind==="z"?-Math.PI/2:0,f=frame(p,0,0,a),[u0,u1,d0,d1]=o.bounds;
    const uc=(u0+u1)/2,dc=(d0+d1)/2,w=u1-u0,depth=d1-d0,yGround=o.base,roof=o.roof,lower=atGround(treeHeight,o);
    const tall=(roof-lower)/(o.floors-1);
    const planeAt=f.at(uc,0,dc),topFrame=frame(p,planeAt.x,planeAt.z,a);
    const isPrimary=o.id==="tan-fung"||o.id==="chi-mei";
    const isInner=isPrimary||o.id==="luk-ching"||o.id==="pak-suet";
    const cells=bayCells(w,4.72);
    box(p,m.white,planeAt.x,(yGround+lower)/2,planeAt.z,o.kind==="x"?w-.37:depth-.32,lower-yGround,o.kind==="x"?depth-.32:w-.37);
    // The end stair wings and the central shafts are registered to the measured outline.
    slab(p,m.white,m.grayRoof,o.outline,roof-.44,roof);
    perimeter(p,m.white,o.outline,roof-.035,roof+.37);
    handRailOnPath(p,o.outline,roof+.31,m.metal);
    tarServices(topFrame,w,depth,roof,o.palette);
    for(const side of [-1,1]){
      const origin=f.at(uc,0,side<0?d0:d1);
      const elevation=frame(p,origin.x,origin.z,a+(side<0?Math.PI:0));
      const facade=side===o.front;
      if(map){
        // This façade uses a projected canvas in the city-scale scene.
        const yShift=group("choi_hung_map_facade",p);
        yShift.position.y=lower;
        mapElevation(frame(yShift,origin.x,origin.z,elevation.a),o,w,roof-lower,o.floors-1,facade);
      }else{
        const accent=facade?o.id==="chi-mei"?brick:m.lattice:shade;
        const rng=random(1041+o.palette*309+side*155);
        const detailed=isPrimary||(facade&&(isInner||o.id==="chui-king"));
        for(let j=0;j<o.floors-1;j++){
          const y=lower+j*tall;
          const colors={...o,tint:facade?bandIndex(o,j):(j<3?5:8)};
          elevation.box(m.white,0,y+.055,.018,w,.14,.53);
          core(elevation,4.55,y+.18,tall-.290,accent,isPrimary&&facade);
          for(const [i,c] of cells.entries()){
            if(i>0){
              elevation.box(m.white,c.x,y+tall*.50,.018,i%4===0?.19:.119,tall,.49);
            }
            household(elevation,c,y+.13,tall-.135,colors,facade,rng,detailed&&(isPrimary||i%4!==1));
          }
        }
        for(let j=-8;j<=8;j++){
          const u=j*w/17;
          elevation.box(m.warmed,u,yGround+1.58,.020,.46,3.0,.55);
          if(j!==0&&j%4!==0){
            elevation.box(m.panes[6],u+.99,yGround+1.68,.189,1.64,1.48,.036);
            elevation.box(m.metal,u+.99,yGround+1.68,.22,.048,1.6,.098);
            elevation.box(m.white,u+.99,yGround+.69,.169,1.69,.31,.12);
          }
        }
        plaque(elevation,1.79,yGround+2.58,.239,o);
        if(isPrimary){
          const g=-w*.245;
          elevation.box(m.paleBlue,g,yGround+1.39,.222,1.43,2.55,.106);
          for(let k=0;k<12;k++)elevation.box(m.metal,g+(k-5.5)*.104,yGround+1.52,.286,.021,2.3,.045);
        }
      }
      if(!map){
        for(const x of [-w/2+1.10,-w*.250,w*.247,w/2-1.05]){
          elevation.box(m.warmed,x,(yGround+roof)*.5,.163,.074,roof-yGround-.75,.076);
          for(let j=0;j<o.floors-1;j+=2){
            elevation.box(m.metal,x,lower+j*tall+.42,.182,.102,.041,.102);
          }
        }
      }
    }
    for(const end of [-1,1]){
      const u=end<0?u0:u1,dir=end<0?1:-1,te=3.47;
      const d=dc+o.front*2.29;
      f.box(m.white,u+dir*.17,(lower+roof)*.5,dc,.461,roof-lower,depth);
      f.box(m.warmed,u+dir*.29,(lower+roof)*.5,d+o.front*3.91,.472,roof-lower,.219);
      const bal=f.at(u+end*te*.51,0,d);
      const out=frame(p,bal.x,bal.z,a+end*Math.PI/2);
      const faceZ=te*.5;
      for(let floor=0;floor<o.floors-1;floor++){
        const y=lower+floor*tall;
        out.box(m.white,0,y-.045,0,7.74,.285,te);
        out.box(m.white,0,y+.123,faceZ-.10,7.61,.425,.213);
        if(!map){
          fence(out,-3.64,3.64,y+.31,faceZ-.081,{height:.76,step:isInner?.176:.297,paint:m.railing});
          for(const side of [-1,1]){
            const wout=out.at(side*3.74,0,0);
            const sideFrame=frame(p,wout.x,wout.z,out.a+side*Math.PI/2);
            fence(sideFrame,-faceZ+.09,faceZ-.138,y+.025,0,{height:.96,step:isInner?.18:.32,paint:m.railing});
          }
          if(isInner){
            const n=13;
            for(let k=0;k<n;k++){
              const x=(k/n-.5)*6.91,yStep=y+(k+.48)*tall/n;
              out.box(m.warmed,floor%2===0?x:-x,yStep,0,6.92/n+.026,.136,1.31);
            }
          }
        }
      }
      out.box(m.white,0,(roof+lower)*.5,faceZ-.05,.19,roof-lower,.226);
    }
    stats[o.id]={base:yGround,roof,floors:o.floors,roofArea:Math.abs(area(o.outline))/2};
  }

  function groundLow(o,p,y,high){
    const spanA=o.id==="kam-pik"?[-105.04,-87.18,-140.7,.9]:o.id==="kam-wah"?[-20.70,-2.61,3.0,115]:[.22,17.66,-240,-129];
    const [a,b,c,d]=spanA;
    const rz=o.id==="kam-pik"?-20.2:o.id==="kam-wah"?9.85:-134.8;
    for(const x of [a+.54,a+3.05,b-3.2,b-.61])for(let z=c+.64;z<d;z+=5.47){
      if(Math.abs(z-rz)<4.6)continue;
      box(p,m.white,x,y+(high-y)*.49,z,.58,high-y-.091,.68);
      box(p,m.warmed,x,y+.43,z,.605,.86,.703);
      box(p,m.grey,x,y+.055,z,.63,.107,.736);
    }
    for(const z of [c+.53,d-.83]){
      box(p,m.white,(a+b)/2,y+1.34,z,b-a-1.04,2.70,.43);
    }
    const walls=[[a+3.47,b-3.31]];
    const runs=[[c+.81,rz-4.42],[rz+4.42,d-.93]];
    for(const [a,b] of walls)for(const [start,end] of runs){
      if(end<=start)continue;
      box(p,m.interior,(a+b)/2,y+1.43,(start+end)/2,b-a,2.83,end-start);
    }
    for(const q of [a,b]){
      const f=frame(p,q,rz,q===a?-Math.PI/2:Math.PI/2);
      for(const x of [-3.97,3.97])f.box(m.white,x,y+(high-y)*.50,.036,.69,high-y,.69);
      f.box(m.white,0,y+2.91,.19,7.66,.68,.34);
      if(o.id==="kam-pik"){
        label(f,0,y+2.93,.373,6.60,.60,["彩   虹   邨","CHOI HUNG ESTATE"],{color:"#514d40",factor:.83});
        f.box(m.paleYellow,-.33,y+.792,-3.11,1.82,1.55,1.59);
        f.box(m.railing,.72,y+.42,.58,.12,.81,.128);
        for(let j=0;j<8;j++)f.box(j%2?m.white:m.red,.96+j*.4,y+.65,.62,.40,.105,.081);
      }
    }
  }
  function lowHouse(o){
    const p=group("choi_hung_"+o.id,buildings),under=o.base+3.91,span=o.roof-under;
    slab(p,m.white,m.grayRoof,o.outline,o.roof-.34,o.roof,o.holes);
    perimeter(p,m.white,o.outline,o.roof-.018,o.roof+.31);
    handRailOnPath(p,o.outline,o.roof+.38,m.metal);
    if(!map)shape(p,m.warmed,o.outline,under,{bottom:true,holes:o.holes});
    const loops=[area(o.outline)>0?o.outline:o.outline.toReversed(),...o.holes];
    for(const poly of loops)for(let i=0;i<poly.length;i++){
      const [x,z]=poly[i],[X,Z]=poly[(i+1)%poly.length],w=Math.hypot(X-x,Z-z);
      const f=frame(p,(x+X)/2,(z+Z)/2,Math.atan2(Z-z,-(X-x)));
      if(w<8){
        f.box(m.white,0,(under+o.roof)/2,0,w,span,.16);
        continue;
      }
      const count=Math.max(1,Math.round(w/5.31)),pitch=w/count;
      const cells=Array.from({length:count},(_,n)=>({x:(n-count/2)*pitch,X:(n+1-count/2)*pitch,wide:true}));
      if(map){
        const g=group("choi_hung_map_gallery",p);
        g.position.y=under;
        mapElevation(frame(g,(x+X)/2,(z+Z)/2,f.a),o,w,span,o.floors-1,false,true);
        f.box(m.warmed,0,o.base+1.79,-.034,w,3.61,.103);
      }else{
        const rnd=random(1232+i*1372),h=span/(o.floors-1);
        f.box(m.interior,0,(o.roof+under)*.50,-.53,w,span,.041);
        for(let j=0;j<o.floors-1;j++){
          const y=under+j*h;
          f.box(m.white,0,y+.088,-.019,w,.231,.515);
          for(const [k,c] of cells.entries()){
            f.box(m.white,c.x+.42,y+h*.53,-.088,.90,h-.05,.39);
            household(f,{...c,x:c.x+1.03,X:c.X-.39,wide:false},y+.15,h-.19,{low:true,tint:5},false,rnd,w>29||k%2===0);
            f.box(m.band[[5,5,2,8,3,5][j]],(c.x+c.X)*.5+.34,y+.54,.094,pitch-1.28,.94,.286);
            if(k%3===1)f.box(m.white,c.X-.24,y+h*.5,-.04,.45,h,.31);
          }
        }
        if(w>29){
          for(const x of [-w*.36,w*.23])f.box(m.metal,x,(under+o.roof)*.5,.201,.080,span-.28,.082);
          for(let x=-w*.42;x<w*.48;x+=7.8)f.box(m.rust,x,o.roof+.23,-.29,.19,.406,.19);
          f.box(m.rust,0,o.roof+.41,-.23,w*.94,.074,.078);
        }
      }
    }
    if(!map)groundLow(o,p,o.base,under);
    stats[o.id]={base:o.base,roof:o.roof,floors:o.floors,roofArea:Math.abs(area(o.outline))/2};
  }
  for(const o of high)tower(o);
  for(const o of low)lowHouse(o);
};
