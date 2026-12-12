window.buildMeiHoHouse = (detail = "studio") => {
  const T = window.THREE;
  const map = detail === "map";
  const root = new T.Group();
  const group = (name, parent = root) => {
    const part = new T.Group();
    part.name = name;
    parent.add(part);
    return part;
  };
  const structure = group("mei_ho_structure");
  const wings = [-1, 1].map(side => group(side < 0 ? "mei_ho_northwest_wing" : "mei_ho_southeast_wing", structure));
  const connector = group("mei_ho_central_link", structure);
  const lowerLevel = group("mei_ho_lower_annex", structure);
  const terrain = group("mei_ho_site");
  const landscape = group("mei_ho_gardens");
  const furnishings = group("mei_ho_furnishings");
  const context = group("mei_ho_street_and_hill");
  const gallery = group("mei_ho_museum");
  const lighting = group("mei_ho_lighting");
  const cube = new T.BoxGeometry(1, 1, 1);
  const cylinder = new T.CylinderGeometry(1, 1, 1, map ? 7 : 12);
  const crown = new T.IcosahedronGeometry(1, map ? 0 : 1);
  const pebble = new T.IcosahedronGeometry(1, 0);
  const dummy = new T.Object3D();
  const v = (x, y, z) => new T.Vector3(x, y, z);
  const up = v(0, 1, 0);
  const range = n => Array.from({length:n}, (_, i) => i);
  const tau = Math.PI * 2;
  const batches = new Map();
  let seed = 41541954;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  // MHH-P-02 and E-01. Z+ faces the paved entrance from Berwick Street.
  // Model ground-floor datum is about +16.0 mPD, Tai Po Road is about +11.3 mPD.
  const grade = 4.7;
  const story = 2.6;
  const roof = grade + 6 * story;
  const plazaY = grade - .082;
  const end = 26;
  const inner = 5.175;
  const outer = 15.395;
  const wing = outer - inner;
  const pitch = 52 / 17;
  const access = 1.2;

  function texture(w, h, draw) {
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    draw(canvas.getContext("2d"), w, h);
    const tex = new T.CanvasTexture(canvas);
    tex.colorSpace = T.SRGBColorSpace;
    tex.anisotropy = map ? 2 : 8;
    return tex;
  }
  function speckle(c, w, h, amount, strength) {
    for (let i = 0; i < amount; i++) {
      const size = .3 + random() ** 2 * 2.5;
      c.fillStyle = random() < .5 ? "rgba(29,21,16," + strength + ")" : "rgba(255,250,231," + strength + ")";
      c.fillRect(random() * w, random() * h, size, size);
    }
  }
  function renderFinish(color, streaks = false) {
    return texture(256, 256, (c, w, h) => {
      c.fillStyle = color;
      c.fillRect(0, 0, w, h);
      if (streaks) {
        for (let i = 0; i < 80; i++) {
          const x = random() * w, len = 12 + random() ** 2 * 128;
          const fade = c.createLinearGradient(0, 0, 0, len);
          fade.addColorStop(0, "rgba(49,37,26,.082)");
          fade.addColorStop(1, "rgba(49,37,26,0)");
          c.fillStyle = fade;
          c.fillRect(x, 0, .4 + random() ** 2 * 5, len);
        }
      }
      speckle(c, w, h, 6800, .115);
    });
  }
  const mat = (color, roughness = .84, extras = {}) => new T.MeshStandardMaterial({color, roughness, ...extras});
  const plaster = mat("#fff5dc", .83, {map:renderFinish("#e0d8c2", true)});
  const ivory = mat("#dad7c9", .83);
  const soffit = mat("#adab9f", .88);
  const plasterUnderside = mat("#b8b0a3", .88, {map:renderFinish("#d6d2c8")});
  const taupe = mat("#8a8578", .88);
  const orange = mat("#ff9061", .85, {map:renderFinish("#e9b79a", true)});
  const orangeEdge = mat("#ec9569", .87);
  const seam = mat("#c58869", .84);
  const frame = mat("#494843", .40, {metalness:.18});
  const rail = mat("#a2a9a7", .35, {metalness:.30});
  const paleRail = mat("#bfc4bd", .50, {metalness:.2});
  const dark = mat("#2e3330", .88);
  const shadow = mat("#272923", .94);
  const warmLight = mat("#fff0c5", .64, {emissive:"#eebd64", emissiveIntensity:.5});
  const doors = ["#595a52", "#777464", "#656153", "#8b7962", "#b28a56"].map(color => mat(color, .75));
  const doorsMuseum = mat("#9b6c50", .76);
  const pavement = mat("#b8b4a9");
  const curb = mat("#dbd7c7");
  const roadway = mat("#737471", .94);
  const hillGreen = mat("#66704e", .99, {map:renderFinish("#a6a58d")});
  const soil = mat("#626143", .98);
  const rock = mat("#8d8474", .94, {map:renderFinish("#b3ab9d", true)});
  const gravel = mat("#8c887d", .95);
  const stone = mat("#e4dfcf", .93, {map:renderFinish("#d0c8b8")});
  const redStone = mat("#ad7969", .92);
  const white = mat("#e7e1d0");
  const bark = mat("#5e5141", .93);
  const treeFoliage = ["#406043", "#3e5441", "#597047", "#52683d", "#6a7a47", "#496345"].map(c => mat(c, .90));
  const hedgeFoliage = ["#486744", "#617747", "#72844a", "#698952"].map(c => mat(c, .94));
  const flowers = ["#b45b62", "#e8d5a6", "#b98454", "#be7f81"].map(c => mat(c));

  const reflectedGlass = ["#405665", "#60818a", "#4b5554", "#65767b", "#425554", "#566470"].map((base, i) => mat("#d9e1e5", .33, {
    metalness:.09,
    map:texture(128, 128, (c, w, h) => {
      const grad = c.createLinearGradient(0, 0, w * .45, h);
      grad.addColorStop(0, i === 2 || i === 4 ? "#687469" : "#788e9c");
      grad.addColorStop(.58, base);
      grad.addColorStop(1, i === 3 ? "#445458" : "#2f4246");
      c.fillStyle = grad;
      c.fillRect(0, 0, w, h);
      if (i !== 3) {
        c.fillStyle = "rgba(175,190,205,.12)";
        c.beginPath();
        c.moveTo(w*.67, 0); c.lineTo(w, 0); c.lineTo(w, h*.77); c.closePath(); c.fill();
      }
      if (i === 3 || i === 5) {
        c.fillStyle = "rgba(247,227,182,.48)";
        c.fillRect(44, 18, 36, 2);
      }
      speckle(c, w, h, 600, .06);
    })
  }));
  const lobbyGlass = mat("#a2bdbe", .20, {
    transparent: true, opacity: .18, depthWrite: false, metalness:.03, side:T.DoubleSide
  });

  function add(parent, geo, material, position, size, orientation = 0) {
    const key = parent.id + "/" + geo.id + "/" + material.id;
    if (!batches.has(key)) batches.set(key, {parent, geo, material, matrices:[]});
    dummy.position.copy(position);
    dummy.scale.copy(size);
    if (typeof orientation === "number") dummy.rotation.set(0, orientation, 0);
    else dummy.quaternion.copy(orientation);
    dummy.updateMatrix();
    batches.get(key).matrices.push(dummy.matrix.clone());
  }
  function box(p, m, x, y, z, w, h, d, angle = 0) {
    add(p, cube, m, v(x,y,z), v(w,h,d), angle);
  }
  function tube(p, m, x, y, z, radius, height) {
    add(p, cylinder, m, v(x,y,z), v(radius,height,radius));
  }
  function beam(p, m, a, b, w, d = w, geo = cube) {
    const diff = b.clone().sub(a), length = diff.length();
    if (length <= .001) return;
    add(p, geo, m, a.clone().lerp(b,.5), v(w,length,d), new T.Quaternion().setFromUnitVectors(up,diff.divideScalar(length)));
  }
  function mesh(parent, geo, material, shadows = true) {
    const object = new T.Mesh(geo, material);
    object.castShadow = !map && shadows && !material.transparent;
    object.receiveShadow = !map;
    parent.add(object);
    return object;
  }
  function horizontal(parent, material, points, y, unit = 3) {
    const uvShape = points.map(([x,z]) => new T.Vector2(x,-z));
    const xyz = points.flatMap(([x,z]) => [x,y,z]);
    const index = T.ShapeUtils.triangulateShape(uvShape, []).flatMap(tri => {
      const [a,b,c] = tri.map(i => uvShape[i]);
      return (b.x-a.x)*(c.y-a.y)-(b.y-a.y)*(c.x-a.x) < 0 ? [tri[2],tri[1],tri[0]] : tri;
    });
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(xyz,3));
    geo.setAttribute("uv", new T.Float32BufferAttribute(points.flatMap(([x,z]) => [x/unit,z/unit]),2));
    geo.setIndex(index);
    geo.computeVertexNormals();
    return mesh(parent,geo,material,false);
  }
  function plinth(parent, material, points, y0, y1, top = material) {
    horizontal(parent, top, points, y1);
    for (let i=0;i<points.length;i++) {
      const [x,z] = points[i], [a,b] = points[(i+1)%points.length];
      box(parent,material,(x+a)/2,(y0+y1)/2,(z+b)/2,Math.hypot(a-x,b-z)+.015,y1-y0,.055,-Math.atan2(b-z,a-x));
    }
  }

  function face(parent, x, z, angle = 0) {
    const c = Math.cos(angle), s = Math.sin(angle);
    return {
      parent,
      at:(u,y,n = 0) => v(x+u*c+n*s,y,z-u*s+n*c),
      box:(m,u,y,n,w,h,d) => box(parent,m,x+u*c+n*s,y,z-u*s+n*c,w,h,d,angle),
      put:(geo,m,u,y,n,w,h,d) => add(parent,geo,m,v(x+u*c+n*s,y,z-u*s+n*c),v(w,h,d),angle)
    };
  }
  function band(f, m, lo, hi, bottom, top, bite, depth) {
    if (top > bottom && hi > lo) f.box(m,(lo+hi)/2,(bottom+top)/2,bite,hi-lo,top-bottom,depth);
  }
  function windowBay(f, u, base, width, height, index, {style = "awning", translucent = false} = {}) {
    const y = base+height/2, trim = map ? .065 : .046;
    const pane = translucent && !map ? lobbyGlass : reflectedGlass[index % reflectedGlass.length];
    f.box(pane,u,y,-.037,width,height,.038);
    for (const s of [-1,1]) {
      f.box(frame,u+s*(width-trim)*.5,y,.01,trim,height,.067);
      f.box(frame,u,y+s*(height-trim)*.5,.011,width,trim,.070);
    }
    if (style === "fixed") return;
    f.box(frame,u,y,.011,trim,height,.065);
    if (style !== "awning" && style !== "corner") return;
    f.box(frame,u,y+height*.06,.012,width,.046,.064);
    if (map) return;
    if (style === "corner") {
      for (const s of [-1,1]) {
        f.box(frame,u+s*width*.31,y,.014,.04,height,.063);
        for (const fraction of [-.26,.22,.36]) f.box(frame,u+s*width*.401,y+height*fraction,.015,width*.195,.029,.061);
      }
    } else {
      f.box(frame,u-width*.26,y+height*.31,.015,width*.46,.032,.064);
      if (index % 7 === 0) {
        const pos = f.at(u-width*.25,y+height*.21,.093);
        const angle = Math.atan2(f.at(1,0).x-f.at(0,0).x,f.at(1,0).z-f.at(0,0).z)-Math.PI/2;
        const rot = new T.Quaternion().setFromEuler(new T.Euler(-.23,-angle,0,"YXZ"));
        add(f.parent,cube,pane,pos,v(width*.43,height*.28,.035),rot);
      }
    }
  }
  const signPlane = new T.PlaneGeometry(1,1);
  function lettering(f, u, y, n, w, h, painter, pxHeight = 512) {
    const mapTexture = texture(560, pxHeight, painter);
    const material = mat("#ffffff",.86,{map:mapTexture,transparent:true,alphaTest:.40});
    f.put(signPlane,material,u,y,n,w,h,1);
  }
  function lineText(c, string, x, y, font, color, limit) {
    c.font = font;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillStyle = color;
    if (limit) c.fillText(string,x,y,limit);
    else c.fillText(string,x,y);
  }
  function endLettering(f, u) {
    lettering(f,u,grade+12.10,.039,3.83,6.42,(c,w,h) => {
      lineText(c,"41",w/2,62,"bold 116px Georgia, serif","#272623");
      [..."美荷樓"].forEach((ch,i) => lineText(c,ch,w/2,155+i*86,"61px Songti TC, Noto Serif CJK TC, serif","#2d2b28"));
      lineText(c,"MEI HO HOUSE",w/2,431,"bold 53px Arial, sans-serif","#2e2c2a");
    });
  }
  function smallSign(f, title, sub, u, y, n, w, h, background = "#ede9db", color = "#494840") {
    f.box(rail,u,y,n,w+.012,h+.012,.023);
    lettering(f,u,y,n+.015,w,h,(c,ww,hh) => {
      c.fillStyle = background;
      c.fillRect(0,0,ww,hh);
      lineText(c,title,ww/2,hh*(sub ? .33 : .5),"600 "+(.37*hh)+"px PingFang TC, Arial, sans-serif",color,ww*.91);
      if (sub) lineText(c,sub,ww/2,hh*.745,"600 "+(.205*hh)+"px Arial, sans-serif",color,ww*.89);
    }, Math.round(T.MathUtils.clamp(560*h/w,92,512)));
  }

  // The restored refuge and store shafts are shallow, curved concrete projections.
  function shaftShape(side) {
    return [[side*6.23,26.02],[side*11.40,26.02],[side*11.37,27.22],[side*11.20,27.94],
      [side*10.80,28.44],[side*10.07,28.68],[side*6.25,28.68]];
  }
  const ventTile = (() => {
    const shape = new T.Shape();
    shape.moveTo(-.5,-.5); shape.lineTo(.5,-.5); shape.lineTo(.5,.5); shape.lineTo(-.5,.5); shape.closePath();
    const makeHole = (x,y,sx,sy,angle) => {
      const hole = new T.Path();
      hole.absellipse(x,y,sx,sy,0,tau,true,angle);
      shape.holes.push(hole);
    };
    makeHole(0,0,.125,.125,0);
    for (const i of range(4)) {
      const a = Math.PI/4+i*Math.PI/2;
      makeHole(.31*Math.cos(a),.31*Math.sin(a),.15,.099,a);
    }
    return new T.ShapeGeometry(shape,5);
  })();
  function vent(f, x, y) {
    f.box(shadow,x,y,.035,.64,1.19,.063);
    if (map) {
      f.box(ivory,x,y,.077,.52,1.06,.037);
      return;
    }
    const nx=4, ny=8, width=.57, height=1.10;
    for (const ix of range(nx)) for (const iy of range(ny)) {
      f.put(ventTile,ivory,x+(ix+.5-nx/2)*width/nx,y+(iy+.5-ny/2)*height/ny,.077,width/nx,height/ny,1);
    }
    f.box(orangeEdge,x,y+.60,.087,.724,.077,.16);
    f.box(orangeEdge,x,y-.60,.087,.722,.074,.165);
  }

  function door(f, u, base, w, index, type = "room") {
    const museum = type === "museum", h = type === "service" ? 2.14 : 2.05;
    const surface = type === "service" ? doors[0] : museum ? doorsMuseum : doors[index%doors.length];
    f.box(frame,u,base+h/2,.026,w+.092,h+.085,.065);
    f.box(surface,u,base+h/2,.073,w,h,.034);
    if (map) return;
    if (museum) for (const s of [-1,1]) {
      const x = u+s*w*.23;
      f.box(doors[4],x,base+1.14,.098,w*.32,1.49,.033);
      f.box(frame,x,base+1.65,.124,w*.23,.34,.024);
    }
    f.box(rail,u+w*.32,base+1.02,.107,.102,.036,.051);
    f.box(taupe,u,base+.017,.110,w+.16,.032,.19);
    if (type !== "room") return;
    f.box(ivory,u+w*.41,base+2.17,.043,.150,.073,.025);
  }

  function railLine(parent, material, a, b, ground, {height=1.10, low=.72, posts=1.55, meshFill=false, thin=false} = {}) {
    const L = Math.hypot(a[0]-b[0],a[1]-b[1]);
    const n = Math.max(1,Math.ceil(L/posts));
    const at = (t,y) => v(T.MathUtils.lerp(a[0],b[0],t),ground+y,T.MathUtils.lerp(a[1],b[1],t));
    for (const h of (thin ? [height,low] : [height,(height+low)/2,low])) {
      beam(parent,material,at(0,h),at(1,h),thin?.022:.024,thin?.022:.024,cylinder);
    }
    for (const i of range(n+1)) {
      const k = i/n;
      beam(parent,material,at(k,low-.07),at(k,height),.038);
      if (meshFill && !map && i < n) {
        const gap = Math.max(3,Math.round(L/n/.19));
        for (const j of range(gap)) {
          const fraction = (i+(j+.5)/gap)/n;
          beam(parent,material,at(fraction,low),at(fraction,height),.013);
        }
      }
    }
  }

  function staircase(parent, {x,z,y,width,length,rise,n,angle=0,material=stone,rim=false}) {
    const f = face(parent,x,z,angle);
    for (const j of range(n)) {
      const step = rise*(j+1)/n;
      const depth = length/n;
      f.box(material,0,y+step/2,(j+.5)*depth,width,step,depth+.008);
      if (!map) f.box(soffit,0,y+step+.011,(j+.10)*depth,width,.015,.033);
    }
    if (!rim) return;
    for (const s of [-1,1]) {
      const u = s*(width/2-.056);
      for (const h of [.65,.91]) beam(parent,rail,f.at(u,y+h,0),f.at(u,y+rise+h,length),.027,.027,cylinder);
      for (const i of [0,.25,.5,.75,1]) beam(parent,rail,f.at(u,y+rise*i,length*i),f.at(u,y+.91+rise*i,length*i),.036);
    }
  }

  function buildWing(side, parent) {
    const middle = side*(outer+inner)/2;
    const wallX = side*(inner+access);
    const strip = face(parent,side*inner,0,-side*Math.PI/2);
    const roomWall = face(parent,wallX,0,-side*Math.PI/2);
    const outside = face(parent,side*outer,0,side*Math.PI/2);
    const front = face(parent,0,end);
    const rear = face(parent,0,-end,Math.PI);
    const x0 = side < 0 ? -outer : inner, x1 = x0+wing;
    const orangeLimit = side*11.25;
    const glazedEnd = side > 0 ? [inner,7.07] : [-7.07,-inner];
    const bandDepth = .27;

    box(parent,plaster,middle,grade-.319,0,wing,.52,2*end);
    // Provide window recesses and open-air access galleries at each actual level.
    for (const level of range(6)) {
      const y = grade+story*level;
      box(parent,soffit,middle,y-.098,0,wing,.20,2*end);
      const wrapFront = level ? 3.06 : 3.0;
      const wrapBack = 3.06;
      const limit = end+.006;
      for (const [low,high] of [[-end,-end+wrapBack],[end-wrapFront,end]]) {
        if (level) band(strip,plaster,low,high,y-.095,y+.97,-.028,.22);
        windowBay(strip,(low+high)/2,y+(level?.97:.09),high-low-.018,level?1.49:2.18,level+side+3,{style:"corner",translucent:!map && level > 0});
        band(strip,plaster,low,high,y+2.46,y+story,-.016,.22);
      }
      const passageEnd = limit-wrapFront, passageStart = -end+wrapBack;
      if (level>0 && !map) {
        box(parent,plasterUnderside,side*(inner+.61),y+.008,0,1.112,.017,45.85);
        box(parent,plasterUnderside,side*(inner+.59),y-.206,0,1.074,.025,45.72);
        for (const p of [.15,.96]) box(parent,soffit,side*(inner+p),y-.221,0,.017,.016,45.58);
      }
      if (level) {
        band(strip,plaster,passageStart,passageEnd,y-.075,y+.72,-.02,bandDepth);
        band(strip,ivory,passageStart,passageEnd,y+.70,y+.745,.006,.16);
        band(strip,taupe,passageStart,passageEnd,y-.131,y-.065,.007,.12);
        railLine(parent,rail,[side*inner,passageStart],[side*inner,passageEnd],y,{height:1.108,low:.81,posts:1.86});
      }
      const facadeH = level === 0 ? 1.82 : 1.46;
      const sill = y+(level === 0 ? .78 : .986);
      band(outside,plaster,-end,end,y-.075,sill,0,.21);
      band(outside,ivory,-end,end,y+2.438,y+story,-.015,.31);
      for (const bay of range(17)) {
        const z = -end+(bay+.5)*pitch;
        const u = -side*z;
        const conserved = side === 1 && level < 2 && z > 2.90;
        const service = bay===0 || bay===16;
        const bayPane = pitch-(service ? .035 : .076);
        if (conserved && level===0) {
          band(outside,plaster,u-pitch/2,u+pitch/2,sill,sill+facadeH,-.02,.15);
          if (!map && bay%3===1) {
            smallSign(outside,"美荷樓生活館","HERITAGE OF MEI HO HOUSE",u,sill+.62,.072,2.22,.37);
          }
        } else if (conserved) {
          band(outside,taupe,u-pitch/2,u+pitch/2,sill,sill+facadeH,-.02,.16);
          outside.box(dark,u,sill+.76,.075,bayPane-.38,1.02,.043);
          if (!map) for (const j of range(14)) outside.box(rail,u+(j-6.5)*.177,sill+.76,.11,.027,1.02,.031);
        } else {
          windowBay(outside,u,sill,bayPane,level?facadeH:1.59,bay+level*3+(side===1?2:0),{style:bay%3===1?"corner":"awning"});
        }
        outside.box(plaster,u-pitch*.5,y+1.76,-.042,.065,1.64,.20);
        if (bay<1 || bay>15) continue;
        // Structural cross-wall fins and utility panels divide the doors into regular bays.
        roomWall.box(plaster,side*z,y+1.16,-.098,pitch+.004,2.32,.176);
        if (level===0 && (bay%5===1 || bay%5===2)) {
          door(roomWall,side*z,y,1.3,bay,"service");
        } else {
          const hole = side*z-.54;
          door(roomWall,hole,y,level===1&&side===1&&z>3?.89:.82,bay+level,level===1&&side===1&&z>3?"museum":"room");
          if (!map) {
            roomWall.box(taupe,side*z+.71,y+1.22,.029,.51,1.99,.065);
            for (const j of range(10)) roomWall.box(rail,side*z+.71,y+.42+j*.18,.071,.42,.017,.018);
            roomWall.box(soffit,side*z+pitch/2-.045,y+1.2,.032,.086,2.4,.25);
            add(parent,cylinder,warmLight,v(side*(inner+.63),y+2.428,z),v(.063,.021,.063));
          }
        }
        if (!map && bay%3===0) {
          strip.box(taupe,side*z,y+.23,.082,.012,.50,.008);
          strip.box(soffit,side*z,y-.039,.098,.044,.074,.025);
        }
      }
      band(front,orange,Math.min(orangeLimit,side*outer),Math.max(orangeLimit,side*outer),y,y+story,-.13,.28);
      if (level > 0) {
        front.box(seam,(orangeLimit+side*outer)/2,y+.108,.015,4.11,.027,.016);
        front.box(seam,(orangeLimit+side*outer)/2,y+.042,.017,4.11,.016,.016);
      }
      const bridgeEnd = side < 0 ? [-11.4,-inner] : [inner,11.4];
      if (level===0) {
        band(front,plaster,...bridgeEnd,y,y+2.6,-.05,.27);
        door(front,(bridgeEnd[0]+bridgeEnd[1])/2,y+.026,.98,0,"service");
      } else {
        band(front,plaster,...bridgeEnd,y-.06,y+.986,-.03,.239);
        band(front,plaster,...bridgeEnd,y+2.46,y+story,-.02,.239);
        const center = (glazedEnd[0]+glazedEnd[1])/2;
        windowBay(front,center,y+.966,glazedEnd[1]-glazedEnd[0]+.02,1.497,level+3,{style:"corner",translucent:!map});
        const extension = side*8.25;
        windowBay(front,extension,y+.966,2.46,1.497,level+3,{style:"corner",translucent:!map});
      }
      // Rear escape stair is visible through the inside corner rather than the end wall.
      band(rear,plaster,-x1,-x0,y-.08,y+story,-.092,.19);
      if (level && !map) {
        rear.box(taupe,-side*11.73,y+.81,.035,.057,1.57,.072);
        rear.box(rail,-side*11.75,y+.80,.073,.034,1.56,.039);
        rear.box(soffit,-middle,y+.032,.027,wing-.076,.025,.030);
      }
    }

    const shaft = group("mei_ho_store_shaft",parent);
    const shape = shaftShape(side);
    plinth(shaft,orange,shape,grade,roof+1.02,orangeEdge);
    box(shaft,orange,side*8.70,(grade+roof+1)/2,27.30,4.64,roof+1-grade,2.65);
    box(shaft,orangeEdge,side*8.19,roof+1.02,28.69,3.86,.12,.117);
    const ventFace = face(shaft,0,28.71);
    for (const i of range(5)) vent(ventFace,side*8.70,grade+3.84+i*story);
    const foot = face(shaft,0,28.78);
    door(foot,side*7.98,grade+.018,.82,0,"service");
    foot.box(taupe,side*9.04,grade+1.72,.062,.45,.38,.056);
    if (!map) for (const i of range(6)) foot.box(frame,side*9.04,grade+1.56+i*.057,.097,.398,.025,.016);
    if (!map) endLettering(front,side*13.23);
    front.box(orangeEdge,side*13.32,roof+.04,.012,4.14,.12,.23);

    if (!map) {
      for (const endSide of [-1,1]) for (const i of range(5)) {
        const y = grade+i*story;
        const z = endSide*(end-2.72);
        const startX = side*(inner+.94), outX = side*(inner+3.53);
        const orientation = side*Math.PI/2;
        staircase(parent,{x:startX,z:z-.55,y,width:1.01,length:2.59,rise:1.30,n:8,angle:orientation,material:soffit,rim:true});
        box(parent,soffit,outX,y+1.253,z,1.11,.094,2.09);
        staircase(parent,{x:outX,z:z+.55,y:y+1.3,width:1.01,length:2.59,rise:1.30,n:8,angle:-orientation,material:soffit,rim:true});
      }
    }

    const roofGroup = group("mei_ho_wing_roof",parent);
    box(roofGroup,ivory,middle,roof,0,wing+.10,.19,52.15);
    box(roofGroup,gravel,middle,roof+.101,0,wing-.42,.038,51.71);
    for (const s of [-1,1]) {
      box(roofGroup,ivory,middle+s*(wing/2-.10),roof+.178,0,.23,.178,52.20);
      box(roofGroup,ivory,middle,roof+.178,s*(end-.10),wing,.178,.23);
    }
    for (let i=-10;i<=10;i++) {
      box(roofGroup,soffit,middle,roof+.125,i*2.34,wing-.45,.009,.027);
    }
    box(roofGroup,ivory,middle-side*2.32,roof+.134,0,.42,.076,50.16);
    if (map) return;
    for (const x of [x0+.33,x1-.33]) railLine(roofGroup,rail,[x,-25.66],[x,25.57],roof+.122,{height:.96,low:.19,posts:2.39,meshFill:true,thin:true});
    for (const z of [-25.64,25.67]) railLine(roofGroup,rail,[x0+.33,z],[x1-.33,z],roof+.122,{height:.96,low:.19,posts:2.15,meshFill:true,thin:true});
    for (const z of [-22.0,-16.1,-10.0,-2.70,4.20,10.10,16.01,22.19]) {
      box(roofGroup,soffit,middle+side*2.56,roof+.161,z,.285,.10,.304);
      box(roofGroup,frame,middle+side*2.56,roof+.218,z,.172,.013,.161);
    }
    for (const z of [-23.38,23.1]) {
      box(roofGroup,ivory,middle+side*.57,roof+.299,z,1.44,.33,1.51);
      box(roofGroup,soffit,middle+side*.57,roof+.483,z,1.49,.051,1.56);
    }
    for (const pair of [[-19.0,7],[11.3,6]]) {
      const [first,count] = pair;
      for (const i of range(count)) {
        const z = first+i*1.12;
        box(roofGroup,ivory,middle-side*.7,roof+.521,z,.74,.78,.67);
        box(roofGroup,rail,middle-side*.7,roof+.920,z,.75,.025,.69);
        const vented = face(roofGroup,middle-side*.7,z+.34);
        for (const j of range(6)) vented.box(taupe,0,roof+.284+j*.080,.011,.53,.027,.019);
        box(roofGroup,ivory,middle-side*.7,roof+.171,z,.88,.16,.81);
      }
    }
    for (const x of [middle-.19,middle+.16]) box(roofGroup,soffit,x,roof+.194,-1.35,.054,.055,36.49);
  }

  buildWing(-1,wings[0]);
  buildWing(1,wings[1]);

  function middleLink() {
    const halfWidth = 5.15;
    const frontZ = 2.96, backZ = -4.90;
    const width = halfWidth*2;
    const depth = frontZ-backZ;
    const center = (frontZ+backZ)/2;
    const f = face(connector,0,frontZ);
    const b = face(connector,0,backZ,Math.PI);
    const mainRoof = roof+.10;
    for (const i of range(7)) {
      box(connector,soffit,0,grade+story*i-.071,center,width,.151,depth);
    }
    for (const fside of [f,b]) {
      for (const x of [-4.99,-2.49,0,2.49,4.99]) fside.box(taupe,x,(grade+roof)/2,.005,.255,roof-grade,.535);
      for (const floor of range(6)) {
        const y = grade+floor*story;
        if (floor>0) band(fside,plaster,-4.98,4.98,y-.02,y+1.03,-.184,.32);
        band(fside,plaster,-4.98,4.98,y+2.385,y+story,-.181,.31);
        for (const u of [-3.735,-1.245,1.245,3.735]) {
          windowBay(fside,u,y+(floor>0?1.03:.07),2.25,floor>0?1.36:2.31,floor+Math.round(u)+7,{style:"double",translucent:floor===0 && fside===f});
        }
        if (!map && floor>0) {
          for (const u of [-3.8,-1.27,1.21,3.72]) {
            fside.box(floor===5?ivory:soffit,u,y+2.35,-.47,.38,.026,.19);
          }
        }
      }
    }
    box(connector,ivory,0,mainRoof,center,width,.19,depth+.18);
    box(connector,gravel,0,mainRoof+.098,center,width-.38,.038,depth-.21);
    // The post-revitalisation service and lift headhouse sits over the cross-piece.
    box(connector,plaster,0,roof+.95,-1.79,6.86,1.56,4.70);
    box(connector,ivory,0,roof+1.753,-1.79,7.02,.120,4.86);
    box(connector,frame,2.68,roof+.862,.572,.78,1.32,.026);
    if (!map) {
      railLine(connector,rail,[-4.91,2.82],[4.91,2.82],roof+.20,{height:.79,low:.19,posts:1.72,meshFill:true,thin:true});
      railLine(connector,rail,[-4.91,-4.71],[4.91,-4.71],roof+.20,{height:.79,low:.19,posts:1.72,meshFill:true,thin:true});
      for (const x of [-2.0,0,2.0]) {
        tube(connector,rail,x,roof+1.99,-3.72,.049,.46);
        box(connector,frame,x,roof+2.215,-3.72,.188,.044,.19);
      }
      box(connector,ivory,-1.78,roof+1.18,.66,1.52,.53,.13);
      for (const i of range(7)) box(connector,rail,-1.78,roof+.967+i*.064,.737,1.47,.024,.052);
      const panelSurface=mat("#304d6c",.41,{metalness:.19});
      const cellLine=mat("#768497",.57);
      const tilt=new T.Quaternion().setFromAxisAngle(v(1,0,0),-.23);
      for (const row of range(2)) for (const i of range(4)) {
        const x=-1.54+1.03*i, z=-3.48+row*1.28, y=roof+1.99;
        for (const u of [-.41,.41]) {
          box(connector,rail,x+u,roof+1.871,z+.44,.042,.12,.046);
          box(connector,rail,x+u,roof+1.967,z-.44,.043,.315,.047);
        }
        add(connector,cube,rail,v(x,y,z),v(.989,.05,1.167),tilt);
        add(connector,cube,panelSurface,v(x,y+.026,z),v(.953,.019,1.12),tilt);
        for (const j of range(5)) {
          add(connector,cube,cellLine,v(x+(j-2)*.162,y+.037,z),v(.012,.009,1.093),tilt);
          const b=(j-2)*.214;
          add(connector,cube,cellLine,v(x,y+.043+Math.sin(.23)*b,z+b),v(.935,.008,.011),tilt);
        }
      }
    }

    const rearRoom = (frontZ-backZ)*.70;
    const rearF = face(connector,0,backZ-rearRoom,Math.PI);
    box(connector,ivory,0,grade+2.596,backZ-rearRoom/2,width-.13,.194,rearRoom+.15);
    box(connector,taupe,0,grade+.11,backZ-rearRoom/2,width-.27,.16,rearRoom);
    for (const i of range(5)) windowBay(rearF,(i-2)*1.96,grade+.159,1.90,2.25,i+2,{style:"double",translucent:!map});
    band(rearF,plaster,-5.1,5.1,grade+2.40,grade+2.68,-.03,.23);
    if (!map) {
      railLine(connector,rail,[-4.89,backZ-rearRoom+.10],[4.89,backZ-rearRoom+.10],grade+2.68,{height:.98,low:.16,posts:1.22,meshFill:true,thin:true});
      // The light glazed lobby extension follows the northwest corridor on G/F.
      const corner = [-5.04,7.87], farX = -2.32;
      const canopy = [[corner[0],2.96],[farX,2.96],[farX,6.47],[-2.51,7.14],[-2.94,7.67],[-3.56,7.98],[corner[0],8.03]];
      plinth(connector,ivory,canopy,grade+2.46,grade+2.59);
      for (let i=1;i<canopy.length-1;i++) {
        const [ax,az] = canopy[i], [bx,bz] = canopy[i+1];
        const p = face(connector,(ax+bx)/2,(az+bz)/2,-Math.atan2(bz-az,bx-ax));
        windowBay(p,0,grade+.091,Math.hypot(bx-ax,bz-az),2.30,i,{style:i===1?"double":"fixed",translucent:true});
      }
      box(connector,dark,-2.20,grade+1.01,1.89,2.05,1.98,1.15);
      for (const x of [-2.84,-1.36]) {
        box(connector,rail,x,grade+1.02,2.482,1.18,1.86,.057);
        box(connector,frame,x,grade+1.02,2.527,.025,1.83,.030);
      }
    }
  }
  middleLink();

  const rect = (x0,x1,z0,z1) => [[x0,z0],[x0,z1],[x1,z1],[x1,z0]];
  const coatPaving = (base, grout, rows=10, cols=7) => {
    const image = texture(256,256,(c,w,h) => {
      c.fillStyle=grout;
      c.fillRect(0,0,w,h);
      const dx=w/cols, dy=h/rows;
      for (const j of range(rows)) for (let i=-1;i<=cols;i++) {
        const light=.86+random()*.13;
        c.fillStyle="rgb("+base.map(channel=>Math.round(channel*light)).join(",")+")";
        c.fillRect(dx*(i+(j%2)*.5)+.59,j*dy+.52,dx-1.17,dy-1.035);
      }
      speckle(c,w,h,3800,.12);
    });
    image.wrapS=image.wrapT=T.RepeatWrapping;
    return mat("#f6efdf",.92,{map:image});
  };
  const blockPavers = coatPaving([211,201,180],"#b1a899",7,7);
  const brickPavers = coatPaving([190,136,121],"#b19587",19,11);
  const graniteBlocks = coatPaving([214,209,194],"#a9a395",9,7);
  const darkPavers = coatPaving([158,153,142],"#88847d",8,7);

  function surfaceStrip(parent, material, first, second, uvScale = 3) {
    const coords=[],uv=[],idx=[];
    for (const i of range(first.length)) {
      for (const row of [first,second]) {
        const [x,y,z] = row[i];
        coords.push(x,y,z);
        uv.push(x/uvScale,z/uvScale);
      }
      if (i<first.length-1) {
        const k=i*2;
        idx.push(k,k+1,k+2,k+2,k+1,k+3);
      }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position",new T.Float32BufferAttribute(coords,3));
    geo.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    if (geo.attributes.normal.getY(0)<0) {
      geo.setIndex(idx.flatMap((_,i) => i%3===0?[idx[i],idx[i+2],idx[i+1]]:[]));
      geo.computeVertexNormals();
    }
    return mesh(parent,geo,material,false);
  }

  function shortRetainingWall(parent, a, b, y0, y1, width=.40) {
    const [x,z] = a, [x2,z2] = b;
    const length = Math.hypot(x2-x,z2-z), angle = -Math.atan2(z2-z,x2-x);
    const f = face(parent,(x+x2)/2,(z+z2)/2,angle);
    f.box(stone,0,(y0+y1)/2,0,length+.026,y1-y0,width);
    f.box(ivory,0,y1+.065,0,length+.057,.13,width+.13);
    if (map) return;
    const courses = Math.max(1,Math.ceil((y1-y0)/.25));
    for (const i of range(courses)) {
      f.box(taupe,0,y0+(i+.04)*(y1-y0)/courses,width/2+.006,length,.010,.014);
      const blocks = Math.ceil(length/.51);
      for (const j of range(blocks-1)) {
        const u = -length/2+(j+1+(i%2)*.5)*length/blocks;
        f.box(taupe,u,y0+(i+.52)*(y1-y0)/courses,width/2+.006,.010,(y1-y0)/courses,.014);
      }
    }
  }

  function grounds() {
    const low = .35;
    const plantRoomRoof = grade-.080;
    plinth(lowerLevel,soffit,rect(15.45,22.97,-26.58,29.76),low,plantRoomRoof,darkPavers);
    const lg = face(lowerLevel,22.996,1.2,Math.PI/2);
    band(lg,plasterUnderside,-28.24,27.73,plantRoomRoof-.33,plantRoomRoof+.075,.185,.44);
    band(lg,taupe,-28.24,27.73,plantRoomRoof-.37,plantRoomRoof-.31,.329,.182);
    band(lg,soffit,-28.24,27.73,low,low+.27,.048,.091);
    for (let u=-25;u<26;u+=3.10) lg.box(taupe,u,(low+plantRoomRoof-.40)/2,.031,.025,plantRoomRoof-low-.40,.013);
    for (const z of [-22.1,-14.45,-7.1,-1.0,7.85,18.29,26.8]) {
      const u = 1.2-z;
      door(lg,u,low+.018,1.52,0,"service");
      lg.box(rail,u,low+1.13,.125,.043,1.99,.031);
      lg.box(taupe,u+.86,low+2.0,.041,.16,.22,.061);
      lg.box(soffit,u,plantRoomRoof-.29,.357,2.23,.425,.69);
      if (!map) {
        lg.box(warmLight,u,plantRoomRoof-.516,.436,.66,.027,.073);
        lg.box(taupe,u-.78,low+.98,.132,.19,.083,.025);
        lg.box(dark,u,low+.009,.87,.81,.013,.46);
        for (const i of range(9)) lg.box(rail,u+(i-4)*.086,low+.02,.87,.021,.009,.42);
      }
    }
    plinth(terrain,pavement,rect(22.95,25.76,-27,38.82),0,low,darkPavers);
    plinth(terrain,soffit,rect(-18.26,15.44,-28.1,27.90),low,grade-.092,blockPavers);
    horizontal(terrain,graniteBlocks,rect(-4.91,4.91,3.16,29.9),grade-.089);
    horizontal(terrain,blockPavers,rect(-4.95,4.95,-26.35,-10.48),grade-.088);
    horizontal(terrain,blockPavers,rect(-18.29,-15.37,-27.96,28.05),grade-.087);
    const plazaOutline = [[-18.29,27.9],[22.97,27.9],[22.97,30.22],[18.77,30.22],[18.77,38.82],
      [22.97,38.82],[22.97,43.59],[11.6,42.2],[1.0,39.0],[-6.5,36.35],[-18.29,31.60]];
    plinth(terrain,stone,plazaOutline,low,grade-.095,brickPavers);
    const leadIn = [[-4.43,27.5],[4.65,27.5],[4.66,38.91],[.97,38.77],[-4.52,36.83]];
    horizontal(terrain,graniteBlocks,leadIn,grade-.086);
    for (const z of [11.7,17.8,23.85,33.25]) {
      box(terrain,redStone,0,grade-.075,z,9.9,.012,.19);
      if (!map) box(terrain,dark,0,grade-.072,z+.18,.398,.016,.46);
    }

    // The forecourt turns with Berwick Street. The east stair drops to the plant-room path.
    shortRetainingWall(terrain,[-18.27,31.58],[-6.35,36.31],.8,grade-.095);
    shortRetainingWall(terrain,[3.72,39.81],[11.6,42.2],.40,grade-.10);
    shortRetainingWall(terrain,[11.6,42.20],[22.96,43.58],.35,grade-.10);
    shortRetainingWall(terrain,[22.96,28.48],[22.96,30.22],1.0,grade-.10);
    shortRetainingWall(terrain,[22.96,38.82],[22.96,43.60],low,grade-.10);
    shortRetainingWall(terrain,[18.8,30.21],[18.8,38.82],low,grade-.10,.26);
    shortRetainingWall(terrain,[18.8,38.82],[22.96,38.82],low,grade-.10,.26);
    plinth(terrain,pavement,rect(18.84,23.01,36.58,38.82),0,low,darkPavers);
    staircase(terrain,{x:20.93,z:36.78,y:low,width:3.91,length:6.56,rise:grade-low-.098,n:25,angle:Math.PI,material:stone,rim:true});
    staircase(terrain,{x:.25,z:40.0,y:4.31,width:6.99,length:1.41,rise:grade-4.31-.092,n:2,angle:Math.PI,material:stone});
    const route = [
      [-30,4.82,27.78],[-22,4.71,29.27],[-15,4.54,32.25],[-10,4.50,34.22],
      [-5,4.43,36.12],[1,4.28,38.51],[10,3.53,41.3],[21,1.25,43.11],[27,.55,43.84],[35,.26,43.72]
    ];
    // Near the west loading mouth a raised ramp stays level with the courtyard.
    surfaceStrip(terrain,graniteBlocks,[[-23,4.71,26.95],[-19.37,4.60,29.82],[-15.34,4.61,31.01],[-10.8,4.61,33.43]],
      [[-23,4.71,29.13],[-19.37,4.60,31.4],[-15.34,4.61,32.55],[-10.8,4.61,33.89]]);
    const streetEdge = route.map(([x,y,z])=>[x,y,z]);
    const streetInner = route.map(([x,y,z])=>[x,y-.025,z+1.67]);
    surfaceStrip(terrain,darkPavers,streetEdge,streetInner);
    const roadOther = route.map(([x,y,z])=>[x,y-.12,z+7.58]);
    surfaceStrip(terrain,roadway,streetInner,roadOther);
    for (let i=0;i<route.length-1;i++) {
      const a=streetInner[i], b=streetInner[i+1];
      beam(terrain,curb,v(a[0],a[1]+.032,a[2]),v(b[0],b[1]+.032,b[2]),.116,.128);
      if (map) continue;
      for (const offset of [.16,.30]) {
        beam(context,doors[4],v(a[0],a[1]+.004,a[2]+offset),v(b[0],b[1]+.004,b[2]+offset),.013,.059);
      }
      const m = i%2 ? .63 : .48;
      const start = v(a[0],a[1]+.023,a[2]+.322);
      const end = v(b[0],b[1]+.023,b[2]+.322);
      beam(context,white,start.clone().lerp(end,.19),start.clone().lerp(end,m),.016,.089);
    }
    if (map) return;

    const skirt = [[-32.2,28.5],[-29.4,7.5],[-24.1,-15],[-21.0,-39.4],[-9,-47],[6,-49],[23,-45],[35.9,-35],[33.8,-24],
      [29.0,-16],[27.5,16],[26.3,31.7],[29.6,43.5],[35.0,45.3],[35.0,51.3],[23.1,50.8],[9.9,49.5],[-5,44.6],[-15,41.2],[-29.5,35.2]];
    plinth(context,rock,skirt,-.34,.018,pavement);

    railLine(furnishings,rail,[22.81,-26.56],[22.81,30.05],plantRoomRoof,
      {height:1.24,low:.20,posts:1.79,meshFill:true,thin:true});
    for (const [a,b] of [[[-18.16,31.65],[-6.4,36.19]],[[3.78,39.66],[11.6,42.05]],[[11.6,42.05],[22.80,43.5]]]) {
      railLine(furnishings,rail,a,b,grade-.13,{height:1.27,low:.22,posts:1.62,meshFill:true,thin:true});
    }
    railLine(furnishings,rail,[18.83,30.24],[18.83,38.69],plazaY,{height:1.10,low:.19,posts:1.65,meshFill:true,thin:true});
    railLine(furnishings,rail,[18.83,38.69],[22.86,38.69],plazaY,{height:1.10,low:.19,posts:1.65,meshFill:true,thin:true});
    const gate = face(furnishings,-.23,36.84);
    for (const u of [-4.58,-1.64,1.61,4.59]) gate.box(rail,u,grade+.58,0,.075,1.35,.096);
    band(gate,rail,-4.59,-1.65,grade+1.186,grade+1.228,0,.048);
    band(gate,rail,1.64,4.59,grade+1.186,grade+1.228,0,.048);
    for (const i of range(29)) {
      const u = -4.54+i*.104;
      gate.box(rail,u,grade+.60,.008,.016,1.20,.021);
      gate.box(rail,-u,grade+.60,.008,.016,1.20,.021);
    }
    smallSign(gate,"YHA 美荷樓青年旅舍","YHA MEI HO HOUSE YOUTH HOSTEL",-3.23,grade+1.53,.05,2.50,.46,"#ede9df","#4d5048");
    smallSign(gate,"美荷樓生活館","HERITAGE OF MEI HO HOUSE",3.19,grade+1.53,.05,2.54,.46,"#efe9da","#4a4a42");

    const slopeLeft=[[-39,3.89,26.3],[-28,3.98,10.9],[-24,5.44,-13.1],[-21,8.00,-39.4],[-9,10.53,-47],[6,10.14,-49],[22,8.93,-45],[36,5.44,-35]];
    const slopeRight=[[-26,2.90,26.7],[-19.25,4.32,12.14],[-18.45,4.60,-13.4],[-18.20,6.82,-29.9],
      [-9,7.65,-30.3],[6,7.61,-30.7],[22.55,6.44,-29.31],[26,2.04,-27.14]];
    const slopeMiddle=slopeLeft.map(([x,y,z],i)=>{
      const [a,b,c]=slopeRight[i];
      return [T.MathUtils.lerp(x,a,.49),T.MathUtils.lerp(y,b,.49)+.46,T.MathUtils.lerp(z,c,.49)];
    });
    surfaceStrip(context,hillGreen,slopeLeft,slopeMiddle,5);
    surfaceStrip(context,rock,slopeMiddle,slopeRight,4);
    surfaceStrip(context,blockPavers,[[-18.22,plazaY,-28.0],[-9,plazaY,-28.0],[6,plazaY,-28.0],[22.55,plazaY,-27.9]],
      [[-18.20,plazaY,-31.26],[-9,plazaY,-31.5],[6,plazaY,-31.5],[22.55,plazaY,-30.5]]);
    const heel=slopeRight.map(([x,y,z],i)=>[x,Math.min(y,grade-.10),z+.36*(i>2?1:0)]);
    surfaceStrip(context,rock,slopeRight,heel,4);
    for (const i of range(heel.length-1)) {
      beam(context,stone,v(...heel[i]),v(...heel[i+1]),.17,.44);
    }
    for (const [x,z,length] of [[-17.95,-17.6,7.5],[-11.8,-31.5,8.5],[-3.1,-31.5,7.2],[5.22,-31.65,7.65],[13.44,-31.40,7.5]]) {
      if (z>-20) shortRetainingWall(context,[x,z],[x,z+length],grade-.1,grade+.86,.38);
      else shortRetainingWall(context,[x,z],[x+length,z],grade-.1,grade+1.76,.41);
    }
    staircase(context,{x:22.19,z:-27.3,y:grade-.085,width:1.56,length:5.1,rise:2.67,n:16,angle:Math.PI,material:stone,rim:true});
    staircase(context,{x:21.46,z:-33.3,y:grade+2.58,width:1.41,length:4.64,rise:1.30,n:8,angle:-2.2,material:stone,rim:true});

    const opposite = roadOther.map(([x,y,z])=>[x,y-.022,z+2.14]);
    surfaceStrip(context,pavement,roadOther,opposite);
    for (const i of range(roadOther.length-1)) {
      const a=roadOther[i], b=roadOther[i+1];
      beam(context,curb,v(a[0],a[1]+.027,a[2]),v(b[0],b[1]+.027,b[2]),.11,.124);
    }
  }
  grounds();

  function tree(parent, x, y, z, height, width, index = 0) {
    const base = v(x,y,z);
    const fork = v(x+.11*height,y+height*.58,z-.043*height);
    const top = v(x-.045*height,y+height*.83,z+.11*height);
    beam(parent,bark,base,fork,height*.021,height*.021,cylinder);
    beam(parent,bark,fork,top,height*.01,height*.012,cylinder);
    for (const i of range(map?8:26)) {
      const angle = (i+.45)*2.399963+index*2.8;
      const radius = width*(.145+random()*.38);
      const dy = height*(.60+random()*.35);
      const trunkTip = v(x+Math.cos(angle)*radius,y+dy,z+Math.sin(angle)*radius*.86);
      const branchBase = fork.clone().lerp(top,random()*.77);
      if (i<9) beam(parent,bark,branchBase,trunkTip,height*.009,height*.009,cylinder);
      const size = width*(.096+random()*.155);
      add(parent,crown,treeFoliage[(i+index)%treeFoliage.length],trunkTip,v(size,size*(.68+random()*.41),size*.91),angle);
      if (map) continue;
      for (const j of range(6)) {
        const a=angle+j*1.32;
        add(parent,crown,treeFoliage[(i+j+index+2)%treeFoliage.length],
          v(trunkTip.x+Math.cos(a)*size*.78,trunkTip.y+size*(random()-.40),trunkTip.z+Math.sin(a)*size*.73),
          v(size*(.40+random()*.24),size*(.45+random()*.17),size*(.38+random()*.24)),a);
      }
    }
    add(parent,crown,treeFoliage[index%treeFoliage.length],top,v(width*.26,width*.16,width*.27));
  }

  function plantedBed(x, y, z, w, d, h, {treeH=0, count=19, flowering=false, angle=0}={}) {
    const f=face(landscape,x,z,angle);
    f.box(stone,0,y+h/2,0,w,h,d);
    f.box(ivory,0,y+h,0,w+.095,.093,d+.093);
    f.box(soil,0,y+h+.050,0,w-.18,.027,d-.18);
    if (!map) {
      for (const s of [-1,1]) {
        for (const dy of [.095,.21,.33,.45].filter(value=>value<h-.04)) {
          f.box(taupe,0,y+dy,s*(d/2+.001),w+.006,.008,.010);
          for (let u=-w*.50+.25+(dy>.23?.18:0);u<w*.50-.10;u+=.39) {
            f.box(taupe,u,y+dy+.046,s*(d/2+.006),.012,.10,.01);
          }
        }
      }
      f.box(dark,0,y+h*.37,d/2+.025,.28,.12,.028);
      f.box(ivory,0,y+h*.37,d/2+.041,.20,.060,.020);
    }
    if (treeH) tree(landscape,x,y+h+.045,z,treeH,treeH*.67,count);
    for (const i of range(map ? Math.ceil(count/4) : count)) {
      const p=f.at((random()-.5)*(w-.33),y+h+.112+random()*.17,(random()-.5)*(d-.29));
      const size=.16+random()*.32;
      add(landscape,crown,hedgeFoliage[i%hedgeFoliage.length],p,v(size,size*.73,size*.81),random()*tau);
      if (flowering && !map) {
        for (const j of range(3)) {
          add(landscape,pebble,flowers[(i+j)%4],p.clone().add(v((random()-.5)*size,.57*size,(random()-.5)*size)),v(.046,.042,.04));
        }
      }
    }
  }
  plantedBed(-13.6,plazaY,29.75,4.12,2.62,.32,{treeH:6.24,count:28,flowering:true,angle:.10});
  plantedBed(13.7,plazaY,34.26,4.08,2.93,.35,{treeH:5.15,count:28,flowering:true,angle:.08});
  plantedBed(7.59,plazaY,39.93,4.4,1.27,.29,{count:30,flowering:true,angle:-.20});
  plantedBed(15.80,plazaY,41.64,5.10,1.29,.29,{count:34,flowering:true,angle:-.11});
  plantedBed(-.10,plazaY,7.95,4.05,3.02,.38,{count:45,flowering:true});
  plantedBed(0,plazaY,-25.80,3.43,1.38,.37,{count:20,flowering:true});
  for (const [z,len] of [[-23.25,4.1],[-18.45,4.0],[-13.62,3.91],[-8.94,4.0],[-4.11,4.1],[.72,4.0],
    [5.52,4.1],[10.38,4.0],[15.19,4.0],[20.06,4.05],[25.01,3.96]]) {
    plantedBed(21.17,plazaY-.035,z,2.78,len,.43,{treeH:Math.abs(z)>20?3.0:(len===4.1?3.5:0),count:24,flowering:true});
  }
  for (const z of [-20.7,-15.97,-10.99,2.91,7.87,12.72,17.44,22.21]) {
    plantedBed(16.91,plazaY-.038,z,2.13,3.68,.43,{count:20,flowering:true});
  }
  if (!map) {
    for (const [x,y,z,h,w] of [[-23,5.70,-19.4,6.2,4.7],[-21.6,5.30,-3.5,5.5,4.1],[-23.2,4.81,13.5,5.8,4.8],
      [-25.60,6.30,-30.05,7.4,5.4],[-16.12,7.38,-34.9,6.8,4.8],[-8.04,8.39,-39.12,8.0,5.8],
      [1.35,8.48,-41.59,7.31,5.2],[11.18,8.70,-41.68,6.4,4.9],[20.75,7.58,-39.91,6.9,5.26],[28.86,5.87,-34.11,7.4,6.6]]) {
      tree(context,x,y,z,h,w,Math.floor(z+50)%6);
    }
    for (const [i,x] of range(18).map(i=>[i,-20+i*2.85])) {
      const z=-35+Math.sin(i*.5)*2+(i>14?2.3:0);
      const y=7.46+(i<12?0:-.24*(i-12));
      for (const j of range(5)) add(context,crown,hedgeFoliage[(i+j)%4],v(x+random(),y+.33,z+random()),v(.53,.44+random()*.32,.55),j);
    }
  }

  function outdoorDetails() {
    const fabric = mat("#e1d7b2",.88,{side:T.DoubleSide});
    const wicker = mat("#655449",.90,{map:renderFinish("#b3a18b")});
    const tableTop = mat("#775f4b",.62);
    const stepNose = mat("#a07658");
    const stainless = mat("#939a91",.45,{metalness:.29});
    function chair(x,y,z,angle) {
      const f=face(furnishings,x,z,angle);
      f.box(wicker,0,y+.47,0,.47,.063,.39);
      f.box(wicker,0,y+.716,-.184,.46,.375,.088);
      for (const s of [-1,1]) {
        f.box(frame,s*.182,y+.235,.143,.037,.47,.036);
        f.box(frame,s*.183,y+.441,-.159,.036,.882,.036);
        f.box(wicker,s*.236,y+.625,0,.031,.032,.39);
      }
    }
    for (const [x,z,umbrella] of [[-2.41,-14.0,true],[2.46,-15.22,false],[.18,-19.56,true],[-2.53,-22.20,false],[2.24,-23.2,true]]) {
      tube(furnishings,tableTop,x,plazaY+.76,z,.47,.075);
      tube(furnishings,frame,x,plazaY+.38,z,.079,.72);
      tube(furnishings,frame,x,plazaY+.06,z,.295,.10);
      for (const i of range(4)) {
        const a=i*Math.PI/2+.33;
        chair(x+.77*Math.sin(a),plazaY,z+.77*Math.cos(a),a+Math.PI);
      }
      if (!umbrella) continue;
      tube(furnishings,stepNose,x,plazaY+1.312,z,.028,2.624);
      const umbrellaMesh = new T.ConeGeometry(1.27,.40,8,1,true);
      const shade=mesh(furnishings,umbrellaMesh,fabric);
      shade.rotation.y=tau/16;
      shade.position.set(x,plazaY+2.44,z);
      for (const i of range(8)) {
        const a=tau*i/8+tau/16;
        beam(furnishings,tableTop,v(x,plazaY+2.62,z),v(x+Math.cos(a)*1.268,plazaY+2.239,z+Math.sin(a)*1.268),.022,.022,cylinder);
      }
    }
    for (const [x,z] of [[-3.96,12.38],[-3.94,17.08],[3.83,12.0],[5.98,36.95],[17.81,-10.74]]) {
      box(furnishings,stone,x,plazaY+.19,z,.39,.38,1.52);
      for (const i of range(4)) box(furnishings,tableTop,x-.162+i*.11,plazaY+.409,z,.091,.057,1.61);
    }
    for (const [x,z] of [[4.16,24.2],[-4.27,9.5],[2.88,-25.42]]) {
      box(furnishings,taupe,x,plazaY+.41,z,.36,.82,.38);
      box(furnishings,frame,x,plazaY+.64,z+.192,.19,.08,.022);
      box(furnishings,rail,x,plazaY+.835,z,.375,.05,.39);
    }
    for (const z of [-14.35,21.3,36.8]) {
      const x = z===36.8 ? 14.2 : 19.72;
      const y=plazaY;
      tube(furnishings,stainless,x,y+.135,z,.15,.25);
      tube(furnishings,stainless,x,y+1.33,z,.051,2.37);
      box(furnishings,stainless,x-.22,y+2.55,z,.56,.12,.186);
      box(furnishings,warmLight,x-.29,y+2.481,z,.30,.022,.134);
    }

    const museumEntry = face(furnishings,5.13,0,-Math.PI/2);
    for (const z of [12.78,16.63,19.66,22.73]) {
      windowBay(museumEntry,z,grade+.12,2.72,2.12,3,{style:"double",translucent:true});
      museumEntry.box(frame,z,grade+.34,.017,2.75,.49,.058);
    }
    const museumBack = face(furnishings,5.19,0,-Math.PI/2);
    smallSign(museumBack,"美荷樓生活館","HERITAGE OF MEI HO HOUSE",20.04,grade+2.28,.082,2.65,.246,"#d3ba71","#3c3626");
    smallSign(museumBack,"入口","ENTRANCE",21.72,grade+1.92,.12,.43,.31);
    const objectCard = face(furnishings,4.13,21.85,-2.13);
    objectCard.box(frame,0,grade+.52,0,.075,1.0,.074);
    smallSign(objectCard,"美荷樓生活館","地下及一樓",0,grade+1.10,0,.55,.34);
    const arrival = face(furnishings,-5.10,8.1,0);
    smallSign(arrival,"旅舍接待處","HOSTEL RECEPTION",1.36,grade+2.33,.034,2.28,.273);
    const cafe = face(furnishings,-5.15,-19.78, -Math.PI/2 + Math.PI);
    smallSign(cafe,"咖啡座","CAFÉ",.1,grade+2.32,.056,1.19,.205,"#cab59a","#423a2f");

    // Low directional signs, drain grates and steel bollards sit within the arrival plaza.
    const gatePost = face(furnishings,4.02,32.13,.03);
    gatePost.box(rail,-.42,grade+.58,0,.035,1.25,.036);
    gatePost.box(rail,.42,grade+.58,0,.035,1.25,.036);
    for (const [i, sign] of [["美荷樓青年旅舍","YHA MEI HO HOUSE"],["旅舍接待處","HOSTEL RECEPTION"],["美荷樓生活館","HERITAGE OF MEI HO HOUSE"]].entries()) {
      smallSign(gatePost,...sign,0,grade+1.242-.212*i,.010,1.05,.179);
    }
    for (const x of [-2.80,-1.66,1.66,2.80]) {
      tube(furnishings,rail,x,grade+.261,38.65,.045,.56);
      tube(furnishings,ivory,x,grade+.480,38.65,.046,.042);
    }
    for (const z of [-19.4,-9.55,9.16,14.85,20.39,25.68,30.59]) {
      for (const x of [-4.66,4.59]) {
        box(furnishings,frame,x,grade-.073,z,.258,.019,.40);
        for (const j of range(8)) box(furnishings,rail,x,grade-.060,z+(j-3.5)*.048,.239,.008,.018);
      }
    }
    for (const s of [-1,1]) {
      const orangeWall=face(furnishings,0,26.024);
      for (const y of [grade+3.05,grade+13.165]) {
        orangeWall.box(ivory,s*14.29,y,.062,.220,.242,.098);
        orangeWall.box(frame,s*14.29,y-.07,.131,.094,.065,.081);
      }
    }
  }

  function showRooms() {
    const y=grade+story;
    const oak=mat("#896348",.77,{map:renderFinish("#be9c7f")});
    const brown=mat("#563d30",.76);
    const bamboo=mat("#b49867",.81);
    const rose=mat("#a66f5e",.86);
    const olive=mat("#777548",.87);
    const blanket=mat("#b38575",.92);
    const towel=mat("#6d959a",.88);
    const bluePaint=mat("#7ba9ac",.86);
    const tin=mat("#8e8c73",.80,{metalness:.19});
    const cabinet=mat("#717258",.86,{map:renderFinish("#9a9781")});
    const exhibitWall=mat("#e1dace",.90);
    const glass=mat("#bdd0c8",.23,{transparent:true,opacity:.22,depthWrite:false});
    const lino=coatPaving([167,169,139],"#7a8168",16,16);
    const roomFloor=coatPaving([171,157,125],"#91897b",13,13);
    const coin=mat("#c5a577",.65);
    const checkedCloth=mat("#bfa7a0",.93,{map:texture(180,180,(c,w,h)=>{
      c.fillStyle="#b67e73";
      c.fillRect(0,0,w,h);
      for (let x=0;x<w;x+=20) {
        c.fillStyle="rgba(66,66,46,.30)";
        c.fillRect(x,0,4,h);
        c.fillStyle="rgba(246,226,191,.54)";
        c.fillRect(x+7,0,2,h);
      }
      for (let y=0;y<h;y+=24) {
        c.fillStyle="rgba(235,214,184,.48)";
        c.fillRect(0,y,w,3);
        c.fillStyle="rgba(53,69,55,.35)";
        c.fillRect(0,y+8,w,3);
      }
      speckle(c,w,h,1700,.10);
    })});

    const p=gallery;
    box(p,exhibitWall,10.34,y-.13,17.92,9.25,.247,9.27);
    horizontal(p,roomFloor,rect(9.54,13.32,14.88,18.04),y+.002,2.2);
    horizontal(p,lino,rect(9.54,13.32,18.36,21.46),y+.002,2.2);
    horizontal(p,darkPavers,rect(5.92,9.52,13.45,22.58),y+.002,2.5);
    box(p,exhibitWall,13.47,y+1.195,18.0,.26,2.40,9.16);
    box(p,exhibitWall,11.17,y+1.195,14.83,4.60,2.39,.25);
    box(p,exhibitWall,11.17,y+1.195,18.19,4.60,2.39,.24);
    box(p,exhibitWall,11.17,y+1.195,21.57,4.60,2.39,.25);
    box(p,exhibitWall,9.55,y+2.19,18.15,.32,.39,6.64);
    for (const z of [14.84,18.19,21.57]) box(p,exhibitWall,9.57,y+1.318,z,.468,2.34,.32);
    box(p,white,11.44,y+1.29,14.98,3.56,2.24,.020);
    box(p,white,11.43,y+1.29,18.047,3.49,2.24,.021);
    // The second period room has blue painted side walls and a steel bunk.
    box(p,bluePaint,11.43,y+1.29,18.325,3.49,2.24,.021);
    box(p,bluePaint,11.43,y+1.29,21.425,3.49,2.24,.020);
    box(p,bluePaint,13.327,y+1.30,19.90,.02,2.19,3.07);
    const periodWindow=face(p,13.315,19.95,-Math.PI/2);
    windowBay(periodWindow,0,y+.72,1.39,1.37,2,{style:"corner"});
    periodWindow.box(ivory,0,y+.719,.016,1.6,.11,.154);

    const corridor=face(p,9.26,0,-Math.PI/2);
    smallSign(corridor,"五十年代徙置單位","1950s RESETTLEMENT UNIT",16.49,y+2.16,.053,2.77,.205,"#dacfb8","#4d4033");
    smallSign(corridor,"七十年代改建單位","1970s CONVERTED FLAT",19.94,y+2.16,.055,2.81,.205,"#d7d3c0","#4d4941");
    for (const z of [16.51,19.92]) {
      corridor.box(glass,z,y+.465,.044,2.84,.88,.034);
      for (const j of [-1,1]) corridor.box(rail,z+j*1.40,y+.40,.076,.045,.8,.041);
      corridor.box(rail,z,y+.059,.074,2.84,.040,.043);
    }

    // 120-square-foot display room. The timber sleeping platform leaves the table and beds below.
    for (const [x,z] of [[10.46,15.24],[12.82,15.23],[10.45,17.75],[12.82,17.76]]) {
      box(p,brown,x,y+.94,z,.084,1.88,.095);
    }
    for (const z of [15.24,17.76]) box(p,brown,11.66,y+1.86,z,2.5,.105,.089);
    for (const x of [10.47,12.82]) box(p,brown,x,y+1.86,16.5,.096,.103,2.63);
    for (const i of range(18)) box(p,oak,10.47+i*.134,y+1.936,16.5,.120,.049,2.65);
    box(p,checkedCloth,11.78,y+2.026,16.51,1.83,.146,2.04);
    box(p,ivory,12.47,y+2.104,16.52,.34,.157,.67);
    for (const i of range(11)) box(p,oak,10.47,y+2.059,15.24+i*.242,.046,.245,.045);
    box(p,brown,10.47,y+2.201,16.45,.073,.055,2.49);
    for (const z of [16.50,17.05]) {
      beam(p,oak,v(9.91,y+.03,z),v(10.46,y+1.964,z),.067);
    }
    for (const i of range(9)) box(p,oak,10.00+i*.05,y+.218+i*.187,16.78,.07,.032,.583);
    box(p,brown,12.35,y+.486,17.07,1.79,.083,1.14);
    box(p,checkedCloth,12.34,y+.580,17.07,1.76,.147,1.063);
    box(p,ivory,12.96,y+.676,17.02,.334,.135,.578);
    for (const s of [-1,1]) {
      box(p,brown,12.35+s*.82,y+.267,17.52,.065,.51,.065);
      box(p,brown,12.35+s*.82,y+.267,16.62,.065,.51,.065);
    }
    box(p,oak,11.02,y+.66,15.58,.91,.054,.72);
    for (const s of [-1,1]) for (const t of [-1,1]) box(p,brown,11.02+s*.398,y+.326,15.58+t*.294,.053,.66,.053);
    tube(p,tin,10.89,y+.746,15.49,.091,.118);
    tube(p,coin,11.15,y+.731,15.68,.085,.077);
    tube(p,tin,11.28,y+.815,15.43,.114,.239);
    tube(p,frame,11.28,y+.94,15.43,.047,.032);
    beam(p,tin,v(11.33,y+.82,15.43),v(11.50,y+.926,15.40),.035,.038,cylinder);
    box(p,brown,11.63,y+.258,15.62,.309,.05,.34);
    for (const s of [-1,1]) for (const t of [-1,1]) box(p,brown,11.63+s*.127,y+.131,15.62+t*.138,.036,.26,.036);
    box(p,cabinet,12.96,y+.561,15.44,.681,1.12,.717);
    box(p,tin,12.58,y+.67,15.43,.027,.879,.631);
    box(p,frame,12.54,y+.73,15.24,.044,.104,.038);
    tube(p,bamboo,12.65,y+.130,16.13,.16,.26);
    tube(p,tin,12.71,y+.177,16.48,.167,.327);
    tube(p,brown,12.71,y+.35,16.48,.178,.025);
    box(p,brown,12.88,y+1.32,17.18,.478,.055,1.79);
    for (const i of range(5)) box(p,i%2===0?ivory:olive,12.89,y+1.40+i*.044,17.44,.32,.038,.42);
    box(p,towel,12.91,y+1.62,15.67,.155,.22,.354);
    for (const [z,len,m] of [[15.41,.58,towel],[15.91,.76,olive],[16.29,.49,ivory],[16.81,.59,blanket]]) {
      box(p,m,12.99,y+1.722-len/2,z,.046,len,.292);
    }
    for (const x of [9.96,11.37]) {
      for (const s of [-1,1]) {
        beam(p,tin,v(x-.31,y+.035,16.28+s*.34),v(x+.29,y+.468,16.28+s*.34),.032);
        beam(p,tin,v(x+.33,y+.035,16.28+s*.34),v(x-.24,y+.468,16.28+s*.34),.032);
      }
      box(p,bamboo,x,y+.487,16.28,1.41,.039,.76);
    }
    // The later room retains blue walls, an iron bunk, patterned bedding and a small sideboard.
    for (const x of [10.55,12.52]) for (const z of [18.62,19.48]) {
      tube(p,brown,x,y+.95,z,.034,1.89);
    }
    for (const [h,m] of [[.50,rose],[1.51,olive]]) {
      box(p,brown,11.54,y+h-.08,19.05,2.03,.078,.88);
      box(p,m,11.54,y+h,19.05,1.93,.135,.82);
      box(p,ivory,12.24,y+h+.093,19.08,.346,.151,.51);
      for (const i of range(12)) box(p,i%2?towel:ivory,10.77+i*.109,y+h+.071,19.052,.026,.008,.801);
    }
    for (const x of [10.51,10.85]) tube(p,brown,x,y+.753,19.557,.028,1.49);
    for (const i of range(6)) beam(p,brown,v(10.51,y+.24+i*.198,19.555),v(10.85,y+.24+i*.198,19.555),.021,.021,cylinder);
    for (const x of [10.55,12.52]) {
      for (const z of [18.62,19.48]) tube(p,brown,x,y+1.91,z,.034,.056);
      beam(p,brown,v(x,y+1.91,18.62),v(x,y+1.91,19.48),.032,.032,cylinder);
      for (let z=18.751;z<19.40;z+=.142) tube(p,brown,x,y+1.60,z,.016,.57);
    }
    box(p,cabinet,12.18,y+.429,21.02,1.52,.858,.718);
    box(p,ivory,12.18,y+.868,21.007,1.55,.065,.738);
    for (const x of [11.66,12.19,12.71]) {
      box(p,bamboo,x,y+.418,20.645,.46,.738,.039);
      box(p,frame,x+.15,y+.58,20.612,.056,.026,.034);
    }
    for (const [x,z,r,h,m] of [[11.87,21.05,.122,.161,tin],[12.45,20.96,.142,.173,rose],[11.40,20.97,.076,.121,ivory]]) {
      tube(p,m,x,y+.900+h/2,z,r,h);
    }
    tube(p,doorsMuseum,12.82,y+1.077,21.07,.103,.349);
    tube(p,ivory,12.82,y+1.256,21.07,.081,.053);
    beam(p,doorsMuseum,v(12.90,y+1.03,21.06),v(12.92,y+1.18,21.06),.036,.033,cylinder);
    const clothesLine=face(p,12.52,20.22,-Math.PI/2);
    clothesLine.box(brown,0,y+2.03,0,2.17,.029,.022);
    for (const [z,w,h,m] of [[-.62,.34,.59,ivory],[.37,.21,.59,rose],[.60,.25,.70,towel]]) {
      for (const i of range(9)) clothesLine.box(m,z-w/2+(i+.5)*w/9,y+2.02-h/2,.033*Math.sin(i*1.66),w*.117,h-i*.002,.029);
    }
    box(p,brown,12.31,y+.126,20.02,.29,.218,.31);
    box(p,olive,12.31,y+.256,20.02,.329,.055,.342);
    box(p,rose,9.77,y+.030,19.83,.17,.043,.102,-.46);
    box(p,rose,9.83,y+.029,20.07,.17,.043,.103,.11);
    for (const z of [16.0,19.07]) {
      const pult=face(p,9.08,z,-Math.PI/2);
      pult.box(rail,0,y+.422,0,.047,.844,.05);
      pult.box(soffit,0,y+.029,0,.32,.058,.26);
      pult.box(brown,0,y+.874,0,.43,.151,.058);
      smallSign(pult,"生活館藏品","HERITAGE COLLECTION",0,y+.874,.031,.407,.125,"#e6ddc7","#564637");
    }
    for (const z of [16.5,19.95]) {
      const spot = new T.PointLight("#ffedc9",4.0,6.1,1.9);
      spot.position.set(10.45,y+2.42,z);
      p.add(spot);
      box(p,warmLight,10.46,y+2.39,z,.46,.025,.11);
    }
  }

  function eveningFixtures() {
    const windowGlow=mat("#bb996d",.68,{emissive:"#e9af59",emissiveIntensity:.49});
    const litRooms=[[-1,2,4],[-1,3,8],[-1,4,13],[-1,5,14],[1,2,14],[1,2,11],[1,3,11],[1,4,10],[1,4,16],[1,5,6]];
    for (const [side,floor,bay] of litRooms) {
      const y=grade+floor*story+1.83;
      const z=-end+(bay+.5)*pitch;
      const f=face(lighting,side*(outer+.015),0,side*Math.PI/2);
      const u=-side*z;
      f.box(windowGlow,u-.345,y,.013,.578,.495,.011);
      f.box(windowGlow,u+.350,y,.013,.576,.495,.011);
      f.box(plasterUnderside,u-.604,y,.024,.047,.495,.016);
      f.box(plasterUnderside,u+.596,y,.024,.049,.495,.016);
    }
    for (const [x,z] of [[0,13.3],[1.52,22.8],[-4.7,7.2],[5.10,19.4],[-.28,-20.3],[13.8,34.15]]) {
      const light=new T.PointLight("#ffe3ab",8.1,9.2,1.82);
      light.position.set(x,grade+2.45,z);
      lighting.add(light);
    }
  }
  if (!map) {
    outdoorDetails();
    showRooms();
    eveningFixtures();
  }

  for (const {parent,geo,material,matrices} of batches.values()) {
    const instances = new T.InstancedMesh(geo,material,matrices.length);
    for (const [i,m] of matrices.entries()) instances.setMatrixAt(i,m);
    instances.instanceMatrix.needsUpdate=true;
    instances.computeBoundingBox();
    instances.castShadow=!map&&!material.transparent;
    instances.receiveShadow=!map;
    parent.add(instances);
  }
  root.userData.detailViews = {
    overview:{target:[-1.1,7.9,1.4],theta:.68,phi:1.02,span:73,frameWidth:91,mobile:{theta:.43,span:75,frameWidth:78}},
    street:{target:[0,11.7,21.15],theta:.32,phi:1.665,distance:44.8,fieldOfView:47,mobile:{theta:.17,phi:1.649,distance:60,fieldOfView:48}},
    courtyard:{target:[.10,12.17,12.24],theta:.04,phi:1.67,distance:19.9,fieldOfView:51,mobile:{distance:22.8,fieldOfView:58}},
    corridor:{target:[3.6,14.07,14.19],theta:.194,phi:1.608,distance:9.5,fieldOfView:65,mobile:{target:[3.64,14.06,14.4],fieldOfView:73}},
    terrace:{target:[18.62,6.95,21.5],theta:.92,phi:1.32,distance:33.2,fieldOfView:51,mobile:{theta:1.11,distance:32.8,fieldOfView:53}},
    rear:{target:[0,9.88,-15.25],theta:Math.PI-.03,phi:1.60,distance:16.8,fieldOfView:66,
      mobile:{theta:Math.PI-.021,distance:16.0,fieldOfView:74}},
    roof:{target:[0,12.6,.70],theta:.02,phi:.24,span:72,frameWidth:58,mobile:{theta:.02,phi:.230,span:68,frameWidth:56}},
    exhibit:{target:[11.19,8.70,18.18],theta:-Math.PI*.48,phi:1.54,distance:6.05,fieldOfView:56,exposure:1.14,
      mobile:{theta:-Math.PI*.49,distance:7.59,fieldOfView:68}},
    night:{target:[.1,11.48,20.31],theta:.370,phi:1.641,distance:47.0,fieldOfView:47,exposure:1.04,
      lightScale:[.42,.18,.31,.39],mobile:{theta:.17,phi:1.637,distance:59,fieldOfView:49}}
  };
  if (!map) {
    root.userData.setPreviewView = view => {
      const museum = view === "exhibit";
      for (const part of [structure,terrain,landscape,furnishings,context]) part.visible=!museum;
      gallery.visible=museum;
      lighting.visible=view==="night";
    };
    root.userData.setPreviewView("overview");
  } else {
    gallery.visible=false;
    lighting.visible=false;
  }
  return root;
};
