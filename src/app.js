(() => {
  "use strict";

  const T=window.THREE;
  const landmarks=window.HK_LANDMARKS;
  const byId=new Map(landmarks.map(item=>[item.id,item]));
  const mapMessage=document.getElementById("map-message");
  const progress=document.getElementById("build-progress");
  const hoverName=document.getElementById("hover-name");
  const detail=document.getElementById("detail");
  const mode=document.getElementById("mode");
  const viewHint=document.getElementById("view-hint");
  const dialog=document.getElementById("inspector");
  const stage=document.getElementById("model-stage");
  const slider=document.getElementById("separation");
  const sources=document.getElementById("model-sources");
  const viewStrip=document.getElementById("model-views");
  const modelUsage=document.getElementById("model-usage");
  const waterfront=window.tstSite,central=window.centralSite,districts=[waterfront,central];
  // Viewer views that show lighting rather than daylight: the stage darkens for these.
  const previewViews=["media","night","show"];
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
  const harbourBounds=[[114.1559,22.2769],[114.1923,22.3120]];
  const placeControls=new Map();
  const share=document.getElementById("share");
  // The opening orbit runs until the visitor touches the map; links are only
  // written to the address bar after that.
  let touring=false;
  // The middle button turns the view in jumps, between which MapLibre thinks it stands still.
  let turning=false;
  const moving=()=>turning||map.isMoving();
  let touched=false;
  let current=null;
  let is3D=true;
  let ready=false;
  let map;
  let studio;
  let modelOpener;
  // The model the viewer was last asked to open, so a slow download does not replace a newer choice.
  let modelRequest;
  const smallScreen=()=>matchMedia("(max-width: 760px)").matches;
  const duration=ms=>reduceMotion?0:ms;

  // Viewer buttons come from `views` in landmark.json (a district carries its own). Camera settings for each id come from the model's detailViews.
  const viewsOf=place=>place.views??[];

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
      img.src=`thumbs/${place.id}.png${place.thumbnailVersion?`?v=${place.thumbnailVersion}`:""}`;
      img.alt="";
      img.loading="lazy";
      img.decoding="async";
      img.fetchPriority="low";
      img.width=img.height=52;
      thumbnail.append(img);
      const labels=element("span");
      labels.append(element("span","place-name",place.short||place.name),
                    element("span","place-subtitle",place.english));
      button.append(thumbnail,labels,element("span","place-year",String(place.year??"—")));
      button.addEventListener("click",()=>{
        select(place.id);
        if(!ready) openInspector(button);
        else if(smallScreen()) document.querySelector(".atlas").scrollIntoView({behavior:reduceMotion?"instant":"smooth",block:"start"});
      });
      list.append(button);
      placeControls.set(place.id,button);
    }
  }

  // #boc selects a landmark; #boc@lng,lat,zoom,bearing,pitch also restores the camera.
  function readLink(){
    const match=/^#([a-z0-9-]*)(?:@(-?[\d.]+),(-?[\d.]+),([\d.]+),(-?[\d.]+),([\d.]+))?$/.exec(location.hash);
    if(!match) return {};
    const view=match[2]?match.slice(2).map(Number):null;
    return {place:byId.get(match[1]),view:view?.every(Number.isFinite)?view:null};
  }
  // Once the view rests: Safari refuses more than a hundred of these in half a minute.
  let linkTimer;
  const writeLink=()=>{clearTimeout(linkTimer);linkTimer=setTimeout(()=>{if(!moving())putLink();},180);};
  function putLink(){
    if(!ready) return;
    const centre=map.getCenter();
    const hash=`#${current?.id??""}@${centre.lng.toFixed(5)},${centre.lat.toFixed(5)},${map.getZoom().toFixed(2)},${Math.round(map.getBearing())},${Math.round(map.getPitch())}`;
    history.replaceState(null,"",location.pathname+location.search+hash);
  }
  function followLink(){
    const {place,view}=readLink();
    if(place) showDetails(place);
    if(ready&&view){
      endTour();
      const [lng,lat,zoom,bearing,pitch]=view;
      map.jumpTo({center:[lng,lat],zoom,bearing,pitch,padding:{top:0,right:0,bottom:0,left:0}});
    }else if(ready&&place) select(place.id);
    return Boolean(place||view);
  }
  function endTour(){
    touched=true;
    if(!touring) return;
    touring=false;
    map.stop();
  }
  // A slow turn around the Tsim Sha Tsui waterfront, where the models are densest.
  const openingView=()=>({center:[114.1722,22.2951],pitch:58,bearing:-24,zoom:15.85+Math.log2(map.getCanvas().clientWidth/960),padding:{top:0,right:0,bottom:0,left:0}});
  function startTour(){
    if(touched||current||dialog.open||reduceMotion||document.hidden) return;
    touring=true;
    map.easeTo({bearing:map.getBearing()+58,duration:38000,easing:t=>.5-.5*Math.cos(Math.PI*t),essential:false});
  }

  function showDetails(place) {
    current=place;
    for(const [id,control] of placeControls)
      control.setAttribute("aria-pressed",String(id===place?.id));
    // The list scrolls on its own beside the map on wide screens.
    if(place&&!smallScreen()) placeControls.get(place.id)?.scrollIntoView({block:"nearest"});
    detail.hidden=!place;
    if(touched) writeLink();
    if(!place) return;
    document.getElementById("detail-meta").textContent=`${place.district} · ${place.year??"年份未核實"}`;
    document.getElementById("detail-name").textContent=place.name;
    document.getElementById("detail-shape").textContent=place.shape;
  }

  function select(id) {
    const place=byId.get(id);
    showDetails(place);
    if(!ready) return;
    endTour();
    const street=is3D&&place.focusFrom?fromStreet(place):null;
    map.flyTo({
      center:place.pinCoordinates??place.coordinates,
      zoom:smallScreen()?place.focusZoom-.34:place.focusZoom,
      pitch:is3D?(place.focusPitch??50):0,
      bearing:is3D?place.pinBearing:0,
      offset:street?[0,0]:[0,Math.min(100,map.getContainer().clientHeight*.16)],
      padding:{top:0,right:0,bottom:0,left:0},
      duration:duration(975),
      essential:false,
      ...street
    });
  }

  // Metres in the landmark's own frame (x along the front, z towards the street) to a place on the map.
  function localPoint(place,x,z){
    const pt=maplibregl.MercatorCoordinate.fromLngLat(place.coordinates),unit=pt.meterInMercatorCoordinateUnits();
    const offset=vector(x,0,z).applyAxisAngle(vector(0,1,0),-T.MathUtils.degToRad(place.heading));
    pt.x+=offset.x*unit;pt.y+=offset.z*unit;
    return pt.toLngLat();
  }
  // In a narrow street the usual view from above meets the roof across the road. `focusFrom` puts the eye
  // at a point over the street instead, and at the same point whatever the size of the screen.
  function fromStreet(place){
    const {eye:[x,z,height],look}=place.focusFrom,ahead=height*Math.tan(T.MathUtils.degToRad(66));
    const reach=ahead/Math.hypot(look[0]-x,look[1]-z);
    return map.calculateCameraOptionsFromTo(localPoint(place,x,z),height,localPoint(place,x+(look[0]-x)*reach,z+(look[1]-z)*reach),0);
  }

  // The overview is always the harbour: Yau Tsim Mong and the north shore of the island.
  // Fitting every landmark from Tai O to Tseung Kwan O leaves the middle of the view at sea.
  function overview(animate) {
    showDetails(null);
    if(!ready) return;
    map.fitBounds(harbourBounds,{
      bearing:is3D?baseBearing:0,
      pitch:is3D?basePitch:0,
      padding:smallScreen()?{top:65,bottom:63,left:48,right:49}:{top:85,bottom:62,left:97,right:64},
      maxZoom:14.05,
      duration:duration(animate?900:0)
    });
  }

  function addRegionLabels() {
    for(const [label,ll,harbour] of [
      ["維多利亞港",[114.1639,22.2898],true],
      ["西九龍",[114.1618,22.3020]],
      ["油麻地",[114.1737,22.3088]],
      ["尖沙咀",[114.1748,22.29655]],
      ["啟德",[114.2011,22.3269]],
      ["中環",[114.1507,22.2816]],
      ["灣仔",[114.1769,22.2778]],
      ["銅鑼灣",[114.1876,22.2798]],
      ["將軍澳",[114.2577,22.3102]],
      ["昂坪",[113.9084,22.2557]],
      ["大澳",[113.86222,22.25394]]
    ]){
      const el=element("div",harbour?"region-label harbour":"region-label",label);
      el.setAttribute("aria-hidden","true");
      new maplibregl.Marker({element:el,anchor:"center"}).setLngLat(ll).addTo(map);
      map.on("zoom",()=>{el.hidden=map.getZoom()>15.65;});
    }
  }

  let pictures;
  function release(old){
    pictures?.forget(old);
    old.userData.occlusion?.dispose();
    const seen=new Set();
    old.traverse(part=>{
      if(!part.isMesh&&!part.isPoints&&!part.isLine) return;
      if(part.isInstancedMesh)seen.add(part);
      seen.add(part.geometry);
      for(const material of [].concat(part.material)){
        seen.add(material);
        for(const key in material) if(material[key]?.isTexture&&!material[key].isRenderTargetTexture) seen.add(material[key]);
      }
    });
    for(const resource of seen) resource?.dispose?.();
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
    // Nothing moves the scene itself; were it worked out anew each frame, so would be everything in it.
    scene.matrixAutoUpdate=false;
    const camera=new T.Camera();
    const raycaster=new T.Raycaster();
    const inverseProjection=new T.Matrix4();
    const flatLandmarks=new T.Matrix4().makeScale(1,.012,1);
    const near=vector(),far=vector(),projected=vector();
    const candidates=[];
    // Forecourts and street scenery are visible but are not building targets.
    const landscape=new Set();
    window.HK_STUDIO_LIGHT.lamps(scene);
    // A landmark can also list its own non-clickable groups as `scenery` in landmark.json.
    for(const place of landmarks) for(const name of place.scenery??[]) landscape.add(name);
    const isScenery=name=>landscape.has(name);
    // Eye positions of the distant models, whose glass reflects the sky like the close ones.
    const glazed=[];
    // How many landmarks may show their close exterior at once. Several towers fill the screen in a
    // dense district; a phone has neither the memory nor the pixels for more than two.
    const handheld=smallScreen()||matchMedia("(pointer: coarse)").matches;
    let samples=0;
    const lods=[],cache=window.createExteriorCache(old=>{keepShaders(old);release(old);},handheld?2:8,handheld?0:(navigator.deviceMemory??8)>=8?5e8:3e8);
    // Three.js deletes a shader with the last material that uses it, and compiling it again for the next model halts
    // the drawing. One use too many keeps it; there are a few hundred at most, whatever is built and given up.
    const kept=new Set();
    function keepShaders(old){
      old.traverse(part=>{
        for(const material of part.material?[].concat(part.material):[])
          for(const program of renderer.properties.get(material).programs?.values()??[])if(!kept.has(program)){kept.add(program);program.usedTimes++;}
      });
    }
    // Starts the shaders of a hidden model and resolves once the driver has them, at most 1.5 s later.
    // Not compileAsync: it throws if the model is given up, and its materials disposed, while it waits.
    // A few at a time (src/steps.js), and then each is asked for its inputs, which waits for the graphics card.
    // What has been made comes before what is still to be made, so models appear one after another and not all at the end.
    async function shaded(model,wanted=()=>true,later=false){
      if(!renderer)return new Set();
      const rank=later?1:-.5;
      const parts=[],worn=new Set(),programs=new Set(),pause=ms=>new Promise(done=>setTimeout(done,ms));
      model.traverse(part=>{if(part.material)parts.push(part);});
      await work.add((function*(){
        for(let i=0;i<parts.length&&wanted();i+=12){
          const few=parts.slice(i,i+12);
          for(const material of renderer.compile({traverse:see=>few.forEach(see),traverseVisible(){}},camera,scene))worn.add(material);
          yield;
        }
      })(),rank);
      if(wanted())for(const material of worn)for(const program of renderer.properties.get(material).programs?.values()??[])programs.add(program);
      const from=performance.now();
      // To ask is to wait for all that was sent to the card before: seldom while the map moves.
      while(wanted()&&performance.now()-from<1500&&[...programs].some(program=>!program.isReady()))await pause(moving()?250:20);
      await work.add((function*(){for(const program of programs){if(!wanted())return;if(program.isReady()){program.getUniforms();yield;}}})(),rank);
      return worn;
    }
    async function compiled(model,wanted=()=>true,later=false){
      const worn=await shaded(model,wanted,later),pause=ms=>new Promise(done=>setTimeout(done,ms));
      if(later||!renderer)return;
      // Its pictures go to the card during the next few frames, not all in the one that first shows it.
      const mine=new Set();
      if(wanted())for(const material of worn)for(const value of [...picturesOf(material),...Object.values(renderer.properties.get(material).uniforms??{}).map(u=>u?.value)])
        if(value?.isTexture&&value.version>0&&value.image&&!value.isRenderTargetTexture){mine.add(value);uploads.add(value);}
      const since=performance.now();
      while(wanted()&&performance.now()-since<1500&&[...mine].some(picture=>uploads.has(picture))){map.triggerRepaint();await pause(20);}
      for(const picture of mine)uploads.delete(picture);
      if(wanted())emptyCanvases(worn,model);
    }
    // Streets the visitor starts with are shown as soon as their shaders are made: the card would otherwise hold up the
    // first picture for half a second. Their pictures are seen to when the opening is over.
    const settled=models=>{
      const all=()=>Promise.all(models.map(model=>compiled(model)));
      if(moved)return all();
      setTimeout(all,4000);return Promise.all(models.map(model=>shaded(model)));
    };
    // The card has its own copy of the pictures of a finished model; the canvases they were painted on are as large again,
    // twice over. Those are emptied, except where another model may ask for them (HK_KEPT).
    function emptyCanvases(materials,model){
      const seen=new Map();
      for(const material of materials)for(const picture of [...picturesOf(material),...Object.values(renderer.properties.get(material).uniforms??{}).map(u=>u?.value)]){
        if(!(picture?.isTexture&&picture.image instanceof HTMLCanvasElement))continue;
        const there=renderer.properties.get(picture);
        seen.set(picture.source,(seen.get(picture.source)??true)&&Boolean(there.__webglTexture)&&there.__version===picture.version&&!window.HK_KEPT.has(picture));
      }
      const done=new Set([...seen].filter(([{data},there])=>there&&data.width).map(([source])=>source));
      pictures.adopt(model,done);
      for(const {data} of done)data.width=data.height=0;
    }
    let moved=false;
    const uploads=new Set();
    // A twin (map-batching.js) reads its pictures from the first.
    const picturesOf=material=>{const list=[];for(const key in material)if(material[key]?.isTexture)list.push(material[key]);return list;};
    // The shade of a model is a block of up to 14 MB (occlusion.js): it goes a megabyte at a time.
    const blocks=[];
    window.HK_OCCLUSION.upload=(cells,by)=>by===renderer&&renderer?new Promise(done=>{blocks.push({cells,done,at:0});map.triggerRepaint();}):null;
    function uploadBlock(block){
      const {cells}=block,{image}=cells,gl=renderer.getContext(),one=cells.format===T.RedFormat,format=one?gl.RED:gl.RGBA,layer=image.width*image.height*(one?1:4);
      const fresh=!block.made;if(fresh)block.made=gl.createTexture();
      renderer.state.bindTexture(gl.TEXTURE_3D,block.made);
      if(fresh){
        gl.texStorage3D(gl.TEXTURE_3D,1,one?gl.R8:gl.RGBA8,image.width,image.height,image.depth);
        for(const name of ["MIN_FILTER","MAG_FILTER"])gl.texParameteri(gl.TEXTURE_3D,gl["TEXTURE_"+name],gl.LINEAR);
        for(const name of ["S","T","R"])gl.texParameteri(gl.TEXTURE_3D,gl["TEXTURE_WRAP_"+name],gl.CLAMP_TO_EDGE);
      }
      for(const [name,value] of [["UNPACK_FLIP_Y_WEBGL",false],["UNPACK_PREMULTIPLY_ALPHA_WEBGL",false],["UNPACK_ALIGNMENT",1]])gl.pixelStorei(gl[name],value);
      const n=Math.min(image.depth-block.at,Math.max(1,Math.floor(1e6/layer)));
      gl.texSubImage3D(gl.TEXTURE_3D,0,0,0,block.at,image.width,image.height,n,format,gl.UNSIGNED_BYTE,image.data.subarray(block.at*layer,(block.at+n)*layer));
      if((block.at+=n)<image.depth)return false;
      // From here on three.js takes it for one of its own.
      Object.assign(renderer.properties.get(cells),{__webglTexture:block.made,__webglInit:true,__version:cells.version});
      cells.addEventListener("dispose",()=>{gl.deleteTexture(block.made);renderer.properties.remove(cells);});
      block.done();
      return true;
    }
    function upload(){
      const from=performance.now();
      if(blocks.length){if(uploadBlock(blocks[0]))blocks.shift();map.triggerRepaint();}
      for(const picture of uploads){if(performance.now()-from>(moved?3:12))return;uploads.delete(picture);renderer.initTexture(picture);}
    }
    // Everything that takes long is done here, in the pauses between frames: little of it while the map moves.
    // Until the visitor first moves it, the opening view is to be complete soon, and nothing else is begun.
    map.on("movestart",event=>{if(event.originalEvent)moved=true;});
    const laying=()=>streets.some(street=>street.busy||street.growing);
    const work=window.createWorkQueue(later=>later&&(moving()&&!touring||laying())?0:moving()?5:moved?16:40);
    // Once the map rests, the close models round the visitor are made ready one by one, nearest first, so the next
    // drag or turn finds them standing. Not on a phone, nor for someone who saves data.
    let resting;
    const thrifty=handheld||navigator.connection?.saveData;
    function lookAhead(){
      if(thrifty||!cache.roomy())return;
      if(moving()||work.busy()){resting=setTimeout(lookAhead,300);return;}
      let next,most=0;
      for(const lod of lods){const wish=lod.wants();if(wish>most){most=wish;next=lod;}}
      if(next){next.ahead();map.triggerRepaint();}
    }
    // A landmark stands still once it is made: where its thousands of parts are is worked out once, here, and those
    // with a `tick` (the hands of a clock) again after it, in boc-map-lod.js. When all of it is out of sight three.js
    // is not even asked to look through its parts.
    const standing=[],sight=new T.Frustum(),hidden=[],extent=new T.Box3();
    function still(model){
      model.updateMatrixWorld(true);model.matrixWorldAutoUpdate=false;
      const whole={model,bounds:new T.Box3().setFromObject(model).expandByScalar(5),far:0};
      standing.push(whole);
      // Solid parts wholly above the ground go before the street, which then need not be worked out behind them.
      model.traverse(part=>{
        part.whole=whole;
        if(!part.isMesh||part.renderOrder||[].concat(part.material).some(m=>m.transparent||!m.depthWrite||!m.depthTest||m.blending!==T.NormalBlending))return;
        if(extent.copy(part.boundingBox??part.geometry.boundingBox).applyMatrix4(part.matrixWorld).min.y>.4)part.userData.overGround=true;
      });
    }
    function hideUnseen(projection){
      sight.setFromProjectionMatrix(projection);
      for(let i=standing.length-1;i>=0;i--){
        const {model,bounds}=standing[i];
        standing[i].far=bounds.distanceToPoint(siteEye);
        if(!model.parent)standing.splice(i,1);
        else if(model.visible&&!sight.intersectsBox(bounds)){model.visible=false;hidden.push(model);}
      }
    }
    function showAgain(){for(const model of hidden)model.visible=true;hidden.length=0;}
    // Parts of the distant models that would cover well under a pixel are not drawn.
    // They are switched by layer, leaving each generator's own visibility flags alone.
    // A part returns before it reaches the size at which it was dropped.
    const details=[],detailPoint=new T.Vector4();
    const addDetails=(parts,whole)=>details.push({parts,copies:parts.map(({mesh})=>({mesh,sizes:mesh.userData.copySizes})).filter(one=>one.sizes),centre:whole.center,radius:whole.radius,hidden:0,scale:0});
    const dropBelow=.4,restoreAt=.5;
    function cullDetail(projection,width){
      const e=projection.elements;
      const perMetre=.5*width*Math.hypot(e[0],e[8]),depthPerMetre=Math.hypot(e[3],e[7],e[11]);
      for(const item of details){
        const {parts}=item;
        detailPoint.set(item.centre.x,item.centre.y,item.centre.z,1).applyMatrix4(projection);
        // Scale at the nearest point of the landmark, in CSS pixels per metre.
        const depth=detailPoint.w-item.radius*depthPerMetre;
        const scale=depth>1e-9?perMetre/depth:Infinity;
        // The same for the copies within one draw, a little later; looked at again once the scale is a tenth other.
        if(!(Math.abs(scale/item.scale-1)<.1)){
          item.scale=scale;
          for(const {mesh,sizes} of item.copies){
            let low=0,high=sizes.length;
            while(low<high){const mid=low+high>>1;if(sizes[mid]*scale*1.1>=dropBelow)low=mid+1;else high=mid;}
            mesh.count=low;
          }
        }
        while(item.hidden<parts.length&&parts[item.hidden].size*scale<dropBelow) parts[item.hidden++].mesh.layers.mask=0;
        while(item.hidden>0&&parts[item.hidden-1].size*scale>=restoreAt) parts[--item.hidden].mesh.layers.mask=1;
      }
    }
    function* addLandmark(place){
      const model=yield* window.stepsOf(window.buildHongKongLandmark,place.id,"map");
      const here=maplibregl.MercatorCoordinate.fromLngLat(place.coordinates,0);
      const ratio=here.meterInMercatorCoordinateUnits()/metre;
      // A model whose origin is not at street level says how far to lift it (metres, before scaling).
      const datum=model.userData.mapDatum??place.mapDatum??0;
      model.position.set((here.x-origin.x)/metre,.7+datum*ratio,(here.y-origin.y)/metre);
      model.rotation.y=-T.MathUtils.degToRad(place.heading);
      model.scale.multiplyScalar(ratio);
      // Nothing in a map model moves after this point, so its meshes can share draw calls.
      const meshes=yield* window.stepsOf(window.batchLandmarkForMap,model,isScenery);
      // Only now: frames are drawn in between, and the shade in its corners is worked out from what the first one sees.
      scene.add(model);
      const bounds=new T.Box3();
      for(const mesh of meshes) bounds.expandByObject(mesh);
      const target={place,meshes,bounds,center:bounds.getCenter(vector())};
      candidates.push(target);
      const view=model.userData.facade?.view;
      if(view?.onMap){
        model.updateMatrixWorld(true);
        view.toLocal.copy(model.matrixWorld).invert();
        view.onMap.value=true;
        glazed.push(view);
      }
      cover(model,meshes);still(model);
      const whole=new T.Box3().setFromObject(model).getBoundingSphere(new T.Sphere());
      addDetails(model.userData.sizedParts,whole);
      // Close exteriors are built on the way in: half of them take under 50 ms, and waiting for the view to
      // settle left the distant model filling the screen. During a gesture only those about to be needed near
      // the middle of the view are built; the rest wait, since the slowest take a quarter of a second.
      const options={scene,base:model,target,isScenery,repaint:()=>map.triggerRepaint(),cache,
        busy:due=>moving()&&!touring&&!due,
        still,warm:compiled,work:steps=>work.add(steps),early:handheld?1:.6,
        blend:()=>samples>1};
      // `closeUp` in landmark.json: [reference span in metres, mid pixels, close pixels].
      // A generator that has not adopted makeHKFinishes has no finished exterior to swap in.
      if(place.closeUp&&model.userData.facade)lods.push(window.createLandmarkLod(options,place.closeUp));
      // It is shown once its shaders are there. Drawn before that, the page would stand still and wait for them.
      model.visible=false;
      return compiled(model).then(()=>{model.visible=true;map.triggerRepaint();});
    }
    // The surrounding city is extruded here from the map's own building outlines, one
    // outline at a time, so that any outline standing where a model stands can be left out.
    // The tiles merge unrelated buildings into one feature, which rules out a style layer.
    // Asked of every corner of every building around, so the zones are kept by the 128 m squares they touch.
    const zones=new Map(),zoneBox=new T.Box3(),square=v=>Math.floor(v/128),squareOf=(i,j)=>(i+4096)*8192+j+4096;
    function putZone(zone){
      const xs=[],zs=[];
      for(const lx of [zone.minX,zone.maxX])for(const lz of [zone.minZ,zone.maxZ]){xs.push(zone.x+lx*zone.cos+lz*zone.sin);zs.push(zone.z-lx*zone.sin+lz*zone.cos);}
      for(let i=square(Math.min(...xs));i<=square(Math.max(...xs));i++)for(let j=square(Math.min(...zs));j<=square(Math.max(...zs));j++){
        const key=squareOf(i,j);
        if(zones.has(key))zones.get(key).push(zone);else zones.set(key,[zone]);
      }
    }
    function cover(model,meshes){
      // Measured with the heading taken off, so the box stays tight to the building.
      const turn=model.rotation.y;
      model.rotation.y=0;model.updateMatrixWorld(true);
      zoneBox.makeEmpty();
      for(const mesh of meshes) zoneBox.expandByObject(mesh);
      model.rotation.y=turn;model.updateMatrixWorld(true);
      if(zoneBox.isEmpty()) return;
      const margin=6,x=model.position.x,z=model.position.z;
      const zone={x,z,cos:Math.cos(turn),sin:Math.sin(turn),
        minX:zoneBox.min.x-x-margin,maxX:zoneBox.max.x-x+margin,minZ:zoneBox.min.z-z-margin,maxZ:zoneBox.max.z-z+margin};
      addZone(zone);
    }
    function addZone(zone){
      putZone(zone);
      // A model built after the city around it was raised: redo the blocks that reach it.
      const reach=Math.hypot(Math.max(-zone.minX,zone.maxX),Math.max(-zone.minZ,zone.maxZ));
      for(let index=cityChunks.length-1;index>=0;index--){
        const {centre,radius}=cityChunks[index];
        if(Math.hypot(centre.x-zone.x,centre.z-zone.z)<radius+reach) dropChunk(index);
      }
      for(const cell of farCells.values())if(Math.hypot(cell.x-zone.x,cell.z-zone.z)<cell.radius+reach)farQueue.add(cell);
      if(farQueue.size)map.triggerRepaint();
    }
    // How far a point lies inside an outline; less than nothing outside it.
    function depth(ring,x,z){
      let near=Infinity,inside=false;
      for(let i=0,j=ring.length-1;i<ring.length;j=i++){
        const [ax,az]=ring[j],[bx,bz]=ring[i],vx=bx-ax,vz=bz-az,t=Math.max(0,Math.min(1,((x-ax)*vx+(z-az)*vz)/(vx*vx+vz*vz||1)));
        near=Math.min(near,Math.hypot(x-ax-vx*t,z-az-vz*t));
        if((az>z)!==(bz>z)&&x<(ax-bx)*(z-bz)/(az-bz)+bx) inside=!inside;
      }
      return inside?near:-near;
    }
    function covered(x,z){
      const near=zones.get(squareOf(square(x),square(z)));
      if(near)for(const zone of near){
        const dx=x-zone.x,dz=z-zone.z;
        const lx=dx*zone.cos-dz*zone.sin,lz=dx*zone.sin+dz*zone.cos;
        if(lx>=zone.minX&&lx<=zone.maxX&&lz>=zone.minZ&&lz<=zone.maxZ&&(!zone.ring||depth(zone.ring,lx,lz)>=0)) return true;
      }
      return false;
    }
    const city=new T.Group();
    // ?alone leaves the surrounding blocks out, so the inspect tool can photograph a landmark from the street.
    const inspectId=new URLSearchParams(location.search).get("alone");
    const alone=inspectId!==null;
    city.visible=false;
    scene.add(city);
    // Unlit and outside tone mapping: the massing keeps the map's own muted palette.
    const cityMaterial=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,toneMapped:false});
    const cityLow=new T.Color("#2b3f4a"),cityHigh=new T.Color("#435c6e"),cityTint=new T.Color();
    const cityKeys=new Set(),cityQueue=[],cityChunks=[];
    const cityBudget=2200000;
    let cityOn=false,cityStale=true,cityFrame=0,cityTimer=0,cityTriangles=0,batch=null;
    // The same city from afar: a box for each building (tools/far-city.mjs), always there. The boxes of a tile give way
    // to its outlines once those stand, and stand in again when the view draws back or the outlines are let go.
    const farCells=new Map(),farQueue=new Set(),cityCells=new Set(),farGroup=new T.Group(),farBox=new T.BoxGeometry(1,1,1).translate(0,.5,0);
    scene.add(farGroup);
    const farMaterial=new T.MeshBasicMaterial({toneMapped:false});
    farMaterial.onBeforeCompile=shader=>{
      // Shaded like the walls and roofs of extrude().
      shader.vertexShader=shader.vertexShader.replace("#include <color_vertex>",`#include <color_vertex>
        vec3 farOut=normalize((instanceMatrix*vec4(normal,0.)).xyz);
        vColor.xyz*=normal.y>.5?1.2:(.86-.11*farOut.x-.166*farOut.z)*mix(.74,1.,position.y);`);
    };
    const cellOf=(lng,lat)=>{const n=2**14;return `${Math.floor((lng+180)/360*n)}/${Math.floor((1-Math.asinh(Math.tan(lat*Math.PI/180))/Math.PI)/2*n)}`;};
    function raiseFar(){
      const size=1/2**14/metre;
      for(const [x,y,text] of window.HK_FAR_CITY){
        const bytes=Uint8Array.from(atob(text),c=>c.charCodeAt(0)),list=[];
        for(let i=0;i<bytes.length;i+=7){
          const [a,b,c,wide,deep,turn,high]=bytes.subarray(i,i+7);
          list.push({x:(x+((a<<4)+(b>>4)+.5)/4096)*size-origin.x/metre,z:(y+(((b&15)<<8)+c+.5)/4096)*size-origin.y/metre,wide,deep,turn:turn/256*Math.PI,high:high*2});
        }
        const cell={x:(x+.5)*size-origin.x/metre,z:(y+.5)*size-origin.y/metre,radius:size,list,mesh:null,near:false};
        farCells.set(`${x}/${y}`,cell);farQueue.add(cell);
      }
      window.HK_FAR_CITY=null;
      map.triggerRepaint();
    }
    // A few tiles in a frame: those nearest to the view first on arrival, later those a new model has touched.
    function syncFar(close){
      const started=performance.now(),turn=new T.Quaternion(),up=vector(0,1,0),at=vector(),wide=vector(),matrix=new T.Matrix4();
      for(const cell of farQueue){
        if(performance.now()-started>5){map.triggerRepaint();break;}
        farQueue.delete(cell);
        cell.mesh??=new T.InstancedMesh(farBox,farMaterial,cell.list.length);
        let n=0,top=0;
        for(const b of cell.list){
          const c=Math.cos(b.turn),s=Math.sin(b.turn);
          let inside=covered(b.x,b.z)?2:0;
          for(const [u,v] of [[1,1],[1,-1],[-1,1],[-1,-1]])if(inside<2&&covered(b.x+(u*b.wide*c-v*b.deep*s)*.45,b.z+(u*b.wide*s+v*b.deep*c)*.45))inside++;
          if(inside>1)continue;
          cell.mesh.setMatrixAt(n,matrix.compose(at.set(b.x,0,b.z),turn.setFromAxisAngle(up,-b.turn),wide.set(b.wide,b.high,b.deep)));
          cell.mesh.setColorAt(n++,cityTint.copy(cityLow).lerp(cityHigh,Math.min(1,b.high/260)));
          top=Math.max(top,b.high);
        }
        cell.mesh.count=n;cell.mesh.instanceMatrix.needsUpdate=true;if(n)cell.mesh.instanceColor.needsUpdate=true;
        cell.mesh.boundingSphere=new T.Sphere(vector(cell.x,top/2,cell.z),Math.hypot(cell.radius*.75,top/2));
        if(!cell.mesh.parent)farGroup.add(cell.mesh);
      }
      for(const cell of farCells.values())if(cell.mesh)cell.mesh.visible=cell.mesh.count>0&&!(close&&cell.near);
    }
    // Every outline seen in these tiles stands now.
    function settleCells(){
      for(const key of cityCells){const cell=farCells.get(key);if(cell)cell.near=true;}
      cityCells.clear();map.triggerRepaint();
    }
    function extrude(polygon,height,base,key,cell){
      const rings=[];
      for(const ring of polygon){
        const points=[];
        for(let i=0;i<ring.length-1;i++){
          const mx=(180+ring[i][0])/360;
          const my=(180-180/Math.PI*Math.log(Math.tan(Math.PI/4+ring[i][1]*Math.PI/360)))/360;
          points.push(new T.Vector2((mx-origin.x)/metre,(my-origin.y)/metre));
        }
        if(points.length>=3) rings.push(points);
        else if(!rings.length) return;
      }
      const outer=rings[0];
      let inside=0,minX=Infinity,maxX=-Infinity,minZ=Infinity,maxZ=-Infinity;
      for(const point of outer){
        if(covered(point.x,point.y)) inside++;
        minX=Math.min(minX,point.x);maxX=Math.max(maxX,point.x);minZ=Math.min(minZ,point.y);maxZ=Math.max(maxZ,point.y);
      }
      if(inside*2>=outer.length||covered((minX+maxX)/2,(minZ+maxZ)/2)) return;
      batch||={positions:[],colours:[],indices:[],keys:[],cells:new Set()};
      const {positions,colours,indices}=batch;
      batch.keys.push(key);batch.cells.add(cell);
      cityTint.copy(cityLow).lerp(cityHigh,Math.min(1,height/260));
      const push=(x,y,z,shade)=>{positions.push(x,y,z);colours.push(cityTint.r*shade,cityTint.g*shade,cityTint.b*shade);};
      for(const points of rings){
        let area=0;
        for(let i=0;i<points.length;i++){const a=points[i],b=points[(i+1)%points.length];area+=a.x*b.y-b.x*a.y;}
        const sign=area<0?-1:1;
        for(let i=0;i<points.length;i++){
          const a=points[i],b=points[(i+1)%points.length];
          const dx=b.x-a.x,dz=b.y-a.y,length=Math.hypot(dx,dz)||1;
          // Walls facing the north-west read lighter, as if lit from over the harbour.
          const shade=.86+.2*((dz*sign/length)*-.55+(-dx*sign/length)*-.83);
          const first=positions.length/3;
          push(a.x,base,a.y,shade*.74);push(b.x,base,b.y,shade*.74);push(b.x,height,b.y,shade);push(a.x,height,a.y,shade);
          indices.push(first,first+1,first+2,first,first+2,first+3);
        }
      }
      const roof=positions.length/3;
      for(const points of rings) for(const point of points) push(point.x,height,point.y,1.2);
      for(const face of T.ShapeUtils.triangulateShape(outer,rings.slice(1))) indices.push(roof+face[0],roof+face[1],roof+face[2]);
    }
    function dropChunk(index){
      const [gone]=cityChunks.splice(index,1);
      city.remove(gone.mesh);gone.mesh.geometry.dispose();
      for(const key of gone.keys) cityKeys.delete(key);
      for(const key of gone.cells){const cell=farCells.get(key);if(cell)cell.near=false;}
      cityTriangles-=gone.triangles;
      cityStale=true;
      clearTimeout(cityTimer);
      if(cityOn) cityTimer=setTimeout(scanCity,140);
    }
    function finishBatch(){
      if(!batch?.indices.length){batch=null;return;}
      const geometry=new T.BufferGeometry();
      geometry.setAttribute("position",new T.Float32BufferAttribute(batch.positions,3));
      geometry.setAttribute("color",new T.Float32BufferAttribute(batch.colours,3));
      geometry.setIndex(new T.Uint32BufferAttribute(batch.indices,1));
      geometry.computeBoundingSphere();
      const mesh=new T.Mesh(geometry,cityMaterial);
      city.add(mesh);
      const triangles=batch.indices.length/3;
      cityChunks.push({mesh,keys:batch.keys,cells:batch.cells,triangles,centre:geometry.boundingSphere.center,radius:geometry.boundingSphere.radius});
      cityTriangles+=triangles;
      batch=null;
      // Far districts are let go once the total grows; they are rebuilt when revisited.
      const here=maplibregl.MercatorCoordinate.fromLngLat(map.getCenter(),0);
      const cx=(here.x-origin.x)/metre,cz=(here.y-origin.y)/metre;
      while(cityTriangles>cityBudget&&cityChunks.length>1){
        let farthest=0,reach=-1;
        cityChunks.forEach((chunk,index)=>{
          const distance=(chunk.centre.x-cx)**2+(chunk.centre.z-cz)**2;
          if(distance>reach){reach=distance;farthest=index;}
        });
        dropChunk(farthest);
      }
      map.triggerRepaint();
    }
    function cityStep(){
      cityFrame=0;
      const started=performance.now();
      while(cityQueue.length&&performance.now()-started<5){
        extrude(...cityQueue.pop());
        if(batch&&batch.positions.length>150000) finishBatch();
      }
      if(cityQueue.length) cityFrame=requestAnimationFrame(cityStep);
      else{finishBatch();settleCells();}
    }
    function scanCity(){
      if(!cityOn||!cityStale||!is3D||map.getZoom()<14) return;
      cityStale=false;
      for(const feature of map.querySourceFeatures("openmaptiles",{sourceLayer:"building"})){
        const {render_height:height,render_min_height:base=0,hide_3d:outline}=feature.properties;
        // Tiles of a lower zoom, towards the horizon, hold the same buildings merged and cut down: the boxes do better.
        if(!(height>0)||outline||(feature._vectorTileFeature?._z??14)<14) continue;
        const polygons=feature.geometry.type==="Polygon"?[feature.geometry.coordinates]:feature.geometry.coordinates;
        for(const polygon of polygons){
          const ring=polygon[0];
          const key=`${ring[0][0]},${ring[0][1]},${ring.length},${height}`,cell=cellOf(...ring[0]);
          cityCells.add(cell);
          if(cityKeys.has(key)) continue;
          cityKeys.add(key);
          cityQueue.push([polygon,height,Math.min(base,height),key,cell]);
        }
      }
      if(!cityFrame){if(cityQueue.length) cityFrame=requestAnimationFrame(cityStep);else settleCells();}
    }
    function startCity(){
      cityOn=true;
      map.on("sourcedata",event=>{
        if(event.sourceId!=="openmaptiles"||!event.tile) return;
        cityStale=true;
        clearTimeout(cityTimer);
        cityTimer=setTimeout(scanCity,140);
      });
      map.on("moveend",scanCity);
      scanCity();
      window.HK_LOADER.files(window.HK_FAR_SCRIPTS).then(raiseFar).catch(error=>console.warn("遠處的城市未能載入",error));
    }
    // Landmarks in or near the view are built first, a few per frame, and `done` runs when
    // they stand. The rest follow one at a time while the page is idle, nearest first, so
    // the opening seconds are not spent building places on the far side of the territory.
    function buildAll(done){
      // Only the diagnostic ?alone=<id> shot omits other hand-built landmarks.
      // A bare ?alone retains its original behaviour of hiding generic blocks.
      const queue=byId.has(inspectId)?[byId.get(inspectId)]:[...landmarks],total=queue.length;
      const span=place=>{
        const centre=maplibregl.MercatorCoordinate.fromLngLat(map.getCenter(),0);
        const here=maplibregl.MercatorCoordinate.fromLngLat(place.coordinates,0);
        return Math.hypot(here.x-centre.x,here.y-centre.y)/metre;
      };
      const inView=place=>{
        const distance=span(place);
        if(place===current||distance<1800) return true;
        if(distance>14000) return false;
        const canvas=map.getCanvas(),point=map.project(place.coordinates);
        return point.x>-.35*canvas.clientWidth&&point.x<1.35*canvas.clientWidth&&point.y>-.35*canvas.clientHeight&&point.y<1.35*canvas.clientHeight;
      };
      const nearestFirst=list=>list.sort((a,b)=>(a===current?-1:b===current?1:span(a)-span(b)));
      const urgent=nearestFirst(queue.filter(inView)),rest=queue.filter(place=>!urgent.includes(place));
      let waiting=total+1;
      const report=()=>{
        const left=--waiting;
        progress.hidden=!left;
        progress.firstElementChild.style.transform=`scaleX(${1-left/total})`;
        map.triggerRepaint();
      };
      const whenIdle=window.requestIdleCallback?work=>requestIdleCallback(work,{timeout:700}):work=>setTimeout(work,90);
      // Each landmark's map scripts are fetched just before it is built (src/landmarks/<id>/*.js).
      // One that fails to load is left out; the rest of the map still stands.
      const loader=window.HK_LOADER,skipped=new Set();
      const fetchScripts=place=>loader.load(place.id,"map").catch(error=>{skipped.add(place);console.warn(place.name+"未能載入",error);});
      const build=async(place,later)=>{
        if(!skipped.has(place))await work.add(addLandmark(place),later).catch(error=>console.warn(place.name+"未能建成",error));
        report();
      };
      function later(){
        if(!rest.length) return;
        whenIdle(()=>{
          nearestFirst(rest);
          // While the visitor moves the view, only what is coming into sight.
          if(moving()&&!touring&&!inView(rest[0])){setTimeout(later,250);return;}
          // The next few are fetched while this one builds, so idle time is not spent on the network.
          for(const place of rest.slice(1,4)) loader.prefetch(place.id,"map");
          const place=rest.shift();
          fetchScripts(place).then(()=>{
            build(place,!inView(place)).then(later);
          });
        });
      }
      // Everything in view is fetched together before the first of it is built, and stands before a close model is begun.
      Promise.all(urgent.map(fetchScripts)).then(()=>{report();return Promise.all(urgent.map(place=>build(place,-1)));}).then(()=>{done();later();});
    }
    // The street layer has no pick meshes. Its metre frame is shared with
    // the inspector, independent of the active pair of high-detail buildings.
    const anchor=maplibregl.MercatorCoordinate.fromLngLat(waterfront.coordinates);
    const siteScale=anchor.meterInMercatorCoordinateUnits()/metre;
    const sitePoint=vector((anchor.x-origin.x)/metre,.7,(anchor.y-origin.y)/metre);
    const siteBounds=new T.Box3(sitePoint.clone().add(vector(-246,-4,-268)),sitePoint.clone().add(vector(679,282,111)));
    const siteFrustum=new T.Frustum(),siteEye=new T.Vector4();
    // The waterfront street model has its own paving and minor buildings.
    putZone({x:sitePoint.x,z:sitePoint.z,cos:1,sin:0,minX:-246,maxX:679,minZ:-268,maxZ:111});
    // After a failed download the street layer waits before trying again, instead of every frame.
    let ground,pending,retire,needed=false,groundRetryAt=0;
    function syncGround(){
      // It stays however far the view draws back; only a phone lets it go, once it is out of sight.
      needed=is3D&&(cityOn||map.getZoom()>=14.67)&&siteFrustum.setFromProjectionMatrix(camera.projectionMatrix).intersectsBox(siteBounds);
      if(ground){
        ground.visible=needed;
        if(needed&&retire){clearTimeout(retire);retire=null;}
        if(!needed&&!retire&&handheld)retire=setTimeout(()=>{
          if(!needed&&ground){scene.remove(ground);release(ground);ground=null;}
          retire=null;
        },24000);
      }
      if(!needed||ground||pending||performance.now()<groundRetryAt)return;
      pending=setTimeout(async()=>{
        try{await Promise.all((waterfront.groundUses??[]).map(id=>window.HK_LOADER.load(id,"close")));}
        catch(error){console.warn("尖沙咀街面未能載入",error);groundRetryAt=performance.now()+30000;pending=null;return;}
        pending=null;
        if(!needed||ground)return;
        ground=window.buildTstGround(true);
        ground.position.copy(sitePoint);ground.scale.setScalar(siteScale);
        scene.add(ground);ground.updateMatrixWorld(true);
        // Paving, kerbs, street furniture and trees: several hundred static meshes that
        // share a few dozen materials. None of it is clickable.
        window.batchLandmarkForMap(ground,()=>true);
        const whole=new T.Box3().setFromObject(ground).getBoundingSphere(new T.Sphere());
        addDetails(ground.userData.sizedParts,whole);
        ground.userData.facade.view.toLocal.copy(ground.matrixWorld).invert();
        ground.userData.alignStreet();
        map.triggerRepaint();
      },0);
    }
    // Street surfaces between the landmarks: fetched and built when the view first comes near.
    // `blocks` is the area whose ordinary buildings are modelled too; the plain city leaves it out.
    const streets=window.HK_STREETS.map(({id,coordinates,box,blocks,within,scripts,planting=[],props=[]})=>{
      const at=maplibregl.MercatorCoordinate.fromLngLat(coordinates),scale=at.meterInMercatorCoordinateUnits()/metre;
      const point=vector((at.x-origin.x)/metre,.32,(at.y-origin.y)/metre);
      return {id,box,blocks,within,scripts,planting,props,scale,point,bounds:new T.Box3(vector(box[0],-1,box[1]).multiplyScalar(scale).add(point),vector(box[2],blocks?250:30,box[3]).multiplyScalar(scale).add(point)),model:null,since:0,retryAt:0,replantAt:0};
    });
    const streetEye=vector(0,0,0);
    function syncStreets(){
      siteFrustum.setFromProjectionMatrix(camera.projectionMatrix);
      const zoom=map.getZoom();
      for(const street of streets){
        const near=!alone&&siteFrustum.intersectsBox(street.bounds),wanted=is3D&&near;
        if(street.model){
          // Everything stays at every zoom and comes in over a second when it arrives.
          const show=wanted?Math.min(1,(performance.now()-street.since)/900):0;
          if(wanted&&performance.now()-street.since<900)map.triggerRepaint();
          street.model.visible=show>0;street.model.userData.eye.copy(siteEye);street.model.userData.show(show);
          if(street.walks){street.walks.userData.show(show);street.walks.scale.y=street.scale*Math.max(show,.001);}
          if(street.trees){
            // Leaves are fetched once the view is close.
            const close=wanted&&zoom>=16;
            street.trees.visible=show>0;street.trees.scale.y=street.scale*Math.max(show,.001);
            if(close&&!street.leaves){street.leaves="asked";window.HK_LOADER.loadProps(street.props,"close").then(()=>{street.leaves="here";map.triggerRepaint();}).catch(()=>{street.leaves="";});}
            if(wanted)street.trees.userData.update(streetEye.copy(siteEye).sub(street.point).divideScalar(street.scale),close&&street.leaves==="here");
          }
          if(street.city){
            // These stand at once in the colours of the plain city and take on their own.
            street.city.visible=wanted;street.city.userData.eye.copy(siteEye);street.city.userData.show(show);
          }
        }
        // From afar these wait until the landmarks of the opening view stand.
        if(!wanted||zoom<14&&!cityOn)continue;
        const again=()=>{setTimeout(()=>map.triggerRepaint(),30100);return performance.now()+30000;};
        if(!street.model&&!street.busy&&performance.now()>=street.retryAt){
          street.busy=true;
          // The district under the middle of the screen comes first, its neighbours with the landmarks, in turn,
          // and one a kilometre off, across the harbour, after them: the plain city stands there meanwhile.
          const middle=maplibregl.MercatorCoordinate.fromLngLat(map.getCenter(),0),x=(middle.x-origin.x)/metre,z=(middle.y-origin.y)/metre,{min,max}=street.bounds;
          const away=Math.hypot(Math.max(min.x-x,0,x-max.x),Math.max(min.z-z,0,z-max.z)),rank=away?away>1000?0:-1:-2;
          // The planted beds of the surface come from the list of trees, if that arrives.
          Promise.all([window.HK_LOADER.files(street.scripts,street.id),window.HK_LOADER.files(street.planting).catch(()=>{})]).then(()=>{
            return work.add((function*(){
              const parts=[yield* window.stepsOf(window.buildStreetGround,street.id,{box:street.box})];yield;
              parts.push(window.HK_WALKWAYS?.[street.id]&&(yield* window.stepsOf(window.buildWalkways,street.id,{box:street.box})));yield;
              parts.push(street.blocks&&(yield* window.stepsOf(window.buildStreetBlocks,street.id)));
              return parts;
            })(),rank);
          }).then(async parts=>{for(const part of parts)if(part)window.HK_WEAR.all(part);await settled(parts.filter(Boolean));return parts;}).then(([model,walks,city])=>{
            street.model=model;
            model.position.copy(street.point);model.scale.setScalar(street.scale);
            scene.add(model);model.updateMatrixWorld(true);street.since=performance.now();
            if(walks){
              street.walks=walks;
              walks.position.copy(street.point);walks.scale.setScalar(street.scale);scene.add(walks);walks.updateMatrixWorld(true);
            }
            if(city){
              street.city=city;
              const [minX,minZ,maxX,maxZ]=street.blocks.map(v=>v*street.scale);
              city.position.copy(street.point);city.scale.setScalar(street.scale);scene.add(city);
              addZone({x:street.point.x,z:street.point.z,cos:1,sin:0,minX,maxX,minZ,maxZ,ring:street.within?.map(p=>p.map(v=>v*street.scale))});
              // The map cuts outlines a little differently: a building centred on the edge, or a tower beyond it on a podium
              // within, would keep its plain copy. Each of these clears its own place.
              const [x0,z0,x1,z1]=street.blocks,rim=street.within??[[x0,z0],[x1,z0],[x1,z1],[x0,z1]];
              for(const r of window.HK_BLOCK_DATA[street.id]){
                const xs=r[8][0].filter((_,i)=>i%2===0),zs=r[8][0].filter((_,i)=>i%2),cx=(Math.min(...xs)+Math.max(...xs))/20,cz=(Math.min(...zs)+Math.max(...zs))/20,near=2*street.scale;
                if(depth(rim,cx,cz)<3)addZone({x:street.point.x+cx*street.scale,z:street.point.z+cz*street.scale,cos:1,sin:0,minX:-near,maxX:near,minZ:-near,maxZ:near});
              }
            }
            map.triggerRepaint();
          }).catch(error=>{console.warn("街面未能載入",error);street.retryAt=again();}).finally(()=>{street.busy=false;});
        }
        // The trees are extra: streets and buildings stand without them.
        if(street.props.length&&street.model&&!street.trees&&!street.growing&&performance.now()>=street.replantAt){
          street.growing=true;
          Promise.all([window.HK_LOADER.loadProps(street.props,"map"),window.HK_LOADER.files(street.planting)]).then(()=>{
            const trees=window.buildStreetTrees(street.id);
            return settled([trees]).then(()=>trees);
          }).then(trees=>{
            street.trees=trees;
            trees.position.copy(street.point);trees.scale.setScalar(street.scale);scene.add(trees);trees.updateMatrixWorld(true);map.triggerRepaint();
          }).catch(error=>{console.warn("街樹未能載入",error);street.replantAt=again();}).finally(()=>{street.growing=false;});
        }
      }
    }
    let renderer;
    let rendered=false,minuteTimer;
    function pick(point,padding=0){
      if(!rendered) return null;
      const canvas=map.getCanvas();
      const x=2*point.x/canvas.clientWidth-1;
      const y=1-2*point.y/canvas.clientHeight;
      near.set(x,y,-1).applyMatrix4(inverseProjection);
      far.set(x,y,1).applyMatrix4(inverseProjection);
      const direction=far.sub(near);
      raycaster.far=direction.length();
      raycaster.set(near,direction.normalize());
      let nearest=Infinity,place=null;
      for(const target of candidates){
        if(!raycaster.ray.intersectsBox(target.bounds)) continue;
        const hit=raycaster.intersectObjects(target.meshes,false)[0];
        if(hit&&hit.distance<nearest){
          nearest=hit.distance;
          place=target.place;
        }
      }
      if(!place&&padding){
        // Small landmarks can fall between screen pixels in the full harbour view.
        let closest=padding*padding;
        for(const target of candidates){
          projected.copy(target.center).applyMatrix4(camera.projectionMatrix);
          if(Math.abs(projected.z)>1) continue;
          const dx=(projected.x-x)*canvas.clientWidth/2;
          const dy=(projected.y-y)*canvas.clientHeight/2;
          const distance=dx*dx+dy*dy;
          if(distance<closest){closest=distance;place=target.place;}
        }
      }
      return place;
    }
    const layer={
      id:"landmark-models",
      type:"custom",
      renderingMode:"3d",
      onAdd(host,gl){
        renderer=new T.WebGLRenderer({canvas:host.getCanvas(),context:gl,antialias:true});
        pictures=window.createPictureStore(renderer,{work,wake:()=>map.triggerRepaint()});
        // Solid things: before all others what stands wholly over the ground. Then the nearest model first, as it hides much
        // of the rest, and within it program by program, material by material, where three.js goes by the material alone.
        const programs=[],programOf=({material})=>programs[material.id]??=renderer.properties.get(material).currentProgram?.id;
        const low=({object})=>object.userData.overGround?0:1,far=({object})=>object.whole?.far??0;
        renderer.setOpaqueSort((a,b)=>a.groupOrder-b.groupOrder||low(a)-low(b)||a.renderOrder-b.renderOrder||far(a)-far(b)||(programOf(a)??0)-(programOf(b)??0)||a.material.id-b.material.id||a.z-b.z||a.id-b.id);
        renderer.autoClear=false;
        // Asking the graphics card for the log of every shader costs a third of a second. The tools and `npm start` do.
        renderer.debug.checkShaderErrors=!window.HK_PACKED;
        renderer.outputColorSpace=T.SRGBColorSpace;
        renderer.toneMapping=T.ACESFilmicToneMapping;
        renderer.toneMappingExposure=1.12;
        samples=gl.getParameter(gl.SAMPLES);
      },
      render(gl,matrix){
        camera.projectionMatrix.fromArray(matrix).multiply(sceneToWorld);
        if(!is3D&&map.getPitch()<2) camera.projectionMatrix.multiply(flatLandmarks);
        inverseProjection.copy(camera.projectionMatrix).invert();
        syncGround();
        siteEye.set(0,0,1,0).applyMatrix4(inverseProjection).divideScalar(siteEye.w);
        for(const view of glazed) view.eye.copy(siteEye);
        cache.eye.copy(siteEye);
        if(ground?.visible){
          ground.userData.facade.view.eye.copy(siteEye);
          ground.userData.streetEye.copy(ground.userData.facade.view.eye);
        }
        const width=map.getCanvas().clientWidth;
        syncStreets();
        // Drawn back to where a small house is under a pixel, the boxes alone are the city.
        const close=map.getZoom()>=13.3;
        city.visible=is3D&&close&&!alone;farGroup.visible=is3D&&!alone;
        if(farGroup.visible)syncFar(close);
        cullDetail(camera.projectionMatrix,width);
        // Three Central towers can be in view at once. Rank first to avoid
        // loading and evicting the same hidden mid-distance glazing in a loop.
        for(const lod of lods)lod.measure(camera.projectionMatrix,width,is3D);
        lods.sort((a,b)=>b.priority()-a.priority());
        for(let i=lods.length-1;i>=0;i--)lods[i].update(inverseProjection,i<cache.limit);
        if(!minuteTimer&&lods.some(l=>l.clockVisible())){
          minuteTimer=setTimeout(()=>{minuteTimer=0;map.triggerRepaint()},60030-Date.now()%60000);
        }
        clearTimeout(resting);resting=setTimeout(lookAhead,500);
        rendered=true;
        pictures.tend(camera.projectionMatrix,map.getCanvas().width,!moving());
        renderer.resetState();
        renderer.clearStencil();   // the map's own marks; the street makes its own (surface.js)
        upload();
        hideUnseen(camera.projectionMatrix);
        renderer.render(scene,camera);
        showAgain();
      },
      onRemove(){clearTimeout(cityTimer);cancelAnimationFrame(cityFrame);clearTimeout(pending);clearTimeout(retire);if(ground)release(ground);clearTimeout(minuteTimer);clearTimeout(resting);work.clear();for(const lod of lods)lod.stop();cache.clear();renderer?.dispose();}
    };
    return {layer,pick,buildAll,startCity};
  }

  function addMapSelection(pick){
    const canvas=map.getCanvas();
    const container=map.getContainer();
    let hoverFrame=0;
    function clearHover(){
      cancelAnimationFrame(hoverFrame);
      hoverFrame=0;
      container.classList.remove("has-building-hover");
      hoverName.hidden=true;
    }
    map.on("mousemove",event=>{
      if(hoverFrame||(map.isMoving()&&!touring)||event.originalEvent.buttons) return;
      hoverFrame=requestAnimationFrame(()=>{
        hoverFrame=0;
        const place=pick(event.point,3);
        container.classList.toggle("has-building-hover",Boolean(place));
        hoverName.hidden=!place;
        if(!place) return;
        hoverName.textContent=place.short||place.name;
        // Keep the name beside the pointer and inside the map.
        const flip=event.point.x>canvas.clientWidth-190;
        hoverName.style.transform=`translate(${Math.round(event.point.x+(flip?-14:16))}px,${Math.round(event.point.y+18)}px)${flip?" translateX(-100%)":""}`;
      });
    });
    map.on("movestart",clearHover);
    canvas.addEventListener("mouseleave",clearHover);
    map.on("click",event=>{
      if(event.originalEvent.target!==canvas||dialog.open) return;
      const place=pick(event.point,smallScreen()?10:3);
      if(!place) return;
      clearHover();
      showDetails(place);
      openInspector(canvas);
    });
  }

  function addMapRotation() {
    const canvas=map.getCanvas();
    const container=map.getContainer();
    let drag;
    function finishRotation(){
      if(!drag) return;
      const pointerId=drag.id;
      drag=undefined;turning=false;
      map.triggerRepaint();if(touched)writeLink();
      container.classList.remove("is-rotating");
      if(canvas.hasPointerCapture(pointerId)) canvas.releasePointerCapture(pointerId);
    }
    canvas.addEventListener("pointerdown",event=>{
      if(event.pointerType!=="mouse"||event.button!==1) return;
      event.preventDefault();
      map.stop();
      canvas.setPointerCapture(event.pointerId);
      turning=true;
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
    // Say once how to turn the view; it goes away as soon as the visitor has done it.
    let turned=false;
    try{turned=localStorage.getItem("hk-turned")==="1";}catch{}
    if(!turned){
      viewHint.textContent=matchMedia("(pointer: coarse)").matches?"雙指旋轉、上下滑動可改變視角":"按住右鍵拖曳可旋轉視角";
      viewHint.hidden=false;
      const learned=event=>{
        if(!event.originalEvent) return;
        viewHint.hidden=true;
        map.off("rotatestart",learned);map.off("pitchstart",learned);
        try{localStorage.setItem("hk-turned","1");}catch{}
      };
      map.on("rotatestart",learned);map.on("pitchstart",learned);
    }
  }

  // On a sharp screen whose graphics card cannot keep up, the picture is drawn with fewer pixels while it moves and with
  // all of them as soon as it rests. Where that does not help, it is not done again.
  const sharpness=()=>Math.min(window.devicePixelRatio||1,2);
  function keepUp(){
    // The middle one of the last frames, so a halt while something loads does not count.
    const slow=32,gaps=[],middle=()=>[...gaps].sort((a,b)=>a-b)[gaps.length>>1];
    let last=0,before=0,rest,useless=false;
    const restore=()=>{
      if(!before)return;
      if(moving()){rest=setTimeout(restore,160);return;}
      before=gaps.length=0;map.setPixelRatio(sharpness());
    };
    map.on("render",()=>{
      const now=performance.now(),gap=now-last;last=now;
      if(!moving()||touring)return;
      if(before){clearTimeout(rest);rest=setTimeout(restore,160);}
      if(useless||gap>250)return;
      gaps.push(gap);
      if(gaps.length<24)return;
      const typical=middle();
      if(before){if(typical>before*.88)useless=true;}
      else if(typical>slow&&sharpness()>1.2){
        before=typical;gaps.length=0;rest=setTimeout(restore,160);
        setTimeout(()=>{if(before)map.setPixelRatio(Math.max(1,sharpness()*.62));});
      }
      if(gaps.length)gaps.shift();
    });
  }

  // MapLibre calls its labels out of date whenever it draws within a third of a second of placing them, even if nothing
  // has moved, and then draws for a third of a second more: twenty pictures for the one a finished model asks for. Where
  // the view and the labels are those that were placed, they are up to date.
  function calmLabels(){
    const {style}=map,index=style?.crossTileSymbolIndex;
    if(!style?._updatePlacement||!index?.addLayer)return;
    const {addLayer}=index,place=style._updatePlacement;let changed=false;
    index.addLayer=function(...given){const new_=addLayer.apply(this,given);changed||=new_;return new_;};
    style._updatePlacement=function(view,...given){
      const {placement:before}=this,known=before&&!before.stale;changed=false;
      const dirty=place.call(this,view,...given),{placement}=this,placed=placement?.transform?.mercatorMatrix;
      if(!dirty||changed||!known||placement!==before||!placement.stale||!placed||!this.pauseablePlacement?.isDone())return dirty;
      if(!view.mercatorMatrix.every((v,i)=>v===placed[i]))return dirty;
      placement.stale=false;
      return placement.hasTransitions(performance.now());
    };
  }

  function startMap() {
    Object.assign(window.HK_OCCLUSION,{repaint(){studio?.draw();map?.triggerRepaint();},most:smallScreen()?1.2e6:3.6e6,workers:!smallScreen()&&navigator.hardwareConcurrency>=6?2:1});
    try {
      map=new maplibregl.Map({
        container:"map",
        style:window.HK_MAP_STYLE,
        center:[114.1654,22.2895],
        zoom:13.3,pitch:basePitch,bearing:baseBearing,
        minZoom:10.6,maxZoom:22,maxPitch:67,antialias:true,
        // Phones report a ratio of 3; drawing nine pixels per point costs more than it shows.
        pixelRatio:sharpness(),
        // Covers Hong Kong including northern New Territories and Sai Kung (matches tools/registry.mjs bounds).
        maxBounds:[[113.79,22.14],[114.45,22.58]],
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
    map.addControl(new maplibregl.AttributionControl({compact:true,customAttribution:"樓高：地政總署"}),"bottom-right");
    let vectorDataSeen=false;
    // A phone may take the graphics card away from a page in the background, and with it the only copy of the pictures
    // (emptyCanvases). The page is opened again at the same view; its files are all at hand.
    map.on("webglcontextrestored",()=>{putLink();location.reload();});
    map.on("sourcedata",event=>{
      if(event.sourceId==="openmaptiles" && event.tile?.state==="loaded") vectorDataSeen=true;
    });
    const loadTimer=setTimeout(()=>{
      if(!ready) mapMessage.textContent="正在等候地圖圖磚。單體模型可從地標目錄開啟。";
    },6500);
    // The models do not depend on the base map's tiles, so they start as soon as the style
    // is in place instead of waiting for the first tiles to arrive.
    const begin=()=>{
      clearTimeout(loadTimer);
      addRegionLabels();
      let buildAll,startCity;
      try {
        const landmarkModels=landmarkLayer();
        map.addLayer(landmarkModels.layer);
        addMapSelection(landmarkModels.pick);
        ({buildAll,startCity}=landmarkModels);
      } catch {
        mapMessage.textContent="地圖已載入。請從地標目錄開啟單體模型。";
        return;
      }
      ready=true;
      mapMessage.hidden=true;
      map.on("moveend",()=>{
        map.triggerRepaint();
        if(touring) touring=false;
        else if(touched) writeLink();
      });
      addMapRotation();keepUp();calmLabels();
      let opening=false;
      // A link that names a place or a camera counts as the visitor's own choice.
      if(followLink()) touched=true;
      else if(current) select(current.id);
      else if(query.get("map")==="tst"||query.get("building")==="tst")focusWaterfront();
      else if(byId.get(query.get("map"))?.mapShot){
        const place=byId.get(query.get("map"));
        // Local X/Z offset, bearing, pitch and zoom for a 960 CSS pixel map, then the lowest zoom
        // a narrow screen may fall back to. `mapShotViews` holds variants chosen by ?view=.
        const [x,z,bearing,pitch,zoom,lowest=16.72]=place.mapShotViews?.[query.get("view")]??place.mapShot;
        const width=map.getCanvas().clientWidth;
        map.jumpTo({center:localPoint(place,x,z),bearing,pitch,zoom:T.MathUtils.clamp(zoom+Math.log2(width/960),lowest,zoom+.35)});
      }else if(query.get("map")==="overview"||reduceMotion) overview(false);
      else{opening=true;map.jumpTo(openingView());}
      buildAll(()=>{
        document.getElementById("map").dataset.ready="true";
        // The models in view now know the ground they cover, so the city can be raised around them.
        startCity();
        if(opening) startTour();
      });
    };
    // For the tools: the first full frame with base-map tiles has been drawn.
    map.once("load",()=>{document.getElementById("map").dataset.tiles="true";});
    if(map.isStyleLoaded()) begin();
    else map.once("style.load",begin);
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

  function focusWaterfront(){
    if(!ready)return;
    if(!is3D){is3D=true;mode.textContent="3D";mode.setAttribute("aria-pressed","true");}
    map.jumpTo({center:[114.17226,22.29428],pitch:47,bearing:5,zoom:16.03+Math.log2(map.getCanvas().clientWidth/960),padding:{top:0,right:0,bottom:0,left:0}});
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
    const lights=window.HK_STUDIO_LIGHT.rig(renderer,scene,smallScreen()?1536:3072),key=lights.key;
    let model, place, phi, theta, zoom, span, target, frameWidth, distance, activeCamera, currentView;
    // How far the view may be slid: the model's bounds with a margin.
    const roam=new T.Box3();
    let frameWidthPx=0,frameHeightPx=0,motionFrame=0;

    let clockTimer;
    dialog.addEventListener("close",()=>{clearTimeout(clockTimer);cancelAnimationFrame(motionFrame);giveUp();});
    // Several events may come between two frames; the model is drawn once.
    let asked=0;
    function drawSoon(){asked||=requestAnimationFrame(()=>{asked=0;draw();});}
    function draw() {
      if(!shown||!dialog.open) return;
      if(model.userData.tick){
        clearTimeout(clockTimer);
        model.userData.tick();
        clockTimer=setTimeout(draw,60030-Date.now()%60000);
      }
      const w=stage.clientWidth,h=stage.clientHeight;
      if(!w||!h) return;
      if(w!==frameWidthPx||h!==frameHeightPx){
        renderer.setSize(w,h,false);
        frameWidthPx=w;frameHeightPx=h;
      }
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

    function animatePreview(animate,controllable){
      cancelAnimationFrame(motionFrame);
      viewStrip.querySelector("[data-playback]")?.remove();
      if(!animate)return;
      let previous,elapsed=0,playing=false;
      const toggle=controllable?element("button"):null;
      function renderFrame(now){
        if(!dialog.open||!playing)return;
        elapsed+=Math.min(.15,(now-(previous??now))/1000);
        previous=now;
        animate(elapsed);
        draw();
        motionFrame=requestAnimationFrame(renderFrame);
      }
      function play(running){
        playing=running;
        previous=undefined;
        cancelAnimationFrame(motionFrame);
        if(toggle)toggle.textContent=playing?"暫停動畫":"播放動畫";
        if(playing)motionFrame=requestAnimationFrame(renderFrame);
      }
      if(toggle){
        toggle.type="button";
        toggle.dataset.playback="";
        toggle.addEventListener("click",()=>play(!playing));
        viewStrip.append(toggle);
      }
      play(!reduceMotion);
    }

    // The page stays awake while a model is made: a large one takes a second, and its shaders several more on a
    // graphics card that has not seen them before.
    const work=window.createWorkQueue(()=>40,undefined,true);
    // `shown`: the model stands complete. Until then a chosen view is kept in `wantedView`, and nothing is drawn.
    const warmed=new WeakSet();
    let making=null,wantedView,shown=false;
    function giveUp(){making?.job?.cancel();making=null;}
    // The shaders of the model in the light it will stand in, made side by side by the driver; those of its reflection
    // in water too. Then a rehearsal, a few parts at a time on the hidden canvas: shadows, pictures and what the
    // driver leaves until something is first drawn.
    async function warm(wanted){
      const parts=[],programs=new Set(),nothing=new T.Scene(),{properties}=renderer;
      model.traverse(part=>{if(part.material)parts.push(part);});
      const compile=()=>work.add((function*(){
        for(let i=0;i<parts.length&&wanted();i+=12){
          const few=parts.slice(i,i+12);
          for(const material of renderer.compile({traverse:see=>few.forEach(see),traverseVisible(){}},activeCamera,scene))
            for(const program of properties.get(material).programs?.values()??[])programs.add(program);
          yield;
        }
      })());
      await compile();
      const water=parts.find(part=>part.userData.mirror)?.userData.mirror;
      if(water){
        const planes=renderer.clippingPlanes;
        renderer.setRenderTarget(water.target);renderer.clippingPlanes=water.planes;renderer.render(nothing,activeCamera);
        await compile();
        renderer.setRenderTarget(null);renderer.clippingPlanes=planes;renderer.render(nothing,activeCamera);
      }
      const from=performance.now();
      while(wanted()&&performance.now()-from<15000&&[...programs].some(program=>!program.isReady()))await new Promise(done=>setTimeout(done,50));
      const act=new T.Scene(),others=scene.children.filter(one=>one!==model),seen=[];
      scene.updateMatrixWorld();act.matrixWorldAutoUpdate=false;act.environment=scene.environment;
      model.traverseVisible(part=>{if(part.isLight)others.push(Object.create(part,{children:{value:[]}}));else if(part.material)seen.push(Object.create(part,{children:{value:[]},frustumCulled:{value:false}}));});
      const always=seen.filter(part=>part.userData.mirror);
      await work.add((function*(){
        for(let i=0;i<seen.length&&wanted();i+=6){
          act.children=[...others,...new Set([...seen.slice(i,i+6),...always])];
          renderer.shadowMap.needsUpdate=key.castShadow;
          renderer.render(act,activeCamera);
          yield;
        }
      })());
      renderer.shadowMap.needsUpdate=key.castShadow;
    }

    // Keep the last three detailed models. Rebuild evicted entries on demand.
    async function open(spec,requestedView){
      giveUp();wantedView=requestedView;
      if(model) scene.remove(model);
      model=null;shown=false;
      const mine=making={},wanted=()=>making===mine;
      const made=models.get(spec.id)??await (mine.job=work.add(window.stepsOf(window.buildHongKongLandmark,spec.id)));
      mine.job=null;
      models.delete(spec.id);models.set(spec.id,made);
      for(const [id,old] of models){
        if(models.size<=(models.has("tst")||models.has("central")?2:3)) break;
        models.delete(id);
        release(old);
      }
      clearTimeout(clockTimer);
      model=models.get(spec.id);place=spec;
      model.userData.setSeparation?.(0);model.userData.occlusion?.apart(0);
      canvas.setAttribute("aria-label",`${place.name}三維模型`);
      scene.add(model);
      const views=viewsOf(spec),first=()=>views.some(([id])=>id===wantedView)?wantedView:views[0]?.[0]??"orbit";
      if(!warmed.has(made)){
        frame(first());
        await warm(wanted);
        if(!wanted())return false;
        warmed.add(made);
      }
      shown=true;making=null;
      frame(first());
      return true;
    }

    const usage=matchMedia("(pointer: coarse)").matches?"單指旋轉 · 雙指平移與縮放 · 點兩下對準該處":"拖曳旋轉 · 右鍵或 Shift 拖曳平移 · 滾輪縮放 · 雙擊對準該處";
    function frame(view){
      currentView=view;
      cancelAnimationFrame(drift);cancelAnimationFrame(glide);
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
      camera.far=4200;
      eyeLevel.fov=52;
      eyeLevel.far=650;
      activeCamera=camera;
      theta=place.azimuth;
      phi=place.height>120?1.42:1.10;
      zoom=1;
      // A generator's detailViews sets the whole shot for a view. Without one, `viewAngles` in
      // landmark.json can adjust the default framing.
      const documentedView=model.userData.detailViews?.[view];
      const angle=documentedView?null:place.viewAngles?.[view];
      if(angle){
        if(angle.theta!==undefined)theta=angle.theta;
        if(angle.phi!==undefined)phi=angle.phi;
        if(angle.spanByHeight)span=extent.y*angle.spanByHeight;
        if(angle.target)target.set(...angle.target);
        if(angle.distance!==undefined){activeCamera=eyeLevel;distance=angle.distance;}
        if(angle.fieldOfView)eyeLevel.fov=angle.fieldOfView;
      }
      model.userData.setPreviewView?.(view);
      stage.classList.toggle("media-preview",previewViews.includes(view));
      modelUsage.textContent=documentedView?.note??place.viewerNote??usage;
      if(documentedView){
        const mobile=smallScreen();
        const shot=mobile&&documentedView.mobile?{...documentedView,...documentedView.mobile}:documentedView;
        target.set(...shot.target);
        theta=shot.theta;
        phi=shot.phi;
        if(shot.distance){
          activeCamera=eyeLevel;
          distance=shot.distance*(mobile&&view==="entrance"&&!documentedView.mobile?1.22:1);
          eyeLevel.fov=shot.fieldOfView;
          eyeLevel.far=shot.far??650;
        } else {
          span=shot.span;
          frameWidth=shot.frameWidth;
          if(shot.distanceScale){distance=shot.distanceScale;camera.far=distance+4000;}
        }
      }
      // Lighting and shadows come from `viewerLight` (landmark.json, or the district's own spec).
      lights.aim(place,view,{shot:documentedView,target,span,frameWidth});
      for(const button of viewStrip.querySelectorAll("button"))
        button.setAttribute("aria-pressed",String(button.dataset.modelView===view));
      roam.copy(box).expandByScalar(Math.max(extent.x,extent.y,extent.z)*.12).expandByPoint(target);
      if(!shown)return;
      draw();
      animatePreview(documentedView?.animate&&model.userData.advancePreview,documentedView?.controls);
    }

    new ResizeObserver(draw).observe(stage);
    // The controls follow the usual model-viewer conventions:
    //   drag to orbit (the model follows the hand, and keeps drifting briefly on release),
    //   right, middle or Shift drag to slide the view, wheel or pinch to zoom at the pointer,
    //   double-click a spot to bring it to the centre and move in, double-click empty space
    //   or the reset button to return to the view's own framing.
    const pointers=new Map(),across=vector(),upward=vector();
    const ray=new T.Raycaster(),aim=new T.Vector2();
    let pinch=0,drift=0,glide=0,spin={x:0,y:0};
    const metresPerPixel=()=>{
      const h=stage.clientHeight||1;
      return activeCamera===eyeLevel?2*distance*Math.tan(T.MathUtils.degToRad(eyeLevel.fov)/2)/zoom/h
        :Math.max(span,frameWidth/(stage.clientWidth/h))/zoom/h;
    };
    function settle(){cancelAnimationFrame(drift);cancelAnimationFrame(glide);drift=glide=0;}
    function orbit(dx,dy){
      theta-=dx*.007;
      phi=T.MathUtils.clamp(phi-dy*.007,.06,1.78);
    }
    function slide(dx,dy){
      activeCamera.updateMatrixWorld();
      across.setFromMatrixColumn(activeCamera.matrixWorld,0);
      upward.setFromMatrixColumn(activeCamera.matrixWorld,1);
      target.addScaledVector(across,dx).addScaledVector(upward,dy);
      roam.clampPoint(target,target);
    }
    function zoomAt(factor,clientX,clientY){
      const frame=canvas.getBoundingClientRect();
      const x=clientX-frame.left-frame.width/2,y=clientY-frame.top-frame.height/2;
      const before=metresPerPixel();
      zoom=T.MathUtils.clamp(zoom*factor,.5,16);
      const change=before-metresPerPixel();
      slide(x*change,-y*change);
    }
    // Moves the centre of the view and the zoom together over a third of a second.
    function glideTo(point,nextZoom){
      settle();
      const from=target.clone(),startZoom=zoom,started=performance.now();
      const step=now=>{
        const t=reduceMotion?1:Math.min(1,(now-started)/340),eased=1-(1-t)**3;
        target.lerpVectors(from,point,eased);
        zoom=startZoom+(nextZoom-startZoom)*eased;
        draw();
        glide=t<1?requestAnimationFrame(step):0;
      };
      glide=requestAnimationFrame(step);
    }
    function setView(view){if(shown)frame(view);else wantedView=view;}
    function stepZoom(factor){
      if(!shown)return;
      const frame=canvas.getBoundingClientRect();
      settle();
      zoomAt(factor,frame.left+frame.width/2,frame.top+frame.height/2);
      draw();
    }
    canvas.addEventListener("pointerdown",event=>{
      if(!shown)return;
      settle();
      pointers.set(event.pointerId,{x:event.clientX,y:event.clientY,slide:event.button!==0||event.shiftKey});
      canvas.setPointerCapture(event.pointerId);
      canvas.classList.toggle("is-sliding",event.button!==0||event.shiftKey);
      spin={x:0,y:0};
      if(pointers.size===2){
        const [a,b]=[...pointers.values()];
        pinch=Math.hypot(a.x-b.x,a.y-b.y);
      }
    });
    canvas.addEventListener("pointermove",event=>{
      const pointer=pointers.get(event.pointerId);
      if(!pointer) return;
      const dx=event.clientX-pointer.x,dy=event.clientY-pointer.y;
      pointer.x=event.clientX;pointer.y=event.clientY;
      if(pointers.size>=2){
        const [a,b]=[...pointers.values()];
        const scale=metresPerPixel();
        slide(-dx*scale/2,dy*scale/2);
        const apart=Math.hypot(a.x-b.x,a.y-b.y);
        if(pinch>0&&apart>0) zoomAt(apart/pinch,(a.x+b.x)/2,(a.y+b.y)/2);
        pinch=apart;
      }else if(pointer.slide){
        const scale=metresPerPixel();
        slide(-dx*scale,dy*scale);
      }else{
        orbit(dx,dy);
        spin={x:dx,y:dy};
      }
      drawSoon();
    });
    for(const type of ["pointerup","pointercancel","lostpointercapture"])
      canvas.addEventListener(type,event=>{
        const pointer=pointers.get(event.pointerId);
        if(!pointers.delete(event.pointerId)) return;
        pinch=0;
        canvas.classList.remove("is-sliding");
        // A flick keeps turning and eases to rest.
        if(type==="pointerup"&&!pointers.size&&!pointer.slide&&!reduceMotion&&Math.hypot(spin.x,spin.y)>5){
          const coast=()=>{
            spin.x*=.8;spin.y*=.8;
            orbit(spin.x,spin.y);
            draw();
            drift=Math.hypot(spin.x,spin.y)>.25?requestAnimationFrame(coast):0;
          };
          drift=requestAnimationFrame(coast);
        }
      });
    canvas.addEventListener("contextmenu",event=>event.preventDefault());
    canvas.addEventListener("wheel",event=>{
      event.preventDefault();
      if(!shown)return;
      settle();
      // A trackpad pinch arrives as a wheel event with ctrlKey and small steps.
      const step=T.MathUtils.clamp(event.deltaY,-160,160)*(event.ctrlKey?.012:event.deltaMode===1?.05:.0018);
      zoomAt(Math.exp(-step),event.clientX,event.clientY);
      drawSoon();
    },{passive:false});
    canvas.addEventListener("dblclick",event=>{
      if(!shown)return;
      const frame=canvas.getBoundingClientRect();
      aim.set((event.clientX-frame.left)/frame.width*2-1,1-(event.clientY-frame.top)/frame.height*2);
      activeCamera.updateMatrixWorld();
      ray.setFromCamera(aim,activeCamera);
      const hit=ray.intersectObject(model,true).find(({object})=>{
        for(let node=object;node;node=node.parent) if(!node.visible) return false;
        return true;
      });
      if(!hit){if(currentView) setView(currentView);return;}
      const point=hit.point.clone();
      roam.clampPoint(point,point);
      glideTo(point,Math.min(16,Math.max(zoom*2,2.5)));
    });
    document.getElementById("zoom-in").addEventListener("click",()=>stepZoom(1.5));
    document.getElementById("zoom-out").addEventListener("click",()=>stepZoom(1/1.5));
    document.getElementById("reset-view").addEventListener("click",()=>{settle();if(currentView) setView(currentView);});
    dialog.addEventListener("keydown",event=>{
      if(!shown||event.target.matches("input,button,a")&&!["+","=","-","0"].includes(event.key)) return;
      const turn={ArrowLeft:[-28,0],ArrowRight:[28,0],ArrowUp:[0,-22],ArrowDown:[0,22]}[event.key];
      if(turn){event.preventDefault();settle();orbit(...turn);draw();}
      else if(event.key==="+"||event.key==="=") stepZoom(1.3);
      else if(event.key==="-") stepZoom(1/1.3);
      else if(event.key==="0"){settle();if(currentView) setView(currentView);}
    });
    return {
      open,
      draw,
      setView,
      shown:()=>shown,
      setSeparation(value){if(!shown)return;model?.userData.setSeparation?.(value);model?.userData.occlusion?.apart(value);renderer.shadowMap.needsUpdate=key.castShadow;drawSoon();}
    };
  }

  function openInspector(opener,requestedView,spec=current) {
    if(!spec)return;
    const current=spec;
    modelOpener=opener;
    dialog.querySelector(".model-brow").textContent=current.members?"街區模型":"單體模型";
    document.getElementById("model-name").textContent=current.name;
    document.getElementById("model-credit").textContent=current.credit;
    document.getElementById("model-builder").textContent=`建模 · ${current.builtBy||"Zarad0X"}`;
    sources.replaceChildren(...current.sources.map(([text,href])=>{
      const a=element("a",null,text);
      a.href=href;a.target="_blank";a.rel="noopener noreferrer";
      return a;
    }));
    document.getElementById("separation-control").hidden=!current.separationControl;
    const views=viewsOf(current);
    viewStrip.scrollTop=0;
    viewStrip.replaceChildren(...views.map(([id,label])=>{
      const button=element("button",null,label);
      button.type="button";
      button.dataset.modelView=id;
      button.setAttribute("aria-pressed","false");
      button.addEventListener("click",()=>{
        // Until the model has loaded, a chosen view is kept and applied when it opens.
        if(!window.HK_LOADER.ready(current.id,"viewer")){requestedView=id;return;}
        studio?.setView(id);
      });
      return button;
    }));
    const jump=(spec,label,view)=>{
      const btn=element("button","district-link",label);
      btn.type="button";btn.addEventListener("click",()=>openInspector(opener,view,spec));
      viewStrip.append(btn);
    };
    // A district lists its members; each member links back to the district view that shows it.
    for(const district of districts)if(current===district)for(const id of district.members){
      const spec=byId.get(id);
      jump(spec,"單體 · "+(district.memberLabels?.[id]??(spec.short||spec.name)));
    }
    for(const district of districts)if(district.members.includes(current.id))
      jump(district,district.linkLabel,district.memberViews?.[current.id]??district.linkView);
    viewStrip.hidden=!views.length;
    slider.value="0";
    if(!dialog.open)dialog.showModal();
    const message=document.getElementById("model-message");
    // Hide the previous model until this one can replace it, so it never shows under the new title.
    const hide=away=>{
      const canvas=stage.querySelector("canvas");
      if(canvas)canvas.style.visibility=away?"hidden":"";
      message.hidden=!away;
      if(away)message.textContent="正在載入模型…";
    };
    const show=async()=>{
      try {
        studio ||= createStudio();
        const opened=studio.open(current,requestedView);
        if(!studio.shown()){hide(true);if(!await opened)return;}
        hide(false);
        if(Number(slider.value))studio.setSeparation(Number(slider.value)/100);
      } catch {
        if(modelRequest!==current)return;
        message.hidden=false;
        message.textContent="此瀏覽器無法載入 WebGL 模型。";
      }
    };
    // The viewer needs the landmark's close scripts (src/landmarks/<id>/close/) and the ground of its
    // street area, and a district needs its members'. They are fetched the first time the model is opened.
    const loader=window.HK_LOADER;
    modelRequest=current;
    if(loader.ready(current.id,"viewer")){show();return;}
    hide(true);
    loader.load(current.id,"viewer").then(()=>{
      if(modelRequest===current&&dialog.open) show();
    },()=>{
      if(modelRequest===current) message.textContent="模型未能載入，請檢查網絡後重新打開。";
    });
  }

  document.getElementById("inspect").addEventListener("click",event=>openInspector(event.currentTarget));
  document.getElementById("close-model").addEventListener("click",()=>dialog.close());
  dialog.addEventListener("click",event=>{if(event.target===dialog) dialog.close();});
  dialog.addEventListener("close",()=>modelOpener?.focus({preventScroll:true}));
  slider.addEventListener("input",()=>studio?.setSeparation(Number(slider.value)/100));
  document.getElementById("close-detail").addEventListener("click",()=>showDetails(null));
  document.getElementById("overview").addEventListener("click",()=>overview(true));
  // Any deliberate input on the map side ends the opening orbit.
  for(const type of ["pointerdown","wheel","keydown"])
    document.querySelector(".atlas").addEventListener(type,endTour,{capture:true,passive:true});
  share.addEventListener("click",async()=>{
    putLink();
    try{
      if(navigator.share&&smallScreen()) await navigator.share({title:document.title,url:location.href});
      else{
        await navigator.clipboard.writeText(location.href);
        share.textContent="已複製";
        setTimeout(()=>{share.textContent="分享";},1600);
      }
    }catch{}
  });
  addEventListener("hashchange",followLink);
  mode.addEventListener("click",()=>{
    is3D=!is3D;
    mode.textContent=is3D?"3D":"2D";
    mode.setAttribute("aria-pressed",String(is3D));
    if(!ready) return;
    map.easeTo({pitch:is3D?basePitch:0,bearing:is3D?baseBearing:0,duration:duration(650)});
  });
  const query=new URLSearchParams(location.search);
  makeCatalog();
  followLink();
  startMap();
  const districtButton=document.getElementById("waterfront");
  districtButton.addEventListener("click",()=>{
    showDetails(null);focusWaterfront();openInspector(districtButton,"harbour",waterfront);
  });
  const centralButton=document.getElementById("central");
  centralButton.addEventListener("click",()=>{
    showDetails(null);
    openInspector(centralButton,"skyline",central);
  });
  const requested=query.get("building");
  if(requested==="central")openInspector(centralButton,query.get("view"),central);
  if(requested==="tst")openInspector(districtButton,query.get("view"),waterfront);
  if(byId.has(requested)){
    select(requested);
    openInspector(placeControls.get(requested),query.get("view"));
  }
})();
