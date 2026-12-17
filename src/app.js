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
  const waterfront=window.tstSite,central=window.centralSite;
  const presetsByPlace={
    tst:waterfront.views,
    avenue:[["walk","海上棧道"],["bay","全段"],["trellis","曲面花架"],["prints","掌印扶欄"],["kiosk","木格小亭"],["steps","觀海座椅"],["jetty","接駁橋"],["night","海旁燈帶"]],
    regent:[["harbour","麗晶酒店"],["ribbon","轉角窗帶"],["lobby","大堂入口"],["palms","棕櫚車道"],["fountain","金色噴泉"],["terrace","海景餐廳"],["pool","泳池花園"],["roof","屋頂退台"],["night","入夜車庭"]],
    rosewood:[["tower","香港瑰麗酒店"],["pier","石柱基座"],["drive","迎賓車庭"],["doors","酒店門廊"],["fins","金屬窗框"],["suite","轉角露台"],["crown","塔冠"],["back","梳士巴利道一側"],["night","維港暮色"]],
    hkmoa:[["gallery","香港藝術館"],["harbour","海港立面"],["loggia","海景長廊"],["folds","波紋牆身"],["entrance","正門空橋"],["poster","東面展牆"],["vents","通風塔"],["roof","玻璃頂層"],["night","夜景"]],
    peninsula:[["hotel","半島酒店"],["court","梳士巴利道立面"],["drive","車廊與迎賓車"],["lions","門前石獅"],["fountain","前庭噴泉"],["arcade","拱廊商店"],["veranda","條紋簷篷"],["tower","塔樓立面"],["roof","雙直升機坪"],["rear","背面與西翼"],["night","夜間窗景"]],
    boc:[["orbit","四座塔體"],["harbour","維港正立面"],["facet","斜撐與幕牆"],["upward","街角仰望"],["joint","鋁框節點"],["crown","塔冠雙桅"],["street","北側廣場"],["arch","石拱門"],["hall","拱頂門廳"],["pool","疊水庭園"],["south","南面車廊"],["night","夜景"]],
    hsbc:[["orbit","斜視"],["north","北立面"],["side","側面退台"],["node","懸掛桁架"],["glazing","外牆窗格"],["roof","天台與吊臂"],["plaza","地面通道"],["stairs","中庭扶梯"],["stephen","銅獅 Stephen"],["stitt","銅獅 Stitt"],["night","德輔道夜景"]],
    hkcec:[["harbour","維港立面"],["roof","飛翼屋頂"],["eaves","翼尖與簷口"],["skylights","天窗與屋脊"],["promenade","金紫荊廣場"],["flower","金紫荊雕塑"],["foyer","弧形玻璃大堂"],["drive","博覽道雨棚"],["garden","中庭花園"],["night","海濱夜景"]],
    clock:[["tower","整座鐘樓"],["clock","鐘盤與鐘亭"],["dial","羅馬字鐘盤"],["belfry","八角鐘亭"],["door","舊站門廊"],["stone","磚石收口"],["pools","水池步道"],["fountain","噴泉與棕櫚"],["night","海旁夜色"]],
    mplus:[["harbour","維港立面"],["podium","懸挑與入口"],["portico","燈下門廊"],["tiles","筒形陶瓦"],["blades","陶瓦百葉"],["roof","天台花園"],["pergola","海景廊架"],["north","鋸齒天窗"],["media","媒體幕牆"]],
    donki:[["arch","百德新街拱門"],["entrance","左側入口"],["corner","記利佐治街角"],["orbit","整幢"]],
    bc:[["plaza","廣場立面"],["corner","眾坊街角與海報"],["kubrick","Kubrick 書店與柱廊"],["entrance","戲院入口"],["foyer","售票大堂"],["orbit","整幢"],["roof","屋頂字牌與機房"],["night","油麻地夜色"]],
    ifc:[["harbour","維港側整幢"],["crown","鏤空塔冠"],["fins","塔冠鋁鰭"],["facade","退台與通風層"],["upward","街角仰望"],["skyline","弧面幕牆"],["entrance","金融街入口"],["canopy","玻璃雨棚"],["foot","大堂正門"],["night","金融街夜景"]],
    victoria:[["overview","網球區"],["court","主場細節"],["exterior","看台外側"]],
    tko:[["waterfront","海濱全段"],["bridge","鋼拱與橋面"],["west","西岸長廊"]],
    k11:[["salisbury","梳士巴利道立面"],["entrance","入口細節"],["harbour","海濱退台"],["portal","海濱通道"],["roofplan","天台俯瞰"],["roof","7樓波希米亞花園"],["nature","8樓自然探索公園"],["threshold","入口門扇"],["folds","摺面天花"],["night","海濱夜廊"],["living","垂直綠牆"],["arches","花園拱廊"],["greenhouse","玻璃溫室"],["marquee","Art House 門楣"],["arthouse","戲院大堂"],["tickets","售票櫃檯"]],
    mandarin:[["connaught","干諾道立面"],["taxi","抵埗"],["lobby","門廳"],["suite","客房細部"],["night","入夜"],["arrival","酒店正門"],["facade","客房窗格"],["chater","遮打道與天橋"],["roof","天台"]],
    coliseum:[["piazza","紅館廣場"],["entrance","綠閘大堂"],["canopy","樹形玻璃雨棚"],["bluegate","藍閘階梯"],["yellow","黃閘與暢運道"],["station","紅磡站一側"],["roof","屋頂與四面"],["night","紅館夜景"]],
    space:[["salisbury","梳士巴利道立面"],["entrance","紅磚台階與入口"],["shell","蛋形穹頂"],["roof","西翼屋面"],["ceramic","穹頂接縫"],["lobby","天象廳入口"],["ramp","無障礙斜道"],["night","夜間掠光"]],
    cultural:[["harbour","海濱立面"],["roof","雙翼屋頂"],["colonnade","斜柱廊"],["entrance","梳士巴利道入口"],["piazza","海濱廣場"],["valley","雙翼天窗"],["landing","大堂門廊"],["arcade","弧形柱廊"],["night","夜間掠光"]],
    xiqu:[["canton","廣東道立面"],["gateway","月洞門"],["atrium","中庭與燈環"],["lantern","紅燈籠穹頂"],["gallery","回廊與座席"],["roof","薄殼屋頂"],["fins","鋁片幕牆"],["night","夜間燈光"]],
    palace:[["plaza","博物館廣場"],["harbour","海濱立面"],["facade","摺面鋁板與中庭"],["gate","朱紅正門"],["lobby","東中庭"],["south","南中庭樓梯"],["west","西中庭與觀景台"],["roof","屋頂"],["night","夜間燈光"]],
    icc:[["harbour","維港塔身"],["show","光影匯演"],["seam","玻璃鱗片"],["hotel","酒店樓層"],["dropoff","車廊入口"],["crown","樓頂與女兒牆"],["facade","幕牆與凹角"],["tail","龍尾雨棚"],["arrival","酒店車廊"],["atrium","九龍站中庭"],["night","夜間燈光"]],
    peak:[["ridge","山脊全景"],["ride","纜車上山"],["portal","駛入上站"],["entry","廣場門廊"],["lookout","觀景長廊"],["north","維港側立面"],["plaza","廣場入口"],["deck","凌霄閣摩天台"],["track","山頂纜車斜軌"],["station","上站月台"],["night","夜間燈光"]],
    taikwun:[["overview","建築群全景"],["parade","檢閱廣場與營房"],["hollywood","荷李活道警察總部"],["magistracy","中央裁判司署"],["prison","監獄操場"],["cast","藝方鑄鋁幕牆"],["steps","立方下的洗衣場石階"],["night","夜間燈光"]],
    hku:[["front","般咸道側立面"],["overview","四個內院俯瞰"],["clock","遮打鐘樓與角塔"],["court","棕櫚庭院"],["entry","正門花崗石樓梯"],["hall","陸佑堂"],["night","夜間燈光"]],
    wheel:[["harbour","維港側全景"],["rotate","摩天輪運轉"],["cabin","吊艙與雙輪緣"],["deck","登艙月台"],["park","海濱公園"],["carousel","經典旋轉木馬"],["piers","中環九、十號碼頭"],["night","夜間燈光"]],
    wts:[["overview","全祠佈局"],["street","龍翔道牌坊"],["entrance","嗇色園山門"],["forecourt","金華分蹟與石階"],["main","大殿和參神平台"],
      ["ridge","大殿屋脊與斗栱"],["altar","大殿內部"],["dragonwall","九龍壁"],["five","三聖堂與五行軸"],["garden","從心苑"]],
    mhh:[["overview","H 形全景"],["street","巴域街立面"],["courtyard","前院與中座"],["corridor","公共走廊"],
      ["terrace","東側花槽與台階"],["rear","後院茶座"],["roof","天台俯瞰"],["exhibit","生活館示範單位"],["night","夜間庭院"]],
    tian:[["summit","木魚峰全景"],["approach","268 級石階"],["terraces","三層圓壇與蓮座"],["sculpture","青銅佛像"],
      ["face","佛面與螺髮"],["palm","無畏印與掌紋"],["devas","六天母獻供"],["top","山坡與中軸俯瞰"],["piazza","昂坪廣場與地壇"],["night","夜間示意"]],
    taio:[["bridge","大涌橋與橋頭"],["overview","兩岸棚屋"],["mechanism","門架、鎖鏈與欄杆"],
      ["creek","水面看吊橋"],["stilts","棚頭與落水梯"],["waterfront","上游水巷與小艇"],["market","街市街"],
      ["lowtide","退潮時的木樁"],["aerial","河道俯瞰"],["night","夜間示意"]],
    cm:[["overview","四面全景"],["queens","皇后大道中入口"],["desvoeux","德輔道中與電車"],["jubilee","租庇利街圓角"],
      ["oasis","中央天井"],["stairs","水磨石大樓梯"],["stalls","原有街市檔位"],["passage","二樓行人通道"],
      ["roof","屋頂俯瞰"],["cutaway","樓層剖看"],["night","夜間街景"]],
    heritage:[["overview","古蹟建築群"],["piazza","梳士巴利道與海圖廣場"],["chart","海圖鑲嵌"],["shops","拱廊櫥窗"],["cascade","庭園水牆"],["banyan","古樹迴梯"],["headquarters","前水警總部立面"],
      ["colonnade","三層拱廊"],["court","主樓內院"],["terraces","弧形露台與石階"],["tower","報時塔"],
      ["fire","舊九龍消防局"],["stable","舊馬廄"],["roof","全場俯瞰"],["night","夜間廣場"]],
    lippo:[["queensway","金鐘道雙塔"],["drake","德立街立面"],["cantilevers","懸挑與內凹幕牆"],["columns","架空巨柱"],
      ["fountains","金鐘道水池與入口"],["lobby","玻璃大堂"],["skywalk","行人天橋"],["roof","雙塔屋頂"],["night","夜間金鐘道"]],
    western:[["front","西港城全景"],["entrance","干諾道石拱"],["tram","電車街角"],["arcade","側牆紅白拱券"],
      ["stairs","角塔石樓梯"],["cloth","布藝商場"],["hall","大舞臺"],["trusses","桁架與天窗"],
      ["roof","角亭與瓦頂"],["cutaway","室內剖看"],["night","夜間街景"]],
    ferry:[["harbour","維港側兩翼"],["street","梳士巴利道入口"],["terminal","雨棚下的兩條航線"],["roof","兩翼屋頂"],
      ["shops","碼頭商舖"],["gate","灣仔航線閘口"],["hall","一樓候船通道"],["grille","星形窗花"],["berth","雙層浮躉與跳板"],["vessel","北星號船身"],["lower","下層船艙"],["cabin","上層船艙"],["arrival","渡輪靠岸"],["departure","離開泊位"],["night","碼頭夜景"]],
    hopewell:[["overlook","灣仔圓塔"],["street","皇后大道東入口"],["escalators","入口扶手電梯"],
      ["hillside","前後街道高差"],["kennedy","堅尼地道17樓入口"],["lobby","17樓升降機大堂"],
      ["lift","雙玻璃觀景升降機"],["cabin","觀景電梯近景"],["crown","環帶塔冠"],["roof","天台圓池"],
      ["restaurant","62樓旋轉餐廳"],["revolve","旋轉座席"],["night","環形夜景"]],
    nanlian:[["garden","園池全景"],["lotus","蓮池與子午橋"],["pavilion","圓滿閣斗栱"],["zi","子橋近景"],["waterfall","蓮池跌水"],
      ["tea","蒼塘與松茶榭"],["fragrance","香海軒四合院"],["mill","水車磨坊"],["gate","烏頭門與影壁"],["link","平橋與志蓮山門"],["night","蓮池夜景"]],
    tsingma:[["orbit","兩岸與大橋"],["elevation","全橋立面"],["mawan","馬灣人工島"],["tsingyi","青衣引橋"],
      ["tower","橋塔近景"],["saddle","主纜與索鞍"],["road","上層公路"],["under","橋底桁架"],["rail","下層鐵路與車道"],["section","雙層剖面"],["night","夜間燈光"]],
    choi:[["courts","停車場天台球場"],["overview","全邨十一座"],["roofs","屋邨佈局俯瞰"],["facade","丹鳳樓彩色立面"],
      ["windows","窗格與通花磚"],["game","籃球架與球場線"],["garden","天台休憩花園"],["parking","紫薇路停車場"],["portal","金碧樓邨口"],
      ["market","金碧街市"],["night","夜間球場"]]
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
  const harbourBounds=[[114.1559,22.2769],[114.1923,22.3120]];
  const placeControls=new Map();
  const share=document.getElementById("share");
  // The opening orbit runs until the visitor touches the map; links are only
  // written to the address bar after that.
  let touring=false;
  let touched=false;
  let current=null;
  let is3D=true;
  let ready=false;
  let map;
  let studio;
  let modelOpener;
  const smallScreen=()=>matchMedia("(max-width: 760px)").matches;
  const duration=ms=>reduceMotion?0:ms;

  // Viewer buttons: the table above for the first landmarks, otherwise the landmark's own
  // `views` in landmarks.js. Camera settings for each id come from the model's detailViews.
  const viewsOf=place=>presetsByPlace[place.id]??place.views??[];

  function lighting(scene) {
    scene.add(new T.HemisphereLight(0xd8edff,0x717f86,2.45));
    const key=new T.DirectionalLight(0xffead0,2.3);
    key.position.set(-100,230,170);
    const rim=new T.DirectionalLight(0xb5e1ff,1.5);
    rim.position.set(135,190,-100);
    scene.add(key,rim);
    return key;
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
      img.src=`thumbs/${place.id}.png${place.thumbnailVersion?`?v=${place.thumbnailVersion}`:place.id==="donki"?"?v=3":""}`;
      img.alt="";
      img.loading="lazy";
      img.decoding="async";
      img.width=img.height=52;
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

  // #boc selects a landmark; #boc@lng,lat,zoom,bearing,pitch also restores the camera.
  function readLink(){
    const match=/^#([a-z0-9-]*)(?:@(-?[\d.]+),(-?[\d.]+),([\d.]+),(-?[\d.]+),([\d.]+))?$/.exec(location.hash);
    if(!match) return {};
    const view=match[2]?match.slice(2).map(Number):null;
    return {place:byId.get(match[1]),view:view?.every(Number.isFinite)?view:null};
  }
  function writeLink(){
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
    document.getElementById("detail-meta").textContent=`${place.district} · ${place.year}`;
    document.getElementById("detail-name").textContent=place.name;
    document.getElementById("detail-shape").textContent=place.shape;
  }

  function select(id) {
    const place=byId.get(id);
    showDetails(place);
    if(!ready) return;
    endTour();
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

  function release(old){
    const seen=new Set();
    old.traverse(part=>{
      if(!part.isMesh&&!part.isPoints&&!part.isLine) return;
      if(part.isInstancedMesh)seen.add(part);
      seen.add(part.geometry);
      for(const material of [].concat(part.material)){
        seen.add(material);
        for(const value of Object.values(material)) if(value?.isTexture&&!value.isRenderTargetTexture) seen.add(value);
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
    const camera=new T.Camera();
    const raycaster=new T.Raycaster();
    const inverseProjection=new T.Matrix4();
    const flatLandmarks=new T.Matrix4().makeScale(1,.012,1);
    const near=vector(),far=vector(),projected=vector();
    const candidates=[];
    // Forecourts and street scenery are visible but are not building targets.
    const landscape=new Set(["regent_street","rosewood_street","hkmoa_street","peninsula_street","boc_gardens","promenade","clock_promenade","expo_promenade","entrance_forecourt",
      "square_paving","prosperous_garden_context","bc_night_lighting","bc_foyer_lights","museum_edges_and_art_park","paterson_and_great_george_streets","studio_only_road_extension",
      "victoria_park_paths","victoria_small_fixtures","tko_scenery","tko_fittings",
      "mandarin_streets","mandarin_street_fittings","mandarin_studio_roads",
      "k11_promenade","k11_water_preview","k11_arthouse_preview",
      "kai_tak_pedestrian_edges","kai_tak_forecourt_fittings",
      "coliseum_piazza_and_podium","coliseum_piazza_fittings","coliseum_station_approach","coliseum_night_lighting","coliseum_foyer_fill_lights",
      "space_museum_site_plaza","space_museum_studio_streets","space_museum_shell_lighting",
      "cultural_centre_piazza","cultural_centre_studio_waterfront","cultural_centre_architectural_lighting",
      "xiqu_canton_road_plaza","xiqu_marine_grade_fins","xiqu_inspection_detail","xiqu_atrium_fill","xiqu_night_lighting",
      "palace_museum_public_plaza","palace_museum_studio_context",
      "palace_museum_inspection_detail","palace_museum_atrium_lighting","palace_museum_night_lighting",
      "icc_station_podium","icc_station_studio_context","icc_inspection_detail",
      "icc_architectural_night","icc_station_internal_lighting",
      "peak_public_plaza","peak_wooded_ridge","peak_tram_approach",
      "peak_inspection_detail","peak_atrium_internal_light","peak_night_lighting",
      "tai_kwun_stepped_heritage_site","tai_kwun_public_passages","tai_kwun_plaza_furnishings",
      "tai_kwun_studio_streets","tai_kwun_night_lighting","tai_kwun_public_interiors",
      "hku_main_entrance_terrace","hku_main_balconies_and_planting","hku_main_studio_slope",
      "hku_main_night_lighting","hku_main_interior_lighting","hku_main_loke_yew_hall","hku_main_granite_stair_hall",
      "wheel_waterfront_context","wheel_vitality_park",
      "wheel_led_night_display","wheel_rim_leds",
      "wts_terraces","wts_planting","wts_altar_interior","mei_ho_site","mei_ho_gardens",
      "mei_ho_furnishings","mei_ho_street_and_hill","mei_ho_museum","mei_ho_lighting","tian_muk_yue_terrain",
      "tian_muk_yue_planting","tian_main_stair","tian_ngong_ping_piazza","tian_night",
      "tai_o_context_buildings","tai_o_streets","tai_o_shore_and_tidal_mud","tai_o_planting",
      "tai_o_boats","tai_o_night","tai_o_water",
      "central_market_streetscape","central_market_tram_and_street_fittings","central_market_footbridges",
      "central_market_market_furnishings","central_market_night_lights","central_market_studio_lights",
      "heritage_1881_streets","heritage_1881_lights","heritage_1881_fittings",
      "lippo_queensway_context","lippo_fittings","lippo_footbridges","lippo_night_lighting","lippo_interior_lighting",
      "western_street_context","western_lighting","choi_hung_context","choi_hung_planting",
      "choi_hung_estate_roads","choi_hung_ground_lanes","choi_hung_street_fixtures","choi_hung_night_lighting",
      "tsingma_landscape","tsingma_lighting","tsingma_scene_traffic","nan_lian_street_context","nan_lian_planting","nan_lian_night_lights","star_ferry_street_context","star_ferry_harbour_water","star_ferry_night_lighting",
      "hopewell_street_context","hopewell_night_lighting","hopewell_distant_skyline","hopewell_rotating_dining_room","hopewell_17f_lift_lobby"]);
    lighting(scene);
    // A landmark can also list its own non-clickable groups as `scenery` in landmarks.js.
    for(const place of landmarks) for(const name of place.scenery??[]) landscape.add(name);
    const isScenery=name=>landscape.has(name);
    const lods=[],cache=window.createExteriorCache(release);
    // Parts of the distant models that would cover well under a pixel are not drawn.
    // They are switched by layer, leaving each generator's own visibility flags alone.
    // A part returns before it reaches the size at which it was dropped.
    const details=[],detailPoint=new T.Vector4();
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
        while(item.hidden<parts.length&&parts[item.hidden].size*scale<dropBelow) parts[item.hidden++].mesh.layers.mask=0;
        while(item.hidden>0&&parts[item.hidden-1].size*scale>=restoreAt) parts[--item.hidden].mesh.layers.mask=1;
      }
    }
    // Reference span in metres, then middle and high thresholds in CSS pixels.
    const levels={avenue:[58,34,75],regent:[129,63,125],rosewood:[64,32,71],heritage:[103,50,116],peninsula:[84,42,91],hkmoa:[139,65,142],ferry:[116,61,139],cultural:[126,67,142],space:[91,47,111],peak:[69,42,105],icc:[62,36,86],mandarin:[52,35,72],clock:[9,11,16],hkcec:[174,108,215],hsbc:[55,38,92],mplus:[117,76,165],ifc:[57,34,80],k11:[170,115,244],coliseum:[104,54,116],xiqu:[94,48,104],bc:[68,36,80],palace:[79,40,92],lippo:[108,34,68],wheel:[62,34,76],hopewell:[113,34,68]};
    function addLandmark(place){
      const model=window.buildHongKongLandmark(place.id,"map");
      const here=maplibregl.MercatorCoordinate.fromLngLat(place.coordinates,0);
      const ratio=here.meterInMercatorCoordinateUnits()/metre;
      const datum=place.id==="ferry"?-model.userData.starFerry.base:place.id==="clock"?.061:0;
      model.position.set((here.x-origin.x)/metre,.7+datum*ratio,(here.y-origin.y)/metre);
      model.rotation.y=-T.MathUtils.degToRad(place.heading);
      model.scale.multiplyScalar(ratio);
      scene.add(model);
      // Nothing in a map model moves after this point, so its meshes can share draw calls.
      const meshes=window.batchLandmarkForMap(model,isScenery);
      const bounds=new T.Box3();
      for(const mesh of meshes) bounds.expandByObject(mesh);
      const target={place,meshes,bounds,center:bounds.getCenter(vector())};
      candidates.push(target);
      cover(model,meshes);
      const whole=new T.Box3().setFromObject(model).getBoundingSphere(new T.Sphere());
      details.push({parts:model.userData.sizedParts,centre:whole.center,radius:whole.radius,hidden:0});
      // Close exteriors are built once the view settles, so a zoom or flight is not interrupted.
      const options={scene,base:model,target,isScenery,repaint:()=>map.triggerRepaint(),cache,busy:()=>map.isMoving()&&!touring};
      if(place.id==="boc")lods.push(window.createBocMapLod(options));
      // The first landmarks have their thresholds in the table above; newer ones carry
      // them as `closeUp` in landmarks.js: [reference span in metres, mid pixels, close pixels].
      // A generator that has not adopted makeHKFinishes has no finished exterior to swap in.
      else if((levels[place.id]??place.closeUp)&&model.userData.facade)lods.push(window.createLandmarkLod(options,levels[place.id]??place.closeUp));
    }
    // The surrounding city is extruded here from the map's own building outlines, one
    // outline at a time, so that any outline standing where a model stands can be left out.
    // The tiles merge unrelated buildings into one feature, which rules out a style layer.
    const zones=[],zoneBox=new T.Box3();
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
      zones.push(zone);
      // A landmark built after the city around it was raised: redo the blocks that reach it.
      const reach=Math.hypot(Math.max(-zone.minX,zone.maxX),Math.max(-zone.minZ,zone.maxZ));
      for(let index=cityChunks.length-1;index>=0;index--){
        const {centre,radius}=cityChunks[index];
        if(Math.hypot(centre.x-x,centre.z-z)<radius+reach) dropChunk(index);
      }
    }
    function covered(x,z){
      for(const zone of zones){
        const dx=x-zone.x,dz=z-zone.z;
        const lx=dx*zone.cos-dz*zone.sin,lz=dx*zone.sin+dz*zone.cos;
        if(lx>=zone.minX&&lx<=zone.maxX&&lz>=zone.minZ&&lz<=zone.maxZ) return true;
      }
      return false;
    }
    const city=new T.Group();
    // ?alone leaves the surrounding blocks out, so the inspect tool can photograph a landmark from the street.
    const alone=new URLSearchParams(location.search).has("alone");
    city.visible=false;
    scene.add(city);
    // Unlit and outside tone mapping: the massing keeps the map's own muted palette.
    const cityMaterial=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,toneMapped:false});
    const cityLow=new T.Color("#2b3f4a"),cityHigh=new T.Color("#435c6e"),cityTint=new T.Color();
    const cityKeys=new Set(),cityQueue=[],cityChunks=[];
    const cityBudget=2200000;
    let cityOn=false,cityStale=true,cityFrame=0,cityTimer=0,cityTriangles=0,batch=null;
    function extrude(polygon,height,base,key){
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
      batch||={positions:[],colours:[],indices:[],keys:[]};
      const {positions,colours,indices}=batch;
      batch.keys.push(key);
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
      cityChunks.push({mesh,keys:batch.keys,triangles,centre:geometry.boundingSphere.center,radius:geometry.boundingSphere.radius});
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
      else finishBatch();
    }
    function scanCity(){
      if(!cityOn||!cityStale||!is3D||map.getZoom()<14) return;
      cityStale=false;
      for(const feature of map.querySourceFeatures("openmaptiles",{sourceLayer:"building"})){
        const {render_height:height,render_min_height:base=0,hide_3d:outline}=feature.properties;
        if(!(height>0)||outline) continue;
        const polygons=feature.geometry.type==="Polygon"?[feature.geometry.coordinates]:feature.geometry.coordinates;
        for(const polygon of polygons){
          const ring=polygon[0];
          const key=`${ring[0][0]},${ring[0][1]},${ring.length},${height}`;
          if(cityKeys.has(key)) continue;
          cityKeys.add(key);
          cityQueue.push([polygon,height,Math.min(base,height),key]);
        }
      }
      if(cityQueue.length&&!cityFrame) cityFrame=requestAnimationFrame(cityStep);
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
    }
    // Landmarks in or near the view are built first, a few per frame, and `done` runs when
    // they stand. The rest follow one at a time while the page is idle, nearest first, so
    // the opening seconds are not spent building places on the far side of the territory.
    function buildAll(done){
      const queue=[...landmarks],total=queue.length;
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
      const report=()=>{
        const left=urgent.length+rest.length;
        progress.hidden=!left;
        progress.firstElementChild.style.transform=`scaleX(${1-left/total})`;
        map.triggerRepaint();
      };
      const whenIdle=window.requestIdleCallback?work=>requestIdleCallback(work,{timeout:700}):work=>setTimeout(work,90);
      function later(){
        if(!rest.length) return;
        whenIdle(()=>{
          nearestFirst(rest);
          // Building takes a frame or more. While the view is moving, whether by the visitor's
          // hand or in the opening turn, only what is coming into sight is worth a dropped frame.
          if(map.isMoving()&&!inView(rest[0])){setTimeout(later,250);return;}
          addLandmark(rest.shift());
          report();
          later();
        });
      }
      function step(){
        const started=performance.now();
        while(urgent.length&&performance.now()-started<8) addLandmark(urgent.shift());
        report();
        if(urgent.length) requestAnimationFrame(step);
        else{done();later();}
      }
      step();
    }
    // The street layer has no pick meshes. Its metre frame is shared with
    // the inspector, independent of the active pair of high-detail buildings.
    const anchor=maplibregl.MercatorCoordinate.fromLngLat(waterfront.coordinates);
    const siteScale=anchor.meterInMercatorCoordinateUnits()/metre;
    const sitePoint=vector((anchor.x-origin.x)/metre,.7,(anchor.y-origin.y)/metre);
    const siteBounds=new T.Box3(sitePoint.clone().add(vector(-246,-4,-268)),sitePoint.clone().add(vector(679,282,111)));
    const siteFrustum=new T.Frustum(),siteEye=new T.Vector4();
    // The waterfront street model has its own paving and minor buildings.
    zones.push({x:sitePoint.x,z:sitePoint.z,cos:1,sin:0,minX:-246,maxX:679,minZ:-268,maxZ:111});
    let ground,pending,retire,needed=false;
    function syncGround(){
      needed=is3D&&map.getZoom()>=(ground?.visible?14.48:14.67)&&siteFrustum.setFromProjectionMatrix(camera.projectionMatrix).intersectsBox(siteBounds);
      if(ground){
        ground.visible=needed;
        if(needed&&retire){clearTimeout(retire);retire=null;}
        if(!needed&&!retire)retire=setTimeout(()=>{
          if(!needed&&ground){scene.remove(ground);release(ground);ground=null;}
          retire=null;
        },24000);
      }
      if(!needed||ground||pending)return;
      pending=setTimeout(()=>{
        pending=null;
        if(!needed)return;
        ground=window.buildTstGround(true);
        ground.position.copy(sitePoint);ground.scale.setScalar(siteScale);
        scene.add(ground);ground.updateMatrixWorld(true);
        // Paving, kerbs, street furniture and trees: several hundred static meshes that
        // share a few dozen materials. None of it is clickable.
        window.batchLandmarkForMap(ground,()=>true);
        ground.userData.facade.view.toLocal.copy(ground.matrixWorld).invert();
        ground.userData.alignStreet();
        map.triggerRepaint();
      },0);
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
        renderer.autoClear=false;
        renderer.outputColorSpace=T.SRGBColorSpace;
        renderer.toneMapping=T.ACESFilmicToneMapping;
        renderer.toneMappingExposure=1.12;
      },
      render(gl,matrix){
        camera.projectionMatrix.fromArray(matrix).multiply(sceneToWorld);
        if(!is3D&&map.getPitch()<2) camera.projectionMatrix.multiply(flatLandmarks);
        inverseProjection.copy(camera.projectionMatrix).invert();
        syncGround();
        if(ground?.visible){
          siteEye.set(0,0,1,0).applyMatrix4(inverseProjection);
          ground.userData.facade.view.eye.set(siteEye.x,siteEye.y,siteEye.z).divideScalar(siteEye.w);
          ground.userData.streetEye.copy(ground.userData.facade.view.eye);
        }
        const width=map.getCanvas().clientWidth;
        // The city rises as the view comes close enough for the tiles to carry heights.
        const rise=is3D?T.MathUtils.smoothstep(map.getZoom(),14,14.6):0;
        city.visible=rise>0&&!alone;
        city.scale.y=Math.max(rise,.001);
        cullDetail(camera.projectionMatrix,width);
        // Three Central towers can be in view at once. Rank first to avoid
        // loading and evicting the same hidden mid-distance glazing in a loop.
        for(const lod of lods)lod.measure(camera.projectionMatrix,width,is3D);
        lods.sort((a,b)=>b.priority()-a.priority());
        for(let i=lods.length-1;i>=0;i--)lods[i].update(inverseProjection,i<cache.limit);
        if(!minuteTimer&&lods.some(l=>l.clockVisible())){
          minuteTimer=setTimeout(()=>{minuteTimer=0;map.triggerRepaint()},60030-Date.now()%60000);
        }
        rendered=true;
        renderer.resetState();
        renderer.render(scene,camera);
      },
      onRemove(){clearTimeout(cityTimer);cancelAnimationFrame(cityFrame);clearTimeout(pending);clearTimeout(retire);if(ground)release(ground);clearTimeout(minuteTimer);for(const lod of lods)lod.stop();cache.clear();renderer?.dispose();}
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

  function startMap() {
    try {
      map=new maplibregl.Map({
        container:"map",
        style:window.HK_MAP_STYLE,
        center:[114.1654,22.2895],
        zoom:13.3,pitch:basePitch,bearing:baseBearing,
        minZoom:10.6,maxZoom:20.5,maxPitch:67,antialias:true,
        // Phones report a ratio of 3; drawing nine pixels per point costs more than it shows.
        pixelRatio:Math.min(window.devicePixelRatio||1,2),
        maxBounds:[[113.79,22.16],[114.33,22.43]],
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
      addMapRotation();
      let opening=false;
      // A link that names a place or a camera counts as the visitor's own choice.
      if(followLink()) touched=true;
      else if(current) select(current.id);
      else if(query.get("map")==="tst"||query.get("building")==="tst")focusWaterfront();
      else if(["boc","hsbc","hkcec","clock","mplus","ifc","k11","peak","icc","mandarin","cultural","ferry","space","peninsula","hkmoa","heritage","avenue","rosewood","regent","coliseum","xiqu","bc","palace","lippo","wheel","hopewell"].includes(query.get("map"))){
        const place=byId.get(query.get("map"));
        // Local X/Z offset, bearing, pitch and zoom for a 960 CSS pixel map.
        const [x,z,bearing,pitch,zoom]={
          avenue:[-31,2,10,62,18.85],regent:[0,4,-22,57,17.96],rosewood:[0,-56,24,50,16.64],
          peninsula:[0,-26,-15,53,17.72],hkmoa:[1,3,17,55,17.9],heritage:[0,21,16,53,18.01],
          ferry:[12,42,62,53,17.91],cultural:[-8,13,32,53,17.84],space:[2,-6,-152,55,18.32],
          peak:[21,-3,-128,56,18.16],icc:[36,-4,-102,57,18.18],mandarin:[-6,14,-138,54,18.21],
          hsbc:[0,-18,-135,61,18.38],hkcec:[0,16,-152,54,17.82],clock:[11,0,-26,55,18.97],
          boc:[0,0,-143,64,19],ifc:[0,-16,-128,62,18.86],
          mplus:[-4,12,37,54,18.02],k11:query.get("view")==="living"?[-85,23,87,65,19.26]:[-41,-4,142,57,18.72],
          coliseum:[-26,20,44,58,17.92],xiqu:[18,12,-46,56,18.12],bc:[10,12,42,57,18.62],palace:[16,14,-52,56,17.95],lippo:[0,40,20,56,17.08],wheel:[6,12,-148,58,18.12],hopewell:[14,52,-142,54,16.72]
        }[place.id];
        const pt=maplibregl.MercatorCoordinate.fromLngLat(place.coordinates);
        const offset=vector(x,0,z).applyAxisAngle(vector(0,1,0),-T.MathUtils.degToRad(place.heading));
        const unit=pt.meterInMercatorCoordinateUnits();
        pt.x+=offset.x*unit;pt.y+=offset.z*unit;
        const width=map.getCanvas().clientWidth;
        map.jumpTo({center:pt.toLngLat(),bearing,pitch,
          zoom:T.MathUtils.clamp(zoom+Math.log2(width/960),place.id==="clock"?18.17:place.id==="hopewell"?16.18:16.72,zoom+.35)});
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
    const key=lighting(scene);
    const defaultKeyPosition=key.position.clone();
    scene.add(key.target);
    const studioLights=scene.children.filter(node=>node.isLight);
    const daylightIntensities=studioLights.map(node=>node.intensity);
    Object.assign(key.shadow.camera,{left:-112,right:112,top:108,bottom:-108,near:100,far:420});
    key.shadow.camera.updateProjectionMatrix();
    const shadowSize=smallScreen()?1536:3072;
    key.shadow.mapSize.set(shadowSize,shadowSize);
    key.shadow.bias=-.00014;
    key.shadow.normalBias=.046;
    renderer.shadowMap.type=T.PCFSoftShadowMap;
    renderer.shadowMap.autoUpdate=false;
    let model, place, phi, theta, zoom, span, target, frameWidth, distance, activeCamera, currentView;
    // How far the view may be slid: the model's bounds with a margin.
    const roam=new T.Box3();
    let frameWidthPx=0,frameHeightPx=0,motionFrame=0;

    let clockTimer;
    dialog.addEventListener("close",()=>{clearTimeout(clockTimer);cancelAnimationFrame(motionFrame);});
    function draw() {
      if(!model||!dialog.open) return;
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

    // Keep the last three detailed models. Rebuild evicted entries on demand.
    function open(spec,requestedView){
      if(model) scene.remove(model);
      const cached=models.get(spec.id);
      models.delete(spec.id);
      models.set(spec.id,cached??window.buildHongKongLandmark(spec.id));
      for(const [id,old] of models){
        if(models.size<=(models.has("tst")||models.has("central")?2:3)) break;
        models.delete(id);
        release(old);
      }
      clearTimeout(clockTimer);
      model=models.get(spec.id);place=spec;
      key.castShadow=renderer.shadowMap.enabled=Boolean(spec.shadows)||["hkmoa","peninsula","victoria"].includes(spec.id)||spec.id==="coliseum"||spec.id==="cultural"||
        spec.id==="xiqu"||spec.id==="palace"||spec.id==="peak"||spec.id==="taikwun"||spec.id==="hku"||spec.id==="wheel"||spec.id==="wts"||spec.id==="mhh"||spec.id==="tian"||spec.id==="taio"||spec.id==="cm"||spec.id==="heritage"||spec.id==="lippo"||spec.id==="western"||spec.id==="choi"||spec.id==="tsingma"||spec.id==="nanlian"||spec.id==="ferry";
      model.userData.setSeparation?.(0);
      canvas.setAttribute("aria-label",`${place.name}三維模型`);
      scene.add(model);
      const views=viewsOf(spec);
      setView(views.some(([id])=>id===requestedView)?requestedView:views[0]?.[0]??"orbit");
    }

    const usage=matchMedia("(pointer: coarse)").matches?"單指旋轉 · 雙指平移與縮放 · 點兩下對準該處":"拖曳旋轉 · 右鍵或 Shift 拖曳平移 · 滾輪縮放 · 雙擊對準該處";
    function setView(view){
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
      studioLights.forEach((light,i)=>{light.intensity=daylightIntensities[i]*(documentedView?.lightScale?.[i]??(place===waterfront?[.62,1.17,.59][i]:1));});
      const mediaPreview=place.id==="mplus"&&view==="media";
      stage.classList.toggle("media-preview",mediaPreview||view==="night"||view==="show");
      modelUsage.textContent=documentedView?.note??(place.id==="clock"?"香港時間 · 每分鐘更新 · 拖曳旋轉":mediaPreview?"燈光示意 · 拖曳旋轉 · 滾動縮放":usage);
      renderer.toneMappingExposure=documentedView?.exposure??(place===waterfront?1.04:1.15);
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
      const ferry=place.id==="ferry";
      if(ferry&&view==="departure")key.castShadow=renderer.shadowMap.enabled=false;
      else if(ferry)key.castShadow=renderer.shadowMap.enabled=true;
      const hopewell=place.id==="hopewell";
      const hopewellShadow=hopewell&&["overlook","street","escalators","hillside","kennedy","crown","roof"].includes(view);
      if(hopewell)key.castShadow=renderer.shadowMap.enabled=hopewellShadow;
      const garden=place.id==="nanlian";
      const estate=place.id==="choi";
      const wide=estate&&(view==="overview"||view==="roofs");
      const bridge=place.id==="tsingma";
      const bridgeShadow=bridge&&!["orbit","elevation","night","tsingyi"].includes(view);
      if(bridge)key.castShadow=renderer.shadowMap.enabled=bridgeShadow;
      const boc=place.id==="boc";
      const lowBoc=boc&&["street","arch","pool","south"].includes(view);
      if(boc)key.castShadow=renderer.shadowMap.enabled=lowBoc;
      const architectural=["tst","avenue","regent","rosewood","heritage","peninsula","hkmoa","ferry","cultural","space","mplus","ifc","k11","hsbc","hkcec","clock","peak","icc","mandarin","coliseum","xiqu","bc","palace","lippo","wheel"].includes(place.id);
      const study=architectural&&!["media","arthouse","tickets","marquee","night","show","ride","portal","departure","arrival"].includes(view);
      if(study)key.castShadow=renderer.shadowMap.enabled=true;
      else if(architectural)key.castShadow=renderer.shadowMap.enabled=false;
      key.shadow.normalBias=study?.022:hopewellShadow?.024:lowBoc ? .016 : .046;
      const reach=place.id==="tst"&&!documentedView?.distance?342:study?(documentedView?.distance?Math.min(67,documentedView.distance*1.3):Math.min(140,Math.max(span,frameWidth)*.68)):lowBoc?59:hopewellShadow?(view==="overlook"?136:view==="hillside"?84:46):bridgeShadow?(view==="section"?37:view==="rail"?46:153):garden?(view==="garden"?144:47):ferry?(["harbour","roof","night"].includes(view)?108:47):wide?272:estate?92:112;
      key.target.position.set(estate||bridgeShadow||garden||ferry||hopewellShadow?target.x:0,
        bridgeShadow||hopewellShadow?target.y:0,estate||bridgeShadow||garden||ferry||hopewellShadow?target.z:0);
      if(study)key.target.position.copy(target);
      key.position.copy(defaultKeyPosition);
      if(place===waterfront&&study)key.position.set(-176,175,145);
      key.position.add(key.target.position);
      Object.assign(key.shadow.camera,{left:-reach,right:reach,top:study?reach:reach-4,bottom:study?-reach:4-reach,near:place.id==="tst"?1:bridgeShadow?16:wide?28:100,far:place.id==="tst"?670:bridgeShadow?590:wide?660:420});
      key.shadow.camera.updateProjectionMatrix();
      for(const button of viewStrip.querySelectorAll("button"))
        button.setAttribute("aria-pressed",String(button.dataset.modelView===view));
      roam.copy(box).expandByScalar(Math.max(extent.x,extent.y,extent.z)*.12).expandByPoint(target);
      renderer.shadowMap.needsUpdate=key.castShadow;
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
    function stepZoom(factor){
      const frame=canvas.getBoundingClientRect();
      settle();
      zoomAt(factor,frame.left+frame.width/2,frame.top+frame.height/2);
      draw();
    }
    canvas.addEventListener("pointerdown",event=>{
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
      draw();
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
      settle();
      // A trackpad pinch arrives as a wheel event with ctrlKey and small steps.
      const step=T.MathUtils.clamp(event.deltaY,-160,160)*(event.ctrlKey?.012:event.deltaMode===1?.05:.0018);
      zoomAt(Math.exp(-step),event.clientX,event.clientY);
      draw();
    },{passive:false});
    canvas.addEventListener("dblclick",event=>{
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
      if(!model||event.target.matches("input,button,a")&&!["+","=","-","0"].includes(event.key)) return;
      const turn={ArrowLeft:[-28,0],ArrowRight:[28,0],ArrowUp:[0,-22],ArrowDown:[0,22]}[event.key];
      if(turn){event.preventDefault();settle();orbit(...turn);draw();}
      else if(event.key==="+"||event.key==="=") stepZoom(1.3);
      else if(event.key==="-") stepZoom(1/1.3);
      else if(event.key==="0"){settle();if(currentView) setView(currentView);}
    });
    return {
      open,
      setView,
      setSeparation(value){model?.userData.setSeparation?.(value);renderer.shadowMap.needsUpdate=key.castShadow;draw();}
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
    document.getElementById("separation-control").hidden=current.id!=="boc";
    const views=viewsOf(current);
    viewStrip.scrollTop=0;
    viewStrip.replaceChildren(...views.map(([id,label])=>{
      const button=element("button",null,label);
      button.type="button";
      button.dataset.modelView=id;
      button.setAttribute("aria-pressed","false");
      button.addEventListener("click",()=>studio?.setView(id));
      return button;
    }));
    const jump=(spec,label,view)=>{
      const btn=element("button","district-link",label);
      btn.type="button";btn.addEventListener("click",()=>openInspector(opener,view,spec));
      viewStrip.append(btn);
    };
    if(current===waterfront)for(const id of waterfront.members)jump(byId.get(id),"單體 · "+({clock:"鐘樓",cultural:"文化中心",space:"太空館",ferry:"天星碼頭",heritage:"1881",hkmoa:"藝術館",peninsula:"半島酒店",regent:"麗晶酒店",avenue:"星光大道",rosewood:"瑰麗酒店",k11:"K11 MUSEA"})[id]);
    if(current===central)for(const id of central.members){
      const spec=byId.get(id);
      jump(spec,"單體 · "+(spec.short||spec.name));
    }
    if(central.members.includes(current.id))jump(central,"中環核心區 ↗",({
      oldbank:"desvoeux",ckcentre:"banks",landmark:"bridges",cfa:"court",exchange:"link",jardine:"link",ifc:"connaught",mandarin:"square",boc:"banks",hsbc:"banks"
    })[current.id]);
    if(waterfront.members.includes(current.id))jump(waterfront,"尖沙咀海濱 ↗","harbour");
    viewStrip.hidden=!views.length;
    slider.value="0";
    if(!dialog.open)dialog.showModal();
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
  // Any deliberate input on the map side ends the opening orbit.
  for(const type of ["pointerdown","wheel","keydown"])
    document.querySelector(".atlas").addEventListener(type,endTour,{capture:true,passive:true});
  share.addEventListener("click",async()=>{
    writeLink();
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
