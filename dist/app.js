(() => {
  "use strict";

  const T=window.THREE;
  const landmarks=window.HK_LANDMARKS;
  const byId=new Map(landmarks.map(item=>[item.id,item]));
  const mapMessage=document.getElementById("map-message");
  const detail=document.getElementById("detail");
  const mode=document.getElementById("mode");
  const mapRotation=document.getElementById("map-rotation");
  const dialog=document.getElementById("inspector");
  const stage=document.getElementById("model-stage");
  const slider=document.getElementById("separation");
  const sources=document.getElementById("model-sources");
  const viewStrip=document.getElementById("model-views");
  const modelUsage=document.getElementById("model-usage");
  const presetsByPlace={
    hsbc:[["orbit","斜視"],["north","北立面"],["side","側面退台"],["plaza","地面通道"]],
    hkcec:[["harbour","維港立面"],["roof","飛翼屋頂"],["promenade","金紫荊廣場"]],
    mplus:[["harbour","維港立面"],["podium","懸挑與入口"],["roof","天台花園"],["media","媒體幕牆"]],
    donki:[["arch","百德新街拱門"],["entrance","左側入口"],["corner","記利佐治街角"],["orbit","整幢"]],
    bc:[["plaza","廣場立面"],["entrance","戲院入口"],["foyer","售票大堂"],["orbit","整幢"]],
    ifc:[["harbour","維港側整幢"],["crown","鏤空塔冠"],["entrance","金融街入口"]]
  };
  const reduceMotion=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const element=(tag,className,text)=>{
    const node=document.createElement(tag);
    if(className) node.className=className;
    if(text) node.textContent=text;
    return node;
  };
  const vector=(x,y,z)=>new T.Vector3(x,y,z);
  const baseBearing=-10;
  const basePitch=46;
  const bounds=[[114.1559,22.2769],[114.1875,22.3120]];
  const placeControls=new Map();
  const pinControls=new Map();
  let current=null;
  let is3D=true;
  let ready=false;
  let map;
  let studio;
  let modelOpener;
  const smallScreen=()=>matchMedia("(max-width: 760px)").matches;
  const duration=ms=>reduceMotion?0:ms;

  function lighting(scene) {
    scene.add(new T.HemisphereLight(0xd8edff,0x717f86,2.45));
    const key=new T.DirectionalLight(0xffead0,2.3);
    key.position.set(-100,230,170);
    const rim=new T.DirectionalLight(0xb5e1ff,1.5);
    rim.position.set(135,190,-100);
    scene.add(key,rim);
  }

  function makeCatalog() {
    document.getElementById("landmark-count").textContent=`${landmarks.length} 座`;
    const list=document.getElementById("places");
    for(const place of landmarks){
      const button=element("button","place");
      button.type="button";
      button.dataset.landmark=place.id;
      button.setAttribute("aria-pressed","false");
      const thumbnail=element("span","thumbnail");
      const img=element("img");
      img.src=`thumbs/${place.id}.png${place.thumbnailVersion?`?v=${place.thumbnailVersion}`:place.id==="hsbc"?"?v=2":place.id==="donki"?"?v=3":""}`;
      img.alt="";
      thumbnail.append(img);
      const labels=element("span");
      labels.append(element("span","place-name",place.short||place.name),
                    element("span","place-subtitle",place.english));
      button.append(thumbnail,labels,element("span","place-year",String(place.year)));
      button.addEventListener("click",()=>{
        select(place.id);
        if(!ready) openInspector(button);
        else if(smallScreen()) document.querySelector(".atlas").scrollIntoView({behavior:reduceMotion?"instant":"smooth",block:"start"});
      });
      list.append(button);
      placeControls.set(place.id,button);
    }
  }

  function showDetails(place) {
    current=place;
    for(const [id,control] of [...placeControls,...pinControls]) {
      control.setAttribute("aria-pressed",String(id===place?.id));
      if(control.parentElement?.classList.contains("map-pin"))
        control.parentElement.classList.toggle("active",id===place?.id);
    }
    detail.hidden=!place;
    if(!place) return;
    document.getElementById("detail-meta").textContent=`${place.district} · ${place.year}`;
    document.getElementById("detail-name").textContent=place.name;
    document.getElementById("detail-shape").textContent=place.shape;
  }

  function select(id) {
    const place=byId.get(id);
    showDetails(place);
    if(!ready) return;
    map.flyTo({
      center:place.pinCoordinates??place.coordinates,
      zoom:smallScreen()?place.focusZoom-.34:place.focusZoom,
      pitch:is3D?50:0,
      bearing:is3D?place.pinBearing:0,
      offset:[0,Math.min(100,map.getContainer().clientHeight*.16)],
      padding:{top:0,right:0,bottom:0,left:0},
      duration:duration(975),
      essential:false
    });
  }

  function overview(animate) {
    showDetails(null);
    if(!ready) return;
    map.fitBounds(bounds,{
      bearing:is3D?baseBearing:0,
      pitch:is3D?basePitch:0,
      padding:smallScreen()?{top:65,bottom:63,left:48,right:49}:{top:85,bottom:62,left:97,right:64},
      maxZoom:14.05,
      duration:duration(animate?900:0)
    });
  }

  function addLabels() {
    for(const [label,ll,harbour] of [
      ["維多利亞港",[114.1639,22.2898],true],
      ["西九龍",[114.1618,22.3020]],
      ["油麻地",[114.1737,22.3088]],
      ["尖沙咀",[114.1748,22.29655]],
      ["中環",[114.1507,22.2816]],
      ["灣仔",[114.1769,22.2778]],
      ["銅鑼灣",[114.1876,22.2798]]
    ]){
      const el=element("div",harbour?"region-label harbour":"region-label",label);
      el.setAttribute("aria-hidden","true");
      new maplibregl.Marker({element:el,anchor:"center"}).setLngLat(ll).addTo(map);
      map.on("zoom",()=>{el.hidden=map.getZoom()>15.65;});
    }
    const offsets={boc:[31,8],hsbc:[-28,-10],hkcec:[44,-7],clock:[40,-6],mplus:[20,-12],donki:[22,-8],bc:[22,-9],ifc:[-12,-10]};
    for(const place of landmarks){
      const wrapper=element("div","map-pin");
      const button=element("button","pin",place.short||place.name);
      button.type="button";
      button.setAttribute("aria-pressed","false");
      button.setAttribute("aria-label",`定位${place.name}`);
      button.style.setProperty("--pin-dot",place.color);
      button.addEventListener("click",event=>{event.stopPropagation();select(place.id);});
      wrapper.append(button);
      new maplibregl.Marker({element:wrapper,anchor:"bottom",offset:offsets[place.id]})
        .setLngLat(place.pinCoordinates??place.coordinates).addTo(map);
      pinControls.set(place.id,button);
    }
  }

  function landmarkLayer() {
    const origin=maplibregl.MercatorCoordinate.fromLngLat([114.164,22.289],0);
    const metre=origin.meterInMercatorCoordinateUnits();
    // Three.js scene coordinates are east, up, south. Mercator uses east, south, up.
    const sceneToWorld=new T.Matrix4()
      .makeTranslation(origin.x,origin.y,origin.z)
      .scale(vector(metre,-metre,metre))
      .multiply(new T.Matrix4().makeRotationX(Math.PI/2));
    const scene=new T.Scene();
    const camera=new T.Camera();
    lighting(scene);
    for(const place of landmarks){
      const model=window.buildHongKongLandmark(place.id);
      const here=maplibregl.MercatorCoordinate.fromLngLat(place.coordinates,0);
      const ratio=here.meterInMercatorCoordinateUnits()/metre;
      model.position.set((here.x-origin.x)/metre,.7,(here.y-origin.y)/metre);
      model.rotation.y=-T.MathUtils.degToRad(place.heading);
      model.scale.multiplyScalar(ratio);
      scene.add(model);
    }
    let renderer;
    return {
      id:"landmark-models",
      type:"custom",
      renderingMode:"3d",
      onAdd(host,gl){
        renderer=new T.WebGLRenderer({canvas:host.getCanvas(),context:gl,antialias:true});
        renderer.autoClear=false;
        renderer.outputColorSpace=T.SRGBColorSpace;
        renderer.toneMapping=T.ACESFilmicToneMapping;
        renderer.toneMappingExposure=1.12;
      },
      render(gl,matrix){
        if(map.getPitch()<2) return;
        camera.projectionMatrix.fromArray(matrix).multiply(sceneToWorld);
        renderer.resetState();
        renderer.render(scene,camera);
      },
      onRemove(){renderer?.dispose();}
    };
  }

  function addMapRotation() {
    const canvas=map.getCanvas();
    const container=map.getContainer();
    let drag;
    function finishRotation(){
      if(!drag) return;
      const pointerId=drag.id;
      drag=undefined;
      container.classList.remove("is-rotating");
      if(canvas.hasPointerCapture(pointerId)) canvas.releasePointerCapture(pointerId);
    }
    canvas.addEventListener("pointerdown",event=>{
      if(event.pointerType!=="mouse"||event.button!==1) return;
      event.preventDefault();
      map.stop();
      canvas.setPointerCapture(event.pointerId);
      drag={id:event.pointerId,x:event.clientX,y:event.clientY,bearing:map.getBearing(),pitch:map.getPitch()};
      container.classList.add("is-rotating");
    });
    canvas.addEventListener("pointermove",event=>{
      if(drag?.id!==event.pointerId) return;
      if(!(event.buttons&4)){finishRotation();return;}
      const dx=event.clientX-drag.x,dy=event.clientY-drag.y;
      const bearing=drag.bearing+dx*.8;
      const pitch=is3D?T.MathUtils.clamp(drag.pitch-dy*.5,map.getMinPitch(),map.getMaxPitch()):0;
      map.jumpTo({bearing,pitch});
    });
    for(const type of ["pointerup","pointercancel","lostpointercapture"]){
      canvas.addEventListener(type,event=>{
        if(drag?.id===event.pointerId) finishRotation();
      });
    }
    // Prevent browser middle-click autoscroll and auxiliary activation on the canvas.
    for(const type of ["mousedown","auxclick"]){
      canvas.addEventListener(type,event=>{
        if(event.button===1) event.preventDefault();
      });
    }
    window.addEventListener("blur",finishRotation);
    for(const control of mapRotation.querySelectorAll("[data-bearing-step]")){
      control.addEventListener("click",()=>{
        map.jumpTo({bearing:map.getBearing()+Number(control.dataset.bearingStep)});
      });
    }
    mapRotation.hidden=false;
  }

  function startMap() {
    try {
      map=new maplibregl.Map({
        container:"map",
        style:window.HK_MAP_STYLE,
        center:[114.1654,22.2895],
        zoom:13.3,pitch:basePitch,bearing:baseBearing,
        minZoom:11.6,maxZoom:19,maxPitch:67,antialias:true,
        maxBounds:[[114.02,22.19],[114.33,22.43]],
        attributionControl:false,
        locale:{
          "NavigationControl.ZoomIn":"放大","NavigationControl.ZoomOut":"縮小",
          "NavigationControl.ResetBearing":"旋轉或重設方向",
          "AttributionControl.ToggleAttribution":"地圖資料來源"
        }
      });
    } catch {
      mapMessage.textContent="此瀏覽器無法顯示 3D 地圖，仍可從地標目錄查看單體。";
      return;
    }
    map.addControl(new maplibregl.NavigationControl({visualizePitch:true}),"top-right");
    map.addControl(new maplibregl.ScaleControl({maxWidth:105,unit:"metric"}),"bottom-left");
    map.addControl(new maplibregl.AttributionControl({compact:true}),"bottom-right");
    let vectorDataSeen=false;
    map.on("sourcedata",event=>{
      if(event.sourceId==="openmaptiles" && event.tile?.state==="loaded") vectorDataSeen=true;
    });
    const loadTimer=setTimeout(()=>{
      if(!ready) mapMessage.textContent="正在等候地圖圖磚。單體模型可從地標目錄開啟。";
    },6500);
    map.on("load",()=>{
      clearTimeout(loadTimer);
      addLabels();
      try {
        map.addLayer(landmarkLayer());
      } catch {
        mapMessage.textContent="地圖已載入。請從地標目錄開啟單體模型。";
        return;
      }
      ready=true;
      mapMessage.hidden=true;
      document.getElementById("map").dataset.ready="true";
      addMapRotation();
      if(current) select(current.id); else overview(false);
    });
    map.on("error",event=>{
      if((!ready || !vectorDataSeen) && event.sourceId==="openmaptiles"){
        mapMessage.hidden=false;
        mapMessage.textContent="暫時無法載入底圖。仍可查看地標的單體模型。";
      }
    });
    map.on("sourcedata",()=>{
      if(ready && vectorDataSeen) mapMessage.hidden=true;
    });
  }

  function createStudio() {
    const renderer=new T.WebGLRenderer({antialias:true,alpha:true});
    const camera=new T.OrthographicCamera(-1,1,1,-1,.05,4200);
    const eyeLevel=new T.PerspectiveCamera(52,1,.15,650);
    const scene=new T.Scene();
    const models=new Map();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
    renderer.outputColorSpace=T.SRGBColorSpace;
    renderer.toneMapping=T.ACESFilmicToneMapping;
    renderer.toneMappingExposure=1.15;
    stage.prepend(renderer.domElement);
    const canvas=renderer.domElement;
    canvas.setAttribute("role","img");
    camera.up.set(0,1,0);
    lighting(scene);
    let model, place, phi, theta, zoom, span, target, drag, frameWidth, distance, activeCamera;

    function draw() {
      if(!model||!dialog.open) return;
      const w=stage.clientWidth,h=stage.clientHeight;
      if(!w||!h) return;
      renderer.setSize(w,h,false);
      const height=Math.max(span,frameWidth/(w/h))/zoom;
      if(activeCamera===eyeLevel){
        eyeLevel.aspect=w/h;
        eyeLevel.zoom=zoom;
      } else {
        camera.top=height/2;camera.bottom=-height/2;
        camera.right=height/2*w/h;camera.left=-camera.right;
      }
      activeCamera.updateProjectionMatrix();
      activeCamera.position.copy(target).add(vector().setFromSphericalCoords(distance,phi,theta));
      activeCamera.lookAt(target);
      renderer.render(scene,activeCamera);
    }

    function open(spec,requestedView){
      if(model) scene.remove(model);
      if(!models.has(spec.id)) models.set(spec.id,window.buildHongKongLandmark(spec.id));
      model=models.get(spec.id);place=spec;
      model.userData.setSeparation?.(0);
      canvas.setAttribute("aria-label",`${place.name}三維模型`);
      scene.add(model);
      const views=presetsByPlace[spec.id]??[];
      setView(views.some(([id])=>id===requestedView)?requestedView:views[0]?.[0]??"orbit");
    }

    function setView(view){
      const box=new T.Box3();
      model.updateWorldMatrix(true,true);
      model.traverseVisible(part=>{
        if(!part.isMesh||part.name==="studio_only_road_extension") return;
        box.expandByObject(part);
      });
      const extent=box.getSize(vector());
      target=box.getCenter(vector());
      span=Math.max(extent.y*1.17,Math.max(extent.x,extent.z)*.84);
      frameWidth=place.breadth*1.38;
      distance=950;
      eyeLevel.fov=52;
      activeCamera=camera;
      theta=place.azimuth;
      phi=place.height>120?1.42:1.10;
      zoom=1;
      if(place.id==="hsbc"){
        if(view==="north"){theta=Math.PI;phi=1.555;}
        if(view==="side"){theta=Math.PI*.51;phi=1.43;}
        if(view==="plaza"){
          theta=2.92;phi=1.69;distance=51;
          activeCamera=eyeLevel;
          target.set(0,8.2,-1.5);
        }
      }
      if(place.id==="donki"){
        model.userData.setStreetCloseup(view!=="orbit");
        if(view==="orbit"){
          phi=1.26;
          span=extent.y*1.38;
        } else {
          activeCamera=eyeLevel;
          target.set(...model.userData.donkiSpec.focus[view]);
          if(view==="arch"){theta=-1.41;phi=1.65;distance=smallScreen()?34:30;eyeLevel.fov=42;}
          if(view==="entrance"){theta=-2.57;phi=1.585;distance=smallScreen()?5.95:5.35;eyeLevel.fov=53;}
          if(view==="corner"){theta=-.73;phi=1.62;distance=38;eyeLevel.fov=46;}
        }
      }
      const documentedView=model.userData.detailViews?.[view]??model.userData.bcViews?.[view]??model.userData.ifcViews?.[view];
      model.userData.setPreviewView?.(view);
      const mediaPreview=place.id==="mplus"&&view==="media";
      stage.classList.toggle("media-preview",mediaPreview);
      modelUsage.textContent=mediaPreview?"燈光示意 · 拖曳旋轉 · 滾動縮放":"拖曳旋轉 · 滾動縮放";
      renderer.toneMappingExposure=documentedView?.exposure??1.15;
      if(documentedView){
        const shot=documentedView;
        target.set(...shot.target);
        theta=shot.theta;
        phi=shot.phi;
        if(shot.distance){
          activeCamera=eyeLevel;
          distance=shot.distance*(smallScreen()&&view==="entrance"?1.22:1);
          eyeLevel.fov=shot.fieldOfView;
        } else {
          span=shot.span;
          frameWidth=shot.frameWidth;
        }
      }
      for(const button of viewStrip.querySelectorAll("button"))
        button.setAttribute("aria-pressed",String(button.dataset.modelView===view));
      draw();
    }

    new ResizeObserver(draw).observe(stage);
    canvas.addEventListener("pointerdown",event=>{
      drag={id:event.pointerId,x:event.clientX,y:event.clientY};
      canvas.setPointerCapture(event.pointerId);
    });
    canvas.addEventListener("pointermove",event=>{
      if(drag?.id!==event.pointerId) return;
      theta-=(event.clientX-drag.x)*.011;
      phi=T.MathUtils.clamp(phi+(event.clientY-drag.y)*.01,.18,1.82);
      drag={x:event.clientX,y:event.clientY,id:event.pointerId};
      draw();
    });
    for(const event of ["pointerup","pointercancel","lostpointercapture"])
      canvas.addEventListener(event,()=>{drag=undefined;});
    canvas.addEventListener("wheel",event=>{
      event.preventDefault();
      zoom=T.MathUtils.clamp(zoom*Math.exp(-event.deltaY*.002),.54,3.0);
      draw();
    },{passive:false});
    return {
      open,
      setView,
      setSeparation(value){model?.userData.setSeparation?.(value);draw();}
    };
  }

  function openInspector(opener,requestedView) {
    if(!current) return;
    modelOpener=opener;
    document.getElementById("model-name").textContent=current.name;
    document.getElementById("model-credit").textContent=current.credit;
    sources.replaceChildren(...current.sources.map(([text,href])=>{
      const a=element("a",null,text);
      a.href=href;a.target="_blank";a.rel="noopener noreferrer";
      return a;
    }));
    document.getElementById("separation-control").hidden=current.id!=="boc";
    const views=presetsByPlace[current.id]??[];
    viewStrip.replaceChildren(...views.map(([id,label])=>{
      const button=element("button",null,label);
      button.type="button";
      button.dataset.modelView=id;
      button.setAttribute("aria-pressed","false");
      button.addEventListener("click",()=>studio?.setView(id));
      return button;
    }));
    viewStrip.hidden=!views.length;
    slider.value="0";
    dialog.showModal();
    const message=document.getElementById("model-message");
    try {
      studio ||= createStudio();
      studio.open(current,requestedView);
      message.hidden=true;
    } catch {
      message.hidden=false;
      message.textContent="此瀏覽器無法載入 WebGL 模型。";
    }
  }

  document.getElementById("inspect").addEventListener("click",event=>openInspector(event.currentTarget));
  document.getElementById("close-model").addEventListener("click",()=>dialog.close());
  dialog.addEventListener("click",event=>{if(event.target===dialog) dialog.close();});
  dialog.addEventListener("close",()=>modelOpener?.focus({preventScroll:true}));
  slider.addEventListener("input",()=>studio?.setSeparation(Number(slider.value)/100));
  document.getElementById("close-detail").addEventListener("click",()=>showDetails(null));
  document.getElementById("overview").addEventListener("click",()=>overview(true));
  mode.addEventListener("click",()=>{
    is3D=!is3D;
    mode.textContent=is3D?"3D":"2D";
    mode.setAttribute("aria-pressed",String(is3D));
    if(!ready) return;
    map.easeTo({pitch:is3D?basePitch:0,bearing:is3D?baseBearing:0,duration:duration(650)});
  });
  makeCatalog();
  startMap();
  const query=new URLSearchParams(location.search);
  const requested=query.get("building");
  if(byId.has(requested)){
    select(requested);
    openInspector(placeControls.get(requested),query.get("view"));
  }
})();
