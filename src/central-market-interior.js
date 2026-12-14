// Floor openings, the original paired-return grand staircase and preserved
// stall types. Tenant fit-outs are modelled as representative shop interiors.
window.buildCentralMarketInterior=api=>{
  const {
    T,map,studio,hk,section,floors,upperWalk,history,props,electrical,v,range,lerp,random,material,bitmap,
    box,cylinder,beam,instance,frame,quad,slab,rect,rounded,wall,trace,windowBand,label,plantedStrip,skylight,
    levels,atrium,stairBounds,post,leafGeo,treeMat,bark,concrete,white,bone,soffit,grey,greyConcrete,
    frameBlack,steel,trim,grit,stone,slate,oldPlaster,tar,wood,honey,brass,accent,wine,clear,glass,
    laminated,opal,coolLight,soil,moss
  }=api;
  const width=7.0,coat=material("#dcc5a4",.81);
  const wash=material("#a8b79d",.66);
  const grout=material("#b7b6a4",.89);
  const stainless=material("#929a8d",.57,{metalness:.48});
  hk.satin(stainless,.3);
  const clay=material("#b99a7d",.87);
  const terra=material("#be977f",.76);
  const redTile=material("#a55346",.78);
  const woodDark=material("#72604b",.72);
  const lemon=material("#c4a250",.86);
  const dark=material("#3b3c35",.91);
  const upholstery=material("#776a59",.84);
  const warmClinker=material("#694f3d",.88);
  const tile=bitmap(256,(c,n)=>{
    c.fillStyle="#ddd4bc";c.fillRect(0,0,n,n);
    const r=random(5801);
    for(let j=0;j<8;j++)for(let i=0;i<8;i++){
      const u=i*n/8,w=j*n/8;
      c.fillStyle=r()<.25?"#ac987d27":"#fff9e322";c.fillRect(u,w,n/8,n/8);
      c.fillStyle="#b2a28b9d";c.fillRect(u,w,n/8,.98);c.fillRect(u,w,.90,n/8);
      c.fillStyle="#f4edda8c";c.fillRect(u+1.3,w+1.2,n/8-2,.76);
    }
  });
  const enamel=material("#e2d9c5",.62,{map:tile,bumpMap:tile,bumpScale:.012});
  const countByType={};
  const stairAudits=[];

  function rails(p,points,low,high,sp=1.47){
    points.slice(0,-1).forEach(([x,z],i)=>{
      const [xx,zz]=points[i+1],meters=Math.hypot(xx-x,zz-z),q=Math.max(1,Math.ceil(meters/sp));
      beam(p,steel,v(x,high,z),v(xx,high,zz),.043,.045,post);
      beam(p,frameBlack,v(x,low,z),v(xx,low,zz),.059,.041);
      for(let j=0;j<q;j++){
        const a=j/q,b=(j+1)/q,l=lerp(x,xx,a),r=lerp(z,zz,a);
        const u=lerp(x,xx,b),t=lerp(z,zz,b);
        beam(p,frameBlack,v(l,low,r),v(l,high,r),.041,.041);
        quad(p,clear,v(l,low+.055,r),v(u,low+.055,t),v(u,high-.029,t),v(l,high-.029,r));
      }
    });
  }
  function tactile(p,x,z,y,w,d){
    box(p,grout,x+.12,y,z,d,.018,w);
    // Brass studs 4 cm across: left to the viewer, where the stair can be walked up to.
    if(!studio)return;
    for(let i=0;i<Math.floor(w/.09);i++)for(let j=0;j<3;j++){
      cylinder(p,brass,x-d*.21+j*d*.32,y+.018,z-w*.48+i*.09,.022,.016);
    }
  }
  function flight(p,x1,x2,z,width,y1,y2,count,railSides){
    const sign=Math.sign(x2-x1),run=Math.abs(x2-x1),going=run/count,rise=(y2-y1)/count;
    stairAudits.push({x1,x2,z,width,y1,y2,count});
    beam(p,soffit,v(x1,y1-.146,z),v(x2,y2-.185,z),.276,width-.035);
    for(let i=0;i<count;i++){
      const x=x1+sign*going*(i+.5),y=y1+rise*(i+1);
      box(p,grit,x,y-(rise+.182)/2,z,going+.016,rise+.182,width);
      box(p,stone,x-sign*(going*.437),y-.020,z,going*.151,.041,width+.055);
      box(p,frameBlack,x-sign*(going*.314),y+.002,z,going*.085,.006,width-.047);
    }
    for(const offset of railSides){
      const side=z+offset;
      for(const raise of [.63,.91]){
        beam(p,frameBlack,v(x1-sign*.099,y1+raise+.06,side),v(x2+sign*.13,y2+raise,side),.043,.046);
      }
      for(const f of [0,.27,.51,.74,1]){
        const x=lerp(x1,x2,f),y=lerp(y1+rise,y2,f);
        box(p,frameBlack,x,y+.416,side,.034,.838,.043);
        box(p,trim,x,y+.010,side,.111,.021,.099);
      }
    }
    return {sign,rise,going};
  }
  function stoneRail(p,x1,x2,z,y1,y2,width,main){
    const thickness=main?.69:.86,bottom=.092;
    const a=v(x1,y1+bottom,z-width/2),b=v(x2,y2+bottom,z-width/2),c=v(x2,y2+thickness,z-width/2),d=v(x1,y1+thickness,z-width/2);
    const e=v(x1,y1+bottom,z+width/2),f=v(x2,y2+bottom,z+width/2),g=v(x2,y2+thickness,z+width/2),h=v(x1,y1+thickness,z+width/2);
    const tex=[[0,0],[2.5,0],[2.5,1],[0,1]];
    quad(p,oldPlaster,b,a,d,c,tex);quad(p,oldPlaster,e,f,g,h,tex);
    quad(p,oldPlaster,a,e,h,d,tex);quad(p,oldPlaster,f,b,c,g,tex);
    beam(p,grit,v(x1,y1+thickness+.041,z),v(x2,y2+thickness+.041,z),.083,width+.043,post);
    beam(p,stone,v(x1,y1+thickness+.069,z),v(x2,y2+thickness+.069,z),.033,width*.76);
  }
  for(const [y0,y1] of [[levels.g,levels.one],[levels.one,levels.two]]){
    const mid=y0+(y1-y0)*.497;
    const ax=-40.12,bx=-34.28;
    const steps=15;
    flight(history,ax,bx,0,width,y0,mid,steps,[-3.35,3.35]);
    stoneRail(history,ax+.035,bx,0,y0+.045,mid-.03,.173,true);
    for(const side of [-1,1]){
      stoneRail(history,ax-.135,bx,side*3.65,y0+.047,mid-.02,.34,false);
      cylinder(history,oldPlaster,ax-.13,y0+.433,side*3.65,.206,.862);
      cylinder(history,grit,ax-.157,y0+.877,side*3.65,.246,.081);
      flight(history,bx,-40.84,side*4.96,2.26,mid,y1,steps,[side*.96]);
      stoneRail(history,bx,-40.83,side*3.71,mid-.018,y1-.091,.291,false);
      box(history,grit,-40.81,y1-.043,side*4.95,.271,.087,2.27);
      tactile(history,-39.984,side*4.96,y1+.012,1.68,.247);
      if(!map){
        beam(history,coolLight,v(ax,mid+.23,side*3.92),v(bx-.45,mid+.23,side*3.92),.032,.128);
        beam(history,steel,v(ax-.49,y1+.21,side*2.60),v(ax-.49,y1+1.08,side*2.60),.041,.041,post);
      }
    }
    slab(history,grit,rect(bx-.019,-6.19,-32.45,6.20),mid,mid-.243);
    wall(history,oldPlaster,[[-32.48,-6.04],[-32.48,6.06]],mid,mid+1.27);
    const sign=frame(history,-32.495,.03,-Math.PI/2);
    label(sign,-2.18,mid+1.03,.020,1.39,.27,["上 UP 上"],{ink:"#7c2f2e"});
    label(sign,2.20,mid+1.03,.020,1.75,.27,["落 DOWN 落"],{ink:"#7c2f2e"});
    windowBand(history,[[-32.487,-5.92],[-32.487,6.03]],mid+1.278,y1+.67,{m:clear,div:1,spacing:5.9});
    box(history,frameBlack,-32.50,mid+1.225,.034,.142,.068,12.07);
    tactile(history,ax-.39,0,y0+.019,6.57,.26);
    box(history,oldPlaster,-36.67,y0+1.04,-6.41,8.46,2.08,.149);
    box(history,oldPlaster,-36.67,y0+1.04,6.41,8.46,2.08,.149);
    if(!map){
      box(history,stone,ax-1.63,y0+.016,-.02,1.47,.018,3.59);
      const mat=material("#646452",.93);
      box(history,mat,ax-1.63,y0+.026,-.02,1.40,.009,3.52);
      const panel=bitmap(256,(ctx,n)=>{
        ctx.fillStyle="#596259";ctx.fillRect(0,0,n,n);
        ctx.fillStyle="#e4d4a9";ctx.textAlign="center";ctx.textBaseline="middle";
        ctx.font="700 58px PingFang TC, Arial";ctx.fillText("中環街市",n/2,91,n*.90);
        ctx.font="700 23px Arial";ctx.fillText("CENTRAL MARKET",n/2,166,n*.92);
      });
      const q=new T.Quaternion().setFromEuler(new T.Euler(-Math.PI/2,0,-Math.PI/2));
      instance(history,new T.PlaneGeometry(1,1),material("#ffffff",.83,{map:panel}),
        v(ax-1.64,y0+.033,-.020),v(3.47,1.36,1),q);
      if(studio)for(const side of [-1,1]){
        const lt=new T.PointLight("#ffe4b4",12,7.2,1.76);
        lt.position.set(ax-1.61,Math.min(y1-.38,y0+3.53),side*3.7);
        electrical.add(lt);
      }
    }
  }

  const sideMat=material("#596d6e",.43,{metalness:.26});
  const head=material("#b9c8b8",.5,{metalness:.48});
  hk.satin(sideMat,.24);hk.satin(head,.3);
  function escalator(x1,x2,z,y1,y2,w){
    const run=Math.abs(x2-x1),direction=Math.sign(x2-x1);
    const delta=y2-y1, count=Math.ceil(run/.39);
    beam(history,sideMat,v(x1,y1-.26,z),v(x2,y2-.26,z),.28,w*.96);
    for(let i=0;i<count;i++){
      const t=(i+.48)/count,x=lerp(x1,x2,t),y=lerp(y1,y2,t);
      box(history,trim,x,y-.029,z,run/count+.019,.090,w-.26);
      if(!map){
        box(history,steel,x-direction*.14,y+.017,z,.021,.014,w-.27);
      }
    }
    for(const s of [-1,1]){
      const n=z+s*w*.48;
      beam(history,frameBlack,v(x1,y1+.903,n),v(x2,y2+.903,n),.079,.075);
      beam(history,head,v(x1,y1+.138,n),v(x2,y2+.138,n),.072,.121);
      quad(history,clear,v(x1,y1+.16,n),v(x2,y2+.16,n),v(x2,y2+.84,n),v(x1,y1+.84,n));
      box(history,steel,x1-direction*.317,y1+.008,n,.68,.014,.083);
      box(history,steel,x2+direction*.316,y2+.009,n,.69,.014,.083);
    }
    box(history,steel,x1-direction*.46,y1-.034,z,.92,.071,w+.065);
    box(history,steel,x2+direction*.46,y2-.033,z,.92,.073,w+.074);
  }
  for(const [lo,hi] of [[levels.g,levels.one],[levels.one,levels.two]]){
    escalator(45.75,38.22,-2.48,lo,hi,1.36);
    escalator(45.75,38.22,.00,lo,hi,1.36);
  }
  // Exposed 1930s structure and the post-restoration services.
  const rows=[-17.74,-12.54,-6.07,6.0,12.68,17.66];
  const grid=[-45.59,-39.29,-31.91,-24.53,-17.05,-9.66,-2.20,5.19,12.59,20.01,27.51,34.94,42.30,47.76];
  for(let story=0;story<3;story++){
    const y=[levels.g,levels.one,levels.two][story],top=[levels.one,levels.two,levels.roof][story]-.24;
    const p=floors[story],height=top-y;
    for(const x of grid){
      for(const z of rows){
        if(x>-41.4&&x<-32.46&&Math.abs(z)<7)continue;
        if(x>37.8&&Math.abs(z)<8.44)continue;
        cylinder(p,concrete,x,y+height/2,z,Math.abs(z)<6.4?.342:.305,height+.025);
        cylinder(p,slate,x,y+.152,z,.338,.303);
      }
      for(const side of [-1,1]){
        if(x>-40.8&&x<-32.46)continue;
        box(p,concrete,x,top-.18,side*12.91,.375,.406,12.91);
        if(!map)box(p,greyConcrete,x,top-.42,side*12.92,.139,.097,12.37);
      }
    }
    for(const side of [-1,1]){
      for(const z of [6.01,12.63,17.74])box(p,concrete,-2.29,top-.14,side*z,91.99,.399,.342);
      if(map)continue;
      for(const z of [7.91,9.10,12.01,15.12,16.64]){
        const reach=z<8.5?[-31.84,35.75]:[-47.27,45.0];
        const pipe=z===12.01?oldPlaster:z<10?steel:bone;
        beam(p,pipe,v(reach[0],top-.395,z*side),v(reach[1],top-.395,z*side),
          z===12.01?.123:.071,z===12.01?.124:.072,post);
        for(let x=reach[0]+3;x<reach[1];x+=4.8)box(p,steel,x,top-.226,z*side,.041,.335,.037);
      }
      for(let x=-43.5;x<44;x+=5.2){
        const where=x>-34.0&&x<34.0?side*10.85:side*11.47;
        box(p,coolLight,x,top-.628,where,2.48,.046,.074);
        box(p,trim,x,top-.585,where,2.59,.069,.104);
        if(Math.abs(x)<34)box(p,steel,x,top-.29,side*13.73,1.28,.16,.76);
      }
    }
  }

  for(let level=0;level<3;level++){
    const y=[levels.g,levels.one,levels.two][level],p=floors[level];
    for(const side of [-1,1]){
      const z=side*(level===0?5.55:5.40),x1=-31.80,x2=28.13;
      const span=[[x1,z],[atrium.crossing-atrium.width*.51,z],[atrium.crossing+atrium.width*.51,z],[x2,z]];
      if(level===0){
        const a=-31.80,b=28.04;
        for(let x=a;x<b;x+=3.76){
          const c=Math.min(x+3.76,b);
          if(((x+31.8)/3.76|0)%4===2){
            windowBand(p,[[x,z],[x+.72,z]],y+.016,y+3.24,{m:clear,div:1,spacing:1.0});
            windowBand(p,[[c-.72,z],[c,z]],y+.016,y+3.24,{m:clear,div:1,spacing:1.0});
          }else windowBand(p,[[x,z],[c,z]],y+.016,y+3.24,{m:clear,div:1,spacing:.98});
          windowBand(p,[[x,z],[c,z]],y+3.25,y+4.20,{m:glass,div:1,spacing:1.0});
        }
        if(!map){
          for(let i=0;i<112;i++){
            const x=-30.5+.515*i;
            box(p,wood,x,y+4.057,z+side*1.14,.032,.084,2.19);
          }
          for(const x of [-23,-7,14,23])box(p,opal,x,y+4.06,z+side*1.94,2.20,.026,.072);
        }
      }else{
        const broken=level===1&&side<0;
        for(let i=0;i<span.length-1;i++){
          if(i===1)continue;
          const cross=span.slice(i,i+2);
          const m=broken&&i===0?accent:glass;
          windowBand(p,cross,y+.85,y+3.56,{m,spacing:1.62,div:2});
          wall(p,concrete,cross,y+.02,y+.818);
          wall(p,concrete,cross,y+3.57,y+4.82);
          trace(p,trim,cross,y+.86,.055,.069);
        }
        if(broken){
          label(frame(p,-20.39,z+.021,0),0,y+2.04,.043,2.35,1.37,["中環街市","CENTRAL MARKET"],{ink:"#ebddd3"});
        }
      }
    }
  }
  for(const [i,y] of [levels.one,levels.two].entries()){
    const w=atrium.width,x=atrium.crossing;
    const bridge=rounded(x-w/2,-5.61,x+w/2,5.60,.157);
    slab(upperWalk,i===0?wood:slate,bridge,y+.045,y-.345);
    for(const s of [-1,1]){
      const at=x+s*w/2;
      rails(upperWalk,[[at,-5.09],[at,4.99]],y+.085,y+1.21,1.57);
      beam(upperWalk,frameBlack,v(at,y-.303,-5.68),v(at,y-.303,5.68),.25,.172);
      if(!map){
        for(let j=0;j<11;j++)box(upperWalk,steel,at-.05,y-.352,-5.19+j*1.026,.547,.037,.021);
      }
    }
    if(!map)for(const s of [-1,1])box(upperWalk,coolLight,x+s*1.28,y-.365,0,.062,.018,10.90);
  }

  function foliageGeometry(blades,seed){
    const rr=random(seed),xyz=[],colors=[];
    for(let j=0;j<blades;j++){
      const a=j*2.39996+rr()*.22,s=.15+.32*rr(),t=s+.35+.31*rr(),b=.045+rr()*.070;
      const c=Math.cos(a),d=Math.sin(a),root=v(c*s,-.08+rr()*.45,d*s);
      const tip=v(c*t,root.y-.124+rr()*.27,d*t);
      const mid=root.clone().lerp(tip,.46);
      const ridge=mid.clone().add(v(0,.061,0));
      const l=mid.clone().add(v(-d*b,-.016,c*b)),r=mid.clone().add(v(d*b,-.015,-c*b));
      const color=new T.Color(j%4===0?"#758a4f":j%4===1?"#55724b":j%4===2?"#405b3e":"#708048");
      for(const [k,p] of [root,l,ridge,l,tip,ridge,tip,r,ridge,r,root,ridge].entries()){
        xyz.push(...p.toArray());
        const tint=color.clone().multiplyScalar(k%3===2?1.10:.79+rr()*.25);
        colors.push(tint.r,tint.g,tint.b);
      }
    }
    const geometry=new T.BufferGeometry();
    geometry.setAttribute("position",new T.Float32BufferAttribute(xyz,3));
    geometry.setAttribute("color",new T.Float32BufferAttribute(colors,3));
    geometry.computeVertexNormals();
    return geometry;
  }
  const cultivar=foliageGeometry(24,86712),groundcover=foliageGeometry(9,75291);
  const leafSurface=material("#fff8e4",.86,{vertexColors:true,side:T.DoubleSide});
  function courtTree(p,x,z,y,h,seed){
    const r=random(seed),b=v(x,y,z),k=v(x+.105,y+h*.73,z-.094);
    beam(p,bark,b,k,h*.027,h*.029,post);
    for(let i=0;i<(map?7:22);i++){
      const a=i*2.39996,s=h*(.08+.22*r()),k2=v(x+s*Math.cos(a),y+h*(.68+r()*.36),z+s*Math.sin(a));
      if(i%4===0)beam(p,bark,k,k2,h*.010,h*.010,post);
      const w=h*(.129+.12*r());
      if(map||i%3===0)instance(p,leafGeo,treeMat[i%treeMat.length],k2,v(w,w*(.43+r()*.31),w*.89),a);
      if(!map){
        instance(p,cultivar,leafSurface,k2,v(w*1.55,w*.92,w*1.37),a);
        instance(p,cultivar,leafSurface,k2.clone().add(v(-w*.19,w*.23,w*.09)),v(w*1.3,w*.71,w*1.28),a+1.27);
      }
    }
  }
  function plantingBed(p,x,z,y,w,d,n,seed){
    const r=random(seed),rim=rounded(x-w/2,z-d/2,x+w/2,z+d/2,Math.min(.44,d*.24,w*.29));
    slab(p,greyConcrete,rim,y+.276,y-.042);
    slab(p,soil,rounded(x-w/2+.18,z-d/2+.18,x+w/2-.18,z+d/2-.18,.17),y+.274,y+.187);
    const count=map?Math.ceil(n*.37):n;
    for(let i=0;i<count;i++){
      const a=x+(r()-.50)*w*.86,b=z+(r()-.50)*d*.80,s=.14+r()*.24;
      const angle=r()*6.283;
      instance(p,leafGeo,treeMat[i%treeMat.length],v(a,y+.26+s*.32,b),v(s*.86,s*(.48+.36*r()),s*.77),angle);
      if(!map)instance(p,groundcover,leafSurface,v(a,y+.30+s*.51,b),v(s*1.69,s*1.26,s*1.57),angle);
      if(!map&&i%9===0){
        instance(p,leafGeo,treeMat[(i+2)%treeMat.length],v(a,y+.41+s*.64,b),v(s*.43,s*1.23,s*.48),r()*6.283);
      }
    }
  }
  const courtyard=section("central_market_oasis",floors[0]);
  const deck=rounded(-13.18,-3.75,-1.85,3.75,.24);
  slab(courtyard,wood,deck,levels.g+.017,levels.g-.009,[],1.57);
  for(const x of [-13.09,-1.90])box(courtyard,greyConcrete,x,levels.g+.021,0,.07,.012,7.55);
  for(const z of [-5.15,5.12]){
    box(courtyard,trim,-2.17,levels.g+.011,z,59.61,.010,.103);
    if(studio)for(let x=-31.61;x<27.2;x+=.136)box(courtyard,steel,x,levels.g+.017,z,.014,.012,.088);
  }
  for(const [i,[x,z,w,d,n]] of [[-24.92,-.88,4.15,4.92,63],[-19.21,.74,4.88,3.93,51],
    [10.55,.32,5.45,4.92,89],[17.50,.17,4.76,4.31,77],[23.66,.28,5.63,4.98,75]].entries()){
    plantingBed(courtyard,x,z,levels.g,w,d,n,729+i*22);
    if(i!==1)courtTree(courtyard,x-.26,z+.47,levels.g+.22,3.15+i*.154,433+i*13);
  }
  if(!map){
    for(const x of [-29.21,-24.57,-19.13,10.82,16.63,24.91]){
      for(const s of [-1,1]){
        box(courtyard,wood,x,levels.g+.48,s*3.03,1.44,.093,.38);
        for(const a of [-.49,.48])box(courtyard,steel,x+a,levels.g+.226,s*3.03,.091,.444,.32);
      }
    }
    if(studio)for(const [x,z,y,power] of [[-16.03,5.16,3.89,24],[13.03,-5.11,3.61,19],
      [-33.85,-10.87,8.42,25],[-36.37,-15.3,8.68,9],[18.71,-10.76,13.87,14],[-14.21,-10.26,14.0,17]]){
      const lamp=new T.PointLight("#f2e1bd",power,8.4,1.93);
      lamp.position.set(x,y,z);
      electrical.add(lamp);
    }
  }

  const glazed=material("#bac5b7",.54,{transparent:true,opacity:.58,side:T.DoubleSide,depthWrite:false});
  const foodColors=["#b28756","#a49b64","#7b8b50","#ca8e66","#b7a46b","#b6b596","#d39950"].map(c=>material(c,.69));
  const types={
    fish:{name:"魚檔",english:"FISH",counter:grit,plate:stainless},
    poultry:{name:"家禽檔",english:"POULTRY",counter:enamel,plate:steel},
    beef:{name:"牛羊肉檔",english:"BEEF & MUTTON",counter:grit,plate:stainless},
    pork:{name:"豬肉檔",english:"PORK",counter:enamel,plate:steel},
    vegetable:{name:"菜檔",english:"VEGETABLES",counter:wash,plate:terra},
    fruit:{name:"生果檔",english:"FRUIT",counter:grit,plate:clay}
  };
  const stalls=[
    [0,"fish",-34.61,9.87,Math.PI,2,2.61],
    [0,"poultry",-39.11,-15.19,0,2,2.68],
    [1,"beef",-34.00,-15.26,0,3,2.28],
    [1,"pork",-19.45,8.40,Math.PI,2,2.34],
    [2,"vegetable",22.78,7.82,Math.PI,2,2.52],
    [2,"fruit",24.84,15.32,Math.PI,2,2.69]
  ];
  function stallGroup(floor,type,x,z,angle,n,bay){
    const y=[levels.g,levels.one,levels.two][floor],detail=types[type];
    const node=section("central_market_preserved_"+type,floors[floor]);
    const f=frame(node,x,z,angle);
    const r=random(654+floor*18+x*3|0);
    const w=n*bay;
    const rear=-1.226,front=1.164,bar=2.43;
    countByType[type]=n;
    for(let i=0;i<n;i++){
      const u=(i+.5)*bay-w/2;
      const space=bay-.155;
      f.box(detail.counter,u,y+.466,front,space,.93,.605);
      f.box(grit,u,y+.951,front,space+.08,.098,.672);
      f.box(grit,u,y+.016,-.052,space,.034,2.87);
      f.box(enamel,u,y+.676,rear,space,1.34,.107);
      f.box(soffit,u,y+1.357,rear,space,.079,.136);
      if(i<n-1)f.box(enamel,u+bay/2,y+.577,-.04,.114,1.15,2.47);
      if(type==="fish"){
        const sink=u+bay*.16;
        f.box(stainless,sink,y+1.007,.892,.69,.034,.301);
        f.box(dark,sink,y+1.026,.891,.562,.017,.189);
        const a=f.at(sink-.16,y+1.073,.812),b=f.at(sink-.16,y+1.295,.812);
        beam(node,steel,a,b,.024,.023,post);
        beam(node,steel,b,f.at(sink-.16,y+1.281,1.022),.024,.023,post);
        f.box(steel,sink,y+1.044,1.079,.72,.063,.077);
      }else if(type==="poultry"){
        f.box(detail.plate,u,y+.012,rear+.44,space*.86,.021,.76);
        for(const z1 of [rear+.35,rear+.76]){
          f.box(steel,u,y+.568,z1,space*.82,.047,.052);
          f.box(steel,u,y+.921,z1,space*.82,.049,.051);
          for(let k=-7;k<=7;k++)f.box(steel,u+k*space*.052,y+.704,z1,.016,.475,.016);
        }
      }else if(type==="beef"||type==="pork"){
        f.box(woodDark,u-.25,y+1.022,1.172,.42,.089,.38);
        const n=type==="beef"?4:3;
        for(let k=0;k<n;k++){
          const a=u+space*((k+.45)/n-.50);
          const top=f.at(a,y+bar,.87);
          beam(node,steel,top,f.at(a,y+1.886,.929),.021,.019,post);
          beam(node,steel,f.at(a,y+1.89,.92),f.at(a+.073,y+1.827,.975),.019,.016,post);
          beam(node,steel,f.at(a+.073,y+1.827,.975),f.at(a+.121,y+1.914,1.005),.019,.019,post);
        }
      }else{
        for(let k=-1;k<=1;k++){
          const a=u+k*.57;
          f.box(detail.plate,a,y+1.019,1.193,.492,.072,.41);
          if(!map&&i===1)for(let j=0;j<5;j++){
            const c=f.at(a+(r()-.5)*.28,y+1.098+r()*.046,1.19+(r()-.5)*.30);
            instance(node,leafGeo,foodColors[(k+j+4)%foodColors.length],c,v(.067,.062,.064),r()*6.283);
          }
        }
      }
      f.box(grit,u,y+.408,rear+.214,space*.80,.047,.382);
      if(!map){
        const ident="P0"+(floor*2+(type==="poultry"||type==="pork"||type==="fruit"?2:1))+String.fromCharCode(65+i);
        label(f,u,y+2.397,front+.242,space*.67,.33,[ident+"  "+detail.name,detail.english],{bg:"#cdbba2",ink:"#634942"});
        f.box(opal,u,y+2.68,front+.001,space*.69,.025,.066);
        f.box(woodDark,u,y+.58,front+.308,space-.027,.19,.034);
      }
    }
    for(const s of [-1,1]){
      f.box(concrete,s*w/2,y+1.24,-.06,.124,2.49,2.86);
      f.box(steel,s*w/2,y+1.695,front+.20,.067,1.63,.067);
    }
    f.box(steel,0,y+bar,front+.19,w+.074,.106,.081);
    f.box(steel,0,y+2.72,front+.04,w,.058,.081);
  }
  for(const item of stalls)stallGroup(...item);

  if(!map){
    // A small group of fittings keeps the free circulation along the court.
    const market=section("central_market_adaptive_reuse_fittings",props);
    const rng=random(909);
    function table(f,x,y,z,large=false){
      const w=large?.91:.64;
      f.box(wood,x,y+.726,z,w,.061,w*.94);
      for(const dx of [-.36,.36])for(const dz of [-.33,.33])f.box(frameBlack,x+dx*w,y+.345,z+dz*w,.036,.70,.037);
      for(const s of [-1,1]){
        const pos=z+s*.68;
        f.box(honey,x,y+.437,pos,.395,.066,.373);
        f.box(wood,x,y+.652,pos+s*.149,.374,.36,.038);
        for(const dx of [-.14,.14])for(const dz of [-.13,.13])f.box(frameBlack,x+dx,y+.212,pos+dz,.026,.421,.034);
      }
    }
    function counter(f,x,y,z,w,h,c,name){
      f.box(c,x,y+h/2,z,w,h,.78);
      f.box(wood,x,y+h+.055,z,w+.126,.11,.86);
      f.box(steel,x,y+h+.068,z+.423,w-.081,.038,.029);
      f.box(glazed,x,y+h+.253,z+.018,w-.16,.313,.039);
      for(const s of [-1,1])f.box(steel,x+s*(w*.5-.082),y+h+.245,z,.048,.34,.075);
      for(let j=0;j<Math.floor(w/.17);j++){
        const u=x-w*.42+j*.16,style=foodColors[Math.floor(rng()*foodColors.length)];
        f.box(style,u,y+h+.121,z+.164,.086,.080+rng()*.118,.119);
      }
      f.box(white,x,y+h+.351,z+.066,w-.208,.051,.131);
      label(f,x,y+h+.55,z+.45,Math.min(w*.78,2.41),.209,[name],{bg:"#ded1b4",ink:"#43392d"});
    }
    const fitouts=[
      ["Chef’s Cuts",["GRILL","DELICATESSEN"],0,37.83,16.51,Math.PI,6.12,woodDark],
      ["Chef’s Market",["MARKET","FRESH FOOD"],0,34.40,-16.45,0,8.41,warmClinker],
      ["中環食坊",["DINING GROUND","小食 • 飲品"],0,14.10,-16.22,0,6.47,redTile],
      ["手工點心",["點心","飲品"],0,8.23,15.87,Math.PI,4.08,lemon],
      ["香港有禮",["香港有禮","HK GIFTS"],1,-23.41,15.44,Math.PI,5.16,terra],
      ["手信好棧",["手信","香港製造"],1,-15.99,15.59,Math.PI,4.36,woodDark],
      ["曲奇阿嬸",["手工曲奇","COOKIES"],1,-10.02,15.54,Math.PI,4.48,lemon],
      ["中環街市",["LEGACY HALL","街市歷史"],1,-36.23,17.52,Math.PI,6.35,woodDark],
      ["中環食街",["街市小食","STREET FOOD CENTRAL"],2,-14.25,-16.58,0,5.73,redTile],
      ["中環食街",["COFFEE","FOOD STREET"],2,12.87,-16.78,0,5.61,terra],
      ["手工藝品",["LITTLE LITTLE","生活用品"],2,8.55,16.18,Math.PI,5.44,woodDark],
      ["香港有禮",["HK GIFTS","手信"],2,-14.05,16.02,Math.PI,5.76,lemon]
    ];
    function fitout(name,small,floor,x,z,angle,w,pigment){
      const y=[levels.g,levels.one,levels.two][floor];
      const f=frame(market,x,z,angle);
      const face=1.14,back=-1.97;
      f.box(oldPlaster,0,y+1.84,back,w,3.6,.125);
      f.box(grit,0,y+.019,-.42,w-.02,.027,3.19);
      for(const s of [-1,1]){
        f.box(concrete,s*(w/2-.039),y+1.61,-.44,.112,3.2,3.22);
        f.box(frameBlack,s*w*.49,y+1.53,face,.105,3.08,.155);
      }
      f.box(frameBlack,0,y+2.87,face,w+.027,.203,.166);
      f.box(pigment,0,y+2.788,face+.065,w*.94,.357,.058);
      label(f,0,y+2.78,face+.097,w*.65,.29,[name],{ink:"#ede2cb"});
      f.box(wood,0,y+3.30,.29,w+.033,.438,1.92);
      const spots=Math.max(2,Math.floor(w/1.12));
      for(let i=0;i<spots;i++){
        const u=w*((i+.5)/spots-.5);
        const spot=f.at(u,y+3.066,.80);
        cylinder(market,frameBlack,spot.x,spot.y,spot.z,.064,.097);
        cylinder(market,opal,spot.x,spot.y-.059,spot.z,.055,.029);
      }
      for(const s of [-1,1]){
        const panelW=w*.276,u=s*(w/2-panelW*.50-.103);
        f.box(clear,u,y+1.38,face,panelW,2.66,.037);
        f.box(frameBlack,u,y+1.97,face+.022,panelW,.034,.064);
        f.box(frameBlack,u-s*panelW/2,y+1.35,face+.018,.040,2.65,.054);
        f.box(pigment,u,y+.476,.59,panelW*.82,.893,.72);
        f.box(stone,u,y+.935,.59,panelW*.89,.063,.82);
      }
      const stockCount=Math.floor(w/.21);
      for(let j=0;j<3;j++){
        const shelfY=y+.74+j*.525;
        f.box(wood,0,shelfY,back+.289,w-.53,.057,.391);
        for(let k=0;k<stockCount;k++){
          if(rng()<.255)continue;
          const u=(k+.36)/stockCount*(w-.77)-(w-.77)*.5,h=.081+rng()*.185;
          const c=foodColors[Math.floor(rng()*foodColors.length)];
          f.box(c,u,shelfY+.032+h/2,back+.352,.072+rng()*.104,h,.097+rng()*.101);
        }
      }
      for(const [i,menu] of small.entries()){
        const u=(-.26+.53*i)*w;
        label(f,u,y+2.363,back+.095,Math.min(1.17,w*.25),.234,[menu],{bg:"#d1b98b",ink:"#4a4135"});
      }
    }
    for(const plan of fitouts)fitout(...plan);
    for(const s of [-1,1]){
      const f=frame(market,0,s*8.7,s>0?0:Math.PI);
      for(const n of [-28.2,-25.97,-23.1,-15.23,-11.9,-8.8,-6.38,1.1,11.37,13.20,17.21,19.64,24.18,26.57]){
        table(f,n,levels.g,-1.19,n>2);
      }
      for(const x of [-25.56,-20.06,-10.33,12.8,18.9,24.9]){
        const q=f.at(x,levels.g+.056,-1.63);
        cylinder(market,greyConcrete,q.x,q.y+.242,q.z,.281,.48);
        const crown=q.clone().add(v(0,.55,0));
        instance(market,groundcover,leafSurface,crown,v(.59,.68,.50),rng()*6.283);
      }
    }
    for(const [x,z,angle,w,m,name] of [
      [30.22,-13.12,0,3.48,warmClinker,"CHEF’S MARKET"],[36.18,13.08,Math.PI,3.25,woodDark,"CHEF’S CUTS"],
      [4.54,-12.81,0,3.12,redTile,"中環食坊"],[-10.82,13.94,Math.PI,2.87,woodDark,"咖啡"],
      [18.76,-13.42,0,2.89,terra,"手工點心"],[-2.70,13.67,Math.PI,2.63,lemon,"街市小食"]
    ])counter(frame(market,x,z,angle),0,levels.g,0,w,.91,m,name);
    for(const [i,x] of [-25.76,-17.79,-8.94,11.22,18.92,29.11].entries()){
      const f=frame(market,x,-13.90,0);
      counter(f,0,levels.two,.07,2.73+.17*(i%2),.92,i%3===0?woodDark:i%3===1?redTile:lemon,i===2?"中環食街":"STREET FOOD");
      for(const a of [-.88,.93])f.box(steel,a,levels.two+1.35,-.412,.037,2.66,.037);
      f.box(wood,0,levels.two+2.68,-.09,2.90,.07,1.38);
      f.box(opal,0,levels.two+2.634,.26,1.89,.026,.057);
    }
    for(const x of [-23.1,-14.53,-4.93,9.19,16.37,24.62]){
      const f=frame(market,x,9.78,Math.PI);
      table(f,0,levels.two,-.30);
      f.box(wood,0,levels.two+.478,.86,1.61,.086,.47);
      for(const s of [-1,1])f.box(steel,s*.62,levels.two+.249,.86,.042,.418,.385);
    }
    const guide=frame(market,10.88,-10.79,Math.PI/2);
    guide.box(steel,0,levels.two+3.90,0,2.37,.164,.110);
    for(const s of [-1,1])guide.box(frameBlack,s*.79,levels.two+4.14,0,.031,.47,.031);
    label(guide,0,levels.two+3.896,.061,2.31,.162,["2/F     ⟵ 半山扶手電梯       恒生銀行行人天橋 ⟶"],
      {bg:"#ded1b4",ink:"#3b3a33",weight:600});
  }
  return {stairs:stairAudits,preserved:countByType};
};
