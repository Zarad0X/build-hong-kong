/* International Commerce Centre, West Kowloon. Architectural top: 484 m.
 * The lower face lines and re-entrant corners use OSM 25590249. The upper
 * profiles, shingles and station roof use the KPF elevations and site plans.
 * Local +X follows the long Dragon Tail toward Kowloon Station. */
window.buildInternationalCommerceCentre=function buildInternationalCommerceCentre(detail){
  const T=window.THREE,root=new T.Group();
  const v=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
  const group=(name,p=root)=>{const o=new T.Group();o.name=name;p.add(o);return o;};
  const shaft=group("icc_notched_tower");
  const skin=group("icc_overlapping_glass_shingles",shaft);
  const corners=group("icc_reentrant_corner_returns",shaft);
  const crown=group("icc_open_parapets_and_roof_plant");
  const concourse=group("icc_dragon_tail_and_station_atrium");
  const glassTail=group("icc_station_glass_roof",concourse);
  const lobby=group("icc_elevated_entrance_pavilions");
  const podium=group("icc_station_podium");
  const approach=group("icc_kowloon_station_dropoff",podium);
  const context=group("icc_station_studio_context");
  const fine=group("icc_inspection_detail");
  const night=group("icc_architectural_night");
  const litOffice=group("icc_individual_office_windows",night);
  const fill=group("icc_station_internal_lighting");
  const cube=new T.BoxGeometry(1,1,1),tube=new T.CylinderGeometry(1,1,1,12),leaf=new T.IcosahedronGeometry(1,1);
  const up=v(0,1,0),dummy=new T.Object3D(),instances=new Map(),surfaces=new Map();
  const lerp=T.MathUtils.lerp,clamp=T.MathUtils.clamp,PI=Math.PI;
  const mixZero=t=>{const c=clamp(t,0,1);return c*c*(3-2*c);};
  let seed=118484;
  const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const mat=(color,roughness=.74,extra={})=>new T.MeshStandardMaterial({color,roughness,side:T.DoubleSide,...extra});
  function texture(w,h,render,repeat=true){
    const c=document.createElement("canvas");c.width=w;c.height=h;render(c.getContext("2d"),w,h);
    const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
    if(repeat)map.wrapS=map.wrapT=T.RepeatWrapping;
    return map;
  }
  function slabs(base,mortar,cw,ch,variation,stagger=false){
    return texture(512,512,(c,w,h)=>{
      c.fillStyle=mortar;c.fillRect(0,0,w,h);
      for(let y=0;y<h;y+=ch)for(let x=-cw;x<w;x+=cw){
        const xx=x+(stagger&&(y/ch)%2?cw/2:0),bias=(rand()-.5)*variation;
        c.fillStyle=`rgb(${base.map(n=>Math.round(n+bias)).join(",")})`;
        c.fillRect(xx+.65,y+.77,cw-.89,ch-.98);
        c.fillStyle="#e4e7e027";c.fillRect(xx+.7,y+.78,cw-.88,.67);
      }
      for(let i=0;i<9600;i++){
        c.fillStyle=i%2?"#edf0e521":"#434a4724";
        c.fillRect(rand()*w,rand()*h,.4+rand()*1.6,.36+rand()*1.45);
      }
    });
  }
  const faceMap=texture(192,256,(c,w,h)=>{
    const g=c.createLinearGradient(0,0,0,h);
    ["#b2c6cb","#c1d1d2","#b8cbcd","#90a9b2","#8da3af","#b7c8ca"].forEach((color,i)=>g.addColorStop(i/5,color));
    c.fillStyle=g;c.fillRect(0,0,w,h);
    c.fillStyle="#f0f5dc24";c.fillRect(0,4,w,8);
    c.fillStyle="#515b622c";c.fillRect(w-2,0,2,h);
    for(let i=0;i<4500;i++){
      c.fillStyle=i%2?"#dbe2d71f":"#414f6320";
      c.fillRect(rand()*w,rand()*h,.32+rand()*1.43,.46+rand()*1.61);
    }
  });
  const sidingMap=slabs([143,148,145],"#747d7a",39,128,20);
  const stoneMap=slabs([160,158,149],"#8d8b81",64,64,23,true);
  const plazaMap=slabs([170,171,165],"#878e88",64,32,36,true);
  const deckMap=slabs([166,173,173],"#777e7d",128,85,19);
  const woodMap=slabs([165,139,103],"#705d42",256,16,28,true);
  const guardGlass=mat(0x879f9e,.35,{metalness:.26,transparent:true,opacity:.44,depthWrite:false});
  const clearGlass=mat(0x779da9,.28,{metalness:.22,transparent:true,opacity:.35,depthWrite:false});
  const glazing=mat(0x8ba6ad,.32,{map:faceMap,metalness:.26});
  const steel=mat(0x9aa9af,.46,{metalness:.44});
  const bright=mat(0xc5cfcd,.49,{metalness:.38});
  const frame=mat(0x49575d,.56,{metalness:.26});
  const black=mat(0x303c3e,.75);
  const shade=mat(0x546469,.64,{map:sidingMap});
  const roofGrey=mat(0xc6cac3,.85,{map:deckMap,bumpMap:deckMap,bumpScale:.017});
  const metalPlate=mat(0x7c8989,.57,{metalness:.33,map:sidingMap});
  const concrete=mat(0xb6b9af,.91,{map:stoneMap,bumpMap:stoneMap,bumpScale:.016});
  const pavement=mat(0xd1d3cd,.91,{map:plazaMap,bumpMap:plazaMap,bumpScale:.019});
  const floor=mat(0xd8d2be,.74,{map:stoneMap});
  const white=mat(0xdfe0d6,.73,{emissive:0xb2bcb9,emissiveIntensity:.14});
  const timber=mat(0xb29a76,.65,{map:woodMap});
  const asphalt=mat(0x505756,.91,{map:stoneMap});
  const curb=mat(0xd6d7c1,.84);
  const greenery=[0x4e6752,0x5f745a,0x6b805e,0x718260,0x455b43].map(n=>mat(n,.93));
  const soil=mat(0x5d624c,.90),bark=mat(0x675943,.90);
  const luminous=new T.MeshBasicMaterial({color:0xffdfaa,side:T.DoubleSide});
  const litColors=[0xe7deb6,0xffdba5,0xd2e5df,0xb6c9d0,0xf9eee0].map(color=>new T.MeshBasicMaterial({color,side:T.DoubleSide}));
  const curtain=mat(0xa2baca,.32,{metalness:.21,map:faceMap,vertexColors:true});
  const hk=window.makeHKFinishes(root,detail),{atlas,far}=hk;
  hk.glass("shingle",curtain,.4,484,1.42);
  hk.glass("lobby",glazing,.47,68,1.58);
  hk.glass("tail",clearGlass,.35,55,2.01);
  hk.glass("screens",guardGlass,.22,42,1.75);
  for(const m of [bright,steel,metalPlate])hk.satin(m,.48);
  hk.masonry(pavement,1.15,.59,2);
  hk.masonry(concrete,2.4,1.25);
  hk.masonry(floor,1.35,.68,2);
  const gold=mat(0xbb9361,.32,{metalness:.35}),ink=mat(0x202e34,.38),gasket=mat(0x243648,.45);
  hk.satin(gold,.68);
  const lobbyPane=mat(0x809b9c,.24,{transparent:true,opacity:.17,depthWrite:false});
  hk.glass("lobbyPane",lobbyPane,.18,50,1.36);
  const bulbs=new T.MeshBasicMaterial({color:0xffedbf});
  // Original harbour wave sequence, indexed by face and shingle course.
  const display=group("icc_harbour_waves",night);
  const phase={value:0};
  const bandMaterial=mat(0x657b84,.60,{vertexColors:true});

  function put(p,g,m,at,size,axis=null,angle=0){
    const key=p.id+"/"+g.id+"/"+m.id;
    if(!instances.has(key))instances.set(key,{p,g,m,items:[]});
    dummy.position.copy(at);dummy.scale.copy(size);
    if(axis)dummy.quaternion.setFromUnitVectors(up,axis);
    else dummy.rotation.set(0,angle,0);
    dummy.updateMatrix();instances.get(key).items.push(dummy.matrix.clone());
  }
  const box=(p,m,x,y,z,w,h,d,a=0)=>put(p,cube,m,v(x,y,z),v(w,h,d),null,a);
  function beam(p,m,a,b,w,d=w,g=tube){
    const delta=b.clone().sub(a);
    if(delta.lengthSq()<1e-10)return;
    put(p,g,m,a.clone().lerp(b,.5),v(w,delta.length(),d),delta.normalize());
  }
  function mesh(p,m,ps,ix,uv,colors,name){
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(ps,3));
    if(uv)g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    if(colors)g.setAttribute("color",new T.Float32BufferAttribute(colors,3));
    g.setIndex(ix);g.computeVertexNormals();
    const o=new T.Mesh(g,m);o.name=name??"";p.add(o);
  }
  function surface(p,m,ps,ix,uv=null,colors=null,name){
    if(name){mesh(p,m,ps,ix,uv,colors,name);return;}
    const cell=m.transparent?"/"+Math.floor(ps[0]/18)+"/"+Math.floor(ps[2]/18):"";
    const key=p.id+"/"+m.id+"/"+Boolean(uv)+"/"+Boolean(colors)+cell;
    if(!surfaces.has(key))surfaces.set(key,{p,m,ps:[],ix:[],uv:uv?[]:null,colors:colors?[]:null});
    const a=surfaces.get(key),offset=a.ps.length/3;
    for(const q of ps)a.ps.push(q);
    for(const i of ix)a.ix.push(i+offset);
    if(uv)for(const t of uv)a.uv.push(t);
    if(colors)for(const c of colors)a.colors.push(c);
  }
  function grid(p,m,f,row,col,tex=(u,s)=>[u,s],name){
    const ps=[],ix=[],uv=[];
    for(let i=0;i<=row;i++)for(let j=0;j<=col;j++){
      const u=i/row,s=j/col,q=f(u,s);
      ps.push(q.x,q.y,q.z);uv.push(...tex(u,s,q));
      if(i&&j){const k=i*(col+1)+j;ix.push(k-col-2,k-1,k,k-col-2,k,k-col-1);}
    }
    surface(p,m,ps,ix,uv,null,name);
  }
  function strip(p,m,f,g,n=20,scale=1){
    grid(p,m,(u,s)=>f(u).lerp(g(u),s),n,1,(u,s)=>[u*scale,s]);
  }
  function top(p,m,outline,y,scale=6.5,holes=[]){
    const rings=[outline,...holes].map(a=>a.map(([x,z])=>new T.Vector2(x,z)));
    const ps=[outline,...holes].flat(1);
    surface(p,m,ps.flatMap(([x,z])=>[x,y,z]),T.ShapeUtils.triangulateShape(rings[0],rings.slice(1)).flat(),
      ps.flatMap(([x,z])=>[x/scale,z/scale]));
  }
  function slab(p,m,outline,base,height,finish=m,scale=6.5){
    top(p,finish,outline,height,scale);
    if(height-base<.001)return;
    for(let i=0;i<outline.length;i++){
      const [x,z]=outline[i],[a,b]=outline[(i+1)%outline.length],span=Math.hypot(a-x,b-z)/scale;
      surface(p,m,[x,base,z,a,base,b,a,height,b,x,height,z],[0,1,2,0,2,3],
        [0,base/scale,span,base/scale,span,height/scale,0,height/scale]);
    }
  }
  const planar=points=>new T.SplineCurve(points.map(q=>new T.Vector2(...q)));
  const round=(cx,cz,r1,r2=r1)=>Array.from({length:56},(_,i)=>{
    const angle=i/56*PI*2;return[cx+Math.cos(angle)*r1,cz+Math.sin(angle)*r2];
  });
  const turn=(p,n)=>p.applyAxisAngle(up,n*PI/2);
  const extentStations=[[20,30.42],[60,30.29],[115,30.04],[250,29.44],[328,28.98],
    [386,28.0],[436,27.26],[467.9,26.90],[484,26.71]];
  function radius(y){
    const h=extentStations.findIndex(([z])=>z>=y);
    if(h===-1)return extentStations.at(-1)[1];
    if(h===0)return extentStations[0][1];
    const [a,b]=extentStations[h-1],[c,d]=extentStations[h];
    return lerp(b,d,(y-a)/(c-a));
  }
  const cut=y=>4.01+1.59*clamp((y-20)/449,0,1);
  function face(f,u,y,offset=0){
    const half=radius(y),w=half-cut(y),crownSplay=.39*mixZero((y-471)/13);
    const bow=(1-u*u)*(.073+.18*mixZero((70-y)/48));
    return turn(v(u*w,y,half+bow+crownSplay+offset),f);
  }
  function notch(y,k){
    const h=radius(y),w=h-cut(y),inset=4.67+1.17*clamp((y-20)/447,0,1);
    return [[w,h],[w-.76,h-1.67],[h-inset,h-inset],[h-1.67,w-.76],[h,w]][k];
  }

  // Each office-length unit is divided into two vision panes and a spandrel.
  // The outer surface changes angle at the lap of the shingle.
  const zones=[
    [55.2,93.10,9],[93.10,168.50,18],[168.50,186.04,4],
    [186.04,262.62,18],[262.62,278.12,4],[278.12,351.7,18],
    [351.7,377.65,6],[377.65,395.7,4],[395.7,466.76,19]
  ];
  const shingleLevels=zones.flatMap(([a,b,n])=>Array.from({length:n},(_,i)=>[lerp(a,b,i/n),lerp(a,b,(i+1)/n)]));
  if(!far&&!atlas){
    const led=new T.ShaderMaterial({
      uniforms:{phase},transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,
      vertexShader:"varying vec2 cell;void main(){cell=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader:`
        uniform float phase;
        varying vec2 cell;
        void main(){
          vec2 q=floor(cell);
          float x=q.x*6.2831853/136.,y=q.y/100.;
          float t=phase*.64;
          float a=sin(x*3.+y*12.-t*1.35),b=cos(4.*x-y*17.+t);
          float crest=sin(y*24.+a*1.83-t*2.5);
          float tide=.5+.5*sin(y*13.+t*.8+b*1.3);
          vec3 cool=mix(vec3(.04,.15,.55),vec3(.06,.85,.94),tide);
          vec3 col=mix(cool,vec3(1.,.55,.19),smoothstep(.18,.95,b));
          col=mix(col,vec3(1.,.92,.7),smoothstep(.85,1.,crest));
          float beam=1.-smoothstep(.18,.45,abs(fract(cell.y)-.5));
          float led=mix(beam,.56,smoothstep(.33,1.,fwidth(cell.y)));
          gl_FragColor=vec4(col,(.18+.73*pow(.5+.5*crest,2.)+.16*tide)*led);
          #include <colorspace_fragment>
        }`
    });
    for(let f=0;f<4;f++)shingleLevels.forEach(([a,b],i)=>{
      grid(display,led,(u,t)=>face(f,u*2-1,lerp(a,b,t),.61),8,1,(u,t)=>[34*(f+u),i+t]);
    });
  }
  const mechanical=[
    [73.7,77.7,.72],[112.05,114.52,.81],[168.74,172.93,.81],[175.2,180.62,.86],
    [262.79,266.79,.86],[270.1,275.96,.86],[349.61,351.58,.89],
    [356.40,359.12,.85],[365.04,369.09,.87],[374.07,378.17,.89],
    [404.57,406.44,.84],[457.24,460.29,.80]
  ];
  function quad(target,a,b,c,d,col,uv=[0,0,1,1]){
    const k=target.ps.length/3;
    target.ps.push(...a.toArray(),...b.toArray(),...c.toArray(),...d.toArray());
    target.ix.push(k,k+1,k+2,k,k+2,k+3);
    target.uv.push(uv[0],uv[1],uv[2],uv[1],uv[2],uv[3],uv[0],uv[3]);
    for(const _ of [a,b,c,d])target.colors.push(...col);
  }
  const patch=()=>({ps:[],ix:[],uv:[],colors:[]});
  let panelTotal=0;
  for(let f=0;f<4;f++){
    const glass=patch(),slabs=patch(),cornerSkin=patch();
    const shadeFace=[1.07,.94,.97,.90][f];
    const columns=34;
    grid(shaft,frame,(u,s)=>face(f,lerp(-1,1,u),lerp(55.17,466.76,s),-.092),15,96,
      (u,s)=>[u,s],"icc_continuous_curtain_backing_"+f);
    for(let floorNumber=0;floorNumber<shingleLevels.length;floorNumber++){
      const [y0,y1]=shingleLevels[floorNumber],height=y1-y0;
      const nominal=y=>.0875*(y-y0);
      const ySpandrel=y0+height*.268;
      const hotel=y0>397;
      for(let i=0;i<columns;i++){
        const a=-1+2*i/columns,b=-1+2*(i+1)/columns;
        const gap=.00145,n=rand(),g=.89+n*.14+.048*Math.sin((i+f*3)*.21+y0*.024);
        const light=shadeFace*g*(.81+.24*n);
        const shadeY=.92+.072*mixZero((y0-38)/382);
        const col=[light*shadeY*.94,light*shadeY,light*shadeY*1.025];
        quad(glass,face(f,a+gap,ySpandrel+.035,nominal(ySpandrel)),face(f,b-gap,ySpandrel+.035,nominal(ySpandrel)),
          face(f,b-gap,y1-.036,nominal(y1)),face(f,a+gap,y1-.036,nominal(y1)),col,[0,.16,1,.97]);
        quad(slabs,face(f,a+gap,y0+.029),face(f,b-gap,y0+.029),
          face(f,b-gap,ySpandrel,nominal(ySpandrel)-.016),face(f,a+gap,ySpandrel,nominal(ySpandrel)-.016),
          col.map(c=>c*(hotel?.84:.73)),[0,.03,1,.33]);
        if(!far){
          if(hotel){
            const blind=.22+.71*n;
            const edge=y1-.14-(y1-ySpandrel)*blind;
            if(n>.54)grid(fine,guardGlass,(u,t)=>{
              const y=lerp(edge,y1-.12,t);
              return face(f,lerp(a+.002,b-.002,u),y,nominal(y)+.015);
            },1,1);
            if(i%2===0)beam(fine,gasket,face(f,a,ySpandrel,.127),face(f,a,y1,nominal(y1)+.05),.058,.074,cube);
          }
          if(i%2===0)beam(fine,gasket,face(f,a,y0+.06,.004),face(f,a,y1-.03,nominal(y1)+.007),.081,.073,cube);
          beam(fine,steel,face(f,a,y0+.056,.034),face(f,a,y1-.05,nominal(y1)+.035),.033,.053,cube);
        }
        const density=.115+.122*Math.cos(y0*.055+f*.4)**2+(hotel?.127:0);
        if(n<density){
          const r=lerp(a,b,.12),s=lerp(a,b,.88),m=litColors[(floorNumber+i+f)%litColors.length];
          grid(litOffice,m,(u,t)=>{
            const y=lerp(ySpandrel+height*.055,y1-height*.18,t);
            return face(f,lerp(r,s,u),y,nominal(y)+.006);
          },1,1);
        }
        panelTotal++;
      }
      if(!far){
        // The lap is open underneath. Its return and gasket follow the local bow.
        for(let j=0;j<6;j++){
          const a=j/3-1,b=(j+1)/3-1;
          const lap=(u,d)=>face(f,lerp(a,b,u),y1-.035,d);
          strip(fine,gasket,u=>lap(u,.005),u=>lap(u,nominal(y1)),1);
          beam(fine,bright,lap(0,nominal(y1)+.029),lap(1,nominal(y1)+.029),.058,.095,cube);
          beam(fine,frame,face(f,a,ySpandrel,nominal(ySpandrel)),face(f,b,ySpandrel,nominal(ySpandrel)),.052,.085,cube);
        }
      }
      for(let k=0;k<4;k++){
        const [a,z]=notch(y0,k),[b,w]=notch(y0,k+1),[c,p]=notch(y1,k+1),[d,q]=notch(y1,k);
        if(!far){
          beam(fine,steel,turn(v(a,y0,z),f),turn(v(b,y0,w),f),.091,.123,cube);
          beam(fine,frame,turn(v(a,y0,z),f),turn(v(d,y1,q),f),.087,.102,cube);
        }
        const tint=shadeFace*(k===1||k===2?.58:.70);
        quad(cornerSkin,turn(v(a,y0,z),f),turn(v(b,y0,w),f),turn(v(c,y1,p),f),turn(v(d,y1,q),f),
          [tint*.9,tint,tint*1.04]);
      }
      beam(skin,frame,face(f,-1,y0,.016),face(f,1,y0,.016),.078,.093,cube);
      if(floorNumber%3===0){
        beam(skin,steel,face(f,-1,y1-.073,nominal(y1)+.017),face(f,1,y1-.073,nominal(y1)+.017),.036,.063,cube);
      }
    }
    for(const [a,b,w] of mechanical){
      for(let y=a;y<b;y+=.243){
        const d=.44+.027*Math.sin(y*21.0);
        beam(skin,frame,face(f,-w,y,d),face(f,w,y,d),.164,.108,cube);
      }
      for(let j=0;j<=16;j++){
        const at=lerp(-w,w,j/16);
        beam(skin,steel,face(f,at,a,.498),face(f,at,b,.49),.043,.043,cube);
      }
      beam(skin,steel,face(f,-w,a,.488),face(f,w,a,.488),.113,.129,cube);
      beam(skin,steel,face(f,-w,b,.488),face(f,w,b,.488),.113,.129,cube);
    }
    surface(skin,curtain,glass.ps,glass.ix,glass.uv,glass.colors,"icc_glazing_face_"+f);
    surface(skin,bandMaterial,slabs.ps,slabs.ix,slabs.uv,slabs.colors,"icc_spandrels_face_"+f);
    surface(corners,curtain,cornerSkin.ps,cornerSkin.ix,cornerSkin.uv,cornerSkin.colors,"icc_reentrant_glass_"+f);
  }

  // The curtains continue past the occupied floors as four separate blades.
  // The cut-down corners reveal the deck and maintenance framing behind them.
  const parapet=mat(0x92a8ad,.41,{map:faceMap,metalness:.29,transparent:true,opacity:.82,depthWrite:false});
  hk.glass("parapet",parapet,.39,484,1.41);
  for(let f=0;f<4;f++){
    const get=(u,t)=>face(f,-1+2*u,lerp(466.76,484-.13*(2*u-1)**4,t),.136*t);
    grid(crown,parapet,get,35,9,(u,s)=>[u*32,s*4.2],"icc_open_roof_parapet_"+f);
    for(let i=0;i<=34;i++){
      const u=i/34;
      beam(crown,frame,get(u,0),get(u,1),i%2===0?.106:.06,.115,cube);
    }
    for(const s of [.20,.43,.67,.87,1]){
      beam(crown,s===1?bright:steel,get(0,s),get(1,s),s===1?.146:.085,.111,cube);
    }
    const edge=(u,y)=>face(f,lerp(-.97,.97,u),y,-1.9);
    for(let i=0;i<14;i++){
      const a=i/14,b=(i+1)/14;
      beam(crown,frame,edge(a,474.96),edge(a,482.31),.14,.139,cube);
      beam(crown,metalPlate,edge(a,475.1),edge(b,482.28),.079,.092,cube);
      beam(crown,steel,edge(a,482.29),edge(b,482.29),.105,.123,cube);
    }
    for(const side of [-1,1]){
      const glow=u=>face(f,side,lerp(61.7,467.0,u),.423);
      for(let i=0;i<80;i++){
        beam(night,luminous,glow(i/80),glow((i+.82)/80),.154,.15,cube);
      }
    }
  }
  const rooftop=[[-23.4,-23.1],[23.1,-23.1],[23.3,23.4],[-23.4,23.4]];
  slab(crown,shade,rooftop,469.04,474.72,roofGrey);
  for(const [x,z,w,d,h] of [[-2.8,-7.95,28.4,18.38,4.1],[-11.63,9.72,8.64,6.42,2.6],
    [6.57,8.77,9.73,7.05,3.12],[15.62,-7.24,4.73,8.32,2.37]]){
    if(!far){
      hk.contact(crown,x,474.75,z,w+6,d+6,.83);
      for(const s of [-1,1]){
        for(let j=0;j<10;j++)box(crown,steel,x,474.72+h*(.23+j*.055),z+s*(d/2+.083),w-.43,.045,.155);
        box(crown,steel,x,474.91+h,z+s*d/2,w,.21,.084);
        box(crown,steel,x+s*w/2,474.91+h,z,.094,.21,d);
      }
      for(let j=1;j<w;j++)box(crown,steel,x-w/2+j,474.802+h,z,.039,.035,d);
    }
    box(crown,metalPlate,x,474.72+h*.5,z,w,h,d);
    box(crown,roofGrey,x,474.72+h,z,w+.19,.136,d+.14);
    for(let i=0;i<7;i++){
      box(crown,black,x+lerp(-w*.43,w*.43,i/6),474.94+h*.47,z+d/2+.011,w/8,h*.44,.073);
    }
  }
  for(const [x,z,w,d] of [[-10.13,-9.0,5.26,4.0],[2.84,-9.3,6.81,4.04],[3.7,-2.55,7.21,3.02]]){
    box(crown,metalPlate,x,478.90,z,w,.33,d);
    box(crown,glazing,x,479.087,z,w-.19,.069,d-.16);
    for(let i=0;i<=7;i++)box(crown,bright,x+lerp(-w*.48,w*.48,i/7),479.134,z,.065,.061,d);
  }
  for(const [x,z] of [[-16.18,13.72],[-8.58,14.51],[.36,15.64],[6.12,15.92],[11.82,15.29],[17.12,12.69]]){
    box(crown,shade,x,476.19,z,3.59,2.91,3.24);
    box(crown,metalPlate,x,477.67,z,3.75,.103,3.42);
    put(crown,tube,black,v(x,477.79,z),v(1.10,.17,1.10));
    if(!far){
      for(let i=0;i<6;i++){
        const a=i*PI/3;
        box(crown,steel,x+.56*Math.cos(a),477.892,z+.56*Math.sin(a),.83,.046,.32,-a-.32);
      }
      for(let j=0;j<9;j++)box(crown,frame,x,475.06+j*.26,z+1.638,3.45,.134,.126);
      for(const r of [.46,.75,1.05])put(crown,new T.TorusGeometry(r,.025,4,28),bright,v(x,477.998,z),v(1,1,1),v(0,0,1));
    }
    put(crown,tube,steel,v(x,477.92,z),v(.25,.17,.25));
    for(let j=0;j<10;j++){
      const a=j/10*PI*2;
      beam(fine,bright,v(x,478.011,z),v(x+.95*Math.cos(a),478.011,z+.95*Math.sin(a)),.044,.063,cube);
    }
  }
  for(const sign of [-1,1])for(const a of [-20.38,20.38]){
    const c=v(a,474.91,sign*19.44),d=v(a,475.5,sign*5.5);
    beam(crown,steel,c,d,.18,.18);
  }

  if(!far){
    for(let f=0;f<4;f++){
      const rail=(x,y,z=22.43)=>turn(v(x,y,z),f);
      for(const y of [475.22,475.8])beam(crown,bright,rail(-22.43,y),rail(22.43,y),.037);
      for(let i=0;i<24;i++){
        const x=i*1.89-21.7;
        beam(crown,steel,rail(x,474.72),rail(x,475.81),.047);
        beam(crown,frame,rail(x,474.74,19.65),rail(x,474.74,21.8),.083,.103,cube);
      }
      for(const z of [19.92,21.51])beam(crown,steel,rail(-21.46,474.86,z),rail(21.46,474.86,z),.098,.14,cube);
      for(let i=0;i<4;i++)beam(crown,metalPlate,rail(-19,475.02,18+i*.39),rail(19,475.02,18+i*.39),.138);
    }
  }
  // Three shorter facades turn out over the entrances. The longest turn is
  // the station roof: a full glazed section above the public concourse.
  const northCurve=[
    [30.40,55.20,26.2],[31.24,44.9,26.1],[33.82,36.8,25.7],[38.55,31.55,24.1],
    [46.34,28.06,22.4],[58.19,26.10,19.7],[73.0,25.20,16.4],[87.29,24.9,11.83],
    [99.63,25.11,7.3],[105.05,25.91,5.36]
  ];
  const shortCurve=[
    [30.40,55.20,26.2],[30.58,41.7,26.18],[31.4,34.5,26.16],[33.1,29.18,25.78],
    [35.78,25.6,25.0],[40.18,23.99,24.83],[43.41,24.13,23.93]
  ];
  function curveSection(stations){
    const c=new T.CatmullRomCurve3(stations.map(([r,y,w])=>v(r,y,w)),false,"chordal");
    return u=>c.getPoint(clamp(u,0,1));
  }
  const tail1=curveSection(northCurve),tail2=curveSection(shortCurve);
  function canopyPoint(f,long,u,s,dy=0){
    const q=(long?tail1:tail2)(u);
    const w=q.z;
    return turn(v((2*s-1)*w,q.y+(.54-.47*(2*s-1)**2)*mixZero(u*2.3)+dy,q.x),f);
  }
  for(let f=0;f<4;f++){
    const long=f===1,n=long?39:19,m=long?24:20;
    const at=(u,s,dy)=>canopyPoint(f,long,u,s,dy);
    const parent=long?glassTail:lobby;
    for(let i=0;i<n;i++){
      const a=i/n,b=(i+1)/n;
      const heavy=i%4===0,overhang=a<.38;
      grid(parent,overhang?glazing:clearGlass,(u,s)=>at(lerp(a+.0035/n,b-.006/n,u),s,(1-u)*.162),1,m,
        (u,s)=>[s*20,u],undefined);
      if(!overhang){
        grid(parent,clearGlass,(u,s)=>at(lerp(a+.03/n,a+.38/n,u),s,-.102),1,6);
      }
      for(let j=0;j<m;j++){
        const s=j/m,t=(j+1)/m;
        beam(parent,heavy?bright:steel,at(a,s,.024),at(a,t,.024),heavy?.096:.052,.088,cube);
        if(j%2===0)beam(parent,steel,at(a,s,.044),at(b,s,.044),.067,.073,cube);
        if(!far&&long&&i%3===0){
          beam(fine,white,at(a,s,-.49),at(a,t,-.49),.12,.12,cube);
          beam(fine,bright,at(a,s,-.49),at(a,t,.015),.037);
          beam(fine,frame,at(a,s,.014),at(a,s,-.49),.026);
          if(j%3===0)beam(fine,bulbs,at(a,s,-.557),at(a,t,-.557),.027);
        }
        if((i+j)%5===0&&long)beam(fine,frame,at(a,s,-.12),at(b,t,-.12),.035,.039,cube);
      }
    }
    for(const s of [0,1]){
      for(let i=0;i<42;i++){
        beam(parent,frame,at(i/42,s,-.045),at((i+1)/42,s,-.045),.202,.333,cube);
        beam(night,luminous,at(i/42,s,-.112),at((i+.66)/42,s,-.112),.046,.05,cube);
      }
    }
    for(const u of [0,1]){
      beam(parent,steel,at(u,0,.07),at(u,1,.07),.162,.22,cube);
    }
  }
  for(let f=0;f<4;f++){
    const ps=patch();
    for(let i=0;i<11;i++){
      const y0=lerp(19.1,55.2,i/11),y1=lerp(19.1,55.2,(i+1)/11);
      for(let k=0;k<4;k++){
        const [a,z]=notch(y0,k),[b,w]=notch(y0,k+1),[c,p]=notch(y1,k+1),[d,q]=notch(y1,k);
        const tint=.65+.023*(i%3);
        quad(ps,turn(v(a,y0,z),f),turn(v(b,y0,w),f),turn(v(c,y1,p),f),turn(v(d,y1,q),f),[tint*.82,tint,tint*1.04]);
      }
    }
    surface(corners,curtain,ps.ps,ps.ix,ps.uv,ps.colors);
  }

  const arrivalY=17.82,lowerDatum=0.0;
  const deckOutline=planar([
    [-52.4,-24.2],[-44.75,-37.6],[-30.1,-44.35],[-7.8,-44.97],[24.2,-44.03],[49.5,-37.7],[75.6,-29.3],
    [113.5,-24.0],[136.6,-19.7],[142.0,-2.7],[131.73,20.76],[107.1,28.2],
    [76.85,34.92],[54.53,42.21],[28.32,47.50],[5.12,49.05],[-21.1,46.69],[-40.93,39.52],
    [-51.17,27.54],[-56.5,10.9],[-56.57,-8.28],[-52.4,-24.2]
  ]).getPoints(88).slice(0,-1).map(q=>[q.x,q.y]);
  const opening=[[23.72,-21.74],[28.8,-22.12],[59.9,-16.18],[84.63,-10.61],[98.47,-6.54],
    [98.43,6.46],[86.6,9.77],[62.92,15.64],[28.8,23.66],[23.72,23.29]];
  slab(podium,concrete,deckOutline,lowerDatum,8.67,roofGrey);
  // The drop-off deck spans a lower light well. Keep an opening where the
  // station escalators descend into the atrium.
  top(podium,pavement,deckOutline,arrivalY,7.87,[opening]);
  for(let i=0;i<deckOutline.length;i++){
    const [x,z]=deckOutline[i],[a,b]=deckOutline[(i+1)%deckOutline.length];
    surface(podium,concrete,[x,8.67,z,a,8.67,b,a,arrivalY,b,x,arrivalY,z],
      [0,1,2,0,2,3],[0,0,Math.hypot(x-a,z-b)/6.5,0,Math.hypot(x-a,z-b)/6.5,1,0,1]);
  }
  for(let i=0;i<deckOutline.length;i++){
    const [x,z]=deckOutline[i],[a,b]=deckOutline[(i+1)%deckOutline.length];
    const dx=a-x,dz=b-z,len=Math.hypot(dx,dz);
    const point=(u,y,d=.065)=>v(x+u*dx+dz/len*d,y,z+u*dz-dx/len*d);
    for(const y of [2.96,8.6,14.22,arrivalY-.20]){
      beam(podium,y<8?shade:bright,point(0,y),point(1,y),.095,.172,cube);
    }
    if(x<90&&(Math.abs(z)>27||x<-48)){
      grid(podium,glazing,(u,s)=>point(u,lerp(4.54,7.3,s),.104),1,1);
      beam(podium,frame,point(.04,5.33,.114),point(.96,5.33,.114),.064,.089,cube);
    }
  }
  for(const line of [
    [[-45.52,-21.3],[-47.77,-7.3],[-47.42,10.85],[-42.34,23.0],[-25.74,35.66],[-.8,38.42],
      [23.11,37.36],[51.04,30.91],[82.18,21.72],[116.3,17.35],[131.3,12.97]],
    [[-45.65,-20.36],[-38.05,-31.17],[-21.48,-37.44],[4.41,-38.72],[31.32,-37.34],[58.48,-30.97],
      [93.98,-23.14],[125.42,-17.45]]
  ]){
    const path=planar(line);
    const at=(u,d,h)=>{
      const p=path.getPointAt(u),a=path.getTangentAt(u);
      return v(p.x-a.y*d,h,p.y+a.x*d);
    };
    grid(approach,asphalt,(u,s)=>at(u,lerp(-2.07,2.08,s),arrivalY+.009),73,4,
      (u,s,q)=>[q.x/7.42,q.z/7.42]);
    for(const edge of [-2.16,2.16]){
      strip(approach,curb,u=>at(u,edge,arrivalY+.045),u=>at(u,edge+.087,arrivalY+.045),77);
    }
    for(let i=0;i<34;i++){
      const u=i/34;
      beam(approach,curb,at(u,0,arrivalY+.021),at(u+.012,0,arrivalY+.021),.018,.074,cube);
    }
  }

  const hotelSign=group("icc_hotel_dropoff",lobby);
  function wallGlass(p,f,at,from,to,base,upper,opaque=false){
    const n=Math.ceil((to-from)/1.72);
    const point=(s,y,step=0)=>turn(v(s,y,at+step),f);
    for(let i=0;i<n;i++){
      const a=lerp(from,to,i/n),b=lerp(from,to,(i+1)/n);
      grid(p,opaque?glazing:f===3?lobbyPane:guardGlass,(u,s)=>point(lerp(a+.044,b-.044,u),lerp(base+.07,upper-.06,s)),1,1);
      beam(p,frame,point(a,base,.047),point(a,upper,.047),.093,.095,cube);
    }
    for(const y of [base,base+(upper-base)*.73,upper])beam(p,steel,point(from,y),point(to,y),.129,.104,cube);
  }
  for(const f of [0,2,3]){
    wallGlass(lobby,f,26.43,-23.95,23.95,arrivalY+.08,29.24,false);
    const back=[[-24.2,24.2],[24.2,24.2],[24.2,24.67],[-24.2,24.67]].map(([x,z])=>{
      const q=turn(v(x,0,z),f);return[q.x,q.z];
    });
    slab(lobby,timber,back,arrivalY+.033,27.93);
    for(const x of [-22.53,-15.35,15.35,22.53]){
      const a=turn(v(x,arrivalY+.035,24.08),f);
      beam(lobby,white,a,a.clone().setY(35.85),.74,.73,cube);
    }
  }
  const hotelBlade=(u,s)=>v(lerp(-29.24,-46.9,u),lerp(23.28,27.49,u)+Math.sin(PI*s)*.3,lerp(-13.34,13.34,s)*(1-.08*u));
  for(const [dy,m] of [[0,steel],[-.29,timber]]){
    grid(hotelSign,m,(u,s)=>hotelBlade(u,s).add(v(0,dy,0)),11,20);
  }
  for(const s of [0,1]){
    strip(hotelSign,frame,u=>hotelBlade(u,s),u=>hotelBlade(u,s).add(v(0,-.31,0)),13);
    const b=hotelBlade(.96,s).add(v(0,-.19,0));
    beam(hotelSign,bright,v(-30.13,28.67,b.z*.85),b,1.04,.53,cube);
  }
  if(!far){
    for(let i=0;i<=50;i++){
      const s=i/50;
      beam(hotelSign,frame,hotelBlade(0,s).add(v(0,-.32,0)),hotelBlade(1,s).add(v(0,-.32,0)),.03,.039,cube);
    }
    for(let i=0;i<9;i++){
      const at=s=>hotelBlade(i/9,s).add(v(0,-.34,0));
      for(let j=0;j<12;j++){
        beam(hotelSign,ink,at(j/12),at((j+1)/12),.048,.046,cube);
        if(j%2)beam(hotelSign,bulbs,at((j+.25)/12),at((j+.63)/12),.078,.062,cube);
      }
    }
    for(let j=-22;j<=22;j++){
      const z=j*1.06;
      box(lobby,gold,-25.15,22.27,z,.26,8.85,.096);
      box(lobby,bulbs,-25.32,22.27,z,.023,7.9,.044);
      if(Math.abs(j)>12)box(lobby,timber,-25.49,22.27,z,.26,8.85,.29);
    }
    for(let i=-11;i<12;i++){
      box(hotelSign,timber,-25.57,19.8,i*1.06,.23,3.98,.136);
      box(hotelSign,luminous,-25.62,20.87,i*1.06+.45,.096,1.51,.21);
    }
    for(const z of [-5.45,5.45]){
      box(hotelSign,ink,-26.19,18.34,z,.88,.99,3.11);
      box(hotelSign,gold,-26.19,18.88,z,.96,.091,3.22);
    }
    box(hotelSign,ink,-27.79,22.21,0,.39,1.11,16.01);
    box(hotelSign,gold,-28.03,21.66,0,.19,.079,16.3);
    box(hotelSign,ink,-28.63,17.858,0,2.25,.045,15.45);
    for(const z of [-7.78,7.78]){
      box(hotelSign,gold,-27.79,19.92,z,.48,4.22,.25);
      for(let j=0;j<5;j++)box(hotelSign,steel,-27.85,19.92,z+Math.sign(z)*(.26+j*.14),.23,4.22,.048);
    }
    hk.contact(hotelSign,-29.1,17.861,0,14,43,.66);
  }
  for(let i=0;i<17;i++){
    const s=i/16;beam(hotelSign,frame,hotelBlade(0,s).add(v(0,-.192,0)),hotelBlade(1,s).add(v(0,-.192,0)),.118,.135,cube);
    if(i%2===0){
      const at=hotelBlade(.60,s).add(v(0,-.32,0));
      box(night,luminous,at.x,at.y,at.z,.75,.026,.18);
    }
  }
  wallGlass(hotelSign,3,27.44,-12.73,12.73,arrivalY+.16,23.78,far);
  for(let i=0;i<5;i++){
    const z=(i-2)*3.02;
    for(const side of [-1,1]){
      box(hotelSign,gold,-27.65,19.78,z+side*1.26,.115,3.56,.102);
      box(hotelSign,gold,-27.65,19.78+side*1.75,z,.13,.071,2.56);
    }
    box(hotelSign,frame,-27.68,19.78,z,.09,3.49,.038);
    box(hotelSign,lobbyPane,-27.641,arrivalY+2.07,z,.053,3.19,2.32);
    for(const s of [-.35,.35]){
      beam(hotelSign,bright,v(-27.72,arrivalY+1.05,z+s),v(-27.72,arrivalY+1.78,z+s),.044);
    }
  }
  function lettering(parent,caption,pos,w,h,yaw,color="#e2d9ba"){
    const map=texture(1024,192,(c,W,H)=>{
      c.fillStyle=color;c.font="600 81px Arial,'PingFang TC',sans-serif";c.textAlign="center";c.textBaseline="middle";
      c.fillText(caption,W/2,H/2,W*.97);
    },false);
    const a=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,side:T.DoubleSide}));
    a.position.set(...pos);a.rotation.y=yaw;parent.add(a);
  }
  if(!far)hk.lettering(hotelSign,"T H E   R I T Z - C A R L T O N    ·    H O N G  K O N G",12.26,.64,-28.017,22.19,0,-PI/2);
  lettering(lobby,"環球貿易廣場 · ICC",[0,23.46,26.59],14.15,.89,0);

  for(const f of [0,1,2,3]){
    wallGlass(lobby,f,27.99,-24.55,24.55,29.22,46.1,true);
  }
  const atriumFloor=[
    [27.0,-22.27],[35.17,-23.18],[60.23,-16.76],[84.66,-10.18],[99.67,-6.65],
    [99.67,6.52],[85.03,10.55],[60.23,16.77],[35.11,23.58],[27.0,22.42]
  ];
  slab(concourse,white,atriumFloor,8.66,8.946,floor);
  const officeBridge=[[26.35,-22.45],[34.15,-22.17],[34.15,22.87],[26.35,22.87]];
  slab(concourse,white,officeBridge,16.94,arrivalY,pavement);
  for(const s of [-1,1]){
    const edge=u=>v(lerp(30.33,99.48,u),arrivalY,lerp(s*21.21,s*6.42,u));
    const inner=u=>edge(u).add(v(0,0,-s*2.00));
    grid(concourse,white,(u,t)=>edge(u).lerp(inner(u),t),28,4,
      (u,s,q)=>[q.x/6.5,q.z/6.5]);
    strip(concourse,roofGrey,u=>inner(u).setY(arrivalY-.49),u=>inner(u).setY(arrivalY+.051),25,9);
    strip(concourse,guardGlass,u=>inner(u).setY(arrivalY+.02),u=>inner(u).setY(arrivalY+1.08),24);
    for(let i=0;i<23;i++){
      const a=inner(i/23),b=inner((i+1)/23);
      beam(concourse,steel,a,a.clone().add(v(0,1.09,0)),.045);
      beam(concourse,steel,a.clone().add(v(0,1.09,0)),b.clone().add(v(0,1.09,0)),.043);
    }
    for(let i=0;i<17;i++){
      const t=i/17,p=edge(t);
      const base=p.clone().setY(8.99);
      const q=v(p.x+3.78,lerp(35.38,25.7,t),p.z+1.95*s);
      beam(concourse,white,base,q,.333,.465,cube);
      if(i%3===0){
        const a=base.clone().setY(17.2),b=q.clone().setY(lerp(27.4,23.4,t));
        beam(concourse,white,a,b,.157,.174,cube);
      }
    }
    for(const [x,radius] of [[57.77,16.05],[66.10,14.5],[79.5,11.67],[89.64,8.73]]){
      const z=s*(radius-3.45);
      box(concourse,timber,x,9.51,z,3.43,.984,.86,-s*.20);
      box(concourse,white,x,10.03,z,3.61,.109,1.01,-s*.20);
    }
    const floorEdge=(x,y)=>v(x,y,s*(23.57-.240*(x-31)));
    for(let i=0;i<21;i++){
      const a=32.38+i*2.46,b=a+2.4;
      const p=(u,y,delta=0)=>floorEdge(lerp(a,b,u),y).add(v(0,0,-s*delta));
      grid(concourse,i%5===0?shade:glazing,(u,t)=>p(lerp(.033,.967,u),lerp(9.04,13.18,t),.12),1,1);
      beam(concourse,white,p(0,8.98,.16),p(0,13.23,.16),.077,.099,cube);
      beam(concourse,timber,p(0,13.32,.19),p(1,13.32,.19),.29,.152,cube);
    }
  }
  if(!far){
    const roof=(i,j,offset)=>canopyPoint(1,true,i/39,j/24,offset);
    for(let i=14;i<39;i++)for(let j=2;j<=22;j++){
      beam(fine,white,roof(i,j,-.31),roof(i+1,j,-.31),.068,.13,cube);
      if(j%4===0)beam(fine,steel,roof(i,j,-.47),roof(i+1,j,-.47),.036);
    }
    for(let i=0;i<18;i++){
      const x=34+i*2.47;
      for(const s of [-1,1]){
        const z=s*(21.46-.239*(x-31));
        box(concourse,ink,x,14.25,z,2.54,1.39,.19,s*.23);
        box(concourse,gold,x,14.92,z-s*.115,2.55,.09,.13,s*.23);
        box(concourse,timber,x,15.94,z,2.56,1.94,.18,s*.23);
        box(concourse,bulbs,x,13.54,z-s*.127,2.36,.087,.093,s*.23);
        box(concourse,glazing,x,11.21,z,2.47,4.41,.096,s*.23);
        box(concourse,gold,x,11.21,z-s*.088,.104,4.41,.113);
      }
    }
    for(const z of [-8.53,8.53]){
      for(let i=0;i<4;i++){
        const x=44+i*5;
        box(concourse,timber,x,9.36,z,2.43,.8,1.11);
        box(concourse,white,x,9.77,z,2.57,.11,1.18);
        box(concourse,soil,x,9.85,z,2.39,.09,.99);
        for(let j=0;j<8;j++)put(concourse,leaf,greenery[(j+i)%5],v(x+.94*Math.sin(4*j),10.08,z+.23*Math.cos(j)),v(.41,.53,.36));
        hk.contact(concourse,x,8.96,z,4.78,2.88,.78);
      }
    }
    for(const x of [39.4,59.26]){
      for(const z of [-4,4])beam(concourse,steel,v(x,20.83,z),v(x,x>44?27:32,z),.034);
      box(concourse,ink,x,20.21,0,.24,1.34,11.88);
      box(concourse,gold,x+.13,19.56,0,.05,.062,11.9);
      lettering(concourse,"↑   九龍站   Kowloon Station      |      環球貿易廣場   ICC   ↑",[x+.132,20.2,0],10.85,1.12,PI/2,"#fff5da");
    }
    for(const s of [-1,1]){
      if(s>0)for(let i=0;i<44;i++)box(concourse,steel,34.21,18.39,-21.51+i,.08,1.09,.053);
      box(concourse,guardGlass,34.13,18.39,s*10.88,.06,1.04,21.66);
      box(concourse,timber,34.17,18.95,s*10.88,.121,.121,21.66);
      for(let i=0;i<15;i++)box(concourse,frame,35.2+i*2.38,8.964,s*4.01,2.36,.025,.10);
    }
  }
  function escalator(x,z,heading,length,rise,width=.98){
    const direction=v(Math.cos(heading),0,Math.sin(heading)),axis=v(-direction.z,0,direction.x);
    const step=(t,s)=>v(x,8.99+t*rise,z).addScaledVector(direction,t*length).addScaledVector(axis,s*width);
    const a=step(0,0),b=step(1,0);
    beam(concourse,white,a.clone().add(v(0,-.34,0)),b.clone().add(v(0,-.34,0)),width+.154,.453,cube);
    const steps=Math.round(length/.33);
    for(let i=0;i<steps;i++){
      const t=(i+.5)/steps,q=step(t,0);
      box(concourse,frame,q.x,q.y-.047,q.z,length/steps+.028,.159,width-.091,-heading);
      if(detail!=="map"&&i%2===0)
        box(fine,steel,q.x,q.y+.039,q.z,.053,.013,width-.117,-heading);
    }
    for(const s of [-.5,.5]){
      const p=step(0,s),q=step(1,s);
      strip(concourse,guardGlass,u=>p.clone().lerp(q,u),u=>p.clone().lerp(q,u).add(v(0,.922,0)),17);
      beam(concourse,frame,p.clone().add(v(0,.962,0)),q.clone().add(v(0,.962,0)),.069,.079,cube);
      for(let i=0;i<=7;i++){
        const u=i/7,a=p.clone().lerp(q,u);
        beam(concourse,steel,a,a.clone().add(v(0,.911,0)),.043);
      }
    }
  }
  escalator(72.84,-1.50,0,20.37,8.83,1.44);
  escalator(72.84,1.53,0,20.37,8.83,1.44);
  escalator(37.34,-14.37,PI+.17,10.54,8.83,1.38);
  escalator(37.34,14.37,PI-.17,10.54,8.83,1.38);
  const stationHall=[[94.0,-7.30],[107.0,-9.18],[124.61,-7.12],[127.95,-.30],[124.51,8.43],[107.02,8.82],[94.0,7.10]];
  slab(concourse,white,stationHall,17.16,arrivalY+.015,pavement);
  lettering(concourse,"九龍站 • KOWLOON STATION",[96.4,22.33,0],12.8,.61,-PI/2,"#546162");
  lettering(concourse,"辦公室大堂  OFFICE LOBBY",[27.9,22.68,.06],15.25,.58,PI/2,"#c3c4b4");
  for(let i=0;i<14;i++){
    const x=lerp(36,99.5,i/13),r=lerp(18.61,5.82,i/13);
    for(const sign of [-1,1]){
      const a=v(x,lerp(29.73,24.28,i/13),sign*r),b=a.clone().add(v(0,-.086,0));
      if(i%3===0)box(concourse,white,a.x,a.y,a.z,2.97,.15,1.52);
      box(concourse,luminous,b.x,b.y,b.z,2.29,.025,1.02);
    }
  }

  const podGarden=group("icc_arrival_gardens",approach);
  function tree(p,x,y,z,h,variation){
    const a=v(x,y,z),b=v(x+.094,y+h*.67,z-.13);
    beam(p,bark,a,b,h*.032);
    for(let j=0;j<9;j++){
      const angle=j*2.39996+variation,r=h*(.12+.128*rand());
      const end=b.clone().add(v(Math.cos(angle)*r,h*(.13+.21*rand()),Math.sin(angle)*r));
      beam(p,bark,a.clone().lerp(b,.68),end,h*.0111);
      for(let k=0;k<6;k++){
        const q=end.clone().add(v((rand()-.5)*h*.16,(rand()-.5)*h*.16,(rand()-.5)*h*.175));
        const s=h*(.064+.057*rand());
        put(p,leaf,greenery[(j+k)%greenery.length],q,v(s*1.14,s*.79,s),null,rand()*PI*2);
      }
    }
  }
  for(const [x,z,w,d,r] of [[-31.12,-33.01,6.75,2.82,-.19],[-8.2,-34.25,8.13,2.45,0],[24.41,-36.11,5.81,2.07,-.18],
    [41.47,-31.12,6.11,2.42,-.23],[-29.91,33.44,7.91,2.43,.36],[-5.69,35.51,8.46,2.34,.05],
    [18.17,34.17,7.94,2.39,-.02],[42.28,29.54,6.07,2.11,-.17],[76.50,16.35,6.97,2.32,-.24]]){
    box(podGarden,concrete,x,arrivalY+.25,z,w,.48,d,r);
    box(podGarden,soil,x,arrivalY+.48,z,w-.15,.048,d-.17,r);
    for(let j=0;j<Math.floor(w/.68);j++){
      const dx=-w/2+.49+j*.68,q=v(x+dx*Math.cos(r),arrivalY+.678,z-dx*Math.sin(r));
      put(podGarden,leaf,greenery[j%5],q,v(.44,.37,.64));
    }
    if(w>6)tree(podGarden,x,arrivalY+.52,z,w*.58,rand());
  }
  const fountain=round(-42.1,0,4.13,4.1);
  slab(approach,bright,fountain,arrivalY-.037,arrivalY+.39,black);
  top(approach,glazing,round(-42.1,0,3.78),arrivalY+.414,3.52);
  slab(approach,concrete,round(-42.1,0,1.77),arrivalY+.393,arrivalY+.527,roofGrey);
  const oculus=round(124.97,1.40,8.73,7.78);
  slab(context,white,oculus,arrivalY-.07,arrivalY+.779,roofGrey);
  top(context,glazing,round(124.97,1.42,7.94,7.03),arrivalY+.821,4.71);
  beam(context,white,v(125.0,arrivalY+.889,-5.67),v(125.0,arrivalY+.889,8.42),.40,.25,cube);
  if(!far){
    for(let i=-6;i<=6;i++){
      const z=i*1.04,dx=7.93*Math.sqrt(1-(z/7.02)**2);
      beam(context,bright,v(124.97-dx,18.71,1.42+z),v(124.97+dx,18.71,1.42+z),.065,.095,cube);
    }
    for(let i=0;i<54;i++){
      const rim=(i,y)=>v(124.97+Math.cos(i*PI/27)*8.42,y,1.42+Math.sin(i*PI/27)*7.47);
      beam(context,steel,rim(i,19.27),rim(i+1,19.27),.039);
      if(i%2===0)beam(context,frame,rim(i,18.54),rim(i,19.27),.033);
    }
  }
  for(const [x,z,a] of [[-39.0,-20.43,.24],[-30.2,-26.87,.18],[-35.42,24.41,-.16],[-29.3,25.74,-.18],
    [51.1,-24.6,.21],[72.31,-20.45,.24],[87.4,14.92,-.27]]){
    const base=v(x,arrivalY,z),end=base.clone().add(v(0,4.88,0));
    const side=end.clone().add(v(.79*Math.cos(a),0,.79*Math.sin(a)));
    beam(approach,frame,base,end,.072);
    beam(approach,frame,end,side,.047);
    box(approach,steel,side.x,side.y-.044,side.z,.44,.088,.208,-a);
    box(night,luminous,side.x,side.y-.098,side.z,.34,.021,.143,-a);
  }
  for(let i=0;i<12;i++){
    const angle=lerp(-1.11,1.09,i/11);
    const x=-42.93-5.18*Math.cos(angle),z=14.9*Math.sin(angle);
    beam(lobby,steel,v(x,arrivalY+.014,z),v(x,arrivalY+.89,z),.089);
  }
  for(const [x,z,angle] of [[-29.27,-30.92,-.19],[-1.62,-32.51,0],[48.42,-27.14,.21],[83.41,13.93,-.19]]){
    box(approach,concrete,x,arrivalY+.214,z,2.35,.426,.58,angle);
    box(approach,timber,x,arrivalY+.44,z,2.38,.059,.60,angle);
  }

  for(const [x,y,z,power] of [[46.7,19.9,0,686],[60.2,16.4,-5.5,456],[78.3,18.9,0,519],[-22.6,23.9,0,255]]){
    const lamp=new T.PointLight(0xfff0d0,power,36,2);lamp.position.set(x,y,z);fill.add(lamp);
  }
  for(const [x,y,z,power] of [[-37.85,20.69,1.57,1406],[32.97,20.29,0,1087],[50.68,20.23,5.72,1130],
    [82.46,20.10,-.8,1250],[6.8,21.11,31.57,890]]){
    const lamp=new T.PointLight(0xffe1ae,power,48,2);lamp.position.set(x,y,z);night.add(lamp);
  }
  for(const {p,m,ps,ix,uv,colors} of surfaces.values())mesh(p,m,ps,ix,uv,colors);
  for(const {p,g,m,items} of instances.values()){
    const o=new T.InstancedMesh(g,m,items.length);
    items.forEach((matrix,i)=>o.setMatrixAt(i,matrix));
    o.computeBoundingBox();p.add(o);
  }
  root.userData.moduleCount=panelTotal;
  root.userData.detailViews={
    show:{target:[0,252,0],theta:-.49,phi:1.54,span:507,frameWidth:136,exposure:1.13,lightScale:[.18,.16,.22],animate:true,controls:true,note:"原創燈光示意 · 拖曳旋轉 · 滾動縮放"},
    seam:{target:[18.7,307.3,28.96],theta:1.079,phi:1.91,distance:14.7,fieldOfView:51},
    hotel:{target:[12.6,429.9,27.3],theta:.67,phi:1.394,distance:22.1,fieldOfView:46},
    dropoff:{target:[-27.4,20.26,.2],theta:-1.28,phi:1.66,distance:13.72,fieldOfView:42,mobile:{distance:21}},
    harbour:{target:[2.5,243.1,0],theta:-.59,phi:1.44,span:534,frameWidth:185},
    crown:{target:[.54,456.25,0],theta:-.64,phi:.83,span:85,frameWidth:88},
    facade:{target:[4.53,385.5,13.01],theta:.44,phi:1.41,distance:72.2,fieldOfView:53},
    tail:{target:[45.64,29.25,-1.24],theta:1.01,phi:1.23,span:78,frameWidth:141},
    arrival:{target:[-31.21,23.48,0],theta:-1.15,phi:1.657,distance:27.85,fieldOfView:60,
      mobile:{target:[-31.72,23.64,.0],theta:-1.45,distance:29.13,fieldOfView:62}},
    atrium:{target:[46.6,18.0,-1.8],theta:1.276,phi:1.516,distance:33.91,fieldOfView:65,
      mobile:{target:[46.8,18.26,-1.8],theta:1.29,phi:1.544,distance:34.38,fieldOfView:64}},
    night:{target:[2.4,244,0],theta:-.68,phi:1.45,span:534,frameWidth:180,exposure:1.20,lightScale:[.47,.24,.36]}
  };
  hk.finish();
  root.userData.advancePreview=t=>{phase.value=t;};
  root.userData.setPreviewView=view=>{
    phase.value=0;
    display.visible=view==="show";
    hk.strength.value=(view==="night"||view==="show")?.05:1;
    context.visible=atlas||view!=="map";
    fine.visible=atlas||view!=="map";
    night.visible=view==="night"||view==="show";
    fill.visible=view==="dropoff"||view==="atrium"||view==="arrival"||view==="tail"||view==="night";
  };
  root.userData.setPreviewView("map");
  return root;
};
