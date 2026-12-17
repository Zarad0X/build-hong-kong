// Original material studies for the BOC Tower. All colour art and reflection
// fields are generated locally. The skyline is illustrative, not a photo.
window.makeBocMaterials = function(T,map,random,exterior=false){
  const mapView=exterior?{eye:new T.Vector3(),toLocal:new T.Matrix4(),strength:{value:0}}:null;
  const standard=(color,options={})=>new T.MeshStandardMaterial({color,roughness:.68,...options});
  const tex=(w,h,draw,data=false)=>{
    const cv=document.createElement("canvas");cv.width=w;cv.height=h;
    draw(cv.getContext("2d"),w,h);
    const t=new T.CanvasTexture(cv);
    if(!data)t.colorSpace=T.SRGBColorSpace;
    t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=map?2:8;
    return t;
  };
  const sky=map?null:tex(2048,1024,(ctx,w,h)=>{
    const g=ctx.createLinearGradient(0,0,0,h);
    for(const [y,c] of [[0,"#32618a"],[.24,"#66a2cc"],[.42,"#c2d7e5"],[.51,"#f7e4ce"],[.62,"#759091"],[1,"#364554"]])g.addColorStop(y,c);
    ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
    for(let i=0;i<34;i++){
      const x=random()*w,y=120+random()*315;
      for(let j=0;j<9;j++){
        ctx.save();ctx.translate(x+random()*126,y+random()*22);ctx.scale(2.7,1);
        let r=7+random()*34,cloud=ctx.createRadialGradient(0,0,0,0,0,r);
        cloud.addColorStop(0,"rgba(255,254,248,.38)");cloud.addColorStop(1,"rgba(255,255,255,0)");
        ctx.fillStyle=cloud;ctx.fillRect(-r,-r,r*2,r*2);ctx.restore();
      }
    }
    for(let j=0;j<3;j++){
      ctx.beginPath();ctx.moveTo(0,h);
      for(let x=0;x<=w;x+=3)ctx.lineTo(x,494+j*15+18*Math.sin(.015*x)+13*Math.sin(.03*x)+random()*4);
      ctx.lineTo(w,h);ctx.fillStyle=["#8299a1","#59777b","#416171"][j];ctx.fill();
    }
    for(let layer=0;layer<2;layer++)for(let x=0;x<w;){
      const b=9+Math.floor(random()*39),y=Math.floor(448+layer*75+random()*130-(random()<.09?65:0));
      const shade=43+Math.floor(random()*68);
      ctx.fillStyle='rgb('+shade+','+(shade+16)+','+(shade+29)+')';
      ctx.fillRect(x,y,b,360);ctx.fillRect(x+3,y-4,b-7,5);
      ctx.fillStyle="rgba(23,44,54,.53)";ctx.fillRect(x+b*.66,y,b*.34,350);
      for(let l=y+2;l<780;l+=4){
        ctx.fillStyle=random()<.08?"#d0b083":"rgba(214,231,237,.26)";
        ctx.fillRect(x,l,b-1,1);
      }
      ctx.fillStyle="rgba(19,39,47,.32)";
      for(let u=x+1;u<x+b;u+=4)ctx.fillRect(u,y,1,360);
      x+=b+1;
    }
  });
  if(sky&&!exterior)sky.mapping=T.EquirectangularReflectionMapping;
  // In the shared MapLibre framebuffer sample the skyline directly. Avoid
  // generating a second PMREM cube atlas on the first map zoom.
  const env=sky&&!exterior?{envMap:sky,envMapIntensity:.56}:{};
  const metal=standard(0xd8dcdb,{metalness:.48,roughness:.31,...env});
  const night={value:0};
  const frames=standard(0xe7e9e7,{metalness:.33,roughness:.28,...env});
  const mullion=standard(0x647782,{roughness:.39,metalness:.28,...env});
  const seam=standard(0x293841),black=standard(0x18242d);
  const light=new T.MeshBasicMaterial({color:0xffecc5});
  const neon=new T.MeshBasicMaterial({color:0xc2ccd2,toneMapped:false});
  const panes=tex(map?512:1024,map?512:1024,(ctx,w,h)=>{
    const dx=w/36,dy=h/39;
    ctx.fillStyle="#687e90";ctx.fillRect(0,0,w,h);
    for(let j=0;j<39;j++)for(let i=0;i<36;i++){
      const c=191+Math.floor(random()*36)-(j%3===0?14:0);
      const x=i*dx,y=j*dy;
      ctx.fillStyle='rgb('+c+','+(c+8)+','+(c+14)+')';
      ctx.fillRect(x+dx*.03,y+dy*.036,dx*.94,dy*.928);
      ctx.fillStyle="rgba(10,28,40,.18)";ctx.fillRect(x,y,dx,.065*dy);
      if(j%3!==0&&random()<.14){
        ctx.fillStyle="rgba(237,225,193,.54)";ctx.fillRect(x+1,y+2,dx-2,dy*(random()*.76+.1));
      }
      if(random()<.15){ctx.fillStyle="#fafff3";ctx.fillRect(x+dx*.2,y+dy*.68,dx*.55,.05*dy);}
    }
  });
  // Fine pane bow, distinct from the metre-scale mullions and spandrels.
  const waviness=map?null:tex(512,512,(ctx,w,h)=>{
    const im=ctx.createImageData(w,h);
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const i=4*(x+y*w),u=x*36/w,v=y*39/h;
      im.data[i]=128+Math.sin(u*6.283)*1.1+Math.cos(v*1.07)*.55;
      im.data[i+1]=128+Math.sin(v*6.283)*1.2+Math.cos(u*1.72)*.5;
      im.data[i+2]=255;im.data[i+3]=255;
    }
    ctx.putImageData(im,0,0);
  },true);
  const glass=standard(map?0x7093b4:0x567490,{map:panes,metalness:map?.17:.42,roughness:.17,normalMap:waviness,...env});
  if(!map){
    // Parallax in an orthographic inspection view. Sample an artistic distant
    // city cylinder, in addition to the physically based sky specular term.
    const city=exterior?sky:sky.clone();city.mapping=T.UVMapping;city.needsUpdate=true;
    glass.cityTexture=city;
    glass.onBeforeCompile=s=>{
      if(mapView)Object.assign(s.uniforms,{bocEye:{value:mapView.eye},bocStrength:mapView.strength});
      Object.assign(s.uniforms,{bocCity:{value:city},bocNight:night});
      s.vertexShader="varying vec3 bocWorld;\n"+s.vertexShader.replace("#include <begin_vertex>",
        "#include <begin_vertex>\n bocWorld=(modelMatrix*vec4(position,1.)).xyz;");
      s.fragmentShader=(mapView?"uniform vec3 bocEye;uniform float bocStrength;":"")+"uniform sampler2D bocCity;uniform float bocNight;varying vec3 bocWorld;\n"+s.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 vn = inverseTransformDirection(normal,viewMatrix);
        vec3 ray = ${mapView?"normalize(bocWorld-bocEye)":"isOrthographic ? -vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]) : normalize(bocWorld-cameraPosition)"};
        vec3 rr=reflect(ray,vn);
        vec2 cell=floor(vMapUv*vec2(36.,39.));
        float n=fract(sin(dot(cell,vec2(23.28,91.72)))*2751.73);
        vec2 cityUv=vec2(.5+atan(rr.z,rr.x)*.159155+dot(bocWorld.xz,vec2(-rr.z,rr.x))*.0011,
          clamp(.461+.00091*bocWorld.y+${mapView?".13":".26"}*rr.y,.18,.88));
        vec3 skyline=texture2D(bocCity,cityUv+vec2(n,-n)*.00065).rgb;
        vec3 reflected=skyline*vec3(.53,.76,.92)*(.72+.07*n);
        float sideTone=.69+.35*dot(vn,vec3(-.65,.0,.65));
        vec3 daylight=outgoingLight*.41+reflected*(.56+.48*diffuseColor.g)*sideTone;
        ${mapView?"daylight+=vec3(.014,.024,.035)*(.8+.2*vn.x);":""}
        float offices=step(.84,n)*step(.5,mod(cell.y,3.));
        vec2 ft=fract(vMapUv*vec2(36.,39.));
        float mask=smoothstep(.02,.11,min(min(ft.x,1.-ft.x),min(ft.y,1.-ft.y)));
        vec3 evening=vec3(.006,.016,.040)+skyline*.036+mask*offices*mix(vec3(.52,.30,.11),vec3(.32,.55,.72),step(.934,n))*.78;
        outgoingLight=${mapView?"mix(outgoingLight,daylight,bocStrength)":"mix(daylight,evening,bocNight)"};
        #include <opaque_fragment>`);
    };
  }
  const stoneMap=map?null:tex(768,384,(ctx,w,h)=>{
    ctx.fillStyle="#d1cec5";ctx.fillRect(0,0,w,h);
    for(let i=0;i<64000;i++){
      ctx.fillStyle=random()<.57?"rgba(54,44,39,.10)":"rgba(255,255,248,.19)";
      ctx.fillRect(random()*w,random()*h,random()*2+1,1.3);
    }
    for(let i=0;i<4;i++)for(let j=0;j<4;j++){
      ctx.fillStyle="rgba(55,44,36,"+random()*.056+")";ctx.fillRect(i*192,j*96,192,96);

    }
  });
  const granite=standard(0xc8b8a9,{map:stoneMap,roughness:.54});
  // World-space ashlar courses continue through irregular arch spandrels.
  if(!map)granite.onBeforeCompile=s=>{
    if(mapView)s.uniforms.bocToLocal={value:mapView.toLocal};
    s.vertexShader=(mapView?"uniform mat4 bocToLocal;":"")+"varying vec3 blockPos;\n"+s.vertexShader.replace("#include <project_vertex>",`
      vec4 blockLocal=vec4(transformed,1.);
      #ifdef USE_INSTANCING
        blockLocal=instanceMatrix*blockLocal;
      #endif
      blockPos=(${mapView?"bocToLocal*":""}modelMatrix*blockLocal).xyz;
      #include <project_vertex>`);
    s.fragmentShader="varying vec3 blockPos;\n"+s.fragmentShader.replace("#include <map_fragment>",`
      vec2 uvStone=vec2(abs(blockPos.z)>abs(blockPos.x)?blockPos.x:blockPos.z,blockPos.y);
      vec2 grid=uvStone/vec2(1.95,.87);
      vec2 edge=min(fract(grid),1.-fract(grid));
      vec2 line=smoothstep(vec2(.0),fwidth(grid)+vec2(.009,.02),edge);
      vec3 tile=texture2D(map,uvStone*.18).rgb;
      float grain=fract(sin(dot(floor(grid),vec2(113.14,11.72)))*3773.);
      diffuseColor.rgb*=tile*(.97+.09*grain)*(.64+.36*min(line.x,line.y));
      diffuseColor.rgb*=.74+.26*smoothstep(.0,1.3,blockPos.y);
    `);
  };
  const polished=standard(0x3c4246,{map:stoneMap,roughness:.25,...env});
  const lobbyGlass=standard(0x375264,{roughness:.16,metalness:.52,...env,transparent:true,opacity:.54,depthWrite:false});
  const roof=standard(0x88afc3,{map:panes,metalness:.34,roughness:.22,...env,side:T.DoubleSide});
  return {mapView,tex,standard,metal,frames,mullion,seam,black,light,neon,glass,roof,granite,polished,lobbyGlass,env,
    twilight(on){
      night.value=Number(on);neon.color.set(on?0xf2fdff:0xc2ccd2);
      frames.emissive.set(on?0x7d98ac:0);light.color.set(on?0xffcf86:0xffecc5);
    }};
};
