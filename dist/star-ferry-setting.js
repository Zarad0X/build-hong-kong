// Only the nearby taxi/bus forecourt, quay and clock tower accompany the studio pier.
window.buildStarFerrySetting=k=>{
  const {T,root,spec,group,local,sea,ground,lights,m,M,v,up,pi,box,beam,cylinder,inst,surface,prism,polygon,mesh,sign,
    random,smooth,mix,clamp,tube,solid,sphere,lamp}=k;
  const y=spec.base,rand=random(9003);
  const shore=group("star_ferry_landward_streets",ground),busStop=group("star_ferry_bus_terminus",ground);
  const land=[[-107,-92],[-87,-100],[-49,-104],[-13,-113],[55,-113],[102,-106],[135,-99],[148,-77],
    [151,-40],[150,26],[137,24],[119,13],[104,4],[87,-11.3],[75,-15.1],[68,-12.2],[67,-2.9],[58,-.39],
    [41,-.23],[29,-.75],[4,-6.42],[-20,-10.1],[-37.7,-15.8],[-41.2,-33.9],[-61.65,-55.9],[-81.9,-75.2]];
  const seawall=[[-84.3,-76.9],[-62.0,-56.1],[-41.2,-33.9],[-37.7,-15.8],[-20,-10.1],[4,-6.42],
    [29,-.75],[41,-.23],[58,-.39],[67,-2.9],[68,-12.2],[75,-15.1],[87,-11.3],[104,4],[119,13],[137,24]];
  const outside=M("#aaa89e",.92,{map:m.slab.map,vertexColors:true});
  function apronGeometry(poly){
    const contour=poly.map(([x,z])=>new T.Vector2(x,z));
    const pts=[],colors=[],uvs=[];
    const c=new T.Color("#d9d2c2"),last=new T.Color("#819390");
    function triangle(a,b,c0,level=0){
      if(level<4){
        const A=a.clone().lerp(b,.5),B=b.clone().lerp(c0,.5),C=a.clone().lerp(c0,.5);
        triangle(a,A,C,level+1);triangle(A,b,B,level+1);triangle(C,B,c0,level+1);triangle(A,B,C,level+1);return;
      }
      const tri=(b.x-a.x)*(c0.y-a.y)-(b.y-a.y)*(c0.x-a.x)>0?[a,c0,b]:[a,b,c0];
      for(const p of tri){
        const t=Math.min(smooth(p.y,-112,-91),smooth(p.x,-106,-88),1-smooth(p.x,130,150));
        pts.push(p.x,y-.037,p.y);const tint=last.clone().lerp(c,t);colors.push(tint.r,tint.g,tint.b);
        uvs.push(p.x*.30,p.y*.30);
      }
    }
    for(const i of T.ShapeUtils.triangulateShape(contour,[]))triangle(...i.map(j=>contour[j]));
    const g=new T.BufferGeometry();
    for(const [key,array,size] of [["position",pts,3],["color",colors,3],["uv",uvs,2]])
      g.setAttribute(key,new T.Float32BufferAttribute(array,size));
    g.computeVertexNormals();mesh(shore,outside,g,false);
  }
  if(!k.connected){
    apronGeometry(land);
    for(let i=1;i<seawall.length;i++){
      const a=seawall[i-1],b=seawall[i],dx=b[0]-a[0],dz=b[1]-a[1];
      if(a[0]> -36&&b[0]<66.5)continue;
      const n=v(-dz,0,dx).normalize(),rot=-Math.atan2(dz,dx);
      const steps=Math.ceil(Math.hypot(dx,dz)/.92);
      for(let j=0;j<steps;j++){
        const t=(j+.5)/steps,x=mix(a[0],b[0],t),z=mix(a[1],b[1],t),W=Math.hypot(dx,dz)/steps;
        box(shore,m.edge,x,(y-.96)*.5,z,W-.017,y+.96,.55,rot);
        box(shore,m.pierWhite,x,y+.06,z,W+.01,.145,.59,rot);
        if(x< -44||x>70){
          beam(shore,m.steel,v(x,y+.094,z),v(x,y+1.118,z),.026,.027,tube);
          for(const Y of [y+.48,y+1.12]){
            beam(shore,m.steel,v(x-dx/steps*.50,Y,z-dz/steps*.50),
              v(x+dx/steps*.5,Y,z+dz/steps*.5),.028,.028,tube);
          }
        }
        if(j%3===1)box(shore,m.fender,x+n.x*.19,.11,z+n.z*.19,W-.11,.25,.11,rot);
      }
    }
    const promenade=[[65.52,-24.03],[87.61,-46.46],[144,-44.97],[150,-11.81],[147.48,20.0],[120.47,11.44],
      [102.14,-2.54],[88.08,-13.05],[76.51,-15.28],[65.52,-11.81]];
    polygon(shore,m.plaza,promenade,y+.028,1.1);
    for(const [x,z,a] of [[72.4,-27,.14],[82.0,-27,.14],[92.5,-29,.21],[109.2,-18,.16],[121.3,-13,.26],[139,-8,.44]]){
      box(shore,m.slab,x,y+.186,z,3.6,.31,.71,a);
      box(shore,m.deckWood,x,y+.396,z,3.44,.114,.62,a);
    }

  }
  const busBase=[[14,-93],[36.5,-94],[52.0,-80],[57.9,-46],[62.9,-29],[57.7,-17],[48.3,-13.89],[21.74,-16.7],
    [-14.0,-22.92],[-16.08,-38.61],[-5.0,-68.66]];
  polygon(busStop,m.road,busBase,y+.013,.8);
  const islands=[
    [-7.1,-49.58,5.1,25.2,-.174],[2.50,-54.6,3.50,37.2,-.092],[11.9,-55.83,3.41,42.4,-.061],
    [21.23,-57.8,3.34,51.2,-.018],[29.95,-59.0,3.01,55.7,.005]
  ];
  for(const [i,[x,z,w,d,angle]] of islands.entries()){
    const p=local("star_ferry_bus_loading_island",busStop,x,y,z,angle);
    box(p,m.plaza,0,.123,0,w,.242,d);
    for(const s of [-1,1]){
      box(p,m.slab,s*w*.487,.144,0,.157,.25,d+.13);
      box(p,m.yellow,s*(w*.50+.089),.031,0,.07,.015,d-.14);
      box(p,m.line,s*(w*.50+1.38),.034,-(d*.12),.08,.015,d*.54);
    }
    const pole=local("",p,-.02,.24,d*.5-.99,.04);
    cylinder(pole,m.iron,0,1.30,0,.080,2.62);
    box(pole,m.iron,0,2.21,-.032,.545,.74,.105);
    sign(pole,String([8,2,1,1,1][i]),0,2.24,.026,.47,.61,{ink:"#f8e8d8",bg:"#a75343"});
    for(const i of [-1,1]){
      box(p,m.iron,i*.51,1.39,-1.0,.082,2.78,.11);
      box(p,m.iron,i*.51,1.39,4.0,.082,2.78,.11);
    }
    box(p,m.awning,0,2.85,1.52,w+.07,.116,6.31);
    box(p,m.iron,0,2.785,1.52,w+.15,.073,6.53);
    for(const s of [-1,1]){
      const X=s*(w/2-.22);
      for(let t=-d/2+.6;t<d/2-2;t+=2) cylinder(p,m.steel,X,.79,t,.034,1.1);
      for(const h of [.65,1.31])box(p,m.steel,X,h,-.94,.055,.057,d-3.17);
      box(p,m.coldLamp,s*.84,2.72,1.45,.095,.061,4.88);
      for(let t=-1;t<=4.1;t+=1.25)box(p,m.zinc,0,2.934,t,w+.06,.039,.064);
    }
    box(p,m.iron,-.29,1.56,4.39,1.35,1.66,.14);
    sign(p,["尖沙咀碼頭","STAR FERRY"],-.29,2.14,4.47,1.28,.36,{bg:"#9e4940"});
    for(let j=0;j<11;j++)box(p,j%3?m.pale:m.glassCool,-.28,1.86-j*.094,4.47,1.16,.079,.021);
    box(p,m.deckWood,0,.521,1.82,w*.80,.128,1.03);
  }

  function bus(x,z,rot,kind){
    const p=local("star_ferry_bus_terminus_vehicle",busStop,x,y+.05,z,rot);
    k.hk.contact(p,0,.05,0,4.89,16.36,.92);
    const mantles=["#bdb092","#a16054","#c2bb9f","#a68774","#92a297"].map(a=>M(a,.59,{metalness:.19}));
    const paint=mantles[kind%mantles.length],white=m.pierWhite,L=11.68,w=2.52;
    box(p,m.iron,0,.73,0,w-.145,1.12,L-.43);
    box(p,paint,0,1.93,0,w,2.14,L);
    box(p,paint,0,3.57,0,w,1.60,L-.17);
    box(p,m.pale,0,4.394,0,w-.122,.143,L-.39);
    for(const s of [-1,1]){
      for(const [Y,h] of [[2.27,1.16],[3.64,1.07]]){
        box(p,m.glassDark,s*w*.502,Y,-.22,.039,h,L-.82);
        for(let j=0;j<9;j++){
          const z=(j-4)*1.185;
          box(p,paint,s*w*.508,Y,z,.054,h+.073,.114);
        }
      }
      for(const z of [-3.5,3.72]){
        beam(p,m.blackRubber,v(s*1.118,.52,z),v(s*1.293,.52,z),.535,.535,solid);
        beam(p,m.zinc,v(s*1.275,.52,z),v(s*1.301,.52,z),.26,.26,solid);
      }
      box(p,m.dark,s*1.392,2.88,5.11,.267,.322,.141);
    }
    box(p,m.glassDark,0,3.63,L*.5-.042,w-.28,1.12,.151);
    box(p,m.glassCool,0,2.42,L*.5+.002,w-.33,1.27,.094);
    box(p,m.iron,0,3.03,L*.5+.049,w-.27,.38,.092);
    sign(p,kind===1?"1A 秀茂坪":"尖沙咀碼頭",0,3.026,L*.5+.097,w-.57,.29,{ink:"#efb961",bg:"#333a33"});
    for(const s of [-1,1]){
      box(p,m.lamp,s*.823,.94,L*.5+.031,.36,.162,.117);
      box(p,m.redLamp,s*.867,.87,-L*.5-.032,.19,.176,.072);
    }
    for(const s of [-1,1]){
      box(p,m.iron,s*.971,1.11,5.912,.4,.091,.059);
      box(p,m.coldLamp,s*.911,.95,5.949,.21,.11,.021);
      box(p,m.black,s*1.11,.433,5.76,.108,.44,.11);
      for(const z of [.89,4.58]){
        box(p,m.darkGreen,1.282,1.63,z,.048,2.486,1.19);
        for(const k of [-1,1])box(p,m.glassCool,1.315,1.814,z+k*.287,.025,2.01,.511);
      }
      for(let j=0;j<6;j++)box(p,m.iron,s*.408,4.528,-4.86+j*.114,.72,.058,.065);
      for(let j=0;j<5;j++)box(p,m.dark,s*.79,1.617+j*.107,-5.871,.63,.058,.057);
    }
    box(p,m.iron,0,.571,5.84,2.54,.198,.18);
    box(p,m.yellow,0,.734,5.96,.48,.16,.044);
    box(p,m.glassDark,0,3.537,-5.796,w-.221,1.19,.114);
    box(p,white,0,1.39,-L*.5-.045,w-.58,.072,.063);
  }
  bus(4.76,-42.1,-.103,0);bus(14.77,-49.92,-.047,1);bus(24.7,-55.19,-.022,2);bus(34.36,-52.9,.012,3);
  function car(x,z,rot){
    const p=local("star_ferry_taxi",busStop,x,y,z,rot);
    k.hk.contact(p,0,.073,0,3.53,6.9,.89);
    for(const s of [-1,1]){
      box(p,m.lamp,s*.579,.623,2.29,.439,.148,.089);
      box(p,m.redLamp,s*.629,.616,-2.278,.349,.161,.084);
      box(p,m.iron,s*.792,1.151,-.132,.05,.508,.073);
      box(p,m.iron,s*.872,1.06,.844,.152,.13,.16);
      box(p,m.zinc,s*.867,.459,0,.046,.053,3.77);
    }
    box(p,m.yellow,0,.591,-2.29,.481,.134,.032);
    box(p,m.black,0,.619,2.29,.706,.19,.038);
    box(p,m.red,0,.58,0,1.74,.561,4.53);
    box(p,m.glassDark,0,1.094,-.21,1.55,.54,2.42);
    box(p,m.pale,0,1.387,-.33,1.52,.119,2.24);
    box(p,m.roof,0,1.525,-.38,.57,.135,.242);
    sign(p,"的士",0,1.525,-.251,.384,.109,{ink:"#e17853",bg:"#eee3ca"});
    for(const s of [-1,1])for(const z of [-1.43,1.45])
      beam(p,m.blackRubber,v(s*.79,.35,z),v(s*.89,.35,z),.343,.343,solid);
  }
  car(52.24,-32.73,.202);car(51.37,-26.59,.221);
  if(k.connected){
    // Convert east/south street positions to pier coordinates.
    for(const [x,side,kind] of [[-46,1,0],[-22,1,1],[15,-1,0],[56,1,0],[72,-1,3],[113,-1,0],[150,1,0],[164,1,0],[210,-1,1],[-38,2,0],[4,3,0],[61,2,1],[104,3,0],[128,2,0],[151,3,3],[172,2,0]]){
      const ang=spec.heading*pi/180,c=Math.cos(ang),s=Math.sin(ang);
      const X=x+168.84,Z=-82-.077*(x+57)+(side>1?-13+(side-2.5)*5:side*3.23)+13.14;
      const args=[c*X+s*Z,-s*X+c*Z,ang-(side>1?-1:side)*pi/2+.077];
      if(kind)bus(...args,kind);else car(...args);
    }
  }
  const grass=M("#718357",.94,{map:m.plaza.map,bumpMap:m.roof.bumpMap,bumpScale:.06});
  const fountain=local("star_ferry_forecourt_traffic_island",shore,42.84,y,-36.77,.083);
  const ring=(a,b)=>Array.from({length:45},(_,i)=>{
    const t=i*2*pi/45;return [a*Math.cos(t),b*Math.sin(t)];
  });
  prism(fountain,m.slab,ring(5.5,8.13),-.081,.38);
  polygon(fountain,grass,ring(5.06,7.72),.389,.62);
  prism(fountain,m.slab,ring(4.15,6.30),.382,.638);
  polygon(fountain,m.glassCool,ring(3.67,5.86),.661,.45);
  for(const z of [-2.89,0,2.89]){
    cylinder(fountain,m.zinc,0,.698,z,.118,.108);
    beam(fountain,m.railWhite,v(0,.756,z),v(0,.888,z),.024,.024,tube);
  }

  const fins=group("star_ferry_approach_glazed_canopy",ground);
  for(const [i,[x,z,w,d,a]] of [[54.1,-19.8,12,13.67,-.18],[-26.27,-30.1,8.37,12.1,-.24]].entries()){
    const p=local("",fins,x,y,z,a);
    const roof=i===0?m.awning:m.roof;
    const L=d/2,W=w/2,Y=i===0?3.91:3.78;
    for(let j=0;j<10;j++){
      const z=mix(-L,L,j/9);
      box(p,roof,0,Y+.105,z,w,.093,d/9+.085);
      box(p,m.steel,0,Y-.003,z,w+.21,.112,.127);
    }
    for(const s of [-1,1]){
      box(p,m.iron,s*W,Y-.113,0,.19,.31,d+.23);
      for(const z of [-L*.67,L*.67]){
        cylinder(p,m.zinc,s*(W-.74),Y*.5,z,.156,Y);
      }
    }
  }
  if(k.connected)return null;
  const green=group("star_ferry_promenade_planting",ground);
  const leaves=["#526841","#667953","#6e8050","#415e45","#738254"].map(c=>M(c,.95));
  function broadTree(x,z,h,w){
    const p=local("",green,x,y,z,rand()*pi);
    for(let i=0;i<5;i++){
      const a=i*pi*.4;
      beam(p,m.deckWood,v(0,.02,0),v(Math.cos(a)*h*.055,h*.53,Math.sin(a)*h*.075),.084,.096,solid);
      beam(p,m.deckWood,v(Math.cos(a)*h*.055,h*.52,Math.sin(a)*h*.075),
        v(Math.cos(a)*h*.20,h*.83,Math.sin(a)*h*.20),.071,.065,tube);
    }
    for(let i=0;i<9;i++){
      const a=i*pi*.52,d=rand()*w*.69;
      inst(p,leaves[i%leaves.length],sphere,v(Math.cos(a)*d,h*(.78+rand()*.26),Math.sin(a)*d),
        v(w*.47+rand()*.42,h*.26,w*.56),a);
    }
    box(p,m.slab,0,.131,0,w*.93,.27,w*.99);
  }
  broadTree(59.1,-49,6.9,3.87);broadTree(65.9,-38.5,6.4,3.84);
  broadTree(83.3,-32.2,7.0,4.28);broadTree(89.6,-21.7,6.6,3.08);
  broadTree(104.9,-17.3,8.13,4.16);broadTree(113.2,-23.43,7.13,3.35);
  broadTree(119.64,-30.1,6.76,3.86);broadTree(126.11,-38.5,8.08,4.70);
  for(const [x,z] of [[-21,-41],[-17,-59],[40.5,-21],[65.1,-24],[71.04,-21],[81.1,-39],[108,-11],[127.,-8.15]]){
    cylinder(green,m.slab,x,y+.27,z,.442,.54);
    cylinder(green,m.iron,x,y+2.11,z,.082,4.19);
    box(green,m.iron,x,y+4.26,z,.849,.171,.258);
    box(green,m.coldLamp,x,y+4.157,z,.761,.072,.211);
  }

  const towerSpec=window.HK_LANDMARKS.find(x=>x.id==="clock");
  const clock=window.buildTsimShaTsuiClockTower();
  const X=(towerSpec.coordinates[0]-spec.origin[0])*111319.49*Math.cos(T.MathUtils.degToRad(spec.origin[1]));
  const Z=(spec.origin[1]-towerSpec.coordinates[1])*111319.49;
  const c=Math.cos(T.MathUtils.degToRad(spec.heading)),s=Math.sin(T.MathUtils.degToRad(spec.heading));
  clock.position.set(c*X+s*Z,y,-s*X+c*Z);
  clock.rotation.y=T.MathUtils.degToRad(spec.heading-towerSpec.heading);
  clock.getObjectByName("clock_promenade").visible=false;
  ground.add(clock);
  
  // The studio water fades near the field edge and reflects the low concrete and moored hull.
  const plain=new T.ShaderMaterial({
    uniforms:{night:{value:0}},transparent:true,depthWrite:false,
    vertexShader:`varying vec2 pos;
      void main(){pos=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
    fragmentShader:`varying vec2 pos;uniform float night;
      float hash(vec2 p){return fract(sin(dot(p,vec2(129.894,311.726)))*43758.5453);}
      float nois(vec2 p){
        vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.0),f.x),f.y);
      }
      void main(){
        vec2 p=pos;
        float a=nois(p*vec2(.074,.071)),b=nois(p*vec2(.18,.98)+a*2.0);
        float spec=smoothstep(.62,.91,b*.77+.23*nois(p*vec2(.13,1.77)));
        vec3 color=mix(vec3(.029,.089,.089),vec3(.066,.169,.160),a*.72)+vec3(.037,.061,.056)*spec*.47;
        vec3 late=vec3(.012,.028,.045)+vec3(.029,.054,.056)*spec;
        float feather=(1.0-smoothstep(140.,199.0,abs(p.x)))*(1.0-smoothstep(118.0,194.0,abs(p.y)));
        gl_FragColor=vec4(mix(color,late,night),feather*.992);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  const gulf=mesh(sea,plain,new T.PlaneGeometry(400,390).rotateX(-pi/2),false);
  gulf.rotation.y=.007;gulf.position.set(15,-.024,55);gulf.renderOrder=-2;
  const mirror=window.taiOReflectiveWater(T,sea,.003,400,390,{
    center:[15,55],reflectionStrength:1.27,bodyTint:"#a5ccbd",rippleStrength:.82,resolution:[860,554]
  });
  mirror.surface.name="star_ferry_pier_and_boat_reflections";
  mirror.surface.visible=false;
  return {setView(id){
    const show=["harbour","berth","vessel","night"].includes(id);
    mirror.surface.visible=show;gulf.visible=!show;
    mirror.setLevel(.003,id==="night");
    plain.uniforms.night.value=id==="night"?1:0;
    ground.visible=!["hall","lower","cabin"].includes(id);
  }};
};
