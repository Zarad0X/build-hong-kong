/* Tai Kwun, surveyed in metres along the Barrack Block. The registered OSM
 * outline is reconciled with the as-built plans and sections by Herzog & de
 * Meuron. Level zero is the Hollywood Road edge.
 *
 * detail: "map" is the distant model. "mapExterior" replaces it when the map
 * comes close: it carries every part the viewer shows from outside by day,
 * with the same finishes. Only the viewer (no argument) adds the studio
 * streets, the night lighting and the point lights, and sets shadow flags. */
window.buildTaiKwun=function buildTaiKwun(detail){
  const T=window.THREE,root=new T.Group(),isMap=detail==="map";
  const hk=window.makeHKFinishes(root,detail),viewer=!isMap&&!hk.atlas;
  const v=(x,y,z)=>new T.Vector3(x,y,z);
  const {lerp,clamp}=T.MathUtils, PI=Math.PI;
  const cube=new T.BoxGeometry(),round=new T.CylinderGeometry(1,1,1,10),leaf=new T.IcosahedronGeometry(1,1);
  // Columns, oculi and tree surrounds are wide enough for ten sides to show close up.
  const drum=isMap?round:new T.CylinderGeometry(1,1,1,32);
  const twig=new T.IcosahedronGeometry(1,0),up=v(0,1,0),temp=new T.Object3D();
  const instances=new Map(),surfaces=new Map();
  const group=(name,p=root)=>{const o=new T.Group();o.name=name;p.add(o);return o;};
  const site=group("tai_kwun_stepped_heritage_site");
  const routes=group("tai_kwun_public_passages");
  const details=group("tai_kwun_plaza_furnishings");
  const street=group("tai_kwun_studio_streets");
  const night=group("tai_kwun_night_lighting");
  const interiors=group("tai_kwun_public_interiors");
  const stepLights=group("tai_kwun_undercroft_lighting",interiors);
  let seed=1919;
  const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  const std=(color,roughness=.83,more={})=>new T.MeshStandardMaterial({color,roughness,...more});
  function texture(w,h,draw,repeats=true){
    const node=document.createElement("canvas");
    node.width=w;node.height=h;
    draw(node.getContext("2d"),w,h);
    const map=new T.CanvasTexture(node);
    map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
    if(repeats)map.wrapS=map.wrapT=T.RepeatWrapping;
    return map;
  }
  // A coursed sheet paints its own joints. Stone and paving use one on the distant model,
  // where hk.masonry is inert; close up their joints are drawn in metres by hk.masonry, so a
  // plain sheet keeps only the grain, in the mean colour of the coursed one. Both draw the
  // same random numbers.
  function surface(base,joint,chip,pitch,variation=14,plain=false){
    return texture(384,384,(c,w,h)=>{
      const [pw,ph]=pitch,cover=(pw-1.35)*(ph-1.8)/(pw*ph);
      c.fillStyle=plain?"rgb("+base.map((color,i)=>Math.round(color*cover+parseInt(joint.slice(1+2*i,3+2*i),16)*(1-cover))).join(",")+")":joint;
      c.fillRect(0,0,w,h);
      for(let y=0,i=0;y<h;y+=ph,i++){
        for(let x=-pw;x<w;x+=pw){
          const tint=(random()-.5)*variation,xx=x+(i%2)*pw*.5;
          if(plain)continue;
          c.fillStyle="rgb("+base.map(color=>Math.round(color+tint)).join(",")+")";
          c.fillRect(xx+.75,y+1,pw-1.35,ph-1.8);
          c.fillStyle=chip[0];c.fillRect(xx+1,y+.7,pw-2,.6);
        }
      }
      for(let i=0;i<11500;i++){
        c.fillStyle=chip[i%chip.length];
        c.fillRect(random()*w,random()*h,.52+1.82*random(),.4+1.03*random());
      }
    });
  }
  function mortar(base,depth,pitch,variance,plain=false){
    return surface(base,depth,["#efdfbb33","#4a3b2a33","#faefe921"],pitch,variance,plain);
  }
  // The bricks keep their coursed sheets in every detail: light mortar and bricks that vary
  // in tone. Each wall strip starts the sheet afresh, so courses do not line up across piers.
  const fine=!isMap;
  const brick=std(0xffffff,.92,{map:mortar([155,91,75],"#ac9686",[48,16],24)});
  const orangeBrick=std(0xffffff,.92,{map:mortar([166,96,75],"#b59b83",[48,16],29)});
  const rustBrick=std(0xffffff,.93,{map:mortar([135,89,73],"#a29280",[48,16],26)});
  const cream=std(0xffffff,.86,{map:mortar([213,203,181],"#d1c7b0",[128,125],10)});
  const lime=std(0xffffff,.87,{map:mortar([220,218,200],"#d6d2bd",[192,96],10)});
  const stone=std(0xffffff,.88,{map:mortar([175,164,144],"#80796d",[96,48],20,fine)});
  const wallStone=std(0xffffff,.9,{map:mortar([154,144,129],"#777265",[96,48],29,fine)});
  const edgeStone=std("#b8aca0",.9),trim=std("#d5cfc1",.87),lightTrim=std("#e4ded0",.84),plaster=std("#d6caba",.91);
  const vault=std("#d2c4ac",.9),shade=std("#504b42",.91),black=std("#313332",.88);
  const blue=std("#41646b",.56),blueDark=std("#2b4249",.67),bluePale=std("#719195",.59);
  const iron=std("#464749",.63,{metalness:.18}),ironSilver=std("#a0a09b",.62,{metalness:.22});
  // Window glass. `pane` has the colour of the dark joinery it used to share a material with.
  const glass=std("#67868b",.45),glassDark=std("#2f3c40",.48),pane=std("#2b4249",.45);
  const clear=std("#99a7a1",.32,{transparent:true,opacity:.28,side:T.DoubleSide,depthWrite:false});
  const wood=std("#6a4935",.86),rust=std("#92573e",.89),gravel=std("#655c50",.96);
  const paving=std(0xffffff,.9,{map:mortar([177,168,153],"#9e9689",[96,96],22,fine)});
  const oldSetts=std(0xffffff,.93,{map:mortar([153,147,134],"#776f61",[48,96],36,fine)});
  const tarmac=std(0xffffff,.96,{map:mortar([98,99,95],"#595953",[384,384],10)});
  const glazedTile=std(0xffffff,.91,{map:surface([108,99,84],"#5e594d",["#f0e0b855","#483c314d","#a6987a28"],[16,48],25)});
  const redTile=std(0xffffff,.91,{map:surface([144,113,95],"#655747",["#f2cc9d50","#4b3b2b36","#8a6b533d"],[16,48],24)});
  const ridgeTile=std("#69675b",.94),membrane=std("#a6a59b",.89),concrete=std("#aca69b",.87);
  const grayMetal=std("#565e62",.59,{metalness:.24}),deepMetal=std("#444849",.79);
  const metalTones=["#69747c","#6b747a","#56616a","#5d666b","#727a81"].map(c=>std(c,.59,{metalness:.31}));
  const foliage=["#526843","#49603a","#677a4f","#405635","#758454","#5d7546"].map(c=>std(c,.96));
  const lamp=std("#f1d8a6",.57,{emissive:"#ffc678",emissiveIntensity:1.16});
  // Finishes. They are inert on the distant model, whose coursed sheets stand in.
  // Wall stones 0.9 x 0.33 m, slabs 1.03 m and setts 0.52 x 1.03 m repeat what the coursed
  // sheets drew. None of these is measured on site.
  // The roof tiles keep their sheets, which follow each slope; hk.masonry would not.
  for(const m of [stone,wallStone])hk.masonry(m,.9,.33,1);
  hk.masonry(paving,1.03,1.03,1);hk.masonry(oldSetts,.52,1.03,1);
  hk.glass("tai_kwun_glazing",glassDark,.3,41,1.1);
  hk.glass("tai_kwun_panes",pane,.34,41,1.1);
  hk.glass("tai_kwun_light_panes",glass,.42,41,1.1);
  hk.glass("tai_kwun_balustrade",clear,.3,41,1.2);
  for(const m of metalTones)hk.satin(m,.24);
  hk.satin(grayMetal,.24);hk.satin(deepMetal,.18);hk.satin(ironSilver,.3);hk.satin(iron,.14);

  function put(p,g,m,x,y,z,w,h,d,rotation=0){
    const key=p.uuid+g.uuid+m.uuid;
    if(!instances.has(key))instances.set(key,{p,g,m,matrices:[]});
    temp.position.set(x,y,z);temp.scale.set(w,h,d);
    if(typeof rotation==="number")temp.rotation.set(0,rotation,0);
    else temp.quaternion.copy(rotation);
    temp.updateMatrix();instances.get(key).matrices.push(temp.matrix.clone());
  }
  const box=(p,m,x,y,z,w,h,d,a=0)=>put(p,cube,m,x,y,z,w,h,d,a);
  function bar(p,m,a,b,w,d=w,g=round){
    const axis=b.clone().sub(a),len=axis.length(),c=a.clone().addScaledVector(axis,.5);
    if(len>.0002)put(p,g,m,c.x,c.y,c.z,w,len,d,new T.Quaternion().setFromUnitVectors(up,axis.normalize()));
  }
  function mesh(p,m,positions,index,uv){
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(positions,3));
    g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    g.setIndex(index);g.computeVertexNormals();
    const o=new T.Mesh(g,m);o.castShadow=viewer&&!m.transparent;o.receiveShadow=viewer;p.add(o);
  }
  function poly(p,m,points,uv){
    const key=p.uuid+m.uuid;
    if(!surfaces.has(key))surfaces.set(key,{p,m,positions:[],index:[],uv:[]});
    const o=surfaces.get(key),a=o.positions.length/3;
    for(const q of points)o.positions.push(q.x,q.y,q.z);
    o.uv.push(...uv);
    for(let i=2;i<points.length;i++)o.index.push(a,a+i-1,a+i);
  }
  function quad(p,m,a,b,c,d,scale=2.4,textureV=scale){
    poly(p,m,[a,b,c,d],[0,0,a.distanceTo(b)/scale,0,a.distanceTo(b)/scale,a.distanceTo(d)/textureV,0,a.distanceTo(d)/textureV]);
  }
  function flat(p,m,shape,y,scale=4.1){
    const a=shape.map(([x,z])=>new T.Vector2(x,-z)),faces=T.ShapeUtils.triangulateShape(a,[]);
    for(const hit of faces){
      if(a[hit[1]].clone().sub(a[hit[0]]).cross(a[hit[2]].clone().sub(a[hit[0]]))<0)hit.reverse();
      poly(p,m,hit.map(i=>v(a[i].x,y,-a[i].y)),hit.flatMap(i=>[a[i].x/scale,-a[i].y/scale]));
    }
  }
  function rectangle(x0,x1,z0,z1){return [[x0,z0],[x0,z1],[x1,z1],[x1,z0]];}
  function edge([x,z],[a,b]){
    const length=Math.hypot(a-x,b-z);
    if(length<.0001)throw Error("Repeated face endpoint");
    const u=(a-x)/length,q=(b-z)/length;
    return {length,angle:Math.atan2(-q,u),
      at:(r,y,d=0)=>v(x+u*r-q*d,y,z+q*r+u*d)};
  }
  function strip(p,m,e,x,y,w,h,out=0,thickness=.28){
    if(w<.001||h<.001)return;
    if(m.map&&thickness>.014){
      const a=e.at(x-w/2,y-h/2,out+thickness*.5),b=e.at(x+w/2,y-h/2,out+thickness*.5);
      const c=e.at(x+w/2,y+h/2,out+thickness*.5),d=e.at(x-w/2,y+h/2,out+thickness*.5);
      quad(p,m,a,b,c,d,m===brick||m===orangeBrick||m===rustBrick?2.03:3.6,m===brick||m===orangeBrick||m===rustBrick?1.58:2.65);
      if(out>.07){
        const off=v(-Math.sin(e.angle),0,-Math.cos(e.angle)).multiplyScalar(thickness);
        quad(p,m,d,c,c.clone().add(off),d.clone().add(off),2.8);
      }
    }else{
      const a=e.at(x,y,out);box(p,m,a.x,a.y,a.z,w,h,thickness,e.angle);
    }
  }
  function label(p,e,text,x,y,w,h,out=.30,fg="#e5e1ca",bg=null){
    if(isMap)return;
    const map=texture(768,144,(c)=>{
      if(bg){c.fillStyle=bg;c.fillRect(0,0,768,144);}
      c.font="600 92px Arial,sans-serif";c.textAlign="center";c.textBaseline="middle";
      c.fillStyle=fg;c.fillText(text,384,73,734);
    },false);
    const o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:!bg,depthWrite:!!bg}));
    o.rotation.y=e.angle;o.position.copy(e.at(x,y,out));p.add(o);
  }
  function wallEdges(p,m,polygon,lo,hi){
    for(let i=0;i<polygon.length;i++){
      const e=edge(polygon[i],polygon[(i+1)%polygon.length]);
      strip(p,m,e,e.length*.5,(lo+hi)*.5,e.length,hi-lo,0,.055);
    }
  }

  // Reusable facade bays with true openings. Arches have separate voussoirs
  // and barrel reveals; open arcades can be seen through from the courtyards.
  function bays(p,e,base,levels,spec){
    const {count,material,trimMaterial=trim,frame=blue,form="sash",width=.52,inset=.26,bands=true}=spec;
    const pitch=e.length/count;
    for(let j=0,y=base;j<levels.length;y+=levels[j++]){
      const h=levels[j],kind=Array.isArray(form)?form[j]??form.at(-1):form;
      const arcade=kind==="arcade"||kind==="loggia",arched=kind==="arch"||kind==="arcade"||kind==="barred";
      const door=kind==="door";
      const wo=pitch*width,h0=arcade||door ? .13 : h*.25,h1=h*(arcade ? .90 : door ? .85 : .82),rise=arched?Math.min(wo*.49,.48*h):0;
      const spring=h1-rise;
      for(let i=0;i<count;i++){
        const x=(i+.5)*pitch;
        const point=e.at(x,y);
        const passage=spec.through!=null&&j<(spec.portalFloors??1)&&
          Math.abs(point.x-spec.through)<pitch*.50&&Math.abs(e.at(0,y).x-e.at(e.length,y).x)>3;
        
        strip(p,material,e,x-pitch*.25-wo*.25,y+h*.5,(pitch-wo)*.5+.008,h);
        strip(p,material,e,x+pitch*.25+wo*.25,y+h*.5,(pitch-wo)*.5+.008,h);
        strip(p,material,e,x,y+h0*.5,wo,h0);
        if(!arched)strip(p,material,e,x,y+(h1+h)*.5,wo,h-h1);
        else{
          const segments=isMap?5:12;
          for(let k=0;k<segments;k++){
            const a=PI-k*PI/segments,b=PI-(k+1)*PI/segments;
            const l=x+Math.cos(a)*wo*.5,r=x+Math.cos(b)*wo*.5,
              by=y+spring+Math.sin(a)*rise,ty=y+spring+Math.sin(b)*rise;
            quad(p,material,e.at(l,by,.14),e.at(r,ty,.14),e.at(r,y+h,.14),e.at(l,y+h,.14),2.04,1.64);
            quad(p,trimMaterial,e.at(r,ty,.139),e.at(l,by,.139),e.at(l,by,-inset),e.at(r,ty,-inset),1.5);
            const band=.125,ol=x+Math.cos(a)*(wo*.5+band),or=x+Math.cos(b)*(wo*.5+band);
            quad(p,trimMaterial,e.at(l,by,.181),e.at(r,ty,.181),e.at(or,y+spring+Math.sin(b)*(rise+band),.181),
              e.at(ol,y+spring+Math.sin(a)*(rise+band),.181),1.2);
          }
        }
        if(passage)continue;
        if(arcade){
          strip(p,trimMaterial,e,x-wo*.5-.046,y+(h0+spring)*.5,.104,spring-h0,.12,.12);
          strip(p,trimMaterial,e,x+wo*.5+.046,y+(h0+spring)*.5,.104,spring-h0,.12,.12);
          strip(p,shade,e,x,y+(h0+h1)*.5,wo*.98,h1-h0,-Math.max(inset,1.6),.11);
          if(j>0){
            strip(p,frame,e,x,y+h0+.739,wo+.09,.071,.10,.09);
            for(let k=0;k<(isMap?3:9);k++){
              strip(p,frame,e,x+(k+.5)*wo/(isMap?3:9)-wo*.5,y+h0+.374,.052,.73,.097,.048);
            }
          }
        }else{
          const wy=y+(h0+spring)*.5,wh=spring-h0;
          strip(p,glassDark,e,x,wy,wo-.05,wh,-inset,.055);
          if(!isMap)strip(p,i%4===0?glass:pane,e,x,wy,wo-.096,wh-.09,-inset+.031,.042);
          if(arched){
            const profile=[e.at(x,y+spring,-inset+.014)];
            for(let k=0;k<=10;k++){
              const a=PI-k*PI/10;
              profile.push(e.at(x+Math.cos(a)*wo*.49,y+spring+Math.sin(a)*rise,-inset+.014));
            }
            poly(p,glassDark,profile,profile.flatMap((_,i)=>[i*.18,0]));
          }
          for(const s of [-1,1]){
            strip(p,frame,e,x+s*(wo*.5-.052),wy,.082,wh,-inset+.079,.085);
            strip(p,trimMaterial,e,x+s*(wo*.5+.039),wy,.106,wh,.152,.100);
          }
          strip(p,frame,e,x,wy,.061,wh,-inset+.084,.060);
          strip(p,frame,e,x,y+spring-.071,wo,.096,-inset+.092,.063);
          if(!isMap)strip(p,frame,e,x,wy+.07,wo,.064,-inset+.091,.052);
          strip(p,trimMaterial,e,x,y+h0-.065,wo+.284,.143,.132,.263);
          if(!isMap){
            for(let k=1;k<3;k++)strip(p,frame,e,x,lerp(y+h0,y+spring,k/3),wo,.025,-inset+.093,.049);
            if(kind==="barred")for(let k=0;k<6;k++)strip(p,iron,e,x+(k+.55)*wo/6-wo/2,wy,.038,wh,.068,.044);
            if(viewer&&j===0&&spec.lit&&i%4===1)strip(night,lamp,e,x,wy,wo*.7,wh*.61,-inset+.078,.035);
          }
        }
      }
      if(bands){
        strip(p,trimMaterial,e,e.length*.5,y+.074,e.length+.07,.147,.147,.21);
        strip(p,trimMaterial,e,e.length*.5,y+h-.08,e.length+.16,.161,.138,.228);
      }
    }
  }
  function wrap(p,polyline,base,levels,properties,counts){
    for(let i=0;i<polyline.length;i++){
      bays(p,edge(polyline[i],polyline[(i+1)%polyline.length]),base,levels,{...properties,count:counts[i]});
    }
  }
  function hip(p,x0,x1,z0,z1,base,rise,material=glazedTile,turn=false){
    const w=x1-x0,d=z1-z0,cx=(x0+x1)*.5,cz=(z0+z1)*.5,
      corners=[[x0,z0],[x0,z1],[x1,z1],[x1,z0]].map(([x,z])=>v(x,base,z));
    const endA=turn?v(cx,base+rise,z0+Math.min(w*.50,d*.35)):v(x0+Math.min(d*.5,w*.35),base+rise,cz);
    const endB=turn?v(cx,base+rise,z1-Math.min(w*.50,d*.35)):v(x1-Math.min(d*.5,w*.35),base+rise,cz);
    for(let i=0;i<4;i++){
      const a=corners[i],b=corners[(i+1)%4],left=turn?[endA,endB,endB,endA][i]:[endA,endA,endB,endB][i],
        right=turn?[endB,endB,endA,endA][i]:[endA,endB,endB,endA][i];
      const dist=a.distanceTo(b),depth=a.distanceTo(left);
      if(left===right)poly(p,material,[a,b,left],[0,0,dist/3.9,0,dist/7.8,depth/3.9]);
      else quad(p,material,a,b,right,left,3.9,3.9);
      bar(p,ridgeTile,a,left,.078);bar(p,ridgeTile,a,b,.077);
      if(!isMap){
        const e=edge([a.x,a.z],[b.x,b.z]);
        strip(p,deepMetal,e,e.length*.5,base-.17,e.length,.116,.035,.12);
      }
    }
    bar(p,ridgeTile,endA,endB,.117);
  }
  function stepFlight(p,m,start,end,width,count,overhang=.08){
    const along=v(end.x-start.x,0,end.z-start.z),gap=along.length()/count;
    along.normalize();
    const rot=Math.atan2(along.x,along.z);
    for(let i=0;i<count;i++){
      const y=lerp(start.y,end.y,(i+1)/count),a=start.clone().addScaledVector(along,gap*(i+.5));
      box(p,m,a.x,y-.16,a.z,width,.32,gap+overhang,rot);
      if(!isMap)box(p,edgeStone,a.x+along.x*(gap*.48),y+.003,a.z+along.z*(gap*.48),width-.02,.018,.046,rot);
    }
  }
  function rail(p,a,b,m=iron,height=1.03,interval=.32,clearPanel=false){
    const count=Math.max(1,Math.ceil(a.distanceTo(b)/(isMap?1.38:interval)));
    const Aa=a.clone().add(v(0,height,0)),Bb=b.clone().add(v(0,height,0));
    bar(p,m,Aa,Bb,.039,.047,cube);
    bar(p,m,a.clone().add(v(0,.128,0)),b.clone().add(v(0,.128,0)),.034,.043,cube);
    for(let i=0;i<=count;i++){
      const c=a.clone().lerp(b,i/count);
      bar(p,m,c,c.clone().add(v(0,height,0)),i%6===0?.036:.024);
    }
    if(!isMap&&clearPanel)quad(p,clear,a.clone().add(v(0,.13,0)),b.clone().add(v(0,.13,0)),Bb,Aa);
  }

  const paradeY=8.62,laneY=13.87,prisonY=18.42,courtY=12.45;
  function cornice(p,e,y,m=trim){
    for(const [dy,h,d] of [[-.167,.119,.26],[0,.16,.35],[.137,.094,.43]]){
      strip(p,m,e,e.length*.5,y+dy,e.length+.14,h,d*.5,d);
    }
  }
  function quoins(p,e,x,y,h,m=lightTrim){
    for(let i=0;i<Math.floor(h/.67);i++){
      strip(p,m,e,x,y+.31+i*.67,i%2?.46:.81,.36,.191,.188);
    }
  }
  function pediment(p,e,x,w,y,h){
    const a=e.at(x-w/2,y,.33),b=e.at(x+w/2,y,.33),c=e.at(x,y+h,.33);
    poly(p,trim,[a,b,c],[0,0,w/2.7,0,w/5.4,h/2.1]);
    bar(p,lightTrim,a,c,.163,.249,cube);bar(p,lightTrim,b,c,.163,.249,cube);
    bar(p,lightTrim,a,b,.14,.27,cube);
  }
  function column(p,e,x,y,h,r,m=trim){
    const q=e.at(x,y+h*.5,.47);
    put(p,drum,m,q.x,q.y,q.z,r,h,r);
    for(const [dy,s,h0] of [[.03,1.47,.18],[.26,1.30,.139],[h-.26,1.18,.14],[h-.095,1.52,.22]]){
      const b=e.at(x,y+dy,.47);box(p,m,b.x,b.y,b.z,2*r*s,h0,2*r*s,e.angle);
    }
  }

  const hq=group("tai_kwun_01_headquarters");
  hq.position.set(-13.07,0,-55.54);hq.rotation.y=.120;
  const hqn=edge([30.6,-11.49],[-30.65,-11.49]);
  const frontPanels=[[0,7.72,1],[7.72,26.35,3],[26.35,34.75,1],[34.75,53.37,3],[53.37,61.25,1]];
  for(const [a,b,n] of frontPanels){
    const e=edge([30.6-a,-11.49],[30.6-b,-11.49]);
    bays(hq,e,.44,[7.19],{count:n,material:cream,trimMaterial:trim,width:n===1?.50:.64,form:"arch",frame:blueDark,inset:.44});
    bays(hq,e,7.63,[4.15,3.7],{count:n,material:cream,form:"sash",frame:blueDark,width:n===1?.52:.56});
    if(n===3){
      for(let i=0;i<4;i++)column(hq,e,e.length*(.098+.268*i),7.84,6.67,.37);
    }else{
      for(const x of [.68,e.length-.68])quoins(hq,e,x,.67,13.88,trim);
    }
  }
  for(const y of [.75,7.31,14.97,15.57])cornice(hq,hqn,y);
  pediment(hq,hqn,30.60,9.13,15.58,2.38);
  label(hq,hqn,"CENTRAL POLICE STATION",30.63,14.25,7.91,.52,.30,"#585951");
  const south=[[-30.65,10.58],[-21.04,10.58],[-21.04,5.37],[-3.87,5.37],[-3.87,6.09],
    [3.91,6.09],[3.91,5.37],[21.12,5.37],[21.12,10.49],[30.6,10.49]];
  for(let i=0;i<south.length-1;i++){
    const e=edge(south[i],south[i+1]);
    bays(hq,e,paradeY,[3.37,3.48],{count:[3,1,6,1,3,1,6,1,3][i],
      material:brick,trimMaterial:lightTrim,width:i===4?.57:.52,form:i===2||i===6?["door","loggia"]:["sash","sash"],frame:blueDark});
    if(e.length>3){quoins(hq,e,.39,paradeY,6.3);quoins(hq,e,e.length-.40,paradeY,6.3);}
  }
  const southCenter=edge([-3.87,6.09],[3.91,6.09]);
  label(hq,southCenter,"警 察 總 部 大 樓",3.88,12.13,5.1,.55,.24,"#504b40");
  strip(hq,lightTrim,southCenter,3.89,11.65,7.8,.187,.15,.37);
  for(const e of [edge([-30.65,-11.49],[-30.65,10.58]),edge([30.6,10.49],[30.6,-11.49])]){
    bays(hq,e,1.0,[3.42,3.91,3.64,3.41],{count:6,material:brick,form:["barred","sash","sash","sash"],width:.45});
    quoins(hq,e,.45,1.1,13.38);quoins(hq,e,e.length-.45,1.1,13.38);
  }
  hip(hq,-31.02,31.02,-11.80,5.59,15.79,2.54);
  hip(hq,-31.02,-20.82,-8.52,10.83,15.79,2.82,glazedTile,true);
  hip(hq,20.84,31.02,-8.50,10.78,15.79,2.82,glazedTile,true);
  hip(hq,-4.12,4.14,-12.04,6.36,15.80,2.74,glazedTile,true);
  for(const [x,z] of [[-19.22,-6.1],[-10.55,-6.1],[-3.17,-5.4],[8.63,-6.1],[18.77,-6.1],[25.61,4.4]]){
    box(hq,cream,x,17.22,z,.76,1.45,.86);box(hq,trim,x,17.97,z,.91,.16,.99);
  }

  const barrack=group("tai_kwun_03_barrack");
  const bFront=[[-43.22,-14.1],[-30.4,-14.1],[-30.4,-10.8],[-17.59,-10.8],
    [-14.22,-14.1],[-1.61,-14.1],[1.7,-10.75],[15.87,-10.65],[15.87,-14.0],[27.24,-13.96]];
  const bh=[3.32,3.67,3.47,3.24],bc=[3,1,2,1,3,1,2,1,2];
  for(let i=0;i<bFront.length-1;i++){
    const e=edge(bFront[i+1],bFront[i]),material=i===0||i===8?cream:lime;
    bays(barrack,e,paradeY,bh,{count:bc[i],material,trimMaterial:trim,
      form:["arch","arcade","loggia","loggia"],width:i===1||i===7?.54:.63,frame:blue,inset:.26,lit:true,through:-7.6,portalFloors:1});
    cornice(barrack,e,22.34);
  }
  // The balcony decks sit behind the piers. Stopping their slab at the
  // public passage opens the central flight from Parade Ground to Tai Kwun Lane.
  for(const y of [paradeY,11.94,15.61,19.08,22.31]){
    for(const [x0,x1] of [[-42.97,-8.84],[-6.27,27.01]]){
      flat(barrack,concrete,rectangle(x0,x1,-10.04,.18),y-.011,4.0);
      box(barrack,trim,(x0+x1)*.5,y-.113,-7.28,x1-x0,.226,5.29);
      for(const x of [x0+.19,(x0+x1)*.5,x1-.18])box(barrack,plaster,x,y+1.41,-4.5,.14,2.82,7.1);
      if(!isMap)for(let i=0;i<Math.floor((x1-x0)/3.81);i++){
        const x=x0+1.83+i*3.81;
        box(barrack,i%4===1?wood:plaster,x,y+1.33,-6.22,2.33,2.71,.154);
        box(barrack,blueDark,x,y+1.17,-6.32,1.11,2.29,.126);
        box(barrack,blue,x,y+2.514,-6.36,1.22,.271,.095);
      }
    }
  }
  const bRear=edge([-43.22,.32],[27.14,.32]);
  bays(barrack,bRear,12.93,[3.03,3.28,3.16],{count:16,material:cream,
    form:["arch","loggia","sash"],width:.52,frame:blue,inset:.21,through:-7.35});
  const bSides=[edge([-43.22,-14.1],[-43.22,.32]),edge([27.14,.32],[27.24,-13.96])];
  for(const e of bSides)bays(barrack,e,paradeY,[3.32,3.67,3.47,3.24],{count:4,material:cream,
    form:["door","arcade","loggia","sash"],width:.53,frame:blue});
  hip(barrack,-43.61,27.62,-10.99,.52,22.53,3.10,redTile);
  hip(barrack,-43.62,-30.16,-14.39,.52,22.55,3.03,redTile,true);
  hip(barrack,15.62,27.62,-14.18,.52,22.55,3.05,redTile,true);
  hip(barrack,-14.36,-1.44,-14.47,.63,22.55,3.41,redTile,true);
  for(const x of [-39.1,-27.5,-17.36,-5.75,3.18,13.21,23.45]){
    box(barrack,cream,x,24.25,-5.29,.64,1.58,.737);box(barrack,trim,x,25.06,-5.29,.85,.19,.86);
  }
  const bEast=edge([15.87,-14],[27.24,-13.96]),frontName=edge([-1.61,-14.1],[-14.22,-14.1]);
  label(barrack,frontName,"營 房 大 樓   BARRACK BLOCK",6.3,12.11,5.90,.40,.27,"#e5dec5","#63655b");
  strip(barrack,blue,bEast,6.1,11.18,8.3,.208,.74,1.40);

  function smallBlock(name,config){
    const {area,base,levels,material=cream,form="sash",baysOnWalls,roof=glazedTile,roofRise=1.78,turn=false,
      frame=blue,x=0,z=0,angle=0,through=null}=config;
    const g=group(name);
    g.position.set(x,0,z);g.rotation.y=angle;
    const [x0,x1,z0,z1]=area, outline=rectangle(...area),top=base+levels.reduce((sum,h)=>sum+h,0);
    wrap(g,outline,base,levels,{material,width:.49,form,frame,inset:.25,through},baysOnWalls);
    if(roof)hip(g,x0-.24,x1+.24,z0-.27,z1+.26,top+.05,roofRise,roof,turn);
    else{
      flat(g,membrane,outline,top-.22);
      wallEdges(g,trim,outline,top-.66,top+.46);
    }
    return g;
  }
  smallBlock("tai_kwun_02_armoury",{area:[-43.08,-29.88,-38.68,-20.46],base:paradeY,levels:[3.38,3.54],
    material:brick,baysOnWalls:[4,3,4,3],roofRise:1.78,turn:true});
  const six=smallBlock("tai_kwun_06_married_sergeants",{area:[25.65,40.29,-56.02,-45.35],base:7.2,levels:[3.58,3.33],
    baysOnWalls:[3,4,3,4],roofRise:1.91});
  const seven=smallBlock("tai_kwun_07_single_inspectors",{area:[24.88,36.08,-70.82,-62.72],base:4.18,levels:[3.17,3.29,3.24],
    baysOnWalls:[2,3,2,3],roofRise:1.38});
  for(const [p,x0,x1,z,y,c] of [[six,26.1,39.9,-45.12,10.72,6],[seven,25.21,35.73,-62.47,7.4,5],
    [seven,25.21,35.73,-62.47,10.69,5]]){
    box(p,blue,(x0+x1)/2,y-.08,z+.57,x1-x0,.163,1.69);
    rail(p,v(x0,y,z+1.35),v(x1,y,z+1.35),blue,.91,.31);
    for(let i=0;i<=c;i++){
      const x=lerp(x0,x1,i/c);
      bar(p,blue,v(x,y,z+1.33),v(x,y+2.54,z+1.33),.045);
      bar(p,iron,v(x,y-.89,z-.22),v(x,y-.11,z+1.33),.064,.071,cube);
    }
  }

  const damaged=group("tai_kwun_04_married_inspectors");
  wallEdges(damaged,stone,[[23.5,-40.15],[55.2,-42.25],[56.67,-23.02],[48.51,-22.66]],.44,8.64);
  bays(damaged,edge([23.48,-40.16],[55.16,-42.24]),8.61,[3.43],{count:9,material:cream,form:"arch",width:.46});
  bays(damaged,edge([56.62,-23.0],[55.16,-42.24]),8.61,[3.44],{count:5,material:lime,form:"arch",width:.51});
  flat(damaged,concrete,[[23.6,-40.17],[55.13,-42.24],[56.62,-23],[48.51,-22.66],[47.3,-33.7],[24.47,-31.89]],8.63);
  const workEdge=edge([23.48,-40.16],[24.43,-31.89]);
  strip(damaged,iron,workEdge,4.04,9.71,8.08,2.15,.062,.054);
  label(damaged,workEdge,"大 館  TAI KWUN",4.01,9.82,4.98,.57,.113,"#eeecde","#505754");

  const eight=smallBlock("tai_kwun_08_ablutions",{area:[-49.08,-22.62,6.21,13.78],base:laneY,levels:[3.1,3.07,2.63],
    material:orangeBrick,baysOnWalls:[2,9,2,9],roofRise:1.15,frame:bluePale});
  for(const y of [laneY+3.18,laneY+6.24]){
    box(eight,trim,-35.85,y-.09,14.21,26.46,.181,1.61);
    rail(eight,v(-49.09,y,14.93),v(-22.63,y,14.93),bluePale,1.13,.25);
  }

  const court=group("tai_kwun_09_central_magistracy");
  const courtPlan=[[35.52,-5.92],[38.28,-6.20],[40.52,14.52],[61.24,12.56],
    [58.12,-18.55],[34.53,-16.17]];
  wrap(court,courtPlan,courtY,[3.36,3.55,3.52],{material:rustBrick,width:.50,
    form:["sash","sash","sash"],frame:blueDark},[1,5,6,8,6,3]);
  const roadFace=edge([61.24,12.56],[58.12,-18.55]);
  strip(court,wallStone,roadFace,roadFace.length*.5,7.0,roadFace.length,11.0,.016,.39);
  const porticoMid=15.7;
  for(const x of [10.38,13.82,17.24,20.62])column(court,roadFace,x,courtY+.03,7.08,.43);
  strip(court,trim,roadFace,porticoMid,19.85,12.36,.59,.43,.98);
  label(court,roadFace,"CENTRAL MAGISTRACY",porticoMid,20.81,10.9,.45,.215,"#514d44");
  for(const y of [12.39,19.65,22.62,23.12])cornice(court,roadFace,y);
  for(const x of [2.7,5.69,8.48,23.61,25.85,28.68]){
    const point=roadFace.at(x,11.25,.23);
    put(court,drum,glassDark,point.x,point.y,point.z,.285,.067,.285,
      new T.Quaternion().setFromUnitVectors(up,v(-Math.sin(roadFace.angle),0,Math.cos(roadFace.angle))));
  }
  hip(court,36.49,58.58,-17.93,13.60,23.09,2.66,glazedTile,true);
  hip(court,34.46,48.89,-17.18,-4.91,23.09,2.19);

  const ten=smallBlock("tai_kwun_10_superintendent",{area:[15.45,33.25,5.06,14.66],base:12.93,levels:[3.16,3.25],
    baysOnWalls:[3,5,3,5],roofRise:2.08});
  const tenSide=edge([15.45,14.66],[33.25,14.66]);
  for(const y of [16.14,19.28]){
    strip(ten,blue,tenSide,8.9,y-.046,17.73,.161,.87,1.61);
    rail(ten,tenSide.at(.12,y,1.61),tenSide.at(17.68,y,1.61),blue,1.01,.4);
    for(let i=0;i<=6;i++){
      const x=.33+i*2.84;
      bar(ten,iron,tenSide.at(x,y-.83,.03),tenSide.at(x,y-.11,1.60),.046,.052,cube);
    }
  }
  const thirteen=smallBlock("tai_kwun_13_c_hall",{area:[10.51,34.23,14.25,26.22],base:13.12,levels:[3.57,3.22,3.08],
    material:rustBrick,form:["door","barred","sash"],baysOnWalls:[4,8,4,8],roof:null});
  const prisonElev=group("tai_kwun_b_hall_guardrail");
  smallBlock("tai_kwun_11_a_hall",{area:[-22.62,10.58,6.12,12.36],base:laneY,levels:[3.42,3.34],
    material:brick,form:["door","barred"],baysOnWalls:[2,12,2,12],roof:null,through:-7.09});
  const bhall=smallBlock("tai_kwun_12_b_hall",{area:[-16.44,7.86,15.91,24.73],base:laneY,levels:[3.12,3.32,2.65],
    material:orangeBrick,form:["door","barred","barred"],baysOnWalls:[2,9,2,9],roof:null,through:-7.01});
  const entryB=edge([7.89,24.73],[7.86,15.91]);
  label(bhall,entryB,"B HALL",4.41,laneY+2.88,1.93,.41,.27,"#3d3f39","#cfc6b2");
  rail(prisonElev,v(8.12,laneY,15.96),v(8.12,laneY,23.97),iron,.94,.32);

  const dHall=group("tai_kwun_14_d_hall");
  const dhMain=[-3.17,31.76,29.64,40.07],dhEast=[35.78,59.11,29.07,39.36];
  for(const area of [dhMain,dhEast]){
    const polyline=rectangle(...area),width=area[1]-area[0];
    wrap(dHall,polyline,prisonY,[3.21,3.31,3.14],{material:lime,width:.48,
      form:["arch","barred","sash"],frame:blueDark},[3,Math.round(width/2.45),3,Math.round(width/2.45)]);
    flat(dHall,membrane,polyline,prisonY+9.75);
    wallEdges(dHall,trim,polyline,prisonY+9.64,prisonY+10.02);
  }
  box(dHall,lime,33.77,prisonY+4.86,36.38,4.34,9.72,7.07);
  box(dHall,concrete,34.07,prisonY+9.77,36.42,4.34,.25,7.13);
  label(dHall,edge([dhMain[0],dhMain[3]],[dhMain[1],dhMain[3]]),
    "D HALL",17.5,prisonY+2.90,3.5,.41,.23,"#435052","#d6ceb7");

  const eHall=smallBlock("tai_kwun_15_e_hall",{area:[-12.12,13.02,-4.51,4.56],x:48.20,z:64.12,angle:-.133,
    base:16.19,levels:[3.02,3.07,3.06,2.94],material:rustBrick,form:["arch","barred","barred","barred"],
    baysOnWalls:[3,11,3,11],roofRise:1.79,frame:blueDark});
  const fHall=smallBlock("tai_kwun_17_f_hall",{area:[-47.34,-16.49,40.34,58.74],base:prisonY,levels:[3.51,4.28],
    material:brick,form:["door","sash"],baysOnWalls:[4,7,4,7],roof:null});
  for(const [x,z,w,d] of [[-40.7,48.6,6.97,8.32],[-30.5,48.8,10.7,8.24],[-22.08,48.05,4.77,7.11]]){
    box(fHall,concrete,x,26.36,z,w,.512,d);
    box(fHall,membrane,x,26.68,z,w*.92,.17,d*.93);
  }
  const fEntry=edge([-16.49,58.74],[-16.49,40.34]);
  strip(fHall,lime,fEntry,8.27,21.70,9.71,.567,.72,1.47);
  stepFlight(fHall,concrete,v(-15.35,prisonY,53.91),v(-15.35,21.65,45.54),1.90,18);
  rail(fHall,v(-14.37,prisonY,53.95),v(-14.37,21.65,45.54),iron);
  label(fHall,fEntry,"F HALL   F 倉",13.45,21.89,3.68,.45,.279,"#5f554c","#ddd3bf");
  smallBlock("tai_kwun_19_bauhinia_house",{area:[61.58,67.05,65.13,71.97],base:14.92,levels:[3.12,3.02],
    material:stone,form:["door","barred"],baysOnWalls:[2,2,2,2],roofRise:1.25});

  // Interlocking anodised castings. Four openings model the opaque, screened
  // and glazed parts, with a return into each aperture rather than a decal.
  function casting(hole){
    const ring=(width,height,depth)=>{
      const r=.065;
      return [[-width+r,-height],[width-r,-height],[width,-height+r],[width,height-r],
        [width-r,height],[-width+r,height],[-width,height-r],[-width,-height+r]]
        .map(([x,y])=>[x,y,depth]);
    };
    const p=[...ring(.50,.466,.50),...ring(.368,hole,.46),...ring(.337,hole*.76,-.41),...ring(.485,.442,-.48)];
    // Front bevel, aperture return, rear face, outer edge. The rear face looks into the
    // cavity behind the screen, so the close map model leaves it out after the normals are set.
    const ix=[],seen=[];
    for(let j=0;j<8;j++){
      const k=(j+1)%8;
      for(const [a,b] of [[0,8],[8,16],[16,24],[24,0]]){
        ix.push(a+j,a+k,b+k,a+j,b+k,b+j);
        if(a!==16)seen.push(a+j,a+k,b+k,a+j,b+k,b+j);
      }
    }
    const g=new T.BufferGeometry();
    g.setAttribute("position",new T.Float32BufferAttribute(p.flat(),3));g.setIndex(ix);g.computeVertexNormals();
    if(hk.atlas)g.setIndex(seen);
    return g;
  }
  const moulds=[.118,.177,.231,.294].map(casting),solidModules=new T.BoxGeometry(1,1,1);
  let moduleCount=0;
  function screen(group,footprint,lo,hi,windowAt){
    for(let side=0;side<footprint.length;side++){
      const e=edge(footprint[side],footprint[(side+1)%footprint.length]);
      const rows=Math.ceil((hi-lo)/.435),spacing=(hi-lo)/rows;
      const rowStep=isMap?3:1,width=isMap?3.57:1.20;
      for(let row=0;row<rows;row+=rowStep){
        const y=lo+(row+.5)*spacing+(isMap&&row!==rows-1?spacing*.40:0);
        for(let end=-(row%2)*width/2;end<e.length-.015;end+=width){
          const left=Math.max(0,end),right=Math.min(e.length,end+width);
          const w=right-left;if(w<.12)continue;
          const variant=windowAt(side,y,(left+right)*.5),q=e.at((left+right)*.5,y,.098);
          const color=metalTones[Math.floor(random()*metalTones.length)];
          put(group,isMap?solidModules:moulds[variant],color,q.x,q.y,q.z,w*.994,
            spacing*(isMap?2.55:1),variant===3?.237:.30,e.angle);
          moduleCount++;
        }
      }
      strip(group,grayMetal,e,e.length*.5,hi-.021,e.length,.09,.095,.29);
      strip(group,deepMetal,e,e.length*.5,lo-.07,e.length,.087,.073,.305);
    }
  }
  function shellBand(container,face,lo,hi,aperture){
    const inner=face.map(([x,z])=>{
      const center=face.reduce((a,[b,c])=>[a[0]+b/face.length,a[1]+c/face.length],[0,0]);
      return [lerp(x,center[0],.038),lerp(z,center[1],.057)];
    });
    for(let i=0;i<inner.length;i++){
      const e=edge(inner[i],inner[(i+1)%inner.length]);
      const y=(lo+hi)*.5,m=aperture(i,y,e.length*.5)>1?glassDark:deepMetal;
      strip(container,m,e,e.length*.5,y,e.length,hi-lo,0,.104);
      if(!isMap){
        for(let x=1.9;x<e.length;x+=3.8)strip(container,iron,e,x,y,.111,hi-lo,.045,.102);
      }
    }
    flat(container,grayMetal,face,hi+.008,3.5);
    screen(container,face,lo,hi,aperture);
  }
  const jc20=group("tai_kwun_20_jc_contemporary"),jc21=group("tai_kwun_21_jc_cube");
  const contemporary=[[-49.44,16.10],[-51.72,40.19],[-16.43,40.23],[-16.43,16.09]];
  const cubePlan=[[31.82,41.85],[32.55,55.57],[62.63,59.52],[61.86,40.45]];
  shellBand(jc20,contemporary,19.87,27.61,(side,y,x)=>side===1&&x>5&&x<31||side===2&&y>22.25&&y<24.9?3:1);
  shellBand(jc20,contemporary,30.18,40.38,(side,y,x)=>side===1&&y<32.3?2:0);
  shellBand(jc21,cubePlan,21.43,40.28,(side,y,x)=>side===0&&y>21.62&&y<28.57?3:side===1&&y<26.24?2:0);
  for(const [x0,x1,z0,z1,top,p] of [[-49.21,-16.79,16.45,39.98,40.43,jc20],
    [32.33,61.9,42.49,55.14,40.35,jc21]]){
    for(let x=x0+.41;x<x1-.32;x+=isMap?1.1:.43){
      box(p,grayMetal,x,top+.125,(z0+z1)*.5,.096,.272,z1-z0);
    }
    for(let z=z0+.56;z<z1;z+=isMap?3.3:1.76){
      box(p,deepMetal,(x0+x1)*.5,top+.032,z,x1-x0,.207,.096);
    }
    for(const [x,z,w,d] of [[x0+2.61,z1-2.17,3.21,1.88],[x1-2.17,z0+2.12,1.71,2.15]]){
      box(p,deepMetal,x,top+.289,z,w,.59,d);
      if(!isMap)for(let i=0;i<7;i++)box(p,ironSilver,x+(i-3)*w/8,top+.591,z,.048,.058,d*.93);
    }
  }
  const topTerrace=rectangle(-47.97,-17.42,17.32,39.54);
  flat(jc20,concrete,topTerrace,27.58);
  wallEdges(jc20,glassDark,rectangle(-42.24,-18.84,18.40,37.08),27.62,30.15);
  rail(jc20,v(-47.65,27.62,39.91),v(-16.67,27.62,39.92),ironSilver,1.05,1.19,true);
  for(const x of [-46.4,-36.8,-25.27,-17.44]){
    bar(jc20,grayMetal,v(x,27.64,39.53),v(x,30.18,39.53),.11,.19,cube);
  }
  for(const [p,x,z,w,d,y0,y1] of [[jc20,-46.12,25.11,5.28,11.60,13.80,20.1],
    [jc20,-19.86,21.11,4.03,7.68,13.75,20.04],[jc21,59.04,51.98,5.12,9.12,12.92,21.52],
    [jc21,39.28,43.31,4.35,5.24,14.41,21.78]]){
    box(p,concrete,x,(y1+y0)*.5,z,w,y1-y0,d);
  }
  const artSoffit=group("tai_kwun_contemporary_public_gallery",interiors);
  artSoffit.visible=!isMap;
  if(!isMap){
    // The gallery's free-standing concrete spiral and recessed south entrance.
    const x0=-42.36,z0=32.04,h=8.49,r=3.64,stepCount=68,start=1.18,total=2.46*PI;
    const p=(r,a,y)=>v(x0+Math.cos(a)*r,y,z0+Math.sin(a)*r);
    flat(artSoffit,concrete,rectangle(-43.81,-21.62,25.2,38.68),prisonY+.014);
    for(let i=0;i<stepCount;i++){
      const a=start+i*total/stepCount,b=start+(i+1)*total/stepCount,y=prisonY+.11+(i+1)*h/stepCount;
      const l=p(1.61,a,y),r0=p(r,a,y),l1=p(1.61,b,y),r1=p(r,b,y);
      quad(artSoffit,concrete,r0,l,l1,r1,3.4);
      quad(artSoffit,concrete,l,r0,r0.clone().add(v(0,-.20,0)),l.clone().add(v(0,-.20,0)),3.4);
      quad(artSoffit,concrete,r0,r1,r1.clone().add(v(0,.83,0)),r0.clone().add(v(0,.83,0)),3.4);
      quad(artSoffit,concrete,r1,r0,r0.clone().add(v(0,.83,0)),r1.clone().add(v(0,.83,0)),3.4);
      bar(artSoffit,wood,r0.clone().add(v(0,.90,0)),r1.clone().add(v(0,.90,0)),.041);
    }
    box(artSoffit,plaster,-33.78,21.47,36.61,19.35,5.7,.28);
    for(let i=0;i<6;i++){
      box(jc20,concrete,-32.57,19.83,29.2+i*1.64,30.10,.205,1.53);
      if(viewer)box(night,lamp,-33.13,19.70,29.2+i*1.64,13.4,.025,.075);
    }
    if(viewer)for(const x of [-39.38,-33.89,-27.98]){
      const o=new T.PointLight("#ffdeb4",118,12,2);o.position.set(x,22.84,35.43);artSoffit.add(o);
    }
    const artEntry=edge([-51.68,40.25],[-16.38,40.25]);
    label(jc20,artEntry,"賽馬會藝方   JC CONTEMPORARY",22.50,19.22,10.92,.47,.3,"#f1e7d7","#4b5555");
  }

  const stepsY=prisonY-.026;
  for(let i=0;i<17;i++){
    const x=32.12+1.46*i,y=stepsY-.185*i,seatTop=y-(i%3===0?.05:0),z=48.77;
    box(routes,concrete,x,seatTop-.38,z,1.48,.763,12.73);
    if(!isMap&&i%3===0)box(routes,trim,x,seatTop+.008,z,1.49,.055,12.54);
  }
  stepFlight(routes,concrete,v(56.95,15.22,43.07),v(32.24,18.42,43.21),1.86,33);
  stepFlight(routes,concrete,v(56.96,15.22,54.19),v(32.24,18.42,54.13),1.76,33);
  for(const z of [42.11,55.61])rail(routes,v(32.2,18.45,z),v(58.89,15.3,z),iron,1.06,.26);
  label(jc21,edge([62.63,59.52],[61.86,40.45]),"賽馬會立方   JC CUBE",11.14,21.15,7.32,.52,.29,"#e9e5d8","#404344");
  if(!isMap){
    for(let i=0;i<18;i++)for(let j=0;j<5;j++){
      const x=34.5+i*1.36,z=43.58+j*2.71;
      box(jc21,grayMetal,x,21.368,z,1.24,.101,2.65);
      if((i+j)%3===0)box(jc21,lamp,x,21.296,z,.45,.029,.27);
    }
  }

  if(viewer)for(const [x,z] of [[38.1,45.42],[38.1,52.2],[46.23,45.22],[46.21,52.31],[52.17,45.83],[52.18,52.06]]){
    const o=new T.PointLight("#ffedd9",86,10,2);
    o.position.set(x,20.93,z);stepLights.add(o);
  }

  // The Parade Ground, lane, Court Yard and Prison Yard retain distinct
  // elevations. Street walls and stair flights join them at the real gates.
  const boundary=[[-53.37,60.62],[-50.41,39.72],[-48.78,21.54],[-46.23,2.29],[-43.22,.34],
    [-43.02,-19.23],[-42.55,-38.51],[-41.60,-40.46],[-44.19,-63.95],[-13.32,-67.67],
    [15.19,-70.95],[24.7,-72.23],[36.89,-70.95],[40.32,-62.23],[44.13,-57.42],
    [50.68,-52.23],[55.31,-47.19],[58.13,-18.46],[61.21,12.58],[62.04,19.39],[64.15,57.53],
    [68.36,67.21],[73.01,74.95],[31.38,69.94],[-15.79,64.81],[-50.75,60.89]];
  function groundShape(z0,z1,x0=-80,x1=80){
    function clip(points,axis,level,direction){
      const out=[];
      for(let i=0;i<points.length;i++){
        const a=points[i],b=points[(i+1)%points.length];
        const hit=(a[axis]-level)*direction>=0,next=(b[axis]-level)*direction>=0;
        if(hit)out.push(a);
        if(hit!==next){
          const t=(level-a[axis])/(b[axis]-a[axis]);
          out.push([lerp(a[0],b[0],t),lerp(a[1],b[1],t)]);
        }
      }
      return out;
    }
    return clip(clip(clip(clip(boundary,1,z0,1),1,z1,-1),0,x0,1),0,x1,-1);
  }
  const zones=[
    [-74,-56,2.0],[-56,5.66,paradeY-.042],[5.66,28.70,laneY-.049],
    [28.70,32.16,prisonY-.081,-80,-8.73],[28.70,32.16,prisonY-.081,-5.05,80],
    [32.16,40.82,prisonY-.081],[40.82,60.22,prisonY-.081,-80,32.21],
    [40.82,60.22,14.96,32.21,80],[60.22,76,prisonY-.081]
  ];
  const retaining=wallStone.clone();
  retaining.side=T.DoubleSide;hk.masonry(retaining,.9,.33,1);
  for(const [lo,hi,y,x0,x1] of zones){
    const polygon=groundShape(lo,hi,x0,x1);
    const flooring=lo>5?paving:oldSetts;
    flat(site,flooring,polygon,y,4.13);
    for(let i=0;i<polygon.length;i++){
      const [x,z]=polygon[i],[a,b]=polygon[(i+1)%polygon.length];
      if(Math.hypot(a-x,b-z)<.006)continue;
      const e=edge([x,z],[a,b]);
      const floorAt=q=>Math.min(y-1.22,-.58+(q+70)*.118);
      const l=e.at(0,floorAt(z)),r=e.at(e.length,floorAt(b));
      quad(site,retaining,l,r,e.at(e.length,y),e.at(0,y),4.0,2.81);
    }
  }
  const paradeSkin=[[-30.22,-39.55],[-6.58,-42.10],[15.35,-43.73],[21.56,-39.85],[25.04,-27.05],
    [41.13,-28.10],[45.56,-20.72],[38.52,-18.88],[25.09,-15.47],[10.12,-12.75],[-9.93,-16.33],
    [-26.13,-12.87],[-31.19,-18.51]];
  flat(site,paving,paradeSkin,paradeY-.001,5.61);
  const yardSkin=[[-16.18,60.50],[-15.56,34.92],[-3.85,34.30],[-3.19,40.28],[31.46,40.02],
    [32.27,53.36],[31.45,69.86],[-15.7,64.82]];
  flat(site,paving,yardSkin,prisonY+.003,4.70);
  flat(site,oldSetts,[[35.61,14.55],[61.21,12.65],[61.68,19.63],[48.13,20.19],[48.44,24.27],
    [40.78,24.86],[40.10,20.20],[35.20,20.05]],courtY,3.55);

  const wallLine=[[-15.6,64.78],[1.38,66.79],[15.78,68.11],[31.39,69.92]];
  for(let i=1;i<wallLine.length;i++){
    const e=edge(wallLine[i-1],wallLine[i]);
    strip(site,retaining,e,e.length*.5,prisonY+.81,e.length,1.63,0,.32);
    strip(site,edgeStone,e,e.length*.5,prisonY+1.66,e.length+.03,.173,.0,.44);
    if(!isMap)for(let x=1.32;x<e.length-.8;x+=3.2)strip(site,edgeStone,e,x,prisonY+.92,.405,1.83,.028,.48);
  }
  if(!isMap){
    stepFlight(routes,concrete,v(-7.57,paradeY,-14.14),v(-7.35,laneY,-3.06),2.13,31);
    flat(routes,paving,[[-8.64,-3.16],[-8.28,28.12],[-5.74,28.1],[-5.96,-3.19]],laneY+.012,3.32);
    stepFlight(routes,concrete,v(-6.79,laneY,27.46),v(-6.89,prisonY,32.21),2.39,24);
    for(const dx of [-1.24,1.24]){
      rail(routes,v(-7.57+dx,paradeY,-14.14),v(-7.35+dx,laneY,-3.06),iron,.93,.29);
      rail(routes,v(-6.79+dx,laneY,27.46),v(-6.89+dx,prisonY,32.21),iron,.93,.28);
    }
    for(const [x,y,z1,z2] of [[-11.38,17.67,.4,6.09],[-11.38,20.98,.4,6.09],
      [3.43,17.49,.37,6.07],[21.17,19.26,.29,5.05]]){
      box(routes,concrete,x,y-.096,(z1+z2)*.5,1.81,.209,z2-z1);
      for(const dx of [-.9,.9])rail(routes,v(x+dx,y,z1),v(x+dx,y,z2),iron,1.09,.299);
    }
    stepFlight(routes,stone,v(-42.89,2.1,-59.31),v(-43.07,8.62,-39.67),2.71,32);
    rail(routes,v(-44.4,2.1,-59.4),v(-44.45,8.62,-39.65),iron);
    stepFlight(routes,stone,v(47.89,1.79,-60.5),v(40.77,8.62,-45.3),2.69,38);
    rail(routes,v(46.72,1.79,-61),v(39.67,8.62,-45.8),iron);
    const blueGate=group("tai_kwun_blue_gate",routes);
    const e=edge([-51.93,58.64],[-51.60,54.66]);
    for(const x of [-.07,e.length+.07]){
      strip(blueGate,stone,e,x,17.82,1.18,3.97,.05,1.69);
      strip(blueGate,trim,e,x,19.84,1.39,.23,.03,1.82);
    }
    strip(blueGate,blueDark,e,e.length*.5,18.84,e.length,.38,.11,.24);
    for(let i=0;i<16;i++)strip(blueGate,blue,e,(i+.5)*e.length/16,17.52,.053,2.57,.12,.09);
    label(blueGate,e,"藍 閘   BLUE GATE",e.length*.5,19.36,2.96,.39,.258,"#eee8d6","#3e4d50");

    const contextRoads=[
      [[-54.3,-71.1,2.3],[-19.78,-74.95,1.38],[15.42,-77.14,.53],[40.12,-74.74,.0]],
      [[-52.79,-71.61,2.31],[-51.56,-39.53,4.75],[-55.03,-2.84,8.95],[-58.41,26.31,13.32],[-59.89,63.08,18.61]],
      [[39.66,-74.8,.05],[47.00,-61.79,2.38],[57.13,-52.39,4.83],[64.31,-17.0,9.46],
        [67.54,26.23,12.82],[69.46,49.34,15.11],[75.71,74.20,17.33]]
    ];
    // Studio context only: the base map draws these streets itself.
    if(viewer)for(const path of contextRoads)for(let i=1;i<path.length;i++){
      const [x,z,y]=path[i-1],[a,b,h]=path[i],dir=v(b-z,0,x-a).normalize();
      const p=v(x,y,z),q=v(a,h,b),l=p.clone().addScaledVector(dir,2.8),r=q.clone().addScaledVector(dir,2.8);
      quad(street,tarmac,l,r,q.clone().addScaledVector(dir,-2.8),p.clone().addScaledVector(dir,-2.8),4.5);
      for(const side of [-1,1]){
        const A=p.clone().addScaledVector(dir,side*3.0),B=q.clone().addScaledVector(dir,side*3.0);
        bar(street,edgeStone,A,B,.227,.248,cube);
        quad(street,oldSetts,A.clone().add(v(0,.074,0)),B.clone().add(v(0,.074,0)),
          B.clone().addScaledVector(dir,side*1.58).add(v(0,.074,0)),
          A.clone().addScaledVector(dir,side*1.58).add(v(0,.074,0)),3.1);
      }
    }
    function tree(x,y,z,h,radius){
      const p=details,a=v(x,y,z),b=v(x+h*.041,y+h*.66,z+.097);
      bar(p,wood,a,b,h*.039);
      for(let i=0;i<19;i++){
        const t=i*2.39996,spread=radius*(.16+.65*random()),q=b.clone().add(v(Math.cos(t)*spread,
          h*(.08+.25*random()),Math.sin(t)*spread));
        bar(p,wood,b.clone().lerp(a,.14+.38*random()),q,h*.0101);
        for(let j=0;j<14;j++){
          const size=radius*(.108+random()*.076),d=radius*.53;
          put(p,j%4===0?leaf:twig,foliage[(i+j)%foliage.length],q.x+(random()-.5)*d,q.y+(random()-.5)*d*.77,
            q.z+(random()-.5)*d,size*1.45,size*.77,size*1.27,t+j);
        }
      }
    }
    const trees=[[-24.2,paradeY,-36.41,14.6,6.98],[14.94,paradeY,-40.8,8.28,3.21],[17.7,paradeY,-33.62,7.88,3.02],
      [21.48,paradeY,-34.76,7.33,2.88],[24.52,paradeY,-33.28,6.74,3.14],
      [8.77,prisonY,60.75,11.21,6.48],[17.12,prisonY,57.03,12.95,6.01],[22.38,prisonY,60.36,9.7,4.47]];
    for(const [x,y,z,h,r] of trees){
      put(details,drum,edgeStone,x,y+.159,z,1.81,.32,1.81);
      put(details,drum,gravel,x,y+.326,z,1.66,.025,1.66);
      tree(x,y+.27,z,h,r);
    }
    for(const [x,y,z,w,rot] of [[-22.06,paradeY,-31.82,2.71,.26],[-29.2,paradeY,-30.0,2.72,-.41],
      [15.4,paradeY,-35.2,2.68,0],[5.72,prisonY,60.11,2.43,.14],[16.45,prisonY,61.7,2.56,-.19],
      [20.80,prisonY,58.01,2.56,.15],[-6.12,prisonY,54.18,2.1,.63]]){
      box(details,wood,x,y+.477,z,w,.094,.56,rot);
      box(details,concrete,x-w*.31,y+.208,z,.24,.415,.46,rot);
      box(details,concrete,x+w*.31,y+.208,z,.24,.415,.46,rot);
    }
    for(const [x,y,z,a] of [[-7.31,prisonY,48.7,.21],[-4.2,prisonY,49.1,-.34],[-7.5,prisonY,55.1,.9],
      [-17.5,paradeY,-21.54,.31],[-30.11,paradeY,-24.64,.41],[17.32,paradeY,-24.08,-.8]]){
      box(details,wood,x,y+.72,z,.57,.043,.62,a);
      for(const dx of [-.22,.22])for(const dz of [-.20,.20])box(details,iron,x+dx,y+.355,z+dz,.035,.713,.035);
      for(const s of [-1,1]){
        box(details,wood,x+s*.72,y+.407,z,.355,.048,.391);
        box(details,wood,x+s*.86,y+.639,z,.076,.483,.389);
        for(const dz of [-.128,.128]){
          bar(details,iron,v(x+s*.92,y+.025,z+dz),v(x+s*.49,y+.597,z+dz),.026);
          bar(details,iron,v(x+s*.49,y+.022,z+dz),v(x+s*.89,y+.581,z+dz),.023);
        }
      }
    }
    for(const [x,y,z] of [[-30.28,paradeY,-27.36],[17.59,paradeY,-23.47],
      [-10.89,prisonY,38.71],[26.21,prisonY,60.33],[41.1,courtY,17.8],[-49.01,16.2,55.57]]){
      bar(details,iron,v(x,y,z),v(x,y+3.41,z),.047);
      box(details,iron,x,y+3.38,z,.32,.095,.20);
      if(viewer)box(night,lamp,x,y+3.32,z,.276,.044,.165);
    }
    if(viewer)for(const [x,y,z,amount] of [[-23.51,11.87,-16.76,1140],[-1.85,13.55,-15.61,1150],[14.01,12.9,-14.81,1140],
      [-26.2,20.1,40.9,900],[37.2,20.2,49.3,720],[10.31,22.2,42.2,780]]){
      const point=new T.PointLight("#ffdbad",amount,29,2);point.position.set(x,y,z);night.add(point);
    }
  }
  for(const {p,m,positions,index,uv} of surfaces.values())mesh(p,m,positions,index,uv);
  for(const {p,g,m,matrices} of instances.values()){
    const o=new T.InstancedMesh(g,m,matrices.length);
    matrices.forEach((matrix,i)=>o.setMatrixAt(i,matrix));
    o.computeBoundingBox();o.castShadow=viewer&&!m.transparent;o.receiveShadow=viewer;p.add(o);
  }
  root.userData.moduleCount=moduleCount;
  root.userData.courtyardLevels={parade:paradeY,prison:prisonY,court:courtY,lane:laneY};
  root.userData.detailViews={
    overview:{target:[5,11,0],theta:-.63,phi:.79,span:132,frameWidth:151,
      mobile:{target:[6,11,1],frameWidth:172}},
    parade:{target:[-7.8,14.6,-11.1],theta:-2.94,phi:1.615,distance:25.3,fieldOfView:66,
      mobile:{target:[-8.91,15.2,-11.46],theta:-3.04,distance:28.1,fieldOfView:74}},
    hollywood:{target:[-12.14,9.75,-59.62],theta:-2.96,phi:1.51,span:34,frameWidth:76},
    magistracy:{target:[49.15,15.00,-2.1],theta:1.83,phi:1.41,span:37,frameWidth:46},
    prison:{target:[-2.5,23.3,51.4],theta:1.65,phi:1.66,distance:27.6,fieldOfView:72,
      mobile:{target:[-3,22.9,52.2],theta:1.62,distance:26.2,fieldOfView:75}},
    cast:{target:[-32.7,29.2,40.09],theta:.41,phi:1.32,span:29,frameWidth:42},
    steps:{target:[42.35,18.85,48.75],theta:1.799,phi:1.678,distance:15.8,fieldOfView:74,
      mobile:{target:[42.84,18.82,48.69],theta:1.825,distance:14.97,fieldOfView:78}},
    night:{target:[6,13.3,4.2],theta:-.62,phi:.89,span:133,frameWidth:149,exposure:1.22,lightScale:[.49,.27,.31]}
  };
  root.userData.setPreviewView=view=>{
    street.visible=viewer&&["hollywood","magistracy"].includes(view);
    night.visible=viewer&&view==="night";
    stepLights.visible=viewer&&(view==="steps"||view==="night");
    // The glass reflects a daytime sky. On the map the swap logic drives this value itself.
    if(viewer)hk.strength.value=view==="night"?.3:1;
  };
  root.userData.setPreviewView("map");
  return root;
};
