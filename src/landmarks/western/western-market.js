// Western Market as it stood in 2022 to 2025. Plan: Lands Department building record. Storey heights, openings and
// the wide side bays are measured on photographs whose cameras were solved (studio/landmarks/western.md).
// Local +Z is Des Voeux Road, +X Morrison Street, -Z Connaught Road.
// detail: "map" is the light, distant model. "mapExterior" replaces it when the map comes
// close: the viewer's exterior, street level and the rooms seen through glass, without the
// upper-floor fittings, night lighting and studio-only roads. Anything else is the viewer.
window.buildWesternMarket=(detail="studio")=>{
  const T=window.THREE,map=detail==="map",atlas=detail==="mapExterior",root=new T.Group();
  // The map casts no shadows and carries no lamps of its own.
  const hk=window.makeHKFinishes(root,detail),unlit=map||atlas;
  const group=(name,parent=root)=>{const o=new T.Group();o.name=name;parent.add(o);return o;};
  const exterior=group("western_masonry"),roof=group("western_roof"),base=group("western_local_ground");
  const streets=group("western_street_context"),interior=group("western_interior"),lighting=group("western_lighting");
  const towers=group("western_corner_towers",exterior),south=group("western_main_elevation",exterior);
  const north=group("western_rear_elevation",exterior),sides=group("western_side_arcades",exterior);
  const bounds={side:13.15,body:11.76,end:24.30,wing:14.95};
  const floor={street:.18,cloth:4.16,hall:8.26,gallery:11.42,eave:12.93,ridge:18.33};
  const v=(x,y,z)=>new T.Vector3(x,y,z),up=v(0,1,0),tau=2*Math.PI;
  const cube=new T.BoxGeometry(1,1,1),cylinder=new T.CylinderGeometry(1,1,1,map?10:24);
  const globe=new T.SphereGeometry(1,map?9:16,map?6:12),bead=new T.SphereGeometry(1,7,5),rod=new T.CylinderGeometry(1,1,1,map?6:9),q=new T.Object3D();
  const instances=new Map(),surfaces=new Map();
  const seg=map?10:24;
  function random(seed){
    return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  }
  function tile(w,h,draw){
    const c=document.createElement("canvas");c.width=w;c.height=h;
    draw(c.getContext("2d"),w,h);
    const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=map?2:8;return t;
  }
  const mat=(color,roughness=.8,options={})=>new T.MeshStandardMaterial({color,roughness,...options});
  function grain(base,colors,seed,stretch=1){
    return tile(256,256,(g,w,h)=>{
      const r=random(seed);g.fillStyle=base;g.fillRect(0,0,w,h);
      for(let i=0;i<9000;i++){
        const x=r()*w,y=r()*h,d=.3+r()**2*2.6;g.fillStyle=colors[i%colors.length];g.fillRect(x,y,d*stretch,d);
      }
    });
  }
  // The old brick and the boards indoors are drawn only near by.
  const {brick,brickBump,wood}=map?{}:window.makeWesternMarketTextures(tile,random);
  const rank=(map,bumpMap=map,bumpScale=.035)=>map?{map,bumpMap,bumpScale}:{};
  const granite=grain("#beb5a9",["#433f3875","#8b817a83","#e6dcd499","#74736f6c"],117);
  const cream=grain("#f2efe8",["#8a80700d","#ffffff18","#c9c0ae12","#a59b8a10"],881);
  const road=grain("#73746e",["#48484065","#20232724","#aaa99b54","#59544968"],432);
  const tiles=tile(384,384,(g,w,h)=>{
    const r=random(1989);g.fillStyle="#454440";g.fillRect(0,0,w,h);
    for(let row=0;row<12;row++)for(let c=-1;c<8;c++){
      const x=(c+(row%2)*.05)*48,y=row*32;
      const tone=45+Math.floor(r()*21);
      const a=g.createLinearGradient(x,y,x+48,y);
      a.addColorStop(0,`rgb(${tone*.68},${tone*.69},${tone*.67})`);
      a.addColorStop(.19,`rgb(${tone+13},${tone+13},${tone+9})`);
      a.addColorStop(.39,`rgb(${tone+10},${tone+10},${tone+7})`);
      a.addColorStop(.74,`rgb(${tone*.89},${tone*.88},${tone*.86})`);
      a.addColorStop(1,`rgb(${tone*.75},${tone*.76},${tone*.74})`);
      g.fillStyle=a;g.fillRect(x,y+1,48,30);g.fillStyle="#a5a19238";g.fillRect(x,y+2,43,1);
    }
    for(let i=0;i<5600;i++){
      g.fillStyle=i%2?"#b6afa244":"#2428205e";g.fillRect(r()*w,r()*h,.5+r()*2,1+r()*2.1);
    }
  });
  // Louvred shutters: slats with a dark gap above each, 5.5 cm apart.
  const slats=(slat,gap,seed)=>tile(64,256,(g,w,h)=>{
    const r=random(seed);g.fillStyle=gap;g.fillRect(0,0,w,h);
    for(let i=0;i<8;i++){
      const y=i*32;g.fillStyle=slat;g.fillRect(0,y+12,w,17);
      g.fillStyle="#ffffff2e";g.fillRect(0,y+12,w,3);g.fillStyle="#0000003d";g.fillRect(0,y+25,w,4);
      for(let k=0;k<26;k++){g.fillStyle=k%2?"#ffffff16":"#0000001c";g.fillRect(r()*w,y+12+r()*15,4+r()*22,1);}
    }
  });
  const shut=(slat,gap,seed)=>{const t=slats(slat,gap,seed);return mat("#ffffff",.78,{map:t,bumpMap:t,bumpScale:.03});};
  const m={
    brick:mat("#8b5148",.93),innerBrick:mat("#dec6b6",.95,rank(brick,brickBump,.037)),
    reveal:mat("#785052",.96),dusky:mat("#7a4f4a",.93),stepping:mat("#7f7b73",.95),inside:mat("#6a3a32",.6),diamond:mat("#b0837a",.9),granite:mat("#c9b9a3",.9),ashlar:mat("#c9b9a3",.9),
    cream:mat("#efe2b8",.72,rank(cream,cream,.004)),pale:mat("#f6ebd0",.76,rank(cream,cream,.004)),buff:mat("#e4d8bb",.8,rank(cream,cream,.006)),walk:mat("#a4705f",.95),
    // Dark timber, the mauve sashes of the north front, the shutters of the south.
    dark:mat("#2f3238",.66),mauve:mat("#cdb0b9",.62),sash:mat("#4e5763",.66),plum:mat("#8d6f82",.68),teak:mat("#5d4742",.66),
    door:mat("#9c4a3d",.66),salmon:mat("#9a5c54",.64),rose:mat("#bd8694",.62),coral:mat("#b87a6e",.62),maroon:mat("#4b2f2e",.62),fascia:mat("#4d3f41",.6),
    shutMauve:shut("#ad8a99","#3a2830",5),shutPlum:shut("#75566a","#2b2229",6),shutRed:shut("#a04c3f","#4a211c",7),shutTeak:shut("#6a5550","#2a2221",8),
    magenta:mat("#a8487a",.42,{emissive:"#7a1c4a",emissiveIntensity:.12}),
    amber:mat("#d59a3c",.4,{emissive:"#c87a1c",emissiveIntensity:.32}),
    stainGreen:mat("#5f6f45",.35,{emissive:"#5a7a2c",emissiveIntensity:.14}),stainBlue:mat("#3a607f",.35,{emissive:"#1a5f9c",emissiveIntensity:.16}),
    stainRed:mat("#7d3a63",.35,{emissive:"#8e1f68",emissiveIntensity:.16}),stainLime:mat("#8d8a52",.35,{emissive:"#8f8b32",emissiveIntensity:.16}),stainTeal:mat("#3f9088",.35,{emissive:"#1f7068",emissiveIntensity:.16}),ruby:mat("#8a2f3c",.35,{emissive:"#6a1420",emissiveIntensity:.08}),signRed:mat("#b8404a",.7),
    lightbox:mat("#e9e9e4",.5,{emissive:"#d8dcda",emissiveIntensity:.35}),canvas:mat("#2c2f34",.9),
    ply:mat("#b39a6c",.9),poster:mat("#7d2a2c",.7),pipe:mat("#26282b",.6,{metalness:.2}),white:mat("#c9cbca",.6),
    frame:mat("#654143",.64),
    shadow:mat("#292322",.94), oak:mat("#968b7d",.75,rank(wood,wood,.019)), wood:mat("#72534b",.59,rank(wood,wood,.019)),
    red:mat("#b34936",.72),terra:mat("#9a5f4a",.9),
    slate:mat("#f4f2ee",.96,rank(tiles,tiles,.067)), ridge:mat("#52524c",.92,rank(road,road,.022)),
    grey:mat("#8a8a80",.84,rank(granite)), steel:mat("#474849",.55,{metalness:.33}),joint:mat("#79746b",.95),mortar:mat("#8f8778",.95),ring:map?null:mat("#916665",.93),
    iron:mat("#292c29",.63,{metalness:.34}), zinc:mat("#9b9d96",.61,{metalness:.22}), brass:mat("#c29b57",.4,{metalness:.52}),
    skylight:mat("#718996",.32,{metalness:.24,transparent:!map,opacity:.72,depthWrite:map,side:T.DoubleSide}),
    clear:mat("#59605e",.2,{metalness:.05,transparent:!map,opacity:.16,depthWrite:map,side:T.DoubleSide}),
    glow:mat("#fff0c3",.38,{emissive:"#ffba64",emissiveIntensity:1.10}),
    fabric:mat("#d7c8aa",.94), asphalt:mat("#b3b0a5",.98,rank(road,road,.019)),
    paint:mat("#d2a64e",.91), green:mat("#386044",.66),
    pane:mat("#343a3e",.3,{metalness:.1}),gloom:mat("#33363a",.35,{metalness:.1}),shop:mat("#55524e",.3,{metalness:.05})
  };
  m.panes=[m.pane];if(!map){m.fan=mat("#d59a3c",.4);m.clamp=m.pipe.clone();}
  // The same names in all three details, so the map can borrow the reflective version at middle distance.
  if(map){hk.glass("western_windows",m.pane,.16,floor.ridge,1.1);hk.glass("western_windows_dark",m.gloom,.14,floor.ridge,1.1);}
  hk.glass("western_skylight",m.skylight,.22,floor.ridge,2.13);
  hk.satin(m.zinc,.2);hk.satin(m.steel,.2);hk.satin(m.brass,.3);
  // Bricks 235 x 76 mm with their joints; granite blocks 1.2 x 0.42 m.
  const clad=window.HK_PROPS.cladding({hk,across:16,roofs:60,seed:"western"});
  clad.tile(m.brick,{color:"#916665",grout:"#7a4f4e",size:[235,76],joint:5,bond:"english",relief:3.5,vary:.02,second:"#a8694c",share:.006,gloss:0});
  if(!map)clad.tile(m.ring,{color:"#916665",grout:"#7a4f4e",size:[76,115],joint:5,bond:.5,relief:3.5,vary:.02,gloss:0,uv:true});
  clad.tile(m.dusky,{color:"#785054",grout:"#64423c",size:[235,76],joint:5,bond:"english",relief:3.5,vary:.03,gloss:0});
  clad.tile(m.ashlar,{color:"#cab49c",grout:"#8d7b69",size:[1180,415],joint:6,bond:.5,relief:3,vary:.07,second:"#cbb097",share:.12,gloss:0});
  function instance(p,g,material,point,scale,rotate=0){
    if(g===cylinder&&Math.max(scale.x,scale.z)<.13)g=rod;
    const key=`${p.id}:${g.id}:${material.id}`;
    if(!instances.has(key))instances.set(key,{p,g,material,items:[]});
    q.position.copy(point);q.scale.copy(scale);
    if(typeof rotate==="number")q.rotation.set(0,rotate,0);else q.quaternion.copy(rotate);
    q.updateMatrix();instances.get(key).items.push(q.matrix.clone());
  }
  function box(p,m,x,y,z,w,h,d,rot=0){
    if(Math.min(w,h,d)>.001)instance(p,cube,m,v(x,y,z),v(w,h,d),rot);
  }
  function cyl(p,m,x,y,z,r,h){instance(p,cylinder,m,v(x,y,z),v(r,h,r));}
  function sphere(p,m,x,y,z,r,h=r){instance(p,Math.max(r,h)<.13?bead:globe,m,v(x,y,z),v(r,h,r));}
  function beam(p,m,a,b,w,d=w,g=cube){
    const delta=b.clone().sub(a),length=delta.length();
    if(length>.002)instance(p,g,m,a.clone().lerp(b,.5),v(w,length,d),new T.Quaternion().setFromUnitVectors(up,delta.divideScalar(length)));
  }
  function face(p,m,points,uvs=null){
    const key=`${p.id}:${m.id}`;
    if(!surfaces.has(key))surfaces.set(key,{p,m,xyz:[],uv:[]});
    const b=surfaces.get(key);
    for(const i of points.length===3?[0,1,2]:[0,1,2,0,2,3]){
      const p=points[i];b.xyz.push(p.x,p.y,p.z);b.uv.push(...(uvs?.[i]??[p.x*.53+p.z*.12,p.z*.32+p.y*.60]));
    }
  }
  function frame(p,x,z,a=0){
    const c=Math.cos(a),s=Math.sin(a),at=(u,y,d)=>v(x+c*u+s*d,y,z-s*u+c*d);
    return {p,a,at,box:(m,u,y,d,w,h,t)=>{const o=at(u,y,d);box(p,m,o.x,y,o.z,w,h,t,a);}};
  }
  function front(f,material,points,reverse=false,unit=null){
    const [su,sv]=unit??(material===m.brick||material===m.innerBrick?[1/1.12,1/.81]:[.73,.76]);
    const world=points.map(a=>f.at(...a)),uv=points.map(([u,y,d])=>[u*su,(y+d*.19)*sv]);
    face(f.p,material,reverse?world.toReversed():world,reverse?uv.toReversed():uv);
  }
  function panel(f,material,left,right,bottom,top,d,reverse=false){
    if(right-left<=.001||top-bottom<=.001)return;
    front(f,material,[[left,bottom,d],[right,bottom,d],[right,top,d],[left,top,d]],reverse);
  }
  function polygon(p,m,outline,y){
    const points=outline.map(([x,z])=>new T.Vector2(x,-z));
    for(const t of T.ShapeUtils.triangulateShape(points,[])){
      const a=t.map(i=>v(outline[i][0],y,outline[i][1]));
      if(a[1].clone().sub(a[0]).cross(a[2].clone().sub(a[0])).y<0)a.reverse();
      face(p,m,a,a.map(k=>[k.x*.61,k.z*.61]));
    }
  }
  function line(f,material,a,b,w,d=w,g=cube){beam(f.p,material,f.at(...a),f.at(...b),w,d,g);}
  function point(p,x,y,z,power,distance,color="#ffca8a"){
    if(unlit)return;
    const l=new T.PointLight(color,power,distance,2);l.position.set(x,y,z);p.add(l);
  }
  const label=map?()=>{}:window.makeWesternMarketLabels({T,tile}),shops=map?null:window.makeWesternMarketShops({tile,random,mat,T});
  // A point of the arch, t from 0 to 1, pushed out by `off`. A flat arch is a piece of a circle, any other half an ellipse.
  function arc(a,t,off=0){
    if(!a.flat){const k=Math.PI*t;return [a.u-(a.w/2+off)*Math.cos(k),a.spring+(a.r+off)*Math.sin(k)];}
    const h=a.w/2,R=(h*h+a.r*a.r)/(2*a.r),k=(2*t-1)*Math.asin(Math.min(1,h/R));
    return [a.u+(R+off)*Math.sin(k),a.spring+a.r-R+(R+off)*Math.cos(k)];
  }
  const curve=(a,i,n=seg)=>arc(a,i/n);
  function crown(a,x,inset=0){
    const h=a.w/2,dx=Math.min(h,Math.abs(x-a.u));
    if(!a.flat)return a.spring+Math.max(0,a.r-inset)*Math.sqrt(Math.max(0,1-(dx/h)**2));
    const R=(h*h+a.r*a.r)/(2*a.r);return a.spring+a.r-R+Math.sqrt(Math.max(0,(R-inset)**2-dx*dx));
  }
  function wallRun(f,left,right,low,high,openings=[],{at=0,depth=.55,back=true,skin=m.brick}={}){
    (back?[at-depth,at]:[at]).forEach(d=>{
      const inside=d!==at,material=inside?m.innerBrick:skin;
      let edge=left;
      for(const a of openings){
        // `rings` of bricks on end, flush with the wall.
        const half=a.w*.5,R=map||inside?0:(a.rings??0)*.115,wide=a.u-arc(a,0,R)[0];
        panel(f,material,edge,a.u-wide,low,high,d,inside);
        panel(f,material,a.u-half,a.u+half,low,a.y,d,inside);
        if(R)for(const l of [a.u-wide,a.u+half])panel(f,material,l,l+wide-half,low,a.spring,d);
        for(let i=0;i<seg;i++){
          const [x,y]=arc(a,i/seg,R),[X,Y]=arc(a,(i+1)/seg,R);
          front(f,material,[[x,y,d],[X,Y,d],[X,high,d],[x,high,d]],inside);
        }
        edge=a.u+wide;
      }
      panel(f,material,edge,right,low,high,d,inside);
    });
    for(const a of openings){
      const D=at-depth,rim=a.kind==="main"?m.granite:skin,x=a.u-a.w/2,X=a.u+a.w/2;
      if(!map&&rim===m.brick)window.turnWesternMarketArch({m,arc,face,seg},f,a,at,D);
      else for(let i=0;i<seg;i++){
        const [x,y]=arc(a,i/seg,.012),[X,Y]=arc(a,(i+1)/seg,.012);
        front(f,rim===m.brick?m.reveal:rim,[[x,y,at],[x,y,D],[X,Y,D],[X,Y,at]]);
      }
      // The jambs are granite as high as the base.
      for(const [lo,hi,k] of a.stone>a.y?[[a.y,a.stone,m.granite],[a.stone,a.spring,rim]]:[[a.y,a.spring,rim]]){
        front(f,k,[[x,lo,at],[x,lo,D],[x,hi,D],[x,hi,at]]);
        front(f,k,[[X,lo,D],[X,lo,at],[X,hi,at],[X,hi,D]]);
      }
    }
  }
  // Stones fanned round an arch, from `from` to `from`+thickness off its edge; gaps are open joints over a dark bed.
  function trim(f,a,thickness,{from=0,d=.023,lift=.12,joints=13,palette=[m.granite],squareTop=0,tall=0,rise=null,up=null}={}){
    const gap=map?0:.010,high=rise??thickness;
    const lifted=(t,k)=>{const p=arc({...a,w:a.w+2*k*up},t);return [p[0],p[1]+k];};
    const out=(t,k)=>{
      if(up!==null)return lifted(t,from+k);
      if(!squareTop)return a.flat||rise===null?arc(a,t,from+k):arc({...a,w:a.w+2*(from+k),r:a.r+(from+k)*high/thickness},t);
      const c=-Math.cos(t*Math.PI),s=Math.sin(t*Math.PI),n=Math.min((a.w/2+k)/Math.max(.001,Math.abs(c)),(squareTop-a.spring)/Math.max(.001,s));
      return [a.u+c*n,a.spring+s*n];
    };
    const edge=t=>up!==null?lifted(t,from):from?(rise===null?arc(a,t,from):arc({...a,w:a.w+2*from,r:a.r+from*high/thickness},t)):arc(a,t);
    for(let i=0;i<joints;i++){
      const cuts=map?Math.max(2,Math.ceil(8/joints)):squareTop?5:Math.max(3,Math.ceil(14/joints)),g=gap/joints*8,ra=(i+g)/joints,rb=(i+1-g)/joints,wedge=palette[i%palette.length],T_=thickness+(i%2===0?tall:0),D=d+(tall&&i%2===0?.03:0);
      for(let j=0;j<cuts;j++){
        const p=[ra+(rb-ra)*j/cuts,ra+(rb-ra)*(j+1)/cuts],[[x,y],[X,Y]]=p.map(edge),[[bx,by],[BX,BY]]=p.map(t=>out(t,T_));
        front(f,wedge,[[x,y,D],[X,Y,D],[BX,BY,D],[bx,by,D]]);
        if(!squareTop)front(f,wedge,[[bx,by,D],[BX,BY,D],[BX,BY,D-lift],[bx,by,D-lift]]);
        front(f,wedge,[[X,Y,D],[x,y,D],[x,y,D-lift],[X,Y,D-lift]]);
      }
      if(!map&&!squareTop&&i){const t=[(i-2*g)/joints,(i+2*g)/joints];window.pointWesternMarketArch({m,front},f,wedge,t.map(edge),t.map(t=>out(t,thickness-.01)),d,D-lift);}
      if(!squareTop)for(const [t,turn] of [[ra,1],[rb,0]]){
        if(!tall&&i!==(turn?0:joints-1))continue;
        const [x,y]=edge(t),[bx,by]=out(t,T_),q=[[x,y,D],[bx,by,D],[bx,by,D-lift],[x,y,D-lift]];
        front(f,wedge,turn?q:q.toReversed());
      }
    }
  }
  const ringed=(f,a,d,up)=>map?trim(f,a,.5,{d,lift:.24,joints:9,up}):window.mouldWesternMarketArch({m,front,arc},f,a,d,up);
  // A keystone, wider at the top.
  let trimmed=m.pale; // the towers' stucco is near white, the centrepiece's cream yellow
  function key(f,u,bottom,top,w,W,d,t=.2){
    const a=[[u-w/2,bottom],[u+w/2,bottom],[u+W/2,top],[u-W/2,top]];
    front(f,trimmed,a.map(p=>[...p,d]));
    for(let i=0;i<4;i++){const p=a[i],q=a[(i+1)%4];front(f,trimmed,[[...p,d-t],[...q,d-t],[...q,d],[...p,d]]);}
  }
  // One leaf of a window or a door: a timber edge and, set in it, glass or slats; the top follows the arch when `top` is left out.
  function leaf(f,a,l,r,bottom,top,d,edge,fill,{rows=0,cols=0,rim=.05,flip=false,inset=.055,bar=.026,clip=false}={}){
    const n=top==null||clip?(map?2:5):1,up=(x,k)=>top==null?crown(a,x,inset+k):clip?Math.min(top-k,crown(a,x,inset+k)):top-k;
    const strip=(L,R,low,high_,D,M,unit)=>{
      for(let i=0;i<n;i++){
        const x=L+(R-L)*i/n,X=L+(R-L)*(i+1)/n,y=high_(x),Y=high_(X),b=low(x),B=low(X);
        if(y-b<.01&&Y-B<.01)continue;
        front(f,M,[[x,Math.min(b,y),D],[X,Math.min(B,Y),D],[X,Y,D],[x,y,D]],flip,unit);
      }
    };
    const slat=fill.userData?.slat?[1.6,1/.44]:null,foot=()=>bottom+rim;
    // The timber is a ring; the glass or the slats lie 3 cm behind it.
    if(!map){
      const side=x=>front(f,edge,[[x,bottom,d],[x+rim,bottom,d],[x+rim,Math.max(bottom,up(x+rim,0)),d],[x,Math.max(bottom,up(x,0)),d]],flip);
      side(l);side(r-rim);panel(f,edge,l+rim,r-rim,bottom,bottom+rim,d,flip);
      strip(l+rim,r-rim,x=>Math.max(foot(),up(x,rim)),x=>Math.max(foot(),up(x,0)),d,edge);
    }
    strip(l+rim,r-rim,foot,x=>Math.max(foot(),up(x,rim)),d+(map?0:flip?.03:-.03),fill,slat);
    if(map)return;
    for(let i=1;i<cols;i++){
      const x=l+rim+(r-l-2*rim)*i/cols,y=up(x,rim);if(y>bottom+rim+.03)f.box(edge,x,(bottom+rim+y)/2,d+(flip?.012:-.012),bar,y-bottom-rim,.03);
    }
    const high=Math.max(up(l+rim,rim),up((l+r)/2,rim),up(r-rim,rim));
    for(let i=1;i<rows;i++){
      const y=bottom+rim+(high-bottom-rim)*i/rows;let L=l+rim,R=r-rim;
      if(top==null){while(L<R&&up(L,rim)<y)L+=.02;while(R>L&&up(R,rim)<y)R-=.02;}
      if(R-L>.05)f.box(edge,(L+R)/2,y,d+(flip?.012:-.012),R-L,bar,.03);
    }
  }
  // A casement, shut or swung out about its outer edge (`open` is the side of the hinge).
  function hung(f,a,l,r,bottom,top,d,edge,fill,opts,open){
    if(!open)return leaf(f,a,l,r,bottom,top,d,edge,fill,opts);
    const h=open>0?r:l,p=f.at(h,0,d),A=f.a+open*1.15,w=frame(f.p,p.x-Math.cos(A)*h,p.z+Math.sin(A)*h,A);
    for(const flip of [false,true])leaf(w,a,l,r,bottom,top,flip?-.02:.02,edge,fill,{...opts,flip});
    panel(f,m.pane,l,r,bottom,top,d-.06);
  }
  for(const k of ["shutMauve","shutPlum","shutRed","shutTeak"])m[k].userData.slat=true;
  // The dark frame of an arched window: round the arch, the mullions at `cols` and the transoms.
  function casing(f,a,d,cols,transoms,M=m.dark,w=.085,bottom=a.y,open=false){
    for(let i=0;i<seg;i++){const [x,y]=curve(a,i),[X,Y]=curve(a,i+1);line(f,M,[x,y,d],[X,Y,d],w,.1);}
    for(const s of [-1,1])f.box(M,a.u+s*(a.w/2-w/4),(bottom+a.spring)/2,d,w,a.spring-bottom,.1);
    for(const x of cols){const y=crown(a,x);f.box(M,x,(bottom+y)/2,d,w*.8,y-bottom,.085);}
    for(const y of transoms)f.box(M,a.u,y,d,a.w,w*.85,.09);
    seal(f,a,d-(open?.045:.11),open?.17:9);
  }
  const seal=(...a)=>{if(!map)window.sealWesternMarketArch({m,seg,curve,front,panel},...a);};
  const aperture=(u,y,spring,r,w,kind)=>({u,y,spring,r,w,kind});
  const flat=(u,y,spring,r,w,more)=>({u,y,spring,r,w,flat:true,...more});
  const main=frame(south,0,bounds.end),back=frame(north,0,-bounds.end,Math.PI);
  const counts={towerWindows:0,streetBays:0,towerParapets:0,roofBands:0};
  // The granite base: jointed blocks on a skin 5 cm proud of the brick.
  function plinth(f,left,right,top,openings=[]){
    let edge=left;
    const run=(a,b)=>{if(b-a<.02)return;panel(f,m.ashlar,a,b,0,top,.05);front(f,m.ashlar,[[a,top,.05],[b,top,.05],[b,top,0],[a,top,0]]);
      front(f,m.ashlar,[[a,0,0],[a,0,.05],[a,top,.05],[a,top,0]]);front(f,m.ashlar,[[b,0,.05],[b,0,0],[b,top,0],[b,top,.05]]);};
    for(const o of openings.filter(o=>o.y<top-.05)){run(edge,o.u-o.w/2);edge=o.u+o.w/2;}
    run(edge,right);
  }
  // A cornice or string course; its real profile is cut near by. `corner` 1 mitres the ends, `from` 7 leaves the lower cove out.
  const stone={from:7,low:m.granite,top:m.granite};
  function cornice(f,left,right,y,d,{corner=0,k=1,from=0,low=m.cream,top=m.pale}={}){
    if(!map)return window.cutWesternMarketCornice(front,f,left,right,y,d,{corner,k,from,low,top});
    const x=(left+right)/2,w=right-left+corner*.4,h=from?.1*k:.33*k;
    f.box(low,x,y-h/2,d/2,w,h,d+.16*k);f.box(top,x,y+.1*k,d/2,w+corner*.2,.21*k,d+.46*k);
  }
  function piping(f,u,bottom,top,d=.15,arms=[],hopper=true){
    line(f,m.pipe,[u,bottom,d],[u,top,d],.052,.052,cylinder);
    for(const [y,to,rise=0] of arms)line(f,m.pipe,[u,y,d],[to,y+rise,d],.055,.055,cylinder);
    if(map)return;
    if(hopper)f.box(m.pipe,u,top+.06,d,.2,.2,.17);
    for(let y=bottom+.36;y<top;y+=1.92){
      line(f,m.clamp,[u,y,d],[u,y+.09,d],.07,.07,cylinder);
      f.box(m.clamp,u,y+.05,d*.46,.17,.035,d);
    }
    for(const [y,to,rise=0] of arms){const e=.1*Math.sign(u-to);line(f,m.pipe,[to+e,y+rise,d],[to,y+rise,d],.072,.072,cylinder);}
  }
  function sill(f,a,d=.09,h=.13,over=.09){
    f.box(m.buff,a.u,a.y-h/2,d,a.w+over*2,h,.24);
  }
  const booth=(...a)=>{if(!map)window.buildWesternMarketBooth({m,panel,front},...a);};
  // Ground-floor openings of the towers, by what the photographs show in each.
  function doorway(f,a,kind,d){
    const l=a.u-a.w/2,r=a.u+a.w/2,q=a.w/4,door=a.y+.06,rail=2.42,over=2.95;
    if(kind==="window"){
      // Connaught Road: four mauve casements of two by three panes and two louvred lights in the arch.
      casing(f,a,d,[a.u],[a.spring-.02],map?m.dark:m.sash,.05);
      for(let i=0;i<4;i++)leaf(f,a,l+.03+i*(a.w-.06)/4,l+.03+(i+1)*(a.w-.06)/4,a.y+.03,a.spring-.04,d+.03,m.mauve,m.pane,{rows:3,cols:2,rim:.075,bar:.046});
      for(const s of [0,1])leaf(f,a,s?a.u+.05:l+.09,s?r-.09:a.u-.05,a.spring+.04,null,d+.02,m.mauve,m.shutMauve);
      return;
    }
    if(kind==="red"){
      // South-west, 2025: a pair of louvred doors between two fixed leaves, plain panels, louvres in the arch.
      casing(f,a,d,[],[rail,over]);for(const x of [l+q,r-q])f.box(m.dark,x,(a.y+over)/2,d,.09,over-a.y,.09);f.box(m.dark,a.u,(over+a.spring+a.r)/2,d,.1,a.spring+a.r-over,.09);
      for(const [x,X] of [[l+.05,l+q-.045],[l+q+.045,a.u-.006],[a.u+.006,r-q-.045],[r-q+.045,r-.05]]){
        for(const [b,t] of [[door,1.12],[1.12,rail-.05]])leaf(f,a,x,X,b,t,d+.02,m.door,m.shutRed,{rim:.1});
      }
      for(let i=0;i<4;i++)leaf(f,a,l+.06+i*q,l+(i+1)*q-.05,rail+.05,over-.05,d+.02,m.door,m.door);
      for(const s of [0,1])leaf(f,a,s?a.u+.05:l+.1,s?r-.1:a.u-.05,over+.05,null,d+.02,m.door,m.shutRed,{rim:.07});
      if(!map)for(const s of [-1,1])f.box(m.pipe,a.u+s*.06,1.13,d+.05,.05,.13,.05);
      return;
    }
    // Shops: dark timber, a fascia or an awning, glass with the shop behind it.
    const sign=kind==="stage"||kind==="gallery",wood=kind==="tailor"?m.door:m.dark;
    casing(f,a,d,kind==="gallery"?[]:[a.u],[over],wood,.085,a.y,kind==="gallery");if(kind==="gallery")seal(f,{...a,y:rail},d-.08,9);
    for(const s of [0,1])leaf(f,a,s?a.u+.05:l+.09,s?r-.09:a.u-.05,over+.04,null,d+.02,wood,sign?m.shutTeak:m.gloom);
    f.box(kind==="stage"?m.signRed:sign?m.dark:m.fascia,a.u,(rail+over)/2+.03,d+.07,a.w-.02,over-rail+.02,.12);
    if(kind==="stage")label(f,a.u,(rail+over)/2+.03,d+.137,a.w-.2,.42, "大舞臺",{color:"#1c1213",font:"700 104px 'Kaiti TC','STKaiti','BiauKai','DFKai-SB','KaiTi',serif"});
    if(kind==="stage"&&!map){f.box(m.canvas,a.u,rail-.10,d+.07,a.w-.02,.2,.12);label(f,a.u,rail-.10,d+.137,a.w-.5,.15,"THE GRAND STAGE",{color:"#d9cfc2",font:"600 34px Georgia, serif"});}
    if(kind==="awning"){
      f.box(m.white,a.u,over-.03,d+.1,a.w,.06,.22);f.box(m.white,a.u,over-.17,d+.2,a.w-.06,.13,.14);
      front(f,m.canvas,[[l,2.5,d+.38],[r,2.5,d+.38],[r,2.72,d+.27],[l,2.72,d+.27]]);
      if(!map)for(let i=0;i<9;i++)f.box(m.canvas,l+(i+.5)*a.w/9,2.44-(i%2)*.025,d+.385,a.w/9,.16,.012);
      // 2025-08: a white aluminium door, and plywood with a wire lattice beside it.
      f.box(m.white,a.u-.05,(door+rail)/2,d+.02,.09,rail-door,.07);f.box(m.white,l+.12,(door+rail)/2,d+.02,.09,rail-door,.07);
      f.box(m.white,(a.u+l)/2+.03,door+.12,d+.02,a.u-l-.2,.24,.06);f.box(m.white,(a.u+l)/2+.03,rail-.06,d+.02,a.u-l-.2,.1,.06);
      panel(f,m.gloom,l+.16,a.u-.09,door+.24,rail-.1,d);
      panel(f,m.shadow,a.u,r-.04,a.y,rail,d-.12);panel(f,m.ply,a.u+.05,r-.12,a.y+.12,1.55,d-.05);
      if(!map)window.wireWesternMarketDoor({m,line},f,a,r,d);
      return;
    }
    if(kind==="porchdoor"&&!map)f.box(m.zinc,a.u,over,d+.5,a.w+.1,.07,.95);
    if(kind==="stage"||kind==="closed"||kind==="porchdoor"){
      // Morrison Street 2022, and south-east 2025: panelled leaves with two columns of red panes.
      for(let i=0;i<4;i++){
        const x=l+.06+i*(a.w-.12)/4,X=x+(a.w-.12)/4-.012;
        leaf(f,a,x,X,door,1.15,d+.02,m.maroon,m.maroon,{rim:.09});leaf(f,a,x,X,1.15,rail-.02,d+.02,m.maroon,kind==="stage"?m.ruby:m.gloom,{rim:.09,rows:3});
      }
      if(!map)f.box(m.brass,a.u+.07,1.1,d+.05,.05,.14,.05);
      return;
    }
    // The shop window at the north end of Morrison Street.
    if(map)panel(f,m.gloom,l+.05,r-.05,door+.2,rail,d);else window.dressWesternMarketGallery({T,m,shops,mat,tile,random,front,panel,label,booth},f,a,rail,over,d);
    f.box(wood,a.u,door+.1,d,a.w-.06,.2,.09);
  }
  // A tower front: three storeys in two tall recesses that end in an arch, under the arcaded top floor.
  const baseTop={south:1.68,north:1.95,side:1.80};
  function towerFront(f,u,street){
    const bays=[-1.82,1.82].map(s=>u+s),B=baseTop[street],left=u-4.76,right=u+4.76,deep=.22,d=-.45,isSouth=street==="south";
    wallRun(f,left,right,0,12.59,bays.map(x=>({...aperture(x,0,10.62,1.14,2.46),stone:B,rings:5})),{depth:deep,back:false});
    const holes=bays.map(x=>[flat(x,isSouth?.10:B+.02,2.95,.57,2.36,{stone:B}),flat(x,5.79,7.05,.68,2.46,{rings:4}),{...aperture(x,9.66,10.62,1.14,2.46),rings:0}]);
    let low=0;
    for(const [k,high] of [4.9,8.84,12.55].entries()){wallRun(f,left,right,low,high,holes.map(h=>h[k]),{at:-deep,depth:.4});low=high;}
    // The base also steps back into the recesses.
    plinth(f,left,right,B,bays.map(x=>aperture(x,0,0,0,2.46)));
    if(!isSouth)for(const x of bays)panel(f,m.ashlar,x-1.23,x+1.23,0,B,-deep+.03);
    for(const [i,[g,a,b]] of holes.entries()){
      const x=bays[i];
      // Three stepped rings of pale granite over the ground floor.
      ringed(f,g,.06,.10);
      const kind=isSouth?(u<0?["red","awning"]:["porchdoor","closed"])[i]:"window";
      doorway(f,g,kind,isSouth?-.62:-.5);
      if(!isSouth)sill(f,g,-.1,.1,.03);else f.box(m.granite,x,.05,-.3,2.4,.1,.75);
      // First floor.
      const four=k=>[1,2,3].map(j=>k.u-k.w/2+j*k.w/4),edge=isSouth?m.plum:m.mauve,fill=isSouth?m.shutPlum:m.pane,C=isSouth||map?m.dark:m.sash,wide=isSouth?0:.02;
      for(const [n,[k,cut]] of [[a,isSouth?a.y+.72:a.spring-.08],[b,b.spring]].entries()){
        casing(f,k,d,isSouth?four(k):n?[]:[k.u],[k.y+.03,cut],C,isSouth?.085:.055);
        // North: a pair of casements between two single ones above, two pairs below; four panes high, one light each side of the arch.
        if(!isSouth&&n){for(const s of [-1,1])f.box(C,k.u+s*k.w/4,(k.y+cut)/2,d,.05,cut-k.y,.085);f.box(C,k.u,cut+k.r/2,d,.05,k.r,.085);}
        for(let j=0;j<4;j++){
          const l=k.u-k.w/2+j*k.w/4+.045-wide,r=l+k.w/4-.09+2*wide,side=!map&&(j===0||j===3),east=u<0?1:0;
          // A few casements stand open, as in the photographs of 2022 and 2025.
          const A=side&&(i*3+j+east+(isSouth?1:0))%4===0,ajar=n?!A&&side&&(i+j+east)%5===1:A;
          hung(f,k,l,r,k.y+.08-wide,cut-.045+wide,d+.02,edge,fill,isSouth?{}:{rows:4,rim:.085,bar:.05},ajar&&(j?1:-1));
          if(isSouth)leaf(f,k,l,r,cut+.045,null,d+.02,edge,fill);
          else if(j<2)leaf(f,k,j?k.u+.02:k.u-k.w/2+.03,j?k.u+k.w/2-.03:k.u-.02,cut+.025,null,d+.02,edge,fill,{rim:.075});
        }
      }
      sill(f,a,-.08);sill(f,b,-.08);
      f.box(m.pale,x,8.46,-.06,2.6,.12,.36);f.box(m.pale,x,8.33,-.09,2.46,.16,.28);
      key(f,x,7.66,8.27,.3,.5,.03,.3);key(f,x,11.45,12.7,.36,.6,.21,.45);
      if(!map&&isSouth)for(const k of [-.44,0,.44]){const o=[[x+k,8.93],[x+k+.21,9.14],[x+k,9.35],[x+k-.21,9.14]];front(f,m.diamond,o.map(p=>[...p,-deep+.012]));}
      counts.towerWindows+=isSouth?2:3;
    }
    cornice(f,left-.005,right+.005,12.73,.12,{corner:1});
    // The top floor: four arches between brick strips. South, an open loggia with low casements behind; north, shutters under a flat canopy.
    const top=[-2.69,-.9,.9,2.69].map(k=>aperture(u+k,13.62,14.92,.64,1.24));
    wallRun(f,left,right,12.80,16.45,top,{depth:.42});
    for(const a of top){
      const l=a.u-a.w/2,r=a.u+a.w/2;
      trim(f,a,map?.24:.12,{d:.05,lift:.09,joints:map?5:1,palette:[m.pale]});if(!map)trim(f,a,.13,{from:.12,d:.10,lift:.14,joints:1,palette:[m.pale]});
      key(f,a.u,15.44,16.08,.17,.36,.16,.2);sill(f,a,.05,.1,.07);
      if(isSouth){
        if(!map)window.backWesternMarketLoggia({m,panel,front},f,l,r);
        else panel(f,m.shadow,l,r,13.62,15.6,-.4);
        // The dark casements reach a third of the way up.
        const k={...a};f.box(m.dark,a.u,14.42,-.36,a.w,.07,.07);
        for(const s of [0,1])leaf(f,k,l+.05+s*(a.w-.1)/2,l+.05+(s+1)*(a.w-.1)/2-.02,13.66,14.38,-.36,m.plum,m.shadow,{rim:.07,rows:2});
      }else{
        casing(f,a,-.2,[a.u],[a.spring-.1],m.mauve,.06);
        for(const s of [0,1]){const x=s?a.u+.02:l+.04,X=s?r-.04:a.u-.02;for(const [b,t] of [[13.66,14.24],[14.24,14.78]])leaf(f,a,x,X,b,t,-.18,m.mauve,m.shutMauve,{rim:.06});leaf(f,a,x,X,14.86,null,-.18,m.mauve,m.pane,{rim:.04});}
      }
      counts.towerWindows++;
    }
    for(const k of [-3.6,-1.795,0,1.795,3.6]){f.box(m.brick,u+k,14.85,.05,.34,3.95,.2);f.box(m.buff,u+k,16.86,.07,.44,.09,.3);}
    for(const k of [-2.69,-.9,.9,2.69])f.box(m.pale,u+k,16.12,.06,1.44,.12,.26);
    if(!isSouth){
      f.box(m.pale,u,16.24,.52,8.1,.09,1.0);f.box(m.buff,u,16.19,1.0,8.1,.14,.06);
      for(const k of [-3.6,-1.795,0,1.795,3.6])for(let i=0;i<(map?1:4);i++){const t=i*Math.PI/8,T_=(i+1)*Math.PI/8,q=x=>[u+k,15.62+.56*Math.sin(x),.94-.80*Math.cos(x)+.0];line(f,m.pale,q(t),q(map?Math.PI/2:T_),.1,.09);}
    }
    crest(f,u);
    counts.towerParapets++;
    piping(f,u-.02,.12,12.2,.13,[[8.36,u-.95],[4.55,u+.72,.08]]);
  }
  // The line of a parapet: a low curved scoop beside each corner pier, shoulders, and a flat arch between them.
  function crest(f,u,plain=false){
    const half=plain?[[4,17.0],[3.85,16.84],[3.5,16.66],[3.1,16.72],[2.75,17.02],[2.45,17.42],[2.4,17.6],[1.0,17.66],[0,17.66]]
      :[[4,17.0],[3.85,16.78],[3.5,16.6],[3.1,16.66],[2.75,16.92],[2.42,17.18],[2.38,17.3],[1.7,17.54],[.9,17.7],[0,17.76]];
    const points=[...half.map(([x,y])=>[-x,y]),...half.slice(0,-1).reverse()];
    for(let i=1;i<points.length;i++){
      const [x,y]=points[i-1],[X,Y]=points[i],L=u+x,R=u+X;
      front(f,m.brick,[[L,16.45,0],[R,16.45,0],[R,Y,0],[L,y,0]]);
      front(f,m.brick,[[L,16.45,-.42],[R,16.45,-.42],[R,Y,-.42],[L,y,-.42]],true);
      line(f,m.pale,[L,y+.03,-.2],[R,Y+.03,-.2],.1,.56);if(!map)line(f,m.buff,[L,y-.07,-.2],[R,Y-.07,-.2],Math.abs(Math.sin(f.a))>.5?.04:.07,.48);
    }
    if(!plain)f.box(m.buff,u,17.1,.03,4.5,.1,.2);
  }
  // The long flank of a tower: blind brick, a flue breast on a stone corbel, and two arches at the street.
  function towerFlank(f,out,open,street=false){
    const left=-4.675,right=4.675,holes=open?[flat(out*1.70,.1,2.9,.6,2.13,{stone:baseTop.side}),flat(-out*2.23,.1,2.9,.6,1.83,{stone:baseTop.side})].sort((a,b)=>a.u-b.u):[];
    wallRun(f,left,right,0,12.7,holes);wallRun(f,left,right,12.7,16.45);
    plinth(f,left,right,baseTop.side,holes);
    for(const a of holes){
      ringed(f,a,.1,.45);
      doorway(f,a,!street?"closed":a.u*out>0?"stage":"gallery",-.42);counts.towerWindows++;
    }
    if(open)f.box(m.brick,0,11.75,.03,1.96,13.9,.1);
    if(open){for(const [y,h,w,k] of [[4.72,.14,2.24,.34],[4.58,.14,2.1,.26],[4.47,.08,1.98,.18]])f.box(y>4.6?m.buff:m.granite,0,y,.05,w,h,k);}
    cornice(f,left,right,12.73,.12,{corner:1});
    crest(f,0,open);
    // The flue stack above the parapet, with its corbelled cap.
    if(open){f.box(m.brick,0,18.0,-.2,1.96,1.2,.6);for(const [y,w,k] of [[18.5,2.08,.72],[18.64,2.24,.86],[18.78,2.36,.98]])f.box(y>18.7?m.buff:m.brick,0,y,-.2,w,.14,k);
      if(!map)f.box(m.shadow,0,18.12,.104,.7,.07,.02);}
  }
  function pier(x,z){
    for(let k=0;k<6;k++)box(towers,m.brick,x,13.195+k*.78,z,.98,.39,.98);
    for(let k=0;k<5;k++)box(towers,m.pale,x,13.585+k*.78,z,1.0,.39,1.0);
    box(towers,m.buff,x,17.24,z,1.1,.16,1.1);box(towers,m.brick,x,17.38,z,1.04,.12,1.04);box(towers,m.buff,x,17.54,z,1.24,.2,1.24);
  }
  const u=(bounds.side+3.62)/2;
  for(const [f,street] of [[main,"south"],[back,"north"]])for(const s of [-1,1])towerFront(f,s*u,street);
  for(const x of [-1,1])for(const z of [-1,1]){
    const mid=z*(bounds.end+bounds.wing)*.5;
    towerFlank(frame(towers,x*bounds.side,mid,x*Math.PI/2),-x*z,true,x>0&&z<0);
    towerFlank(frame(towers,x*3.63,mid,-x*Math.PI/2),0,false);
    for(const px of [x*(bounds.side-.43),x*(3.63+.43)])for(const pz of [z*(bounds.end-.43),z*(bounds.wing+.43)])pier(px,pz);
    const cap=frame(towers,x*u,z*bounds.wing,z<0?0:Math.PI),returnSide=-x*z*(z<0?1:1);
    const outer=z<0?x:-x,n0=Math.min(outer*3.38,outer*4.76),n1=Math.max(outer*3.38,outer*4.76);
    wallRun(cap,n0,n1,0,12.65);
    plinth(cap,n0,n1,baseTop.side);
    cornice(cap,-4.765,4.765,12.73,.12,{corner:1});
    const two=[aperture(-1.64,13.51,14.46,.55,1.16),aperture(1.64,13.51,14.46,.55,1.16)];
    wallRun(cap,-4.67,4.67,12.66,16.45,two);crest(cap,0);
    for(const a of two){casing(cap,a,-.3,[a.u],[a.spring],m.mauve,.06);for(const s of [0,1]){leaf(cap,a,s?a.u+.02:a.u-.54,s?a.u+.54:a.u-.02,a.y+.05,a.spring-.04,-.28,m.mauve,m.shutMauve);leaf(cap,a,s?a.u+.02:a.u-.54,s?a.u+.54:a.u-.02,a.spring+.04,null,-.28,m.mauve,m.pane);}sill(cap,a);}
  }

  if(!map){const f=frame(towers,bounds.side,-19.7,Math.PI/2);f.box(m.fabric,3.85,3.35,.07,1.15,.26,.03);label(f,3.85,3.41,.09,1.1,.10,"Morrison Street",{color:"#26282a",font:"600 58px sans-serif"});label(f,3.85,3.29,.09,1.0,.11,"摩利臣街",{color:"#26282a",font:"600 62px sans-serif"});}
  trimmed=m.cream;
  // The centrepiece, alike at both ends: the three-ring granite arch, the lettered frieze and the columned gallery.
  const mainArch=aperture(0,.05,2.73,2.15,5.9,"main");
  const gallery=[-2.2,0,2.2].map(k=>aperture(k,7.90,10.06,.6,1.24,"gallery"));
  for(const [f,part] of [[main,south],[back,north]]){
    const isSouth=f===main,B=isSouth?baseTop.south:baseTop.north,step=isSouth?.10:.45,arch={...mainArch,stone:B};
    wallRun(f,-3.66,3.66,0,7.96,[arch]);
    wallRun(f,-3.66,3.66,7.96,12.9,gallery);
    plinth(f,-3.66,3.66,B,[arch]);
    for(const [i,[from,wide,D]] of (map?[[0,.45,.2]]:[[0,.13,.02],[.13,.14,.12],[.27,.12,.22],[.39,.06,.29]]).entries())
      trim(f,arch,wide,{from,d:D,lift:.3,joints:i===3?21:25,palette:[m.granite],rise:wide*2.4});
    cornice(f,-3.62,3.62,6.82,.15,{k:.93,...stone});f.box(m.granite,0,6.63,.04,7.24,.22,.28);
    f.box(m.cream,0,7.36,.10,7.24,.72,.17);f.box(m.buff,0,7.78,.17,7.28,.14,.36);
    label(f,0,7.36,.192,4.9,.62,"WESTERN MARKET",{color:"#4a4334",font:"400 52px 'Times New Roman', Times, serif",spacing:"7px",cut:true});
    for(const a of gallery){
      trim(f,a,.24,{d:.08,lift:.2,joints:1,palette:[m.cream]});if(!map)trim(f,a,.1,{from:.16,d:.13,lift:.1,joints:1,palette:[m.cream]});
      for(const s of [-1,1]){f.box(m.cream,a.u+s*(a.w/2+.13),9.98,.05,.32,.14,.22);}
      key(f,a.u,10.72,11.62,.2,.4,.2,.22);
      const edge=isSouth?m.plum:m.mauve,fill=isSouth?m.shutPlum:m.pane;
      casing(f,a,-.44,[a.u],[8.86,a.spring-.02],isSouth?m.dark:m.mauve,.07);
      for(const s of [0,1]){
        const l=s?a.u+.03:a.u-a.w/2+.05,r=s?a.u+a.w/2-.05:a.u-.03;
        leaf(f,a,l,r,7.95,8.83,-.42,edge,fill,{rows:isSouth?0:3,cols:isSouth?0:2,bar:.04});leaf(f,a,l,r,8.9,a.spring-.06,-.42,edge,fill,{rows:isSouth?0:4,cols:isSouth?0:2,bar:.04});leaf(f,a,l,r,a.spring+.02,null,-.42,edge,fill);
      }
    }
    for(const x of [-3.36,-1.1,1.1,3.36]){
      const shaft=f.at(x,9.71,.2);cyl(part,m.cream,shaft.x,9.76,shaft.z,.195,3.36);
      for(const [y,w,h] of [[7.93,.50,.16],[8.06,.42,.10],[11.44,.40,.08],[11.53,.46,.1],[11.62,.52,.08]])f.box(m.cream,x,y,.2,w,h,w*.86);
    }
    f.box(m.cream,0,11.86,.14,7.3,.4,.34);f.box(m.cream,0,12.26,.09,7.24,.42,.22);
    cornice(f,-3.6,3.6,12.62,.142);
    // The brick parapet, raised a little at both ends.
    f.box(m.brick,0,13.18,-.12,7.2,.86,.36);f.box(m.buff,0,13.66,-.12,7.2,.1,.48);
    for(const s of [-1,1]){f.box(m.brick,s*1.9,13.72,-.12,.62,.3,.4);f.box(m.buff,s*1.9,13.9,-.12,.74,.08,.5);}
    if(!map)for(const s of [-1,1]){line(f,m.white,[s*1.75,7.95,.3],[s*2.35,9.7,2.3],.03,.03,cylinder);const b=f.at(s*2.35,9.72,2.32);sphere(part,m.white,b.x,b.y,b.z,.09);}
    // The porch: brick side walls, a pale panelled ceiling, and a brick screen with two arched doorways.
    const board=map?m.buff:mat("#d6d5cd",.9,{emissive:"#8d8b82",emissiveIntensity:.3}),dusky=m.dusky,deep=1.90,porch=frame(part,0,(isSouth?1:-1)*(bounds.end-deep),f.a),H=5.0;
    for(const s of [-1,1]){
      const x=s*3.02,q=[[x,0,0-.5],[x,0,-deep],[x,H,-deep],[x,H,-.5]];front(f,dusky,s<0?q:q.toReversed());
    }
    front(f,board,[[-3.05,H,-deep],[3.05,H,-deep],[3.05,H,-.3],[-3.05,H,-.3]]);
    if(!map){for(let i=-4;i<=4;i++)f.box(m.zinc,i*.67,H-.005,-1.1,.02,.02,1.55);for(const z of [-.65,-1.3])f.box(m.zinc,0,H-.005,z,6.0,.02,.02);}
    const doors=[-1.5,1.5].map(x=>aperture(x,step,3.42,1.24,2.52));
    wallRun(porch,-3.05,3.05,0,H,doors,{depth:.3,skin:dusky});
    if(!map)window.finishWesternMarketPorch({porch,part,doors,step,isSouth,m,frame,leaf,casing,crown,label});
    else for(const a of doors){
      const l=a.u-a.w/2,r=a.u+a.w/2,head=step+2.08,sash=head+.44,q=a.w/4,edge=isSouth?m.coral:m.rose;
      porch.box(m.maroon,a.u,(head+sash)/2,-.02,a.w,sash-head,.28);casing(porch,a,-.12,[l+q,a.u,r-q],[sash+.52],m.dark,.07,sash);
      for(let k=0;k<4;k++)leaf(porch,a,l+k*q+.04,l+(k+1)*q-.04,sash+.05,null,-.1,edge,k%3?m.stainGreen:m.stainRed);
      for(const x of [l+q/2,r-q/2])porch.box(edge,x,(step+head)/2,-.12,q,head-step,.06);
      panel(porch,m.shadow,l+q,r-q,step,head,-.2);
    }
    // Three steps up on Connaught Road; level with the pavement on Des Voeux Road.
    if(isSouth)f.box(m.stepping,0,.05,-.8,5.9,.1,2.3);
    else{f.box(m.stepping,0,step/2,-.98,5.9,step,1.9);for(let i=0;i<2;i++)f.box(m.stepping,0,(i+1)*.075,.25-i*.31+.31,6.5,(i+1)*.15,.33);}
  }

  // Shop windows of Morrison Street, 2022-09: dark cafes, a counter, and gowns with two figures at the north end.
  for(const s of [-1,1]){
    const f=frame(sides,s*bounds.body,0,s*Math.PI/2),half=bounds.wing,n=5,bay=half*2/n;
    // Names over the shops of Morrison Street as photographed on 2022-09-24; the south bay cannot be read.
    const names=s===1?["","HONEYMOON DESSERT","滿記甜品","西貢滿記出品","Journal de Chic"]:[];
    const openings=[],uppers=[];
    for(let i=0;i<n;i++){
      const x=-half+(i+.5)*bay;
      openings.push(aperture(x,s===1?.12:1.55,3.25,1.80,3.5,"store"));
      uppers.push(flat(x,7.52,9.62,.66,3.45));
    }
    wallRun(f,-half,half,0,6.96,openings);
    wallRun(f,-half,half,6.96,12.3,uppers);
    const bands=[m.granite,m.brick];
    for(const [i,a] of openings.entries()){
      const edge=bay*.5-a.w*.5,l=a.u-a.w/2,r=a.u+a.w/2;
      trim(f,a,edge,{joints:15,palette:[m.brick,m.granite],d:.05,lift:.4,squareTop:6.12});
      // The piers: solid granite below, then courses of brick and stone up to the springing.
      for(const t of [-1,1]){
        const x=a.u+t*(a.w/2+edge/2);if(s===1)f.box(m.granite,x,.76,-.18,edge+.06,1.52,.5);
        for(let k=0;k<4;k++)f.box(bands[(k+1)%2],x,1.52+(k+.5)*.4325,-.17,edge+(k%2?.06:.056),.4325,.44);
        if(!map&&s===1)for(const y of [.5,1.0])f.box(m.joint,x,y,.071,edge,.014,.004);
      }
      const d=-.30,signY=2.48;
      f.box(m.fascia,a.u,signY,d+.12,a.w-.02,.62,.26);if(!map){f.box(m.dark,a.u,signY,d+.262,a.w-.7,.36,.03);f.box(m.fascia,a.u,signY+.33,d+.16,a.w,.07,.38);}
      if(names[i])label(f,a.u,signY,d+.284,2.3,.3,names[i],{color:"#e4ded6",font:/[A-Z]/.test(names[i])?"500 46px sans-serif":"500 54px sans-serif"});
      const arch={...a,y:2.86,w:a.w-.04,r:a.r-.02},q=(arch.w-.1)/4,L=arch.u-arch.w/2+.05,lit=s===1&&i===4;
      casing(f,arch,d,lit||s===-1?[a.u-q,a.u,a.u+q]:[a.u-q*1.08,a.u+q*1.08],[arch.y+.04],m.dark,.09);
      if(lit||s===-1){
        for(let j=0;j<4;j++)leaf(f,arch,L+j*q+.04,L+(j+1)*q-.04,3.2,null,d+.02,m.salmon,lit?m.fan??m.amber:m.gloom,{rows:4,cols:2});
        panel(f,m.salmon,L+q,L+3*q,2.92,3.18,d+.02);
      }else{
        leaf(f,arch,L,a.u-q*1.08-.04,2.92,null,d+.02,m.salmon,m.shutRed);leaf(f,arch,a.u+q*1.08+.04,L+4*q,2.92,null,d+.02,m.salmon,m.shutRed);
        leaf(f,arch,a.u-q*1.08+.04,a.u+q*1.08-.04,2.92,null,d+.03,m.dark,map?m.poster:shops.poster[i%2]);
      }
      if(s===1){
        booth(f,a,d-.06,1.5,2.2);if(map)panel(f,m.shop,l+.05,r-.05,.30,2.18,d);else window.showWesternMarketShop({m,shops,front,face,sphere,cyl,box,T},f,i,l+.05,r-.05,d);
        f.box(m.dark,a.u,.22,d,a.w-.06,.18,.1);f.box(m.dark,a.u,2.16,d,a.w-.06,.07,.1);
        for(const x of i===4?[l+.06,a.u,r-.06]:[l+.06,l+1.15,r-1.15,r-.06])f.box(m.dark,x,1.18,d+.01,.07,1.98,.1);
        f.box(m.granite,a.u,.1,-.05,a.w,.12,.5);
      }else{
        for(let k=0;k<4;k++)leaf(f,a,l+.06+k*(a.w-.12)/4,l+.06+(k+1)*(a.w-.12)/4,1.6,2.16,d+.02,m.salmon,m.pane,{cols:2});
        f.box(m.granite,a.u,1.5,.03,a.w,.14,.26);
      }
      counts.streetBays++;
    }
    for(const [i,a] of uppers.entries()){
      trim(f,a,.44,{from:.10,d:.16,lift:.3,joints:9,tall:.16,palette:[m.cream]});
      const d=-.42,q=(a.w-.08)/4,L=a.u-a.w/2+.04,T_=9.1;
      casing(f,a,d,[a.u-q,a.u,a.u+q],[],m.teak,.08);
      // Louvres below a transom that rises over the middle pair, small magenta panes above.
      for(let j=0;j<4;j++){
        const l=L+j*q+.03,r=L+(j+1)*q-.03,mid=j===1||j===2,t=mid?T_+.2:T_;
        leaf(f,a,l,r,a.y+.05,t-.04,d+.02,m.teak,m.shutTeak,{rim:.04});f.box(m.teak,(l+r)/2,t,d+.02,q,.07,.1);
        const slatted=mid&&(i===1||i===2||i===3);leaf(f,a,l,r,t+.05,null,d+.02,slatted?m.buff:m.teak,slatted?m.shutTeak:m.magenta,{rows:slatted?0:2,cols:slatted?0:2,rim:slatted?.09:.045});
      }
    }
    const sillBand={k:.6,from:7,low:m.buff};
    for(let i=0;i<=n;i++){
      const x=-half+i*bay,w=i===0||i===n?.5:.95;
      f.box(m.brick,x,9.4,.06,w,5.4,.2);cornice(f,x-w/2-.05,x+w/2+.05,7.386,.16,sillBand);
      cornice(f,x-w/2-.06,x+w/2+.06,11.656,.24,{k:1.6,from:7});f.box(m.cream,x,11.28,.1,w+.04,.34,.2);f.box(m.brick,x,12.75,-.02,w*.8,1.1,.44);
      // A small round-headed stone crowns each pier.
      if(i>0&&i<n){line(f,m.buff,[x,13.32,-.26],[x,13.32,.22],.3,.3,cylinder);f.box(m.buff,x,13.24,-.02,.86,.1,.5);}
      const X=x+(i===0?.3:i===n?-.3:0),through=i>0&&i<n;piping(f,X,.12,through?6.0:6.05,.16,[],!through&&i===n);
      if(through){piping(f,X,6.85,11.42,.345,[],false);for(const [a,b] of [[[X,6.0,.16],[X,6.12,.37]],[[X,6.12,.37],[X,6.7,.37]],[[X,6.7,.37],[X,6.85,.345]]])line(f,m.pipe,a,b,.055,.055,cylinder);}
    }
    // Stone string course, sill band, the ornamented cornice and the parapet.
    cornice(f,-half,half,6.437,.08,{k:.9,...stone});f.box(m.granite,0,6.25,.02,half*2,.22,.2);
    cornice(f,-half,half,7.386,.06,sillBand);
    f.box(m.cream,0,11.28,.04,half*2,.34,.2);if(!map)for(let x=-half+.6;x<half-.5;x+=.17){const c=Math.abs((x+half)/bay-Math.round((x+half)/bay))*bay;if(c>.55)f.box(m.buff,x,11.30,.155,.095,.2,.05);}
    cornice(f,-half,half,11.656,.12,{k:1.6,from:7});
    f.box(m.brick,0,12.45,-.1,half*2,.9,.4);f.box(m.buff,0,12.94,-.1,half*2,.1,.52);
    if(s===-1)plinth(f,-half,half,1.5);
  }

  const roofX=11.43,ridgeHalf=2.13,roofEnds=[-15.56,15.56],slope=(floor.ridge-floor.eave)/roofX;
  const atRoof=(x,z,rise=0)=>v(x,floor.ridge-Math.abs(x)*slope+rise,z);
  const eaveY=floor.ridge-roofX*slope;
  for(const s of [-1,1]){
    const strip=[ridgeHalf,3.28,4.62,6.21,8.18,10.0,roofX];
    for(let i=1;i<strip.length;i++){
      const left=s*strip[i-1],right=s*strip[i];
      const ps=[atRoof(left,roofEnds[0]),atRoof(left,roofEnds[1]),atRoof(right,roofEnds[1]),atRoof(right,roofEnds[0])];
      if(s<0)ps.reverse();
      face(roof,m.slate,ps,ps.map(p=>[p.z/2.0,Math.abs(p.x)/2.48]));
      const inner=ps.map(p=>p.clone().add(v(0,-.16,0))).reverse();
      face(roof,m.oak,inner,inner.map(p=>[p.z/2.4,p.x*.42]));
      counts.roofBands++;
    }
    const h=map?0:1;
    for(let j=0;j<=124;j+=map?3:1){
      const z=roofEnds[0]+j*.251;
      beam(roof,m.ridge,atRoof(s*ridgeHalf,z,.018),atRoof(s*roofX,z,.018),.044+h*.016,.045+h*.006,cylinder);
    }
    for(const z of roofEnds){
      beam(roof,m.ridge,atRoof(0,z,.024),atRoof(s*roofX,z,.024),.16,.167,cylinder);
      beam(roof,m.cream,atRoof(0,z+Math.sign(z)*.04,-.087),atRoof(s*roofX,z+Math.sign(z)*.04,-.087),.127,.189);
    }
    beam(roof,m.zinc,v(s*roofX,eaveY-.12,roofEnds[0]-.15),v(s*roofX,eaveY-.12,roofEnds[1]+.15),.13,.17,cylinder);
    for(const x of [0,s*.71,s*1.42,s*ridgeHalf]){
      beam(roof,m.zinc,atRoof(x,roofEnds[0],.062),atRoof(x,roofEnds[1],.062),.049,.081);
    }
    for(let i=0;i<38;i++){
      const z=roofEnds[0]+i*(roofEnds[1]-roofEnds[0])/38,Z=z+(roofEnds[1]-roofEnds[0])/38-.023;
      const a=[atRoof(0,z,.040),atRoof(0,Z,.040),atRoof(s*ridgeHalf,Z,.04),atRoof(s*ridgeHalf,z,.04)];
      face(roof,m.skylight,s>0?a:a.toReversed(),[[0,0],[0,1],[1,1],[1,0]]);
      beam(roof,m.zinc,atRoof(0,z,.078),atRoof(s*ridgeHalf,z,.078),.041,.074);
    }
  }
  const roofEquipment={
    "-1,-1":{x:-.85,z:-.66,w:2.14,d:1.58,units:2,duct:1},
    "1,-1":{x:.62,z:.88,w:3.12,d:1.91,units:3,duct:-1},
    "-1,1":{x:1.21,z:-1.35,w:3.97,d:1.77,units:4,duct:1},
    "1,1":{x:-.82,z:-.63,w:4.08,d:1.66,units:3,duct:-1}
  };
  for(const s of [-1,1]){
    const f=frame(roof,0,s*15.55,s===1?0:Math.PI);
    const a=aperture(0,13.07,15.47,.63,1.07);
    const b=[-1.24,0,1.24].map((x,i)=>i===1?a:flat(x,13.07,14.80,.03,1.0));
    wallRun(f,-3.29,3.29,12.69,16.35,b);
    front(f,m.brick,[[-roofX,12.73,-.08],[-3.26,12.73,-.08],[-3.26,16.64,-.08]]);
    front(f,m.brick,[[3.26,12.73,-.08],[roofX,12.73,-.08],[3.26,16.64,-.08]]);
    front(f,m.brick,[[-3.28,16.34,-.07],[3.28,16.34,-.07],[0,18.29,-.07]]);
    front(f,m.innerBrick,[[-roofX,12.73,-.20],[roofX,12.73,-.20],[0,18.21,-.20]],true);
    for(const w of b){
      trim(f,w,.17,{d:.05,palette:[m.cream],joints:w===a?1:7});casing(f,w,-.3,[w.u-w.w/6,w.u+w.w/6],[w.spring-.02],m.mauve,.05);
      for(let k=0;k<3;k++){const l=w.u-w.w/2+k*w.w/3+.02,r=l+w.w/3-.04;leaf(f,w,l,r,w.y+.04,w.spring-.05,-.28,m.mauve,m.pane,{rows:3,rim:.03});leaf(f,w,l,r,w.spring+.02,null,-.28,m.mauve,m.pane,{rim:.03});}sill(f,w);
    }
    cornice(f,-2.03,2.03,13.04,.08);
    // Coping over the tiles, a white entablature on small pilasters, and a keystone.
    for(const t of [-1,1]){
      const lo=[t*roofX,floor.eave+.06],hi=[0,floor.ridge+.10];front(f,m.brick,[[lo[0],lo[1]-.42,.24],[hi[0],hi[1]-.42,.24],[hi[0],hi[1]+.20,.24],[lo[0],lo[1]+.20,.24]],t>0);front(f,m.brick,[[lo[0],lo[1]-.32,-.42],[hi[0],hi[1]-.32,-.42],[hi[0],hi[1]+.20,-.42],[lo[0],lo[1]+.20,-.42]],t<0);
      line(f,m.pale,[lo[0],lo[1]+.22,-.08],[hi[0],hi[1]+.22,-.08],.1,.8);line(f,m.brick,[lo[0],lo[1]-.42,.12],[hi[0],hi[1]-.42,.12],.05,.24);
      f.box(m.pale,t*1.24,14.98,.05,1.34,.22,.2);f.box(m.buff,t*1.24,15.12,.07,1.42,.07,.26);
      for(const x of [.62,1.82])f.box(m.pale,t*x,13.94,.04,.15,1.74,.14);
      if(!map)window.hangWesternMarketLamp({m,line,box,roof},f,t);
    }
    key(f,0,15.98,16.42,.16,.32,.12,.14);
    for(const x of [-1,1]){
      const pos=x*u,z=s*(bounds.wing+bounds.end)/2;
      box(roof,m.grey,pos,15.29,z-(s>0?.62:0),8.82,.26,s>0?7.29:8.53);if(s>0)box(roof,m.grey,pos,15.82,bounds.end-1.0,8.82,.12,1.24);
      for(let k=-4;k<=4;k++){
        box(roof,m.joint,pos+k*.947,15.424,z-(s>0?.62:0),.026,.023,s>0?7.2:8.38);
        if(s<0||k<3)box(roof,m.joint,pos,15.424,z+k*.914,8.42,.023,.028);
      }
      const eq=roofEquipment[`${x},${s}`],ux=pos+eq.x,uz=z+eq.z;
      box(roof,m.grey,ux,15.776,uz,eq.w,.64,eq.d);
      box(roof,m.zinc,ux,16.122,uz,eq.w+.10,.085,eq.d+.10);
      const step=eq.w/eq.units;
      for(let j=0;j<eq.units;j++){
        const X=ux+(j+.5-eq.units/2)*step;
        cyl(roof,m.steel,X,16.174,uz,step*.31,.074);
        cyl(roof,m.ridge,X,16.224,uz,step*.264,.037);
        if(!map)for(let k=0;k<7;k++){
          box(roof,m.zinc,X,16.249,uz+(k-3)*step*.064,step*.40,.012,.014);
        }
        for(let k=0;k<8;k++){
          box(roof,m.steel,X+(k-3.5)*step*.103,15.79,uz+s*(eq.d/2+.015),.028,.418,.04);
        }
      }
      const endX=ux+eq.duct*(eq.w/2-.24),endZ=uz-s*(eq.d/2+.69);
      box(roof,m.zinc,endX,15.85,endZ,.69,.40,1.36);
      box(roof,m.ridge,endX,15.56,endZ-s*.47,.77,.30,.62);
      if(!map){
        const local=frame(roof,pos,z);
        for(const t of [-1,1]){
          line(local,m.steel,[t*3.97,15.69,-3.71],[t*3.97,15.69,3.71],.031,.031,cylinder);
          line(local,m.steel,[t*3.97,15.69,-3.71],[t*3.97,15.44,-3.33],.031,.031,cylinder);
        }
      }
    }
    const deck=frame(roof,0,s*19.98,s===1?0:Math.PI);
    deck.box(m.grey,0,12.64,0,6.90,.32,8.08);
    deck.box(m.grey,-.42,13.39,-.83,3.72,1.31,3.27);
    deck.box(m.zinc,-.42,14.07,-.83,4.01,.105,3.51);
    for(const x of [-2.55,2.43]){deck.box(m.zinc,x,13.13,1.33,.81,.92,.79);deck.box(m.steel,x,13.61,1.33,.92,.065,.89);}
  }

  const kit={T,hk,map,atlas,root,base,streets,interior,lighting,group,m,floor,bounds,random,mat,tile,v,box,cyl,sphere,beam,frame,face,front,panel,
    polygon,label,point,line,instance,cylinder,globe,tau,shade:[],wallRun,aperture,flat};
  if(!map){
    window.buildWesternMarketInterior(kit);
    window.buildWesternMarketStreets(kit);
  }else{
    box(base,m.walk,0,-.05,0,28.72,.15,50.85);
  }
  window.buildWesternMarketVent(kit);
  for(const {p,g,material,items} of instances.values()){
    const batch=new T.InstancedMesh(g,material,items.length);
    items.forEach((a,i)=>batch.setMatrixAt(i,a));
    batch.castShadow=!unlit&&!material.transparent;
    batch.receiveShadow=!unlit;
    p.add(batch);
  }
  for(const {p,m,xyz,uv} of surfaces.values()){
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(xyz,3));
    g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
    const batch=new T.Mesh(g,m);batch.castShadow=!unlit&&!m.transparent;batch.receiveShadow=!unlit;p.add(batch);
  }

  // Rooms behind the panes and the marks of rain, only in the two near models.
  if(!map)window.ageWesternMarket({hk,m,root,shade:kit.shade});

  root.userData.westernSpec={bounds,floor,counts};
  if(!map)root.userData.detailViews=window.westernMarketViews();
  const parts=Object.fromEntries(interior.children.map(p=>[p.name,p]));
  const streetLights=lighting.getObjectByName("western_street_lamps");
  root.userData.setPreviewView=id=>{
    const cut=id==="cutaway";
    roof.visible=!cut;
    exterior.visible=!cut;
    lighting.visible=!map&&!cut;
    if(streetLights)streetLights.visible=id==="night";
    for(const name of ["cloth_floor","grand_stage","hall_galleries","roof_trusses"]){
      const p=parts[`western_${name}`];
      if(p)p.position.y=cut?(name==="cloth_floor"?5.4:10.8):0;
    }
    for(const name of ["tower_stairs","ceilings","lobbies","escalators"])if(parts[`western_${name}`])parts[`western_${name}`].visible=!cut;
  };
  return root;
};
