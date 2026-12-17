/* Mandarin Oriental, Hong Kong. Metres, with +z facing Chater Road.
 * Survey footprint: OSM 42293822 and 107324775. Form and entrances: hotel photography,
 * Leigh & Orange project archive and current street photographs. */
(() => {
  const T=window.THREE;
  const V=(x,y,z)=>new T.Vector3(x,y,z);
  const TAU=Math.PI*2;
  const wave=(x,y)=>Math.sin(x*39.73+y*11.97)*43758.5453%1;
  window.buildMandarinOriental=detail=>{
    const root=new T.Group();
    const hk=window.makeHKFinishes(root,detail),{atlas,far}=hk;
    const group=(name,parent=root)=>{
      const g=new T.Group();g.name=name;parent.add(g);return g;
    };
    const tower=group("guestroom_tower");
    const crown=group("upper_restaurant_and_roof");
    const podium=group("stone_podium");
    const main=group("connaught_road_entrance");
    const chater=group("chater_road_entrance");
    const crossing=group("princes_building_footbridge");
    const streets=group("mandarin_streets");
    const streetProps=group("mandarin_street_fittings");
    const studio=group("mandarin_studio_roads");
    const entranceLight=group("mandarin_entrance_lighting",studio);
    entranceLight.visible=false;
    studio.visible=false;

    const boxGeometry=new T.BoxGeometry(1,1,1);
    const cylGeometry=new T.CylinderGeometry(1,1,1,10);
    const flatRing=new T.TorusGeometry(1,.014,4,40).rotateX(-Math.PI/2);
    const leafGeometry=new T.PlaneGeometry(1,1,2,4);
    const leafPosition=leafGeometry.getAttribute("position");
    for(let i=0;i<leafPosition.count;i++){
      const x=leafPosition.getX(i),y=leafPosition.getY(i),u=y+.5;
      leafPosition.setXYZ(i,x*(.08+.92*Math.sin(Math.PI*u)**.75),y,
        .15*Math.sin(Math.PI*u)-.16*Math.abs(x)+.036*Math.sin(u*8+x*4));
    }
    leafGeometry.computeVertexNormals();
    const planeGeometry=new T.PlaneGeometry(1,1);
    const dummy=new T.Object3D();
    const matrices=new Map();
    const texture=(w,h,paint)=>{
      const canvas=document.createElement("canvas");canvas.width=w;canvas.height=h;
      paint(canvas.getContext("2d"),w,h);
      const map=new T.CanvasTexture(canvas);
      map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;return map;
    };
    const standard=(color,roughness=.74,metalness=0,extra={})=>new T.MeshStandardMaterial({color,roughness,metalness,...extra});
    // Keep the same tile size on a short tread, a tall pier and a long slab.
    function measuredFinish(color,map,width,height,roughness,bumpScale=.009){
      map.wrapS=map.wrapT=T.RepeatWrapping;
      const material=standard(color,roughness,0,{map,bumpMap:map,bumpScale});
      material.customProgramCacheKey=()=>`hotel-surface-${width}-${height}`;
      material.onBeforeCompile=shader=>{
        shader.vertexShader=shader.vertexShader.replace("#include <uv_vertex>",`
          #include <uv_vertex>
          vec3 finishPoint=position;
          #ifdef USE_INSTANCING
            finishPoint *= vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz));
          #endif
          vec2 surfacePoint=abs(normal.y)>.5 ? finishPoint.xz :
            (abs(normal.x)>.5 ? finishPoint.zy : finishPoint.xy);
          vMapUv=surfacePoint/vec2(${width.toFixed(3)},${height.toFixed(3)});
          vBumpMapUv=vMapUv;
        `);
      };
      return material;
    }
    function stone(colors,mortar,flecks){
      return texture(256,256,(ctx,w,h)=>{
        ctx.fillStyle=mortar;ctx.fillRect(0,0,w,h);
        for(let row=0;row<4;row++) for(let col=-1;col<4;col++){
          const x=col*86+(row%2)*43,y=row*64;
          ctx.fillStyle=colors[((col+2)*13+row*7)%colors.length];ctx.fillRect(x+1,y+1,85,63);
          for(let i=0;i<190;i++){
            ctx.fillStyle=flecks[(col+i+2)%flecks.length];
            ctx.fillRect(x+Math.abs(wave(i,5+row*9+col))*85,y+Math.abs(wave(i,38+row*3-col))*63,1.2,1.1);
          }
        }
      });
    }
    const limestone=stone(["#b4aa9a","#bcb2a3","#b7ae9e","#c1b7a7","#afa598"],"#8c8277",["#fcf5e222","#3a312c24","#b1a49136"]);
    const towerStone=stone(["#d1cdc3","#ccc8bd","#d2cec3","#cfcbc0","#cecabe"],"#b0aaa0",["#fcf5e215","#3a312c17"]);
    const blackStone=stone(["#242a2a","#272c2a","#2c302e","#212627"],"#141819",["#ffffff19","#05070928","#a69a892f"]);
    const pavement=stone(["#939292","#878987","#8e8a83","#9a9892","#838682"],"#626461",["#ffffff34","#37363328"]);
    const stepStone=texture(384,384,(ctx,w,h)=>{
      const image=ctx.createImageData(w,h),d=image.data;
      for(let y=0;y<h;y++) for(let x=0;x<w;x++){
        const f=x/w, g=y/h, n=(y*w+x)*4;
        const veins=Math.abs(Math.sin(g*39+f*4.9+Math.sin(f*20-g*14)*.74+Math.sin(g*51+f*43)*.16));
        const mineral=Math.pow(veins,29)*27+Math.pow(Math.abs(wave(x,y)),4)*11;
        const joint=(x%128<1||y%96<1)?8:0;
        d[n]=222-mineral-joint;d[n+1]=217-mineral-joint;d[n+2]=205-mineral*.91-joint;d[n+3]=255;
      }
      ctx.putImageData(image,0,0);
    });
    const roofMembrane=texture(384,384,(ctx,w,h)=>{
      ctx.fillStyle="#535955";ctx.fillRect(0,0,w,h);
      for(let j=0;j<6;j++) for(let i=-1;i<7;i++){
        const x=i*64+(j%2)*32,y=j*64,g=82+wave(i+10,j)*10;
        ctx.fillStyle=`rgb(${g},${g+4},${g+1})`;ctx.fillRect(x+1,y+1,63,63);
      }
      for(let i=0;i<6500;i++){
        ctx.fillStyle=i%3===0?"#b7ad951c":"#242b271d";
        ctx.fillRect(Math.abs(wave(i,3))*w,Math.abs(wave(i,9))*h,1.2,1.6);
      }
    });
    const rugWeave=texture(192,192,(ctx,w,h)=>{
      ctx.fillStyle="#302c29";ctx.fillRect(0,0,w,h);
      for(let y=0;y<h;y+=3) for(let x=y%2;x<w;x+=3){
        const gray=58+wave(x,y)*12;
        ctx.fillStyle=`rgb(${gray+4},${gray},${gray-3})`;
        ctx.fillRect(x,y,1.7,2.2);
      }
    });
    function glassPattern(dusk,curtains=false){
      return texture(128,128,(ctx,w,h)=>{
        const sky=ctx.createLinearGradient(0,0,0,h);
        sky.addColorStop(0,dusk?"#597482":"#91a3ab");
        sky.addColorStop(.38,dusk?"#526a72":"#718e9c");
        sky.addColorStop(1,dusk?"#2d454c":"#425e70");
        ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
        ctx.fillStyle=dusk?"#07272c26":"#e5f9fa19";
        ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(w*.75,0);ctx.lineTo(w*.36,h*.9);ctx.lineTo(0,h*.91);ctx.fill();
        ctx.fillStyle="#20374124";ctx.fillRect(w*.79,0,w*.21,h);
        if(curtains){
          const fold=ctx.createLinearGradient(0,0,w*.53,0);
          for(let i=0;i<13;i++) fold.addColorStop(i/12,i%2?"#d4c5ad48":"#736e655c");
          ctx.fillStyle=fold;ctx.fillRect(w*.035,10,w*.51,h-16);
          ctx.fillStyle="#212d3232";ctx.fillRect(0,6,w,3);
        }
        ctx.fillStyle="#e1ded02a";ctx.fillRect(2,2,w-3,1);
      });
    }
    const blue=glassPattern(false),teal=glassPattern(true),linen=glassPattern(false,true);
    const m={
      stone:measuredFinish(0xe8e2d8,limestone,2.79,2.42,.85,.014), beam:standard(0xbebaad,.68,.05),
      corner:measuredFinish(0xf0eeea,towerStone,2.8,2.33,.72,.004), darkJoint:standard(0x807b70), recessed:standard(0x484c48),
      glass:[standard(0xa9aab4,.31,.15,{map:blue}),standard(0x92a6b5,.32,.12,{map:blue}),
        standard(0x9eabab,.30,.16,{map:teal}),standard(0x788f9b,.36,.18,{map:blue}),
        standard(0x638080,.31,.15,{map:blue}),standard(0x77867c,.42,.10,{map:teal}),
        standard(0x9d9e97,.41,.09,{map:linen}),standard(0xc1b6a4,.45,.07,{map:linen})],
      blind:standard(0xbbb29d,.72), metal:standard(0x656765,.49,.30), seam:standard(0x6d695e,.55,.14),
      champagne:standard(0xa8a293,.45,.26), panel:standard(0x505854,.66,.12), panelLight:standard(0x777975,.72),
      stoneCap:standard(0xc4bcaa,.75), grayRoof:measuredFinish(0xa0a39c,roofMembrane,4.0,4.0,.94,.004), rubber:standard(0x272b2a,.98),
      grayLintel:standard(0x81837a,.53,.10), zinc:standard(0xb2b6b1,.48,.24), zincDark:standard(0x767e78,.58,.24),
      graphite:measuredFinish(0xffffff,blackStone,2.26,1.96,.38,.006), bronze:standard(0x79613e,.49,.48),
      brass:standard(0xc6a36a,.37,.54), gold:standard(0xe3ba74,.45,.37),
      shopGlass:standard(0x436063,.29,.11,{map:teal}), doorGlass:standard(0x89978f,.23,.11,{map:blue}),
      lobbyGlass:standard(0x949893,.28,.08,{map:blue,transparent:true,opacity:.33,depthWrite:false}),
      floor:measuredFinish(0xd8d1c7,stepStone,3.40,2.4,.54,.009),
      stair:measuredFinish(0xffffff,stepStone,3.95,1.2,.48,.012), mortar:standard(0x7e796d,.83),
      coffer:standard(0xb3956e,.66,.14), lamp:standard(0xffe4a5,.39,.08,{emissive:0xdeaa54,emissiveIntensity:.30}),
      darkRoom:standard(0x382f24,.87), carpet:measuredFinish(0xc7bbad,rugWeave,.66,.66,.98,.012),
      redPot:standard(0x822f2a,.39,.14), redRim:standard(0x9d473a,.37,.08), dirt:standard(0x665945),
      branch:standard(0x655945,.85), drive:measuredFinish(0xbec0c1,pavement,2.07,2.16,.85,.007),
      paving:measuredFinish(0xffffff,pavement,1.84,2.13,.93,.014), asphalt:standard(0x373e43,.96),
      yellow:standard(0xc69f51,.84), roadWhite:standard(0xc0bfb2,.84), redCurtain:standard(0x9e322d,.79),
      steel:standard(0x9da5a3,.47,.33),
      leaves:[0x293e26,0x3e572e,0x516b37,0x6a7e40,0x445d35,0x78894b]
        .map(color=>standard(color,.70,.01,{side:T.DoubleSide}))
    };
    const evening=group("mandarin_occupied_rooms");
    evening.visible=false;
    const suite=group("mandarin_recessed_suites",tower);
    const lamps=[0xf6bf77,0xf7dfb4,0xe29343,0xffeacc].map(color=>standard(color,.64,0,{emissive:color,emissiveIntensity:.58}));
    const lacquer=standard(0x653828,.34,.21);
    const silk=standard(0xcbbc9e,.83),fold=standard(0x867464,.91);
    const veil=standard(0xb9ced6,.28,.04,{transparent:true,opacity:.24,depthWrite:false});
    hk.glass("entrance",veil,.24,35,1.45);
    hk.glass("shop",m.shopGlass,.34,40,1.52);
    hk.glass("doors",m.doorGlass,.36,40,1.52);
    m.glass.forEach((gl,i)=>hk.glass("bay"+i,gl,.42,91,1.55));
    const lights=m.glass.map((gl,i)=>{
      const pane=gl.clone();
      pane.transparent=true;pane.opacity=.48;pane.depthWrite=false;
      hk.glass("pane"+i,pane,.55,91,1.55);
      return pane;
    });
    for(const finish of [m.bronze,m.brass,m.gold,m.zinc,m.champagne,m.steel])hk.satin(finish,.54);
    hk.masonry(m.beam,1.54,.48,2);
    const vertical=V(0,1,0);
    function inst(g,mat,geometry,p,size,angle=0,axis){
      if(!matrices.has(g)) matrices.set(g,new Map());
      const palette=matrices.get(g);
      if(!palette.has(mat)) palette.set(mat,new Map());
      const batches=palette.get(mat);
      if(!batches.has(geometry)) batches.set(geometry,[]);
      dummy.position.copy(p);dummy.scale.copy(size);
      if(axis){
        dummy.quaternion.setFromUnitVectors(vertical,axis);
        if(angle) dummy.rotateY(angle);
      }
      else dummy.rotation.set(0,angle,0);
      dummy.updateMatrix();batches.get(geometry).push(dummy.matrix.clone());
    }
    const block=(g,mat,x,y,z,w,h,d,angle=0)=>inst(g,mat,boxGeometry,V(x,y,z),V(w,h,d),angle);
    function post(g,mat,a,b,r){
      const axis=b.clone().sub(a);
      inst(g,mat,cylGeometry,a.clone().lerp(b,.5),V(r,axis.length(),r),0,axis.normalize());
    }
    const side=(axis,sign,along,depth)=>{
      const n=axis==="z"?V(0,0,sign):V(sign,0,0);
      return {n,u:V(n.z,0,-n.x),angle:Math.atan2(n.x,n.z),center:V(n.x*depth,0,n.z*depth),width:along};
    };
    const at=(face,u,y,offset)=>face.center.clone().addScaledVector(face.u,u).addScaledVector(face.n,offset).setY(y);
    const panel=(g,mat,face,u,y,offset,w,h,d)=>inst(g,mat,boxGeometry,at(face,u,y,offset),V(w,h,d),face.angle);
    function sheet(g,mat,face,u,y,offset,w,h){
      const mesh=new T.Mesh(planeGeometry,mat);
      mesh.position.copy(at(face,u,y,offset));mesh.scale.set(w,h,1);mesh.rotation.y=face.angle;g.add(mesh);
    }
    function fan(ctx,x,y,r,color){
      const first=-Math.PI*.92,last=-Math.PI*.08;
      for(let i=0;i<17;i++){
        const a=first+(last-first)*i/17,b=first+(last-first)*(i+1)/17;
        ctx.beginPath();
        ctx.moveTo(x+Math.cos(a+.007)*r*.14,y+Math.sin(a+.007)*r*.14);
        ctx.lineTo(x+Math.cos(a+.013)*r,y+Math.sin(a+.013)*r);
        ctx.arc(x,y,r,a+.013,b-.013);
        ctx.lineTo(x+Math.cos(b-.007)*r*.14,y+Math.sin(b-.007)*r*.14);
        ctx.closePath();ctx.fillStyle=color;ctx.fill();
      }
    }
    const roofName=texture(1024,106,(ctx,w,h)=>{
      fan(ctx,76,92,61,"#e9e5d5");
      ctx.font='61px Georgia, serif';ctx.fillStyle="#101a1c";
      ctx.fillText("MANDARIN ORIENTAL",150,75,w-159);
      ctx.fillStyle="#f1eee1";ctx.fillText("MANDARIN ORIENTAL",148,73,w-159);
    });
    const plaque=texture(384,248,(ctx,w)=>{
      fan(ctx,w/2,136,119,"#dab06a");
      ctx.textAlign="center";ctx.fillStyle="#ecd19b";ctx.font="25px Georgia, serif";
      ctx.fillText("MANDARIN ORIENTAL",w/2,174);
      ctx.font="22px Georgia, serif";ctx.fillText("HONG KONG",w/2,204);
    });
    const roofSign=new T.MeshBasicMaterial({map:roofName,transparent:true,depthWrite:false});
    const entrySign=new T.MeshBasicMaterial({map:plaque,transparent:true,depthWrite:false});
    function inscription(lines,w=512,h=176){
      const map=texture(w,h,(ctx)=>{
        ctx.textAlign="center";ctx.textBaseline="middle";ctx.fillStyle="#e8d0a0";
        for(const [text,y,size,family] of lines){
          ctx.font=`${size}px ${family}`;
          ctx.fillText(text,w*.5,h*y,w-12);
        }
      });
      return new T.MeshBasicMaterial({map,transparent:true,depthWrite:false,toneMapped:false});
    }
    const hotelWordmark=inscription([["文華東方酒店",.33,48,"'PingFang HK', sans-serif"],
      ["MANDARIN ORIENTAL",.72,37,"Georgia, serif"]]);
    const connaughtNumber=inscription([["5",.31,74,"Georgia, serif"],
      ["CONNAUGHT ROAD CENTRAL",.78,20,"Georgia, serif"]],336,140);
    const stairLattice=standard(0x555851,.58,.09);
    const mullionSeal=standard(0x4c544f,.65,.09);
    const louvredBay=standard(0x66716a,.66,.16);
    const towerFaces=[side("z",-1,42.9,22.46),side("z",1,42.9,22.45),side("x",1,44.6,21.72),side("x",-1,44.6,21.72)];
    block(tower,m.recessed,0,42.5,.1,far?42.58:38.86,61.2,far?44.5:40.31);
    for(const [index,face] of towerFaces.entries()){
      const paneWidth=(face.width-5.8)/8;
      const floorStart=12.15,floorPitch=3.545;
      for(const pos of [-(face.width/2-1.19),face.width/2-1.19]){
        panel(tower,m.corner,face,pos,42.28,.03,2.38,60.52,.48);
        for(let j=0;j<34;j++) panel(tower,m.darkJoint,face,pos,12.45+j*1.78,.274,2.29,.017,.012);
        panel(tower,m.stoneCap,face,pos*.935,42.3,.315,.175,60.55,.165);
      }
      for(let j=0;j<17;j++){
        const floor=floorStart+floorPitch*j;
        panel(tower,m.beam,face,0,floor+.48,.185,face.width-4.66,.91,.56);
        panel(tower,m.stoneCap,face,0,floor+.94,.467,face.width-4.48,.10,.08);
        panel(tower,m.zincDark,face,0,floor+3.37,.16,face.width-4.92,.075,.11);
        for(let i=0;i<8;i++){
          const u=(i-3.5)*paneWidth;
          if(!far){
            const width=paneWidth-.17,occupied=Math.abs(wave(i+16*index,j+93));
            panel(suite,occupied<.27?m.darkRoom:fold,face,u,floor+2.13,-1.70,width,2.59,.083);
            panel(suite,m.stoneCap,face,u,floor+.97,-.65,width,.13,2.11);
            panel(suite,m.seam,face,u,floor+3.36,-.69,width,.15,2.06);
            panel(suite,m.zincDark,face,u,floor+1.051,.327,width,.052,.22);
            panel(suite,m.champagne,face,u,floor+3.21,.098,width,.084,.18);
            panel(suite,m.seam,face,u,floor+1.15,.109,width,.036,.14);
            panel(suite,m.stone,face,u-width/2,floor+2.19,-.82,.17,2.54,1.75);
            if(occupied>.43)panel(evening,lamps[(index+j+i)%4],face,u,floor+2.11,-1.62,width-.11,2.25,.04);
            for(const side of [-1,1]){
              const draw=.29+.66*Math.abs(wave(i*5+j,index+side*3))+(occupied<.23?1.1:0);
              const pleats=Math.ceil(draw/.109);
              for(let l=0;l<pleats;l++){
                const off=(width*.5-.066-(l+.5)*draw/pleats)*side;
                panel(suite,l%3?silk:fold,face,u+off,floor+2.16,-.35+.043*Math.cos(l*3),draw/pleats+.012,2.22,.086);
              }
              panel(suite,m.bronze,face,u+side*(width/2-.04),floor+2.14,.048,.029,2.31,.114);
            }
            const hand=i%2?1:-1;
            panel(suite,lacquer,face,u+.49*hand,floor+1.34,-.94,.79,.61,.64);
            const point=at(face,u+.49*hand,floor+1.67,-.94);
            post(suite,m.brass,point,point.clone().setY(floor+2.10),.027);
            inst(suite,silk,cylGeometry,point.clone().setY(floor+2.09),V(.177,.242,.177));
            if(occupied>.43)inst(evening,lamps[1],cylGeometry,point.clone().setY(floor+2.09),V(.179,.246,.179));
            panel(suite,m.coffer,face,u-hand*.39,floor+1.45,-1.19,.85,.73,.51);
            panel(suite,silk,face,u-hand*.39,floor+1.58,-.84,.81,.186,.49);
          }
          panel(tower,m.champagne,face,u-paneWidth*.5,floor+2.03,.235,.194,2.53,.40);
          for(let k=0;k<3;k++){
            const cx=u+(k-1)*paneWidth/3;
            const seed=Math.abs(wave(i+index*13,k+j*7));
            const pick=seed>.91?6+((i+j)%2):Math.floor(seed*6/.91);
            if(far)panel(tower,m.glass[pick],face,cx,floor+2.09,-.025,paneWidth/3-.063,2.38,.079);
            else panel(tower,lights[pick],face,cx,floor+2.09,-.025,paneWidth/3-.052,2.38,.016);
            if(k<2){
              panel(tower,m.metal,face,cx+paneWidth/6,floor+2.09,.049,.058,2.43,.116);
              panel(tower,mullionSeal,face,cx+paneWidth/6-.044,floor+2.09,.026,.018,2.45,.045);
            }
            panel(tower,louvredBay,face,cx,floor+1.065,.079,paneWidth/3-.103,.061,.20);
            if((i+j*5+k)%4===0){
              panel(tower,m.champagne,face,cx+.34,floor+2.15,.092,.023,.188,.050);
            }
            if(k>0&&(i*13+j*11+k)%23===3){
              panel(tower,m.blind,face,cx,floor+2.92,.031,paneWidth/3-.12,.6,.021);
            }
          }
        }
        panel(tower,m.champagne,face,4*paneWidth,floor+2.1,.235,.178,2.47,.41);
      }
      panel(tower,m.corner,face,0,72.35,.08,face.width,1.18,.36);
      panel(tower,m.stoneCap,face,0,72.9,.33,face.width+.1,.14,.28);
    }
    block(crown,m.recessed,0,78.6,0,41.9,10.8,43.45);
    for(const [index,face] of towerFaces.entries()){
      const w=face.width, module=(w-5.4)/8;
      for(let j=0;j<2;j++){
        const y=74.13+j*2.65;
        panel(crown,m.corner,face,0,y-1.18,.08,w,1.39,.53);
        panel(crown,m.corner,face,0,y+1.11,.08,w,1.03,.53);
        for(let i=0;i<8;i++){
          const x=(i-3.5)*module;
          panel(crown,m.corner,face,x-module*.5,y,.10,1.07,1.49,.51);
          panel(crown,m.stone,face,x,y,.03,module-.98,1.49,.29);
          panel(crown,m.glass[(i+index)%5],face,x,y,.183,module*.62,1.28,.094);
          for(const k of [-1,0,1]) panel(crown,m.champagne,face,x+k*module*.155,y,.25,.069,1.30,.088);
        }
        for(const s of [-1,1]) panel(crown,m.corner,face,s*(w/2-1.62),y,.135,3.24,1.47,.53);
      }
      panel(crown,m.stoneCap,face,0,78.1,.35,w+.10,.25,.55);
      panel(crown,m.glass[2],face,0,80.64,-.10,w-3,3.32,.20);
      for(let t=0;t<=7;t++) panel(crown,m.corner,face,(t-3.5)*(w-4)/7,80.63,.19,.71,3.44,.60);
      for(let t=0;t<7;t++){
        const u=(t-3)*(w-4)/7;
        for(const k of [-.33,.33]) panel(crown,m.metal,face,u+k,80.64,.034,.062,3.34,.066);
      }
      panel(crown,m.corner,face,0,82.69,.12,w+.02,.91,.59);
      panel(crown,m.stoneCap,face,0,83.16,.31,w+.15,.22,.62);
      panel(crown,m.panel,face,0,85.42,.11,w-.06,4.28,.48);
      for(let i=0;i<33;i++){
        const u=(i-16)*(w-.3)/33;
        panel(crown,m.panelLight,face,u,85.56,.38,.017,4.03,.018);
        panel(crown,m.panel,face,u,88.26,.07,.215,1.50,.38);
      }
      sheet(crown,roofSign,face,0,85.08,.38,w*.86,w*.089);
    }
    block(crown,m.grayRoof,0,86.31,0,42.66,.37,44.68);
    for(const [x,z,w,d] of [[-12,-8,6.7,10.8],[-10.7,8.85,6.9,7.9],[.1,6.5,10,4],[-3.7,-13.1,11.4,3.95]]){
      block(crown,m.zincDark,x,87.07,z,w,1.25,d);
      block(crown,m.grayLintel,x,87.78,z,w+.17,.18,d+.19);
      for(const u of [-1,1]){
        block(crown,m.zinc,x,86.63,z+u*d*.44,w+.21,.104,.13);
        for(let s=1;s<7;s++){
          block(crown,m.panel,x+(s-3.5)*w/7,87.03,z+u*d*.503,.035,1.24,.037);
        }
      }
    }
    block(crown,m.panel,-1.2,88.16,1.3,11.75,3.50,17.15);
    block(crown,m.grayRoof,-1.2,89.97,1.3,11.94,.17,17.23);
    for(const dir of [-1,1]) for(let i=0;i<32;i++){
      block(crown,m.zincDark,-1.2+(i-15.5)*.366,88.27,1.3+dir*8.64,.14,3.29,.14);
    }
    for(const x of [11.1,16.8]) for(const z of [-15,-8.85,-2.7,3.45]){
      block(crown,m.zincDark,x,87.21,z,4.71,1.71,4.60);
      inst(crown,m.zinc,cylGeometry,V(x,88.13,z),V(2.09,.32,2.09),Math.PI/10);
      inst(crown,m.rubber,cylGeometry,V(x,88.31,z),V(1.74,.07,1.74));
      for(let j=0;j<7;j++){
        const a=j*TAU/7;
        block(crown,m.zincDark,x+Math.cos(a)*.81,88.35,z+Math.sin(a)*.81,1.47,.04,.266,-a-.24);
      }
      inst(crown,m.zincDark,cylGeometry,V(x,88.43,z),V(.30,.21,.30));
      for(const radius of [.63,.93,1.23,1.53,1.73]){
        inst(crown,m.zinc,flatRing,V(x,88.57,z),V(radius,1,radius));
      }
      for(let j=0;j<8;j++){
        const a=j*TAU/8;
        post(crown,m.zinc,
          V(x+Math.cos(a)*.31,88.57,z+Math.sin(a)*.31),
          V(x+Math.cos(a)*1.77,88.57,z+Math.sin(a)*1.77),.013);
      }
      for(const dx of [-1.66,1.66]) for(const dz of [-1.66,1.66]){
        inst(crown,m.zincDark,cylGeometry,V(x+dx,88.118,z+dz),V(.063,.060,.063),.25);
      }
    }
    for(const z of [-15.1,-8.98,-2.83,3.32]){
      block(crown,m.zincDark,7.66,86.72,z,2.41,.52,.89);
      for(const x of [6.75,8.54]) block(crown,m.grayLintel,x,86.76,z,.08,.67,.94);
    }
    for(const x of [6.4,7.15,7.91]){
      post(crown,m.zincDark,V(x,86.75,-17.45),V(x,86.75,15.7),.087);
      for(const z of [-16,-9,-3,3,9,15.36]){
        block(crown,m.rubber,x,86.59,z,.34,.19,.21);
        inst(crown,m.zinc,cylGeometry,V(x,86.75,z),V(.11,.09,.11),0,V(0,0,1));
      }
    }
    for(let i=0;i<29;i++){
      const z=-18.0+i*1.227;
      block(crown,m.zincDark,4.81,86.565,z,.94,.067,1.167);
      for(let j=0;j<5;j++) block(crown,m.grayLintel,4.81,86.605,z+(j-2)*.178,.879,.021,.019);
    }
    for(const [x,z] of [[-18,-18],[1.4,-16],[.5,14.5],[15.7,16.3]]){
      post(crown,m.zinc,V(x,86.4,z),V(x,89.72,z),.105);
      block(crown,m.zinc,x,89.68,z,1.32,.08,.09);
    }
    function roofRail(x1,z1,x2,z2,y){
      for(const top of [.23,1.09]) post(crown,m.zinc,V(x1,y+top,z1),V(x2,y+top,z2),.025);
      for(let j=0;j<=14;j++){
        const q=j/14,x=T.MathUtils.lerp(x1,x2,q),z=T.MathUtils.lerp(z1,z2,q);
        post(crown,m.zincDark,V(x,y,z),V(x,y+1.09,z),.04);
      }
    }
    roofRail(-19,-18,-19,18,86.5);
    roofRail(-19,18,19,18,86.5);
    roofRail(-18,-19,18,-19,86.5);

    const podiumFaces=[side("z",-1,53.72,26.0),side("z",1,53.72,25.8),side("x",1,51.9,27.11),side("x",-1,51.9,26.54)];
    block(podium,m.recessed,.3,5.05,2.08,48.80,10.0,33.24);
    for(const s of [-1,1]) block(podium,m.recessed,.3+s*15.5,5.05,-16.72,17.8,10.0,3.97);
    block(podium,m.grayRoof,.3,11.66,-.15,53.78,.97,51.86);
    for(const [index,face] of podiumFaces.entries()){
      const length=face.width,bays=index===2?7:9,spacing=(length-3.6)/bays;
      panel(podium,m.stone,face,0,11.51,.01,length,.63,.76);
      panel(podium,m.stoneCap,face,0,11.84,.36,length+.33,.24,.64);
      panel(podium,m.stone,face,0,10.11,-.03,length,2.25,.48);
      panel(podium,m.graphite,face,0,3.78,-.06,length,.54,.48);
      panel(podium,m.stone,face,0,8.83,-.26,length,.38,.70);
      for(let i=0;i<=bays;i++){
        const x=(i-bays*.5)*spacing;
        panel(podium,m.stone,face,x,7.0,0,spacing*.31,5.36,.82);
        panel(podium,m.stoneCap,face,x,4.22,.18,spacing*.305,.23,.64);
      }
      for(let i=0;i<bays;i++){
        const x=(i-(bays-1)*.5)*spacing,pane=spacing*.68;
        panel(podium,m.shopGlass,face,x,6.92,-.322,pane,5.18,.26);
        for(const u of [-.32,0,.32]) panel(podium,m.champagne,face,x+pane*u,6.92,-.136,.089,5.11,.092);
        for(let j=0;j<5;j++) panel(podium,m.champagne,face,x,4.96+j*.935,-.13,pane,.087,.098);
        for(const sign of [-1,1]){
          panel(podium,mullionSeal,face,x+sign*pane*.487,6.92,-.195,.051,5.08,.064);
          panel(podium,m.grayLintel,face,x+sign*pane*.491,6.92,-.128,.038,5.20,.079);
        }
        panel(podium,m.stoneCap,face,x,4.35,-.102,pane+.063,.092,.31);
      }
      for(const sign of [-1,1]){
        const x=sign*(length*.5-1.04);
        panel(podium,m.stone,face,x,7.35,.04,2.08,7.55,.73);
      }
    }
    // The vehicle drop-off is on Connaught Road; the pedestrian connection is on Chater Road.
    function pottedPlant(g,center,seed){
      inst(g,m.redPot,cylGeometry,center,V(.50,.73,.50));
      inst(g,m.redRim,cylGeometry,center.clone().add(V(0,.342,0)),V(.52,.066,.52));
      inst(g,m.dirt,cylGeometry,center.clone().add(V(0,.381,0)),V(.435,.027,.435));
      const base=center.clone().add(V(0,.37,0));
      post(g,m.branch,base,base.clone().add(V(.035,.96,.01)),.045);
      for(let i=0;i<10;i++){
        const a=i*2.399+seed*.69;
        const spread=.26+Math.abs(wave(i,seed))*.36;
        const twig=base.clone().add(V(Math.cos(a)*spread,.59+i*.052,Math.sin(a)*spread));
        const branchStart=base.clone().add(V(.027,.30+i*.035,-.02));
        post(g,m.branch,branchStart,twig,.012);
        for(let j=0;j<15;j++){
          const phi=j*2.399+i*.9;
          const b=twig.clone().add(V(Math.cos(phi)*.26,Math.abs(wave(i+seed,j))*.245-.075,Math.sin(phi)*.24));
          const n=V(Math.cos(phi),.29+Math.sin(j+i)*.43,Math.sin(phi)).normalize();
          inst(g,m.leaves[(i*5+j*17)%m.leaves.length],leafGeometry,b,
            V(.12+Math.abs(wave(j,seed))*.079,.23+Math.abs(wave(i,j))*.125,1),phi,n);
        }
      }
    }
    function portal(g,face,center,width,depth,rise,ornate){
      const black=width*.5+.57,door=width*.34;
      const sideMat=ornate?m.graphite:m.bronze;
      const faceOfJamb=.53-depth*.01;
      for(const sign of [-1,1]){
        panel(g,sideMat,face,center+sign*black,2.04,-depth*.51,1.12,4.08,depth+1.06);
        if(ornate){
          sheet(g,entrySign,face,center+sign*black,2.18,faceOfJamb+.006,1.00,.66);
          for(let row=0;row<5;row++){
            panel(g,mullionSeal,face,center+sign*black,.68+row*.65,faceOfJamb+.003,1.10,.012,.012);
          }
          panel(g,m.bronze,face,center+sign*(black-.53),2.16,faceOfJamb+.034,.049,3.94,.074);
        }
      }
      panel(g,m.darkRoom,face,center,2.42,-depth-(ornate?5.1:1.65),width,4.85,.24);
      panel(g,m.floor,face,center,rise-.09,-depth*.63-(ornate?2.45:.67),width,.18,depth+(ornate?6:2.44));
      panel(g,m.graphite,face,center,4.01,-depth*.42,width+2.48,.55,depth+1.1);
      panel(g,m.bronze,face,center,3.75,.12,width+2.3,.185,.66);
      if(ornate){
        if(!far){
          // Layered brass reveals, faceted pendant prisms and fine fan ribs.
          for(const s of [-1,1]){
            for(let j=0;j<6;j++)panel(g,j%2?m.bronze:m.brass,face,s*(width*.5-.075-j*.033),2.16,.19-.047*j,.028,3.14,.068);
            for(let j=0;j<13;j++){
              const a=j*Math.PI/18-Math.PI/3;
              post(g,m.gold,at(face,s*black,2.157,faceOfJamb+.023),
                at(face,s*black+.24*Math.sin(a),2.157+.22*Math.cos(a),faceOfJamb+.023),.006);
            }
            for(let j=0;j<8;j++){
              const z=-.58-j*.64;
              panel(g,lacquer,face,s*5.186,2.38,z,.15,2.45,.60);
              panel(g,m.gold,face,s*5.091,2.38,z-.29,.065,2.47,.026);
            }
            for(const offset of [-1.14,-2.94,-4.86]){
              panel(g,m.gold,face,s*5.03,2.73,offset,.098,.77,.212);
              panel(g,lamps[1],face,s*4.97,2.74,offset,.098,.61,.169);
            }
            for(let j=0;j<4;j++){
              const u=s*(3.66+.104*j);
              panel(g,m.brass,face,u,2.32,-depth+.29,.04,2.39,.084);
            }
          }
          for(let i=-2;i<=2;i++){
            const u=i*door*.415;
            for(const y of [1.27,3.56])panel(g,m.gold,face,u,y,-depth+.229,1.454,.064,.064);
            for(const y of [1.86,2.48])panel(g,m.gold,face,u+.094,y,-depth+.31,.066,.04,.16);
            post(g,m.brass,at(face,u+.094,1.78,-depth+.37),at(face,u+.094,2.55,-depth+.37),.036);
            sheet(g,entrySign,face,u-.34,2.41,-depth+.26,.299,.22);
          }
          for(let j=0;j<8;j++)panel(g,m.bronze,face,0,1.151,-2.6-.39*j,9.58,.008,.012);
          for(let j=-5;j<=5;j++)panel(g,m.bronze,face,j*.85,1.153,-3.998,.012,.009,3.05);
          panel(g,lacquer,face,0,1.61,-depth-3.98,3.65,.95,.79);
          panel(g,m.gold,face,0,2.091,-depth-3.98,3.83,.067,.84);
          for(let i=-13;i<=13;i++)panel(g,m.bronze,face,i*.132,1.62,-depth-3.55,.046,.79,.047);
          for(const s of [-1,1]){
            inst(g,m.redPot,cylGeometry,at(face,s*1.42,2.25,-depth-3.85),V(.12,.37,.12));
            for(let j=0;j<13;j++){
              const tip=at(face,s*1.42+.24*Math.cos(j*2.4),2.56+.13*Math.sin(j),-depth-3.85+.18*Math.sin(j*2.4));
              post(g,m.branch,at(face,s*1.42,2.31,-depth-3.85),tip,.008);
              inst(g,j%2?m.redRim:silk,cylGeometry,tip,V(.078,.086,.077));
            }
          }
          for(let i=-1;i<=1;i++)for(let j=0;j<3;j++){
            const x=i*width*.31,z=-.43-j*depth*.29;
            for(let k=-6;k<=6;k++)for(let n=-2;n<=2;n++){
              const px=x+k*.098,pz=z+.113*n;
              const len=.066+.14*(1-Math.abs(k)/7)*(1-Math.abs(n)/3);
              panel(g,(k+n)%3?lamps[1]:m.gold,face,px,3.34-len/2,pz,.052,len,.07);
            }
          }
          hk.contact(g,0,.063,-25.66,14,3.03,.65);
          for(const x of [-4.52,4.52])hk.contact(g,x,1.159,-21.38,1.97,1.62,.83);
        }
        sheet(g,hotelWordmark,face,center,4.01,.56+depth*.08,3.71,.44);
        sheet(g,connaughtNumber,face,center+black-.08,1.64,faceOfJamb+.008,.82,.34);
        for(const [u,offset,power] of [[-3.07,-1.9,15],[3.07,-1.9,15],[0,-7.81,23]]){
          const lamp=new T.PointLight(0xffcd89,power,11,1.85);
          lamp.position.copy(at(face,center+u,3.28,offset));
          entranceLight.add(lamp);
        }
      }
      for(let i=0;i<6;i++){
        const y=rise*(i+1)/6;
        const x=center;
        panel(g,m.stair,face,x,y*.5,-.49-i*.36,width-.42,y,.37);
        panel(g,m.mortar,face,x,y-.025,-.303-i*.36,width-.57,.024,.041);
        for(const sign of [-1,1]){
          panel(g,stairLattice,face,center+sign*width*.413,y+.005,-.49-i*.36,.23,.013,.349);
          panel(g,stairLattice,face,center+sign*width*.413,y-.056,-.303-i*.36,.23,.104,.034);
        }
      }
      panel(g,m.carpet,face,center,.027,.135,width*.91,.044,2.4);
      const rug=new T.Mesh(planeGeometry,new T.MeshBasicMaterial({map:texture(384,220,(ctx,w,h)=>fan(ctx,w/2,h*.8,123,"#c7a66b")),transparent:true,depthWrite:false}));
      rug.position.copy(at(face,center,.051,.12));rug.rotation.set(-Math.PI/2,0,-face.angle);rug.scale.set(width*.6,1.6,1);g.add(rug);
      for(const sign of [-1,1]){
        const railU=center+sign*(width*.5-.30);
        const a=at(face,railU,1.00,-.15),b=at(face,railU,rise+1.02,-2.60);
        post(g,m.brass,a,b,.03);
        for(const point of [a,a.clone().lerp(b,.5),b]){
          post(g,m.bronze,point,point.clone().setY(point.y-.92),.026);
          inst(g,m.brass,cylGeometry,point.clone().setY(point.y-.914),V(.052,.026,.052));
        }
      }
      for(let i=0;i<5;i++){
        const x=center+(i-2)*door*.415;
        if(ornate) sheet(g,far?m.lobbyGlass:veil,face,x,rise+1.35,-depth+.13,door*.41,2.66);
        else panel(g,m.doorGlass,face,x,rise+1.35,-depth+.09,door*.41,2.69,.12);
        panel(g,m.brass,face,x-door*.207,rise+1.35,-depth+.19,.063,2.72,.081);
        panel(g,m.brass,face,x+.105,rise+1.04,-depth+.23,.047,.70,.079);
      }
      panel(g,m.brass,face,center+door*1.04,rise+1.35,-depth+.19,.063,2.72,.081);
      panel(g,m.brass,face,center,rise+2.68,-depth+.16,door*2.1,.074,.086);
      if(ornate){
        for(const s of [-1,1]){
          panel(g,m.coffer,face,center+s*door*1.16,2.55,-depth-2.87,.16,3.01,4.68);
          panel(g,m.brass,face,center+s*door*.61,2.41,-depth+.214,.117,2.61,.105);
          panel(g,m.bronze,face,center+s*door*.88,1.22,-depth+.216,door*.208,.14,.089);
          for(const depthOfPier of [1.34,3.49]){
            panel(g,m.graphite,face,center+s*door*1.08,2.25,-depth-depthOfPier,.23,2.55,.69);
            panel(g,m.brass,face,center+s*door*1.02,2.25,-depth-depthOfPier,.045,2.55,.71);
          }
        }
        panel(g,m.coffer,face,center,3.74,-depth-2.31,door*2.3,.11,4.67);
        for(let row=0;row<3;row++) for(const u of [-.55,0,.55]){
          const x=center+u*door,z=-depth-.88-row*1.39;
          panel(g,m.bronze,face,x,3.66,z,door*.467,.10,1.23);
          panel(g,m.gold,face,x,3.59,z,door*.365,.055,.94);
          panel(g,m.lamp,face,x,3.51,z,door*.261,.11,.69);
        }
        panel(g,m.coffer,face,center,2.53,-depth-4.97,door*2.29,2.78,.15);
        panel(g,m.glass[2],face,center,2.29,-depth-4.86,door*1.28,2.06,.056);
        for(const u of [-.61,-.23,.22,.62]){
          panel(g,m.bronze,face,center+u*door,2.27,-depth-4.78,.11,2.28,.09);
        }
        for(const u of [-.91,.89]){
          panel(g,m.gold,face,center+u*door,2.32,-depth-4.83,.14,.49,.082);
        }
      }
      for(const sign of [-1,1]){
        panel(g,sideMat,face,center+sign*(door*1.07+.34),rise+1.15,-depth+.13,.55,2.50,.39);
        const pot=at(face,center+sign*(width*.42),rise+.38,-depth+1.05);
        pottedPlant(g,pot,ornate?sign+4:sign+10);
      }
      for(let i=0;i<3;i++) for(let j=0;j<3;j++){
        const x=center+(i-1)*width*.31,z=-.43-j*depth*.29;
        panel(g,m.coffer,face,x,3.698,z,width*.304,.143,depth*.266);
        panel(g,m.bronze,face,x,3.607,z,width*.253,.079,depth*.216);
        panel(g,m.gold,face,x,3.55,z,width*.171,.067,depth*.166);
        for(let k=-3;k<=3;k++) for(let n=-1;n<=1;n++){
          const xx=x+k*width*.020,z0=z+n*depth*.041;
          panel(g,m.lamp,face,xx,3.415-Math.abs(n)*.008,z0,width*.0186,.17,depth*.038);
          panel(g,m.brass,face,xx+width*.0096,3.42,z0,.014,.181,depth*.039);
        }
      }
    }
    // The dark storefront rhythm differs on the four sides. Here the two doors interrupt it.
    for(const [index,face] of podiumFaces.entries()){
      const entry=index<2;
      const opening=index===0?[-6.55,6.55]:[-6.47,6.47];
      const edge=face.width/2;
      const ranges=entry?[[-edge,opening[0]],[opening[1],edge]]:[[-edge,edge]];
      for(const [left,right] of ranges){
        panel(podium,m.graphite,face,(left+right)/2,2.00,-.105,right-left,4.00,.64);
        const counts=Math.max(1,Math.round((right-left)/4.75));
        for(let i=0;i<counts;i++){
          const along=(right-left)/counts;
          const x=left+along*(i+.50);
          panel(podium,m.shopGlass,face,x,1.72,.26,along*.74,2.72,.094);
          panel(podium,m.bronze,face,x,3.10,.28,along*.77,.10,.148);
          for(const side of [-1,0,1]) panel(podium,m.bronze,face,x+side*along*.38,1.79,.34,.06,2.78,.123);
          if((i+index*5)%3===0) panel(podium,m.coffer,face,x,.69,.30,along*.67,.59,.14);
        }
      }
    }
    portal(main,podiumFaces[0],0,10.69,5.70,1.14,true);
    portal(chater,podiumFaces[1],0,11.7,4.50,.58,false);
    sheet(chater,entrySign,podiumFaces[1],9.1,3.16,.247,2.15,1.38);
    block(crossing,m.stone,-11.39,9.77,26.32,5.75,4.18,.83);
    block(crossing,m.panel,-11.31,8.11,35.72,4.51,.49,20.2);
    block(crossing,m.zinc,-11.31,11.65,35.78,4.83,.64,20.15);
    for(const s of [-1,1]){
      const x=-11.31+s*2.15;
      block(crossing,m.zincDark,x,8.68,35.77,.17,.91,20.15);
      block(crossing,m.zinc,x,9.26,35.77,.23,.15,20.15);
      block(crossing,m.zincDark,x,10.05,35.77,.13,.045,19.65);
      for(let j=0;j<10;j++){
        const z=26.89+j*1.978;
        block(crossing,m.glass[(j+s+6)%6],x,10.24,z,.083,2.09,1.91);
        block(crossing,m.zinc,x+s*.06,10.24,z-.966,.15,2.20,.148);
        block(crossing,mullionSeal,x+s*.052,10.36,z-.878,.026,1.91,.026);
        if(j%3===0) block(crossing,m.zinc,x+s*.105,9.84,z,.14,3.43,.229);
        block(crossing,m.champagne,x+s*.035,8.06,z,.129,.051,1.88);
      }
    }
    block(crossing,m.zinc,-11.31,11.54,45.76,5.04,.72,.52);
    for(const s of [-1,1]) block(crossing,m.zinc,-11.31+s*2.18,9.74,45.76,.55,4.13,.52);

    // Site context is loose street furniture and paving only. Lanes are studio-only;
    // map mode uses the actual street lines from the basemap.
    for(const [x,z,w,d] of [[0,-28.4,57,4.94],[0,28.15,56.8,4.64],[-29.03,0,5.0,55.88],[28.9,0,4.30,55.64]]){
      block(streets,m.paving,x,-.13,z,w,.23,d);
      if(w>d) block(streets,m.stoneCap,x,-.04,z+Math.sign(z)*d*.504,w,.20,.21);
    }
    block(streets,m.drive,.04,-.086,-28.84,19.78,.163,4.63);
    for(const [x,z] of [[-18.42,-30.06],[18.26,-30.06],[-21.8,29.91],[23.0,29.91]]){
      block(streets,mullionSeal,x,.009,z,.83,.037,.32);
      for(let j=-5;j<=5;j++)block(streets,m.zincDark,x+j*.064,.034,z,.027,.023,.284);
      block(streets,m.zincDark,x,.036,z,.776,.021,.028);
    }
    for(const [x,z] of [[-25.3,-29.52],[24.41,28.75]]){
      block(streets,m.stoneCap,x,.02,z,.98,.044,1.70);
      for(let i=-3;i<=3;i++) for(let j=-5;j<=5;j++){
        inst(streets,m.grayLintel,cylGeometry,V(x+i*.118,.05,z+j*.127),V(.025,.023,.025));
      }
    }
    block(studio,m.asphalt,-.03,-.18,-36.01,65,.13,10.18);
    block(studio,m.asphalt,0,-.22,35.99,67,.11,11.45);
    block(studio,m.asphalt,-35.23,-.21,1.99,8.29,.115,64.70);
    for(let i=0;i<10;i++){
      block(studio,m.roadWhite,-30.9+i*6.72,-.105,-35.73,3.32,.015,.109);
      block(studio,m.roadWhite,-30.9+i*6.72,-.152,36.21,3.32,.018,.109);
    }
    for(let i=0;i<8;i++){
      block(studio,m.yellow,-25.3+i*.77,-.107,-35.57,.364,.022,9.18);
      block(studio,m.yellow,-34.96,-.143,23.05+i*.72,6.89,.023,.33);
    }
    for(const x of [-24.1,-20.45,-16.8]){
      post(streetProps,m.steel,V(x,.12,-28.56),V(x,9.2,-28.56),.057);
      post(streetProps,m.zinc,V(x,9.13,-28.56),V(x,9.30,-28.56),.106);
      const flutter=new T.PlaneGeometry(2.35,1.32,14,5);
      const position=flutter.attributes.position;
      for(let i=0;i<position.count;i++){
        const u=(position.getX(i)+1.175)/2.35;
        position.setZ(i,Math.sin(u*10+x)*u*.23);
      }
      flutter.computeVertexNormals();
      const cloth=m.redCurtain.clone();cloth.side=T.DoubleSide;
      const flag=new T.Mesh(flutter,cloth);
      flag.position.set(x+1.19,8.41,-28.56);streetProps.add(flag);
    }
    for(const [x,z] of [[-28,-30.04],[29.7,-30.15],[-30.02,24.7],[29.5,29.1]]){
      post(streetProps,m.metal,V(x,0,z),V(x,6.73,z),.095);
      const dir=z>0?1:-1;
      post(streetProps,m.metal,V(x,6.66,z),V(x,6.8,z+dir*1.39),.048);
      block(streetProps,m.metal,x,6.73,z+dir*1.57,.314,.17,.64);
    }
    for(const x of [11,12.06,13.12,-11,-12.06,-13.12]){
      post(streetProps,m.graphite,V(x,.05,-26.86),V(x,.83,-26.86),.077);
      post(streetProps,m.brass,V(x,.70,-26.86),V(x,.748,-26.86),.084);
    }
    // A local red saloon with a silver roof. Cross-sections run rear to front.
    const taxi=group("mandarin_red_taxi",streetProps);
    if(!far){
      taxi.position.set(4.38,atlas?.005:-.11,-32.29);
      const body=standard(0xb51c16,.27,.29),red=standard(0xf33b22,.32,.19);
      const window=standard(0x17292f,.23,.17),chrome=standard(0xd9dbd8,.27,.43);
      hk.satin(body,.44);hk.satin(chrome,.68);hk.glass("taxi",window,.34,22,2.1);
      function form(rows,material){
        const vertices=[],ix=[];
        for(const [x,y,w,top,t] of rows){
          vertices.push(x,y,-w,x,y,w,x,top,t,x,top,-t);
          const n=vertices.length/3-4;
          if(n)for(let i=0;i<4;i++){
            const a=n+i,b=n+(i+1)%4;
            ix.push(a-4,b-4,b,a-4,b,a);
          }
        }
        const end=vertices.length/3-4;
        ix.push(0,1,2,0,2,3,end,end+2,end+1,end,end+3,end+2);
        const g=new T.BufferGeometry();
        g.setAttribute("position",new T.Float32BufferAttribute(vertices,3));
        g.setIndex(ix);g.computeVertexNormals();
        material.side=T.DoubleSide;
        taxi.add(new T.Mesh(g,material));
      }
      form([[-2.31,.29,.711,.82,.7],[-2.14,.26,.828,.93,.78],[-1.47,.25,.845,.961,.79],
        [.91,.25,.845,.896,.802],[2.12,.25,.823,.83,.754],[2.33,.31,.745,.729,.697]],body);
      form([[-1.59,.94,.79,.948,.777],[-1.019,.914,.799,1.454,.647],[.538,.9,.8,1.439,.637],[1.19,.879,.779,.891,.759]],window);
      form([[-1.086,1.423,.658,1.471,.643],[-.77,1.443,.661,1.501,.61],[.3,1.436,.66,1.495,.612],[.58,1.414,.651,1.463,.62]],chrome);
      block(taxi,m.rubber,0,.253,0,4.3,.151,1.5);
      const wheel=new T.CylinderGeometry(1,1,1,32),ring=new T.TorusGeometry(.206,.016,6,32);
      const arch=new T.TorusGeometry(.36,.018,6,32,Math.PI);
      for(const s of [-1,1]){
        for(const x of [-1.426,1.373]){
          for(const [r,z,h,color] of [[.349,.836,.038,m.rubber],[.328,.8,.197,m.rubber],[.214,.906,.024,chrome],[.158,.924,.016,m.panel],[.089,.94,.022,chrome]]){
            inst(taxi,color,wheel,V(x,.335,s*z),V(r,h,r),0,V(0,0,1));
          }
          inst(taxi,body,arch,V(x,.335,s*.866),V(1,1,1));
          inst(taxi,chrome,ring,V(x,.335,s*.929),V(1,1,1));
          for(let i=0;i<9;i++){
            const a=i*TAU/9;
            post(taxi,chrome,V(x,.335,s*.94),V(x+.18*Math.cos(a),.335+.18*Math.sin(a),s*.94),.015);
          }
        }
        block(taxi,chrome,-.214,1.446,s*.657,1.631,.036,.038);
        block(taxi,m.rubber,-.231,1.174,s*.721,.103,.511,.042);
        block(taxi,m.rubber,.114,.967,s*.808,1.62,.029,.013);
        block(taxi,m.rubber,1.981,.693,s*.808,.139,.047,.018);
        block(taxi,m.yellow,1.98,.694,s*.82,.121,.031,.018);
        for(const [x,a] of [[-1.56,-1.013],[-.24,-.23],[1.17,.526]]){
          post(taxi,m.seam,V(x,.932,s*.795),V(a,1.447,s*.65),.047);
          post(taxi,chrome,V(x,.957,s*.818),V(a,1.435,s*.669),.016);
        }
        post(taxi,chrome,V(-1.58,.962,s*.807),V(1.16,.91,s*.807),.021);
        block(taxi,m.rubber,-.006,.543,s*.849,4.31,.059,.033);
        block(taxi,chrome,0,.589,s*.85,4.19,.016,.018);
        for(const x of [-1.11,-.19,.994])block(taxi,m.rubber,x,.697,s*.848,.014,.409,.018);
        for(const x of [-.96,-.073])block(taxi,chrome,x,.81,s*.859,.18,.039,.04);
        block(taxi,m.rubber,.855,.997,s*.894,.102,.072,.26);
        block(taxi,body,.845,1.061,s*.996,.138,.111,.18);
        block(taxi,chrome,s*2.293,.416,0,.135,.135,1.537);
        block(taxi,m.rubber,2.31,.616,s*.554,.088,.203,.329);
        block(taxi,lamps[3],2.327,.619,s*.552,.071,.167,.29);
        block(taxi,red,-2.305,.701,s*.549,.074,.23,.33);
        block(taxi,s===1?m.roadWhite:m.yellow,s*2.369,.366,0,.031,.123,.446);
        const print=new T.Mesh(planeGeometry,inscription([["的  士",.29,63,"sans-serif"],["TAXI",.73,55,"Arial"]]));
        print.position.set(.431,.744,s*.862);print.rotation.y=s<0?Math.PI:0;print.scale.set(.517,.244,1);taxi.add(print);
      }
      block(taxi,m.rubber,2.34,.61,0,.026,.171,.781);
      for(let j=0;j<4;j++)block(taxi,chrome,2.361,.542+j*.042,0,.028,.014,.76);
      block(taxi,m.rubber,-.17,1.504,0,.24,.046,.56);
      block(taxi,lamps[3],-.17,1.594,0,.232,.156,.535);
      const roofType=hk.canvas(256,72,(c,w,h)=>{
        c.fillStyle="#faf4db";c.fillRect(0,0,w,h);
        c.fillStyle="#b61915";c.font="bold 64px Arial";c.textAlign="center";c.fillText("T A X I",w/2,60);
      });
      const type=new T.MeshBasicMaterial({map:roofType});
      for(const s of [-1,1]){
        const label=new T.Mesh(planeGeometry,type);
        label.position.set(-.17+s*.12,1.596,0);label.rotation.y=s*Math.PI/2;label.scale.set(.523,.15,1);taxi.add(label);
      }
      hk.contact(taxi,0,.004,0,6.4,2.87,.97);
    }
    for(const [g,materials] of matrices) for(const [material,objects] of materials) for(const [geometry,transforms] of objects){
      const batch=new T.InstancedMesh(geometry,material,transforms.length);
      for(const [index,matrix] of transforms.entries()) batch.setMatrixAt(index,matrix);
      batch.computeBoundingBox();batch.computeBoundingSphere();g.add(batch);
    }
    hk.finish();
    root.userData.setPreviewView=view=>{
      taxi.visible=view!=="arrival"&&view!=="lobby";
      evening.visible=view==="night";
      hk.strength.value=evening.visible?.11:1;
      m.lamp.emissiveIntensity=evening.visible?1.48:.45;
      m.shopGlass.emissive.set(evening.visible?0x633917:0);
      m.glass.forEach((mat,i)=>mat.emissive.set(evening.visible&&i%2?0x966031:0));
      studio.visible=true;
      entranceLight.visible=["arrival","lobby","taxi","night"].includes(view);
    };
    root.userData.detailViews={
      taxi:{target:[2.3,1.67,-29.63],theta:2.49,phi:1.555,distance:11.84,fieldOfView:34,mobile:{target:[3.32,1.69,-29.63],distance:15.42,theta:2.64,fieldOfView:38}},
      lobby:{target:[.24,2.37,-20.07],theta:2.92,phi:1.609,distance:6.32,fieldOfView:42,mobile:{distance:7.18,fieldOfView:51}},
      suite:{target:[-6.49,28.44,-22.48],theta:-2.8,phi:1.521,distance:6.19,fieldOfView:36,mobile:{distance:8.65}},
      night:{target:[0,39.6,-2.7],theta:-2.69,phi:1.412,span:105,frameWidth:81,exposure:1.14,lightScale:[.27,.17,.21]},
      connaught:{target:[0,42.6,-2],theta:-2.57,phi:1.32,span:110,frameWidth:91,exposure:1.07},
      arrival:{target:[.13,2.22,-26.42],theta:-3.105,phi:1.645,distance:8.51,fieldOfView:55,exposure:1.14},
      facade:{target:[-16.9,25.9,-22.0],theta:-2.50,phi:1.44,distance:22.4,fieldOfView:47,exposure:1.05},
      chater:{target:[-5.7,21.6,20.3],theta:-.57,phi:1.19,span:56,frameWidth:67,exposure:1.08},
      roof:{target:[0,87.5,-1],theta:2.64,phi:.68,span:57,frameWidth:64,exposure:1.06}
    };
    return root;
  };
})();
