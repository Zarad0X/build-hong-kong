/* Former Kowloon–Canton Railway Clock Tower, Tsim Sha Tsui.
 * Local +x follows the two reflecting pools. The measured ground plan is
 * aligned with OSM; the elevation is interpreted from the heritage drawings
 * and photographs. The stone tower is 44 m, plus its 7 m lightning conductor.
 */
window.buildTsimShaTsuiClockTower=function buildTsimShaTsuiClockTower(detail){
  const T=window.THREE;
  const root=new T.Group();
  const finish=window.makeHKFinishes(root,detail),{far,atlas}=finish;
  const group=(name,p=root)=>{
    const g=new T.Group();g.name=name;p.add(g);return g;
  };
  const tower=group("red_brick_and_granite_clock_tower");
  const capital=group("octagonal_belfry_and_dome",tower);
  const plaza=group("clock_promenade");
  const clockLevels=group("four_roman_clock_faces",tower);
  const cube=new T.BoxGeometry(1,1,1);
  const circle=new T.PlaneGeometry(1,1);
  const smoothTube=new T.CylinderGeometry(1,1,1,20);
  const pose=new T.Object3D();
  const identity=new T.Quaternion();
  const vec=(x,y,z)=>new T.Vector3(x,y,z);
  const up=vec(0,1,0);
  const batches=new Map();
  const material=(color,options={})=>new T.MeshStandardMaterial({color,roughness:.73,...options});
  function put(p,geometry,mat,position,size,rotation=identity){
    const key=`${p.id}/${geometry.id}/${mat.id}`;
    if(!batches.has(key)) batches.set(key,{p,geometry,mat,entries:[]});
    pose.position.copy(position);pose.quaternion.copy(rotation);pose.scale.set(...size);
    pose.updateMatrix();batches.get(key).entries.push(pose.matrix.clone());
  }
  const box=(p,m,w,h,d,x,y,z)=>put(p,cube,m,vec(x,y,z),[w,h,d]);
  const round=(p,m,r,h,x,y,z)=>put(p,smoothTube,m,vec(x,y,z),[r,h,r]);
  const panel=(p,m,w,h,x,y,z)=>put(p,circle,m,vec(x,y,z),[w,h,1]);
  function line(p,m,a,b,w,d=w,rounded=false){
    const delta=b.clone().sub(a);
    const q=new T.Quaternion().setFromUnitVectors(up,delta.clone().normalize());
    put(p,rounded?smoothTube:cube,m,a.clone().lerp(b,.5),[w,delta.length(),d],q);
  }
  function mesh(p,g,m,x=0,y=0,z=0){
    const node=new T.Mesh(g,m);node.position.set(x,y,z);p.add(node);return node;
  }
  function rng(seed){
    return ()=>{
      seed=(Math.imul(1664525,seed)+1013904223)>>>0;
      return seed/4294967296;
    };
  }
  function art(w,h,paint){
    const canvas=document.createElement("canvas");canvas.width=w;canvas.height=h;
    paint(canvas.getContext("2d"),w,h);
    const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
    return map;
  }
  function tile(tex,x,y){
    const map=tex.clone();map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(x,y);
    map.needsUpdate=true;return map;
  }
  // 16 stretchers by 48 courses. Integer tile boundaries keep the bond
  // aligned from the shaded reveal onto the sunlit face.
  function brickSurface(relief){
    return art(far?512:1024,far?384:768,(ctx,w,h)=>{
      const r=rng(87),H=h/48,W=w/16;
      ctx.fillStyle=relief?"#383838":"#9e8c7c";ctx.fillRect(0,0,w,h);
      for(let y=0;y<h;y+=H){
        const row=y/H,offset=row%2*.5;
        for(let j=0;j<16;j++){
          const x=(j-offset)*W,a=137+r()*61,b=56+r()*29,c=39+r()*23;
          const col=relief?"#cdcdcd":`rgb(${a},${b+(a-145)*.32},${c+(a-150)*.22})`;
          for(const start of j===0&&offset?[x,x+w]:[x]){
            ctx.fillStyle=col;ctx.beginPath();
            ctx.roundRect(start+.025*W,y+.059*H,W*.95,H*.882,H*.096);ctx.fill();
            ctx.fillStyle=relief?"#ebebeb":"#efca9c60";
            ctx.fillRect(start+W*.054,y+.064*H,W*.87,H*.079);
            ctx.fillStyle=relief?"#838383":"#4e1f144a";
            ctx.fillRect(start+W*.042,y+H*.817,W*.908,.101*H);
          }
        }
      }
      if(!far)for(let j=0;j<71000;j++){
        ctx.fillStyle=r()>.52?"#fde3b72a":"#271f2148";
        ctx.fillRect(r()*w,r()*h,.5+r()*2.88,.4+r()*1.79);
      }
    });
  }
  const brickMap=brickSurface(false),relief=far?null:brickSurface(true);
  if(relief)relief.colorSpace=T.NoColorSpace;
  const graniteMap=art(512,512,(ctx,w,h)=>{
    const random=rng(330);
    ctx.fillStyle="#b9b7a9";ctx.fillRect(0,0,w,h);
    for(let i=0;i<23000;i++){
      ctx.fillStyle=random()>.6?"#66665c49":"#ede9d840";
      ctx.fillRect(random()*w,random()*h,.5+random()*2.2,.55+random()*2.17);
    }
    for(let i=0;i<60;i++){
      ctx.fillStyle=random()>.52?"#8c8b7533":"#d4cebc26";
      const x=random()*w,y=random()*h;
      ctx.fillRect(x,y,12+random()*55,2+random()*14);
    }
  });
  const stoneColors=[0xa3a096,0xb4b0a3,0xaaa99b,0x96968c,0xa9a49a,0xb6b0a3].map(color=>
    material(color,{map:graniteMap}));
  const moulding=material(0xbcb7a5,{map:graniteMap});
  const pale=material(0xcfccbb,{map:graniteMap});
  const groove=material(0x817f70,{map:graniteMap});
  const chalk=material(0xcbcabd,{roughness:.79});
  const clay=(x,y)=>material(0xe6e2d2,{map:tile(brickMap,x,y),...(far?{}:{bumpMap:tile(relief,x,y),bumpScale:.025})});
  const brick=clay(1.94,8.2);
  const upperBrick=clay(.558,.898);
  const brickArch=material(0xc29b81,{map:brickMap});
  const caseIron=material(0x272f33,{metalness:.34,roughness:.54});
  const handSteel=material(0x131d22,{metalness:.37,roughness:.46});
  const glass=material(0x3d5159,{roughness:.35,metalness:.13});
  const windowWood=material(0x584a3e,{roughness:.81});
  const shadow=material(0x252e30);
  const rod=material(0x424e55,{metalness:.31});
  const poolSide=material(0x515d61,{map:graniteMap});
  const walkMap=art(384,384,(ctx,w,h)=>{
    const random=rng(181);
    ctx.fillStyle="#777971";ctx.fillRect(0,0,w,h);
    for(let y=0;y<h;y+=24){
      for(let x=-24;x<w;x+=36){
        const tone=157+Math.floor(random()*25);
        ctx.fillStyle=`rgb(${tone},${tone+2},${tone-6})`;
        ctx.fillRect(x+y/24%2*18,y,35,22.8);
      }
    }
  });
  const walk=material(0xabaca1,{map:tile(walkMap,7,3.6)});
  const waterMap=art(512,256,(ctx,w,h)=>{
    const random=rng(48);
    const water=ctx.createLinearGradient(0,0,0,h);
    water.addColorStop(0,"#3d656e");water.addColorStop(.42,"#345863");water.addColorStop(1,"#507b82");
    ctx.fillStyle=water;ctx.fillRect(0,0,w,h);
    for(let i=0;i<1500;i++){
      ctx.strokeStyle=i%3?"#abd4cc34":"#1c3f5360";
      const x=random()*w,y=random()*h,l=2+random()*20;
      ctx.lineWidth=.45+random()*.45;ctx.beginPath();
      ctx.moveTo(x,y);ctx.quadraticCurveTo(x+l/2,y+.5,x+l,y);ctx.stroke();
    }
  });
  const water=material(0x9fc0c2,{map:tile(waterMap,1,4),roughness:.31,metalness:.17});
  const spray=material(0xb3d5d8,{roughness:.32,transparent:true,opacity:.51,depthWrite:false});
  const plantBed=material(0x526448);
  const trunk=material(0x716e5d,{map:graniteMap});
  const palmGreen=material(0x75915b,{side:T.DoubleSide,roughness:.84,vertexColors:true});

  const brass=material(0xae9362,{roughness:.4,metalness:.39});
  const ivory=material(0xebe7d8),lead=material(0x465357,{metalness:.26});
  const deckLight=material(0xffe3ae,{emissive:0xfcb971,emissiveIntensity:.19});
  const leafClump=finish.spray(293,41);
  const shrub=material(0x748445,{side:T.DoubleSide,vertexColors:true});
  finish.glass("clockWindow",glass,.39,41,1.034);
  finish.satin(caseIron,.52);finish.satin(handSteel,.39);finish.satin(brass,.64);
  if(!far){
    // Vertical runoff, oxide and pale mineral streaks are continuous across
    // the instanced blocks. Preserve the actual joints of the quoins.
    const patina=(mat,clay)=>{
      mat.customProgramCacheKey=()=>clay?"old-clay-2":"old-granite-2";
      mat.onBeforeCompile=s=>{
        s.uniforms.toTower={value:finish.toLocal};
        s.vertexShader="varying vec3 masonryPoint;uniform mat4 toTower;\n"+s.vertexShader.replace("#include <project_vertex>",`
          vec4 pt=vec4(transformed,1.);
          #ifdef USE_INSTANCING
            pt=instanceMatrix*pt;
          #endif
          masonryPoint=(toTower*modelMatrix*pt).xyz;
          #include <project_vertex>`);
        s.fragmentShader="varying vec3 masonryPoint;\n"+s.fragmentShader.replace("#include <opaque_fragment>",`
          float h=masonryPoint.y, x=masonryPoint.x+masonryPoint.z;
          float grains=sin(x*46.+.62*sin(h*4.2))*sin(x*17.62+h*.38);
          float weather=.5+.23*sin(.94*h+3.73*x)+.16*sin(2.83*h+5.771*x)+.11*grains;
          float trail=exp(-abs(h-30.83)*1.17)+exp(-abs(h-28.16)*2.1)+exp(-abs(h-1.33)*.82);
          float edge=smoothstep(1.39,1.91,min(abs(masonryPoint.x),abs(masonryPoint.z)));
          outgoingLight*=1.028-.36*trail*(.2+.82*weather)+.038*grains;
          ${clay?"outgoingLight*=1.-edge*.26;outgoingLight+=vec3(.024,.014,.009)*smoothstep(.51,.96,weather);":"outgoingLight*=1.33-.27*weather;"}
        #include <opaque_fragment>`);
      };
    };
    patina(brick,true);patina(upperBrick,true);
    for(const m of [...stoneColors,pale,moulding]){m.bumpMap=graniteMap;m.bumpScale=.011;patina(m,false)}
  }
  function courses(p,members){
    for(const [w,bottom,height,m] of members) box(p,m,w,height,w,0,bottom+height/2,0);
  }
  courses(tower,[
    [7.26,0,.13,groove],[7.17,.13,.77,moulding],[7.34,.90,.14,pale],
    [7.32,1.04,.115,groove],[7.28,1.155,.178,moulding]
  ]);
  box(tower,brick,6.88,29.71,6.88,0,16.175,0);
  // Stone quoins, the brick panels and the heavy cornice read as one shaft.
  for(const [y,w,h,m] of [
    [30.99,7.21,.19,groove],[31.10,7.42,.22,moulding],[31.28,7.51,.23,pale],
    [31.52,7.51,.26,moulding],[31.77,7.66,.18,groove],[31.93,7.88,.19,pale],
    [32.13,8.06,.22,moulding],[32.31,7.80,.15,groove]
  ]) box(tower,m,w,h,w,0,y,0);
  box(tower,clay(1.92,.578),6.82,2.08,6.82,0,33.46,0);
  courses(tower,[[7.07,34.49,.24,moulding],[7.33,34.73,.15,groove],[7.45,34.88,.22,pale],[7.21,35.10,.145,moulding]]);

  const faceAngles=[0,Math.PI/2,Math.PI,-Math.PI/2];
  const clockY=25.11;
  const roman=["XII","I","II","III","IIII","V","VI","VII","VIII","IX","X","XI"];
  const dialTex=art(far?512:1536,far?512:1536,(ctx,w,h)=>{
    const c=384,R=768*.471;ctx.scale(w/768,h/768);
    ctx.translate(c,c);
    ctx.beginPath();ctx.arc(0,0,R,0,Math.PI*2);ctx.clip();
    const blend=ctx.createLinearGradient(-R,-R,R,R);
    blend.addColorStop(0,"#4e6470");blend.addColorStop(.42,"#829797");blend.addColorStop(1,"#536c78");
    ctx.fillStyle=blend;ctx.fillRect(-c,-c,w,h);
    const random=rng(127);
    for(let i=0;i<3800;i++){
      ctx.fillStyle=random()>.5?"#e2e2d628":"#253b4c23";
      ctx.fillRect((random()-.5)*w,(random()-.5)*h,1+random()*2,1+random()*2);
    }
    const circle=(r,thickness,color)=>{
      ctx.beginPath();ctx.arc(0,0,r,0,Math.PI*2);ctx.strokeStyle=color;ctx.lineWidth=thickness;ctx.stroke();
    };
    circle(R-8,25,"#26383f");circle(R*.62,9,"#24363b");circle(R*.85,8,"#293c42");
    for(let n=0;n<60;n++){
      const a=n*Math.PI/30,d=R*.939;
      ctx.fillStyle=n%5===0?"#dadbca":"#b4bcae";
      ctx.beginPath();ctx.arc(Math.sin(a)*d,-Math.cos(a)*d,n%5===0?5.4:2.65,0,Math.PI*2);ctx.fill();
    }
    ctx.textAlign="center";ctx.textBaseline="middle";
    for(const [i,number] of roman.entries()){
      ctx.save();ctx.rotate(i*Math.PI/6);ctx.fillStyle="#222f35";
      ctx.font="600 79px Georgia, serif";ctx.fillText(number,0,-R*.75,R*.28);ctx.restore();
    }
    if(!far)return;
    ctx.lineWidth=8.6;ctx.lineJoin="round";ctx.strokeStyle="#e3e8de";
    for(let i=0;i<8;i++){
      ctx.save();ctx.rotate(i*Math.PI/4);ctx.beginPath();
      ctx.moveTo(0,0);ctx.lineTo(-28,-R*.38);ctx.lineTo(0,-R*.56);
      ctx.lineTo(28,-R*.38);ctx.closePath();ctx.stroke();ctx.restore();
    }
  });
  const dialMat=new T.MeshBasicMaterial({map:dialTex,toneMapped:false,transparent:true,alphaTest:.10});
  const handPairs=[];
  function ring(p,m,outer,inner,x,y,z){
    mesh(p,new T.RingGeometry(inner,outer,72),m,x,y,z);
  }
  function makeHand(parent,length,wide,z){
    const hand=group("clock_hand",parent);
    hand.userData.liveTransform=true;hand.position.z=z;
    const shape=new T.Shape();
    shape.moveTo(-wide*.49,-length*.23);shape.lineTo(-wide*.44,length*.62);
    shape.lineTo(-wide*.82,length*.76);shape.lineTo(0,length);shape.lineTo(wide*.82,length*.76);
    shape.lineTo(wide*.44,length*.62);shape.lineTo(wide*.49,-length*.23);shape.closePath();
    mesh(hand,new T.ExtrudeGeometry(shape,{depth:.019,bevelEnabled:!far,bevelSegments:2,bevelSize:.004,bevelThickness:.004}),handSteel);
    return hand;
  }
  function dial(side){
    const time=group("clock_dial",side);
    time.position.set(0,clockY,3.545);
    ring(time,groove,1.552,1.407,0,0,0);
    ring(time,pale,1.498,1.193,0,0,.042);
    ring(time,moulding,1.267,1.191,0,0,.075);
    ring(time,caseIron,1.209,1.178,0,0,.068);
    panel(time,dialMat,2.59,2.59,0,0,.066);
    if(!far){
      const porcelain=ivory.clone();porcelain.side=T.DoubleSide;
      const rim=mesh(time,new T.LatheGeometry([[1.19,.041],[1.19,.085],[1.224,.102],[1.26,.105],[1.278,.087],[1.303,.081],[1.33,.059],[1.44,.058],[1.47,.071],[1.506,.052],[1.54,.015],[1.54,-.153]].map(([r,z])=>new T.Vector2(r,z)),120),porcelain,0,0,0);
      rim.rotation.x=Math.PI/2;
      for(const [r,t,m,z] of [[1.18,.031,caseIron,.087],[1.04,.011,caseIron,.083],[.753,.014,caseIron,.085],[1.443,.014,ivory,.067]]){
        mesh(time,new T.TorusGeometry(r,t,7,120),m,0,0,z);
      }
      const polar=(r,a,z=.096)=>vec(r*Math.sin(a),r*Math.cos(a),z);
      for(let n=0;n<60;n++){
        const a=n*Math.PI/30;
        line(time,caseIron,polar(1.047,a),polar(1.166,a),n%5?.013:.023,.022);
        if(n%5===0)line(time,caseIron,polar(.78,a+Math.PI/12),polar(1.042,a+Math.PI/12),.014,.016);
      }
      for(let n=0;n<8;n++){
        const a=n*Math.PI/4;
        for(const sign of [-1,1]){
          const mid=polar(.448,a+sign*Math.PI/8);
          line(time,ivory,polar(.153,a),mid,.025,.025,true);
          line(time,ivory,mid,polar(.723,a),.024,.024,true);
        }
      }
      for(let n=0;n<16;n++){
        const a=n*Math.PI/8;
        line(time,groove,polar(1.314,a,.062),polar(1.467,a,.062),.006,.006);
      }
    }
    const minute=makeHand(time,1.06,.10,.122);
    const hour=makeHand(time,.82,.146,.154);
    const hub=mesh(time,new T.CircleGeometry(.117,24),handSteel,0,0,.189);
    if(!far){
      mesh(time,new T.TorusGeometry(.085,.016,9,42),lead,0,0,.199);
      mesh(time,new T.CircleGeometry(.036,18),brass,0,0,.201);
    }
    hub.name="clock_hand_pivot";
    handPairs.push([minute,hour]);
  }

  const stoneRandom=rng(772);
  for(const [index,angle] of faceAngles.entries()){
    const side=group("granite_quoin_elevation",tower);
    side.rotation.y=angle;
    for(let course=0;course<47;course++){
      const y=1.355+course*.628;
      for(const direction of [-1,1]){
        const half=1.63+course*.0012+(direction>0?.008:0);
        const x=direction*(3.52-half/2);
        const color=stoneColors[Math.floor(stoneRandom()*stoneColors.length)];
        box(side,color,half-.015,.604,.26,x,y+.299,3.482);
        if(!far){
          box(side,groove,half-.013,.022,.036,x,y+.605,3.58);
          box(side,pale,half-.042,.015,.021,x,y+.571,3.609);
          box(side,groove,.021,.59,.077,direction*(3.518-half),y+.301,3.55);
        }
        if(course<12&&course%3!==0){
          const m=course%2===0?.20:-.21;
          box(side,groove,.017,.577,.012,x+direction*m,y+.296,3.618);
        }
      }
    }
    for(const direction of [-1,1]){
      box(side,moulding,1.88,1.90,.29,direction*2.55,33.50,3.416);
      box(side,pale,2.04,.145,.42,direction*2.52,34.39,3.431);
    }
    for(let i=0;i<13;i++) box(side,pale,.136,.128,.13,-3.43+i*.573,31.613,3.80);
    if(index===1||index===0){
      const upperY=29.23;
      box(side,groove,3.12,1.94,.079,0,upperY,3.515);
      for(const x of [-1.03,0,1.03]){
        box(side,windowWood,.83,1.63,.1,x,upperY,3.566);
        box(side,glass,.702,1.37,.085,x,upperY,3.622);
        box(side,windowWood,.037,1.35,.045,x,upperY,3.676);
        for(const y of [upperY-.43,upperY,upperY+.43]) box(side,windowWood,.71,.04,.036,x,y,3.677);
      }
      box(side,pale,3.33,.15,.24,0,upperY-.966,3.583);
      box(side,pale,3.23,.165,.22,0,upperY+.963,3.577);
      for(const x of [-1.51,-.51,.51,1.51])
        box(side,moulding,.15,1.92,.18,x,upperY,3.584);
    } else {
      for(const y of [7.45,14.75,21.5,28.51]){
        box(side,groove,1.15,1.51,.117,0,y,3.531);
        box(side,windowWood,.92,1.21,.086,0,y,3.61);
        box(side,glass,.763,1.106,.034,0,y,3.667);
        box(side,windowWood,.034,1.113,.067,0,y,3.697);
        box(side,windowWood,.784,.047,.057,0,y,3.696);
        box(side,pale,1.32,.128,.28,0,y-.748,3.592);
        box(side,moulding,1.24,.137,.215,0,y+.735,3.56);
      }
    }
    if(index===3){
      box(side,shadow,1.61,2.97,.15,0,1.69,3.487);
      box(side,windowWood,1.43,2.77,.13,0,1.681,3.58);
      for(let q=0;q<8;q++) box(side,groove,.018,2.57,.026,-.60+q*.17,1.70,3.66);
      for(const x of [-.88,.88]){
        box(side,moulding,.31,3.17,.42,x,1.63,3.525);
        box(side,pale,.39,.17,.49,x,3.11,3.57);
      }
      box(side,moulding,2.27,.18,.49,0,3.33,3.57);
      const triangle=new T.Shape();
      triangle.moveTo(-1.23,0);triangle.lineTo(1.23,0);triangle.lineTo(0,.52);triangle.closePath();
      mesh(side,new T.ExtrudeGeometry(triangle,{depth:.22,bevelEnabled:false}),pale,0,3.42,3.63);
      box(side,caseIron,.37,.27,.063,1.20,2.19,3.72);
      if(!far){
        finish.lettering(side,"鐘 樓",.326,.168,1.20,2.19,3.756,0,"#edd398");
        for(const s of [-1,1]){
          box(side,windowWood,.611,2.454,.074,s*.341,1.641,3.689);
          for(const y of [.97,2.124]){
            box(side,shadow,.48,.932,.041,s*.347,y,3.734);
            box(side,windowWood,.421,.861,.041,s*.347,y,3.761);
            for(let j=-1;j<=1;j++)box(side,caseIron,.009,.838,.013,s*.347+j*.104,y,3.787);
          }
          box(side,brass,.041,.324,.058,s*.091,1.606,3.846);
          for(let j=0;j<6;j++){
            box(side,moulding,.377,.444,.445,s*.91,.56+j*.447,3.555);
            box(side,groove,.375,.009,.472,s*.91,.78+j*.447,3.556);
          }
          line(side,pale,vec(s*1.302,3.417,3.832),vec(0,3.992,3.832),.084,.176);
        }
        for(let j=0;j<3;j++)box(side,stoneColors[j],2.562-.18*j,.121,.872-.202*j,0,.061+j*.121,3.891-j*.061);
      }
    }
    const dialSide=group("clock_face_elevation",clockLevels);
    dialSide.rotation.y=angle;
    dial(dialSide);
  }

  const octagon=new T.CylinderGeometry(1,1,1,8);
  const octave=new T.Quaternion().setFromAxisAngle(up,Math.PI/8);
  const oct=(m,r,y,h)=>put(capital,octagon,m,vec(0,y,0),[r,h,r],octave);
  const drum=clay(4.43,.391);
  oct(drum,2.90,35.90,1.37);
  oct(moulding,2.98,36.53,.19);
  oct(pale,3.045,36.67,.13);
  const faceRadius=2.36;
  const halfFacet=faceRadius*Math.tan(Math.PI/8);
  const belfryColumn=new T.LatheGeometry([
    [.28,0],[.28,.10],[.20,.13],[.20,.24],[.25,.29],[.25,.37],
    [.189,.43],[.179,1.38],[.163,2.52],[.161,2.80],[.202,2.89],
    [.202,2.96],[.243,3.02],[.243,3.13],[.27,3.16]
  ].map(([r,y])=>new T.Vector2(r,y)),28);
  const balusterRadius=.69;
  for(let side=0;side<8;side++){
    const angle=side*Math.PI/4;
    const facet=group("belfry_brick_facet",capital);
    facet.rotation.y=angle;
    facet.position.set(faceRadius*Math.sin(angle),0,faceRadius*Math.cos(angle));
    const columnAngle=angle+Math.PI/8;
    mesh(capital,belfryColumn,pale,2.76*Math.sin(columnAngle),36.67,2.76*Math.cos(columnAngle));
    if(side%2===0){
      const outline=new T.Shape();
      outline.moveTo(-halfFacet,36.66);outline.lineTo(halfFacet,36.66);
      outline.lineTo(halfFacet,39.88);outline.lineTo(-halfFacet,39.88);outline.closePath();
      const arch=new T.Path();
      const spring=38.50,archRadius=.50,bottom=37.00;
      arch.moveTo(-archRadius,bottom);arch.lineTo(-archRadius,spring);
      arch.absarc(0,spring,archRadius,Math.PI,0,true);arch.lineTo(archRadius,bottom);arch.closePath();
      outline.holes.push(arch);
      const g=new T.ShapeGeometry(outline);
      const uv=g.attributes.uv,pos=g.attributes.position;
      for(let i=0;i<uv.count;i++) uv.setXY(i,(pos.getX(i)+halfFacet)/(2*halfFacet),(pos.getY(i)-36.66)/3.22);
      mesh(facet,g,upperBrick);
      if(!far){
        for(const s of [-1,1]){
          box(facet,brickArch,.107,1.55,.193,s*.549,37.746,-.027);
          box(facet,windowWood,.062,1.493,.108,s*.451,37.739,-.061);
        }
        for(let i=0;i<9;i++){
          const a=Math.PI*i/8;
          line(facet,caseIron,vec(0,38.5,-.094),vec(.47*Math.cos(a),38.5+.47*Math.sin(a),-.094),.022,.021,true);
        }
        for(let i=0;i<15;i++)box(facet,lead,.851,.012,.096,0,37.154+i*.087,-.098);
        for(let i=0;i<=12;i++){
          const a=i*Math.PI/12;
          const x=-Math.cos(a)*.685,z=.046+Math.sin(a)*.684;
          for(const y of [36.925,37.312])round(facet,caseIron,.035,.054,x,y,z);
        }
      }
      box(facet,shadow,1.07,2.25,.092,0,38.02,-.20);
      for(let i=0;i<15;i++) box(facet,windowWood,.85,.033,.11,0,37.14+i*.087,-.130);
      for(let i=0;i<11;i++){
        const a=i/11*Math.PI,b=(i+1)/11*Math.PI-.023;
        const block=new T.Shape();
        block.moveTo(Math.cos(a)*.52,Math.sin(a)*.52);
        block.lineTo(Math.cos(a)*.66,Math.sin(a)*.66);
        block.lineTo(Math.cos(b)*.66,Math.sin(b)*.66);
        block.lineTo(Math.cos(b)*.52,Math.sin(b)*.52);block.closePath();
        mesh(facet,new T.ExtrudeGeometry(block,{depth:.048,bevelEnabled:false}),brickArch,0,spring,.014);
      }
      const deckPart=mesh(facet,new T.CylinderGeometry(.80,.81,.16,27,1,false,0,Math.PI),moulding,0,36.74,.065);
      deckPart.rotation.y=-Math.PI/2;
      for(let i=0;i<=12;i++){
        const a=i/12*Math.PI;
        const x=-Math.cos(a)*balusterRadius,z=.044+Math.sin(a)*balusterRadius;
        const span=.090*Math.sin(a);
        line(facet,caseIron,vec(x,36.82,z),vec(x+Math.cos(a)*span,37.37,z-span),.021,.021,true);
        if(i===12) continue;
        const b=(i+1)/12*Math.PI;
        for(const y of [36.857,37.385])
          line(facet,caseIron,vec(x,y,z),vec(-Math.cos(b)*balusterRadius,y,.044+Math.sin(b)*balusterRadius),.027,.027,true);
      }
      box(facet,chalk,1.14,.43,.06,0,36.16,.268);
      box(facet,chalk,.84,.43,.06,0,35.96,.269);
    }else{
      box(facet,upperBrick,halfFacet*2+.01,3.26,.14,0,38.24,-.080);
    }
    for(const y of [35.10,39.73]){
      const scroll=new T.Shape();
      scroll.moveTo(-.42,0);scroll.lineTo(.59,0);scroll.lineTo(.59,.17);
      scroll.bezierCurveTo(.19,.18,.14,.40,.08,.77);
      scroll.lineTo(-.32,.77);
      scroll.bezierCurveTo(-.29,.53,-.28,.26,-.42,0);scroll.closePath();
      if(side%2===1) mesh(facet,new T.ExtrudeGeometry(scroll,{depth:.29,bevelEnabled:false}),pale,0,y,.11);
    }
  }
  for(const [r,y,h,m] of [
    [3.00,39.72,.19,moulding],[3.10,39.88,.16,groove],[3.23,40.00,.19,pale],
    [3.06,40.17,.16,moulding],[2.43,40.85,1.28,drum],
    [2.37,41.46,.15,groove],[2.40,41.57,.16,pale],[2.28,41.71,.17,moulding]
  ]) oct(m,r,y,h);
  for(let n=0;n<8;n++){
    const a=n*Math.PI/4;
    const window=group("small_drum_vent",capital);
    window.rotation.y=a;
    window.position.set(2.212*Math.sin(a),40.88,2.212*Math.cos(a));
    if(n%2===0){
      box(window,groove,.39,.50,.055,0,0,.012);
      box(window,windowWood,.27,.365,.060,0,0,.049);
      const diagonal=new T.Quaternion().setFromAxisAngle(vec(0,0,1),Math.PI/4);
      put(window,cube,glass,vec(0,0,.092),[.19,.19,.031],diagonal);
    }
  }
  const dome=new T.LatheGeometry([
    [2.205,41.76],[2.195,41.96],[2.171,42.19],[2.100,42.52],
    [1.96,42.86],[1.71,43.18],[1.40,43.44],[1.06,43.65],
    [.66,43.83],[.29,43.96],[.10,44.0],[0,44.0]
  ].map(([r,y])=>new T.Vector2(r,y)),56);
  mesh(capital,dome,chalk);
  round(capital,rod,.127,.60,0,44.31,0);
  const staff=group("seven_metre_lightning_conductor",capital);
  const corners=[[-.20,-.20],[.20,-.20],[.20,.20],[-.20,.20]];
  for(let i=0;i<4;i++){
    const [x,z]=corners[i],[nx,nz]=corners[(i+1)%4];
    line(staff,rod,vec(x,44.29,z),vec(x*.63,49.64,z*.63),.031,.031);
    for(let j=0;j<9;j++){
      const bottom=44.36+j*.59;
      const t=j/9,bot=.99-.36*t,top=bot-.04;
      line(staff,rod,vec(x*bot,bottom,z*bot),vec(nx*bot,bottom,nz*bot),.021,.021);
      line(staff,rod,vec(x*bot,bottom,z*bot),vec(nx*top,bottom+.59,nz*top),.015,.015);
    }
  }
  const cap=mesh(staff,new T.ConeGeometry(.26,.48,4),rod,0,49.86,0);
  cap.rotation.y=Math.PI/4;
  round(staff,rod,.028,.902,0,50.549,0);
  box(staff,rod,.164,.019,.026,0,50.94,0);
  for(let i=0;i<28;i++){
    const a=i/28*Math.PI*2,b=(i+1)/28*Math.PI*2;
    const p=y=>vec(Math.cos(a)*.67,y,Math.sin(a)*.67);
    if(i%4===0) line(staff,rod,p(43.83),p(44.52),.018,.018,true);
    for(const y of [44.29,44.52])
      line(staff,rod,p(y),vec(Math.cos(b)*.67,y,Math.sin(b)*.67),.017,.017,true);
  }

  if(!far){
    water.userData.dusk={value:false};
    const view=root.userData.facade?.view;
    // Reflect a simplified analytic elevation in the actual pool plane. The
    // reflected point depends on the eye and is clipped at the tower corners.
    water.customProgramCacheKey=()=>"clock-pool-2";
    water.onBeforeCompile=s=>{
      Object.assign(s.uniforms,{worldToTower:{value:finish.toLocal},mapEye:{value:view?.eye??vec(0,0,0)},onMap:{value:atlas},dusk:{value:false}});
      s.uniforms.dusk=water.userData.dusk;
      s.vertexShader="varying vec3 waterP;uniform mat4 worldToTower;\n"+s.vertexShader.replace("#include <project_vertex>",`
        vec4 waterV=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          waterV=instanceMatrix*waterV;
        #endif
        waterP=(worldToTower*modelMatrix*waterV).xyz;
        #include <project_vertex>`);
      s.fragmentShader="varying vec3 waterP;uniform mat4 worldToTower;uniform vec3 mapEye;uniform bool onMap,dusk;\n"+s.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 eye=(worldToTower*vec4(onMap?mapEye:cameraPosition,1.)).xyz;
        vec3 ray=normalize(waterP-eye);
        float wave=.017*sin(32.*waterP.x+sin(waterP.z*17.))+.009*cos(21.*waterP.z+waterP.x*14.);
        ray.y=-ray.y+wave;ray.z+=wave*.56;
        vec3 hit=waterP+ray*((3.52-waterP.x)/min(-.0001,ray.x));
        vec3 tint=dusk?vec3(.09,.16,.22):vec3(.39,.588,.726);
        if(ray.x<0. && hit.y>0. && hit.y<44. && abs(hit.z)<(hit.y<35.?3.53:2.44)){
          tint=abs(hit.z)<1.92?vec3(.428,.143,.069):vec3(.52,.49,.41);
          if(abs(length(hit.zy-vec2(0.,25.11))-1.19)<.26||hit.y>41.)tint=vec3(.79,.78,.66);
        }
        float scatter=.09*sin(14.*waterP.x+wave*52.)+.048*sin(24.*waterP.z);
        outgoingLight=mix(outgoingLight,tint*(.73+scatter),.58*pow(1.-abs(ray.y),2.));
        #include <opaque_fragment>`);
    };
  }
  box(plaza,walk,88.2,.20,23.2,35.85,-.106,0);
  for(const [from,to] of [[9.86,37.77],[45.0,73.21]]){
    const l=to-from,x=(from+to)/2;
    box(plaza,poolSide,l+.40,.37,7.32,x,.187,.018);
    box(plaza,water,l-.45,.074,6.592,x,.376,.018);
    for(const offset of [-3.516,3.516]){
      box(plaza,poolSide,l+.42,.12,.35,x,.492,offset);
      box(plaza,moulding,l+.43,.046,.39,x,.57,offset);
    }
    for(const xx of [from,to]) box(plaza,poolSide,.31,.22,7.15,xx,.48,.018);
    for(let i=1;i<6;i++){
      const xx=from+l*i/6;
      round(plaza,groove,.079,.051,xx,.424,0);
      if(!far){
        const rngJet=rng(690+i),h=.73+.197*(i%3);
        const drop=new T.SphereGeometry(1,6,4);
        for(let k=0;k<25;k++){
          const a=rngJet()*Math.PI*2,r=.085+rngJet()*.523,rise=h*(.45+.61*rngJet());
          const at=t=>vec(xx+r*Math.cos(a)*t,.424+4*rise*t*(1-t),r*Math.sin(a)*t);
          for(let j=0;j<9;j++){
            const t=j/9;
            const pos=at(t+j*.0002);
            if(j<4)line(plaza,spray,pos,at(t+.116),.011,.012);
            else put(plaza,drop,spray,pos,[.018,.036,.018]);
          }
        }
        for(let j=0;j<5;j++){
          const a=.174+j*.163;
          const band=mesh(plaza,new T.RingGeometry(a,a+.019,44),spray,xx,.419,0);
          band.rotation.x=-Math.PI/2;
        }
        continue;
      }
      const jet=new T.ConeGeometry(.168+.032*(i%2),.78+.17*(i%3),8,1,true);
      mesh(plaza,jet,spray,xx,.82+.08*(i%3),0);
    }
  }

  const leaves={positions:[],colors:[],indices:[]};
  const frondRandom=rng(819);
  const fronds=far?12:21;
  for(let frond=0;frond<fronds;frond++){
    const a=frond*2.39996+.14*frondRandom();
    const ux=Math.cos(a),uz=Math.sin(a),span=1.68+frondRandom()*1.18;
    const lift=far?0:1.3-2.1*(frond/fronds);
    const centre=t=>vec(ux*t*span,.16+t*(1.49+lift)-t*t*2,uz*t*span);
    if(!far){
      for(let j=0;j<15;j++){
        const a=centre(j/15),b=centre((j+1)/15),w=vec(-uz,0,ux).multiplyScalar(.036-.0016*j);
        const idx=leaves.positions.length/3;
        for(const p of [a.clone().sub(w),a.clone().add(w),b.clone().add(w),b.clone().sub(w)]){
          leaves.positions.push(p.x,p.y,p.z);leaves.colors.push(1.07,.95,.44);
        }
        leaves.indices.push(idx,idx+1,idx+2,idx,idx+2,idx+3);
      }
    }
    for(let i=2;i<=14;i++){
      const t=i/15,p=centre(t);
      const length=.74*Math.sin(t*Math.PI)*(.82+frondRandom()*.37);
      for(const sign of [-1,1]){
        const direction=vec(-uz*sign,0,ux*sign).add(vec(ux*.45,-.19,uz*.45)).normalize();
        const base=p.clone();
        const chord=vec(ux,.12,uz).multiplyScalar(.09);
        const tip=p.clone().addScaledVector(direction,length);
        if(!far)tip.y-=length*(.21+.34*t);
        const start=leaves.positions.length/3;
        for(const point of [base.clone().sub(chord),base.clone().add(chord),tip]){
          leaves.positions.push(point.x,point.y,point.z);
          const shade=.60+frondRandom()*.33;
          leaves.colors.push(shade*.90,shade,shade*.64);
        }
        leaves.indices.push(start,start+1,start+2);
      }
    }
  }
  const frondGeometry=new T.BufferGeometry();
  frondGeometry.setAttribute("position",new T.Float32BufferAttribute(leaves.positions,3));
  frondGeometry.setAttribute("color",new T.Float32BufferAttribute(leaves.colors,3));
  frondGeometry.setIndex(leaves.indices);frondGeometry.computeVertexNormals();
  const palmRandom=rng(937);
  for(const side of [-1,1]){
    for(let i=0;i<15;i++){
      const x=8.7+i*4.63,z=side*(5.82+.11*palmRandom());
      const h=6.68+palmRandom()*2.44;
      const bend=.19+(palmRandom()-.5)*.40;
      const at=t=>vec(x+bend*t*t,.10+h*t,z+side*.35*t*t);
      box(plaza,poolSide,1.69,.087,1.74,x,.047,z);
      box(plaza,plantBed,1.43,.093,1.50,x,.061,z);
      for(let s=0;s<7;s++) line(plaza,trunk,at(s/7),at((s+1)/7),.147-s*.006,.147-s*.006,true);
      const q=new T.Quaternion().setFromAxisAngle(up,palmRandom()*Math.PI*2);
      const size=.82+palmRandom()*.30;
      put(plaza,frondGeometry,palmGreen,at(1),[size,size,size],q);
      if(!far){
        finish.contact(plaza,x,.009,z,4.86,4.75,.62);
        for(let j=0;j<27;j++){
          const p=at((j+.5)/28);
          round(plaza,groove,.151-.00145*j,.031,p.x,p.y,p.z);
        }
        for(let k=0;k<6;k++)put(plaza,leafClump,shrub,vec(x+.471*Math.sin(k*1.047),.187,z+.477*Math.cos(k*1.047)),[.436,.409,.429]);
        if(i%3===1){
          const px=x+2.27,pz=z+side*1.25;
          round(plaza,caseIron,.074,3.111,px,1.568,pz);
          round(plaza,lead,.151,.551,px,.284,pz);
          round(plaza,deckLight,.178,.261,px,3.238,pz);
          round(plaza,caseIron,.268,.075,px,3.384,pz);
        }
      }
    }
  }
  if(!far){
    for(const side of [-1,1]){
      for(let x=10;x<74;x+=1.04){
        if(x>38&&x<45)continue;
        box(plaza,groove,.025,.015,.411,x,.598,side*3.516);
      }
      for(let i=0;i<5;i++){
        const xx=14.9+11.09*i,zz=side*8.39;
        for(const dx of [-.67,.67])box(plaza,caseIron,.073,.399,.51,xx+dx,.215,zz);
        for(let j=-3;j<=3;j++)box(plaza,windowWood,1.994,.056,.063,xx,.454,zz+.08*j);
        for(let j=0;j<4;j++)box(plaza,windowWood,1.994,.07,.04,xx,.61+.084*j,zz+side*.28);
        for(const dx of [-.67,.67])box(plaza,caseIron,.04,.49,.036,xx+dx,.661,zz+.293*side);
      }
    }
    for(const x of [-4.51,4.51])for(const z of [-4.51,4.51]){
      finish.contact(plaza,x*.75,.006,z*.75,5.22,5.22,.73);
      box(plaza,lead,.49,.147,.353,x,.074,z);box(plaza,deckLight,.449,.07,.297,x,.152,z);
    }
  }
  for(const {p,geometry,mat,entries} of batches.values()){
    const result=new T.InstancedMesh(geometry,mat,entries.length);
    entries.forEach((matrix,i)=>result.setMatrixAt(i,matrix));
    result.computeBoundingBox();p.add(result);
  }

  const hongKongTime=new Intl.DateTimeFormat("en-GB",{
    timeZone:"Asia/Hong_Kong",hourCycle:"h23",hour:"numeric",minute:"numeric"
  });
  let stamp;
  root.userData.tick=(now=Date.now())=>{
    const m=Math.floor(now/60000);
    if(stamp===m)return;
    stamp=m;
    const time=hongKongTime.formatToParts(new Date(now));
    const hour=Number(time.find(part=>part.type==="hour").value);
    const minute=Number(time.find(part=>part.type==="minute").value);
    for(const [minuteHand,hourHand] of handPairs){
      minuteHand.rotation.z=-minute*Math.PI/30;
      hourHand.rotation.z=-(hour%12+minute/60)*Math.PI/6;
    }
  };
  root.userData.tick();finish.finish();
  if(!far&&!atlas){
    // The Cultural Centre and Star Ferry previews embed the tower off-origin.
    const shaft=tower.children.find(o=>o.isMesh);
    shaft.onBeforeRender=()=>finish.toLocal.copy(root.matrixWorld).invert();
  }
  if(!far&&!atlas){
    const lights=[];
    for(const x of [-4.48,4.48])for(const z of [-4.48,4.48]){
      const lamp=new T.PointLight(0xffb470,0,28,1.36);
      lamp.position.set(x,2.74,z);root.add(lamp);lights.push(lamp);
    }
    root.userData.setPreviewView=view=>{
      root.userData.tick();
      const night=view==="night";
      if(water.userData.dusk)water.userData.dusk.value=night;
      dialMat.color.setHex(night?0xffdeb2:0xffffff);
      for(const lamp of lights)lamp.intensity=night?8.4:0;
      for(const [m,c,k] of [[brick,0xff6333,.126],[upperBrick,0xff6424,.33],[drum,0xff682d,.33],[deckLight,0xffbf57,3],[spray,0x6eabc9,.44],[pale,0xffedc7,.28],[moulding,0xffdcab,.23],[chalk,0xffe7bf,.42],[glass,0xffb655,.66],...stoneColors.map(m=>[m,0xffc783,.22])]){
        m.emissive.setHex(c);m.emissiveIntensity=night?k:m===deckLight?.19:0;
      }
      finish.strength.value=night?.27:1;
    };
  }
  root.userData.detailViews={
    dial:{target:[3.655,25.13,0],theta:1.81,phi:1.614,distance:5.09,fieldOfView:43,mobile:{distance:6.33}},
    belfry:{target:[0,39.47,0],theta:.434,phi:1.348,distance:14.73,fieldOfView:44,mobile:{distance:16.5}},
    door:{target:[-3.54,2.49,0],theta:-1.192,phi:1.698,distance:7.17,fieldOfView:42,mobile:{distance:9.43}},
    stone:{target:[2.89,29.7,1.36],theta:.945,phi:1.932,distance:8.44,fieldOfView:46,mobile:{distance:10.6}},
    fountain:{target:[32.4,1.395,0],theta:1.869,phi:1.503,distance:6.912,fieldOfView:45},
    night:{target:[5,20.9,0],theta:1.572,phi:1.839,distance:69,fieldOfView:46,lightScale:[.14,.13,.21],exposure:1.08},
    tower:{target:[8,26,0],theta:1.04,phi:1.39,span:59,frameWidth:65},
    clock:{target:[0,35.7,0],theta:1.188,phi:1.47,span:34.5,frameWidth:29},
    pools:{target:[17,21.3,0],theta:1.59,phi:1.853,distance:69,fieldOfView:48}
  };
  return root;
};
