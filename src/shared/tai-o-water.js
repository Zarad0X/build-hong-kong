// Render a planar reflection in the single-model studio. The atlas uses the basemap water.
window.taiOReflectiveWater = (T, root, level, width, depth, options={}) => {
  const {surfaceGeometry,center=[34,1],shoreline=true,reflectionStrength=1,bodyTint="#ffffff",rippleStrength=1,resolution=[848,568]}=options;
  const target=new T.WebGLRenderTarget(...resolution,{
    type:T.HalfFloatType, depthBuffer:true, stencilBuffer:false, minFilter:T.LinearFilter
  });
  const geometry=surfaceGeometry??new T.PlaneGeometry(width,depth).rotateX(-Math.PI/2);
  const projection=new T.Matrix4();
  const bias=new T.Matrix4().set(.5,0,0,.5, 0,.5,0,.5, 0,0,.5,.5, 0,0,0,1);
  const material=new T.ShaderMaterial({
    uniforms:{
      sceneReflection:{value:target.texture},
      reflectionMatrix:{value:projection},
      skyColor:{value:new T.Color("#476b77")},
      rippleScale:{value:rippleStrength},
      dusk:{value:0.0},
      shoreline:{value:shoreline?1:0},
      reflectionStrength:{value:reflectionStrength},
      bodyTint:{value:new T.Color(bodyTint)}
    },
    vertexShader:`
      uniform mat4 reflectionMatrix;
      varying vec3 pointOnWater;
      varying vec4 reflectedPoint;
      varying vec2 localUv;
      void main(){
        vec4 worldPosition=modelMatrix*vec4(position,1.0);
        pointOnWater=worldPosition.xyz;
        reflectedPoint=reflectionMatrix*worldPosition;
        localUv=uv;
        gl_Position=projectionMatrix*viewMatrix*worldPosition;
      }
    `,
    fragmentShader:`
      uniform sampler2D sceneReflection;
      uniform vec3 skyColor;
      uniform float rippleScale;
      uniform float dusk;
      uniform float shoreline;
      uniform float reflectionStrength;
      uniform vec3 bodyTint;
      varying vec3 pointOnWater;
      varying vec4 reflectedPoint;
      varying vec2 localUv;
      void main(){
        vec2 p=pointOnWater.xz;
        float a=sin(dot(p,vec2(.96,2.29))+sin(p.y*.213)*.7);
        float b=sin(dot(p,vec2(-.82,4.23))+.66*sin(p.x*.351));
        float c=sin(dot(p,vec2(.41,8.29))+a*.58);
        float d=sin(dot(p,vec2(1.12,-11.61))+b*.65);
        vec3 n=normalize(vec3(.021*(a-.44*b+.28*d),1.,.049*(b+.34*c-.23*d)));
        vec3 toEye=normalize(cameraPosition-pointOnWater);
        float cosTheta=max(0.0,dot(n,toEye));
        float fresnel=.065+.52*pow(1.-cosTheta,2.65);
        vec2 uv=reflectedPoint.xy/max(abs(reflectedPoint.w),.00001);
        float fade=0.7+0.30*sin(p.x*.146+p.y*.11);
        vec2 distortion=vec2(.0019*a+.0011*c,.0037*b+.0016*d)*rippleScale*fade;
        vec3 mirror=texture2D(sceneReflection,clamp(uv+distortion,vec2(.002),vec2(.998))).rgb;
        float sky=.56+.19*sin(p.x*.041+cos(p.y*.059)*1.27)+.18*sin(p.y*.11-p.x*.06);
        vec3 body=mix(vec3(.031,.073,.059),vec3(.083,.156,.143),clamp(sky,0.,1.));
        body*=bodyTint*mix(1.,.29,dusk);
        vec3 mixed=mix(body,mix(skyColor,mirror,.86),min(.89, (fresnel*.88+.12)*reflectionStrength));
        float spec=pow(max(0.,dot(reflect(-normalize(vec3(-.46,.76,.55)),n),toEye)),104.);
        mixed+=vec3(.55,.46,.32)*spec*.24+vec3(.06,.09,.08)*pow(abs(c*d),8.)*.081;
        float alpha=min(smoothstep(0.,.125,localUv.x),smoothstep(0.,.125,1.-localUv.x))
          *min(smoothstep(0.,.145,localUv.y),smoothstep(0.,.145,1.-localUv.y));
        ${options.landFade?"alpha*=smoothstep(-74.,-28.,p.y);":""}
        ${options.dockside?"alpha*=smoothstep(-52.,-12.,p.y+clamp((p.x-492.)*1.48,0.,278.));":""}
        gl_FragColor=vec4(mixed,mix(1.,alpha,shoreline));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
    transparent:true,
    depthWrite:false
  });
  material.addEventListener("dispose",()=>target.dispose());
  const surface=new T.Mesh(geometry,material);
  surface.name="tai_o_tidal_water_surface";
  surface.position.set(center[0],level,center[1]);
  surface.renderOrder=-1;
  root.add(surface);

  const mirrorOrtho=new T.OrthographicCamera();
  const mirrorPerspective=new T.PerspectiveCamera();
  const position=new T.Vector3(),look=new T.Vector3(),vertical=new T.Vector3();
  const normal=new T.Vector3(0,1,0),across=new T.Plane(normal,0);
  const clipping=[across];
  // The viewer makes the shaders of the reflection ahead of the first picture (app.js).
  surface.userData.mirror={target,planes:clipping};
  const rgba=new T.Color();
  let capturing=false;
  const nothing=new T.Scene();
  surface.onBeforeRender=(renderer,scene,camera)=>{
    if(capturing)return;
    const elevation=surface.position.y;
    camera.getWorldPosition(position);
    if(position.y<elevation+.02)return;
    camera.getWorldDirection(look);
    vertical.set(0,1,0).applyQuaternion(camera.quaternion).reflect(normal);
    position.y=2*elevation-position.y;
    look.reflect(normal).add(position);
    const mirror=camera.isOrthographicCamera?mirrorOrtho:mirrorPerspective;
    mirror.position.copy(position);
    mirror.up.copy(vertical);
    mirror.lookAt(look);
    mirror.near=camera.near;
    mirror.far=camera.far;
    mirror.updateMatrixWorld();
    mirror.projectionMatrix.copy(camera.projectionMatrix);
    mirror.projectionMatrixInverse.copy(camera.projectionMatrixInverse);
    projection.copy(bias).multiply(mirror.projectionMatrix).multiply(mirror.matrixWorldInverse);
    across.constant=-elevation-.007;
    const priorTarget=renderer.getRenderTarget();
    const priorPlanes=renderer.clippingPlanes;
    const priorShadow=renderer.shadowMap.autoUpdate;
    const priorAlpha=renderer.getClearAlpha();
    renderer.getClearColor(rgba);
    try{
      surface.visible=false;
      capturing=true;
      renderer.shadowMap.autoUpdate=false;
      renderer.clippingPlanes=clipping;
      renderer.setRenderTarget(target);
      renderer.setClearColor(material.uniforms.skyColor.value,1);
      renderer.clear();
      renderer.render(scene,mirror);
    }finally{
      renderer.setRenderTarget(priorTarget);
      renderer.clippingPlanes=priorPlanes;
      renderer.shadowMap.autoUpdate=priorShadow;
      renderer.setClearColor(rgba,priorAlpha);
      surface.visible=true;
      // Three keeps the mirror's clipping plane after a render inside a render, and with it cuts
      // whatever transparent thing (glass, a sign) it draws after the water. Rendering an empty
      // scene through the outer camera makes it take up the restored planes.
      const priorClear=renderer.autoClear;
      renderer.shadowMap.autoUpdate=renderer.autoClear=false;
      renderer.render(nothing,camera);
      renderer.autoClear=priorClear;
      renderer.shadowMap.autoUpdate=priorShadow;
      capturing=false;
    }
  };
  return {
    surface,
    setLevel:(level,night=false)=>{
      surface.position.y=level;
      material.uniforms.skyColor.value.set(night?"#182b37":"#496c79");
      material.uniforms.rippleScale.value=rippleStrength*(night?.73:1);
      material.uniforms.dusk.value=night?1:0;
    }
  };
};
