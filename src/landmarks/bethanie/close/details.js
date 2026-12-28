// Close-tier Blender sculpt instancing, authentic signage, brushed brass monument plaque,
// vintage hexagonal iron lanterns, scrolled wrought-iron railings & driveway furniture for 伯大尼修院 · Béthanie.
window.bethanieDetails=(kit,ctx)=>{
  const {T,hk,mat,box,tube,beam,face,body,roof,ground}=kit;
  const {
    stucco,stuccoShade,trim,cowshedStucco,buffAshlar,granitePlinth,graniteAshlar,paveBrick,
    bronzeDark,innerDark,teakWood,warmGlow,nightLights,
    Y,MX,X0,X1,Z0,Z1,CHAPEL_X,CHAPEL_Z0,CHAPEL_Z1
  }=ctx;

  // 1. Initialize weathered materials, custom Pok Fu Lam glass reflections & dual-side Chapel stained glass
  const mats=window.bethanieMaterials(kit,ctx);
  ctx.mats=mats;

  // 2. InstancedMesh pool builder for the 6 Blender-sculpted Neo-Gothic components
  function makePool(factoryName,material,castShadow=true){
    const geo=window[factoryName](T);
    const list=[];
    const dummy=new T.Object3D();
    return {
      add(x,y,z,ry=0,sx=1,sy=1,sz=1,rx=0,rz=0){
        list.push({x,y,z,ry,sx,sy,sz,rx,rz});
      },
      commit(parent){
        if(!list.length)return null;
        const im=new T.InstancedMesh(geo,material,list.length);
        im.castShadow=castShadow;
        im.receiveShadow=true;
        for(let i=0;i<list.length;i++){
          const t=list[i];
          dummy.position.set(t.x,t.y,t.z);
          dummy.rotation.set(t.rx,t.ry,t.rz,"YXZ");
          dummy.scale.set(t.sx,t.sy,t.sz);
          dummy.updateMatrix();
          im.setMatrixAt(i,dummy.matrix);
        }
        im.instanceMatrix.needsUpdate=true;
        parent.add(im);
        return im;
      }
    };
  }

  const balPool=makePool("bethanieBalustrade",trim,true);
  const friezePool=makePool("bethanieParapetFrieze",trim,true);
  const pinPool=makePool("bethaniePinnacle",trim,true);
  const cwinPool=makePool("bethanieChapelWindow",trim,true);
  const fbutPool=makePool("bethanieFlyingButtress",stucco,true);
  const cupPool=makePool("bethanieCupola",cowshedStucco,true); // pure white matching cowsheds (44.jpg!)

  // Exact SOLID 3-pointed-arch Béthanie HKAPA emblem (exact 06.jpg & 34.jpg — filled solid Gothic chevrons, NOT thin wireframe!)
  function drawBethanieLogo(c,cx,cy,sc,color="#1a1e20"){
    c.save();c.translate(cx,cy);c.scale(sc,sc);
    c.fillStyle=color;
    // Upper centered solid pointed chevron (thick V-gable)
    c.beginPath();
    c.moveTo(0,-30);c.lineTo(22,0);c.lineTo(10,0);c.lineTo(0,-14);c.lineTo(-10,0);c.lineTo(-22,0);
    c.closePath();c.fill();
    // Lower left & right solid pointed chevrons framing the central Gothic lancet arch
    for(const s of [-1,1]){
      c.beginPath();
      c.moveTo(s*18,-2);c.lineTo(s*38,26);c.lineTo(s*25,26);c.lineTo(s*16,12);c.lineTo(s*6,26);c.lineTo(s*2,19);
      c.closePath();c.fill();
    }
    // Central pointed arch bridge uniting the two lower gables
    c.beginPath();
    c.moveTo(0,-9);c.lineTo(12,10);c.lineTo(7,14);c.lineTo(0,2);c.lineTo(-7,14);c.lineTo(-12,10);
    c.closePath();c.fill();
    c.restore();
  }

  // Proper wheelchair + up/down lift pictogram for granite directory bottom-left (exact 34.jpg & 07.jpg!)
  function drawWheelchairLiftIcon(c,x,y,sz){
    c.save();
    c.strokeStyle="#14181a";c.fillStyle="#14181a";
    // Up & down lift arrows above wheelchair box
    c.lineWidth=2.4;
    for(const [ax,up] of [[x+sz*0.26,true],[x+sz*0.74,false]]){
      c.beginPath();c.moveTo(ax,y-14);c.lineTo(ax,y-3);c.stroke();
      c.beginPath();
      if(up){c.moveTo(ax-4,y-10);c.lineTo(ax,y-15);c.lineTo(ax+4,y-10);}
      else{c.moveTo(ax-4,y-7);c.lineTo(ax,y-2);c.lineTo(ax+4,y-7);}
      c.stroke();
    }
    // Rounded square frame + wheelchair silhouette
    c.lineWidth=2.6;c.strokeRect(x,y,sz,sz);
    c.beginPath();c.arc(x+sz*0.44,y+sz*0.24,sz*0.10,0,Math.PI*2);c.fill();
    c.lineWidth=3.0;
    c.beginPath();c.moveTo(x+sz*0.44,y+sz*0.36);c.lineTo(x+sz*0.44,y+sz*0.60);c.lineTo(x+sz*0.72,y+sz*0.60);c.lineTo(x+sz*0.78,y+sz*0.82);c.stroke();
    c.beginPath();c.arc(x+sz*0.42,y+sz*0.66,sz*0.20,0.2,Math.PI*1.45);c.stroke();
    c.restore();
  }

  // Bold solid directional arrow helper (exact 34.jpg & 07.jpg!)
  function drawBoldArrow(c,x,y,kind){
    c.save();c.strokeStyle="#14181a";c.fillStyle="#14181a";c.lineWidth=4.6;c.lineCap="round";c.lineJoin="round";
    if(kind==="up"){
      c.beginPath();c.moveTo(x,y+12);c.lineTo(x,y-12);c.moveTo(x-9,y-3);c.lineTo(x,y-12);c.lineTo(x+9,y-3);c.stroke();
    }else if(kind==="ne"){
      c.beginPath();c.moveTo(x-9,y+9);c.lineTo(x+9,y-9);c.moveTo(x-1,y-9);c.lineTo(x+9,y-9);c.lineTo(x+9,y+1);c.stroke();
    }else{
      c.beginPath();c.moveTo(x-9,y+10);c.lineTo(x+2,y+10);c.lineTo(x+2,y-11);c.moveTo(x-6,y-3);c.lineTo(x+2,y-11);c.lineTo(x+10,y-3);c.stroke();
    }
    c.restore();
  }

  function makeSignPlane(parent,w,h,x,y,z,ry,tex,backCol=0x7c766e,thick=0.04,metalness=0.04,roughness=0.72){
    const g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry;
    const back=new T.Mesh(new T.BoxGeometry(w+0.02,h+0.02,thick),mat(backCol,0.88,0.04));
    back.castShadow=true;back.receiveShadow=true;g.add(back);
    const faceM=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:tex,roughness,metalness}));
    faceM.position.z=thick/2+0.004;
    g.add(faceM);
    parent.add(g);
    return g;
  }

  // Shared Granite Directory Monolith factory (34.jpg South Plaza 6-row + 07.jpg Cloister Entry 7-row with Wellcome Theatre!)
  function buildGraniteDirectory(rows,x,y,z,ry,seed){
    const rowH=rows.length>6?62:72;
    const texH=156+rows.length*rowH+66;
    const tex=hk.canvas(560,texH,(c,w,h)=>{
      // Coarse speckled grey HK granite grain (exact 34.jpg & 07.jpg!)
      c.fillStyle="#9c9790";c.fillRect(0,0,w,h);
      const r=hk.rng(seed);
      for(let i=0;i<14000;i++){
        const v=r();
        c.fillStyle=v>0.68?"#bdb8b0":v>0.34?"#746f68":"#46423d";
        c.globalAlpha=0.28;c.fillRect(r()*w,r()*h,2+(r()>0.7?1:0),2);
      }
      c.globalAlpha=1;
      drawBethanieLogo(c,126,68,1.22,"#15181a");
      c.fillStyle="#14181a";
      c.font="700 48px Georgia, serif";c.fillText("Béthanie",190,64);
      c.font="700 32px 'Noto Serif TC', serif";
      c.fillText("伯",426,48);c.fillText("大",426,84);c.fillText("尼",426,120);
      c.font="700 12.5px Georgia, serif";c.fillText("THE ACADEMY'S LANDMARK",192,84);
      c.fillText("HERITAGE",192,100);c.fillText("CAMPUS",328,100);
      c.font="700 20px 'Noto Serif TC', serif";c.fillText("演藝學院古蹟校園",190,126);
      let yy=148;
      for(const [en,zh,arr] of rows){
        c.fillStyle="#544f48";c.fillRect(0,yy,w,4);
        c.fillStyle="#14181a";
        const enL=en.split("\n"),zhL=zh.split("\n");
        c.font="700 19.5px Georgia, serif";
        enL.forEach((t,k)=>c.fillText(t,18,yy+(enL.length>1?25+k*23:rowH*0.62)));
        c.font="700 18.5px 'Noto Sans TC', sans-serif";
        c.textAlign="right";
        zhL.forEach((t,k)=>c.fillText(t,w-58,yy+(zhL.length>1?25+k*23:rowH*0.62)));
        c.textAlign="left";
        drawBoldArrow(c,w-30,yy+rowH*0.52,arr);
        yy+=rowH;
      }
      c.fillStyle="#544f48";c.fillRect(0,yy,w,4);
      drawWheelchairLiftIcon(c,24,yy+20,34);
      drawBoldArrow(c,w-30,yy+36,rows.length>6?"ne":"turn");
    });
    tex.colorSpace=T.SRGBColorSpace;
    const g=new T.Group();g.position.set(x,y,z);g.rotation.y=ry;
    const stoneG=mat(0x98938b,0.88,0.02);
    hk.masonry(stoneG,0.5,0.3,1);
    for(const lx of [-0.56,0.56]){
      const leg=new T.Mesh(new T.BoxGeometry(0.18,0.48,0.16),stoneG);
      leg.position.set(lx,0.24,0);leg.castShadow=true;leg.receiveShadow=true;g.add(leg);
    }
    const slabH=1.64;
    const slabM=new T.Mesh(new T.BoxGeometry(1.58,slabH,0.14),stoneG);
    slabM.position.set(0,0.48+slabH/2,0);slabM.castShadow=true;slabM.receiveShadow=true;g.add(slabM);
    const facePl=new T.Mesh(new T.PlaneGeometry(1.54,slabH-0.04),new T.MeshStandardMaterial({map:tex,roughness:0.78,metalness:0.03,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));
    facePl.position.set(0,0.48+slabH/2,0.074);g.add(facePl);
    body.add(g);
  }

  // SIGN 1A: South Plaza 6-Row Granite Campus Directory Monolith (34.jpg!)
  buildGraniteDirectory([
    ["School of Film and Television","電影電視學院","up"],
    ["Sir YK Pao Studio","包玉剛禮堂","up"],
    ["George C. Tso Memorial Chapel","車家騏紀念堂","up"],
    ["Jackie Chan Screening Room","成龍放映室","up"],
    ["The BNP Paribas\nMuseum of Béthanie","法國巴黎銀行\n伯大尼博物館","turn"],
    ["Facility Service Centre","設施服務中心","turn"]
  ],MX-5.25,Y.plaza,Z1+5.15,0.18,1875);

  // SIGN 1B: Second 7-Row Granite Campus Directory at North entry of West Cloister Passage incl. Wellcome Theatre (exact 07.jpg, Finding #16!)
  buildGraniteDirectory([
    ["School of Film and Television","電影電視學院","ne"],
    ["Sir YK Pao Studio","包玉剛禮堂","ne"],
    ["George C. Tso Memorial Chapel","車家騏紀念堂","ne"],
    ["Jackie Chan Screening Room","成龍放映室","ne"],
    ["The BNP Paribas\nMuseum of Béthanie","法國巴黎銀行\n伯大尼博物館","ne"],
    ["Wellcome Theatre","惠康劇院","ne"],
    ["Facility Service Centre","設施服務中心","ne"]
  ],-15.36,Y.plaza,-23.58,Math.PI,2017);

  // SIGN 2: Carved Warm Granite Lintel, Delicate Cream-Grille MEP Doors, Card Reader & Brushed Brass Monument Plaque (04, 08, 24!)
  function buildMainDoorDetails(){
    const doorZ=Z1-2.85; // coreZ1 = 31.49
    // Coarse warm speckled granite lintel with Gothic blackletter incised Latin inscription (04, 24!)
    const lintelTex=hk.canvas(1024,128,(c,w,h)=>{
      c.fillStyle="#aba08e";c.fillRect(0,0,w,h);
      const r=hk.rng(11);
      for(let i=0;i<6000;i++){
        const v=r();
        c.fillStyle=v>0.65?"#cbc0ae":v>0.3?"#827664":"#52493c";
        c.globalAlpha=0.28;c.fillRect(r()*w,r()*h,2,2);
      }
      c.globalAlpha=1;
      // Subtle top & bottom chiseled granite bevel
      c.fillStyle="rgba(55,46,36,0.22)";c.fillRect(0,0,w,5);c.fillRect(0,h-6,w,6);
      c.fillStyle="#2c241b";
      c.font="700 42px 'UnifrakturMaguntia', Georgia, 'Times New Roman', serif";
      c.textAlign="center";c.textBaseline="middle";
      c.fillText("Domine, ecce quem amas infirmatur. Joan. 11",w/2,h/2+3);
    });
    lintelTex.colorSpace=T.SRGBColorSpace;
    // Cleanly proud of granite lintel box (doorZ + 0.10 + 0.08 = doorZ + 0.18 -> plane at doorZ + 0.186, ZERO Z-fighting!)
    const lintelM=new T.Mesh(new T.PlaneGeometry(2.10,0.24),new T.MeshStandardMaterial({map:lintelTex,roughness:0.86,metalness:0.02}));
    lintelM.position.set(MX,Y.gfFloor+2.86,doorZ+0.186);body.add(lintelM);

    // AMO Declared Monument High-Metalness Brushed Golden Brass Plaque + Bevelled Mahogany Frame + 4 3D Brass Studs (exact 08.jpg, Finding #17!)
    const amoTex=hk.canvas(1024,768,(c,w,h)=>{
      // Directional brushed golden brass gradient + fine horizontal hairlines
      const bg=c.createLinearGradient(0,0,w,h);
      bg.addColorStop(0,"#c7b068");bg.addColorStop(0.35,"#e0ca80");bg.addColorStop(0.68,"#cfb86e");bg.addColorStop(1,"#b39b52");
      c.fillStyle=bg;c.fillRect(0,0,w,h);
      const r=hk.rng(2013);
      for(let y=0;y<h;y+=2){
        c.fillStyle=r()>0.5?"rgba(255,248,210,0.10)":"rgba(90,72,26,0.09)";
        c.fillRect(0,y,w,1);
      }
      // Subtle engraved brass sheen variation
      c.fillStyle="#1e180c";c.textAlign="center";
      c.font="700 28px Georgia, serif";
      c.fillText("DECLARED MONUMENT",w*0.27,108);
      c.fillText("THE BETHANIE",w*0.27,140);

      // Verbatim English inscription from 08.jpg (rendered crisp at high resolution!)
      c.textAlign="left";c.font="500 13.5px Georgia, serif";
      const enParas=[
        [
          "Built in 1875, the Bethanie was the first sanatorium in the East Asia for",
          "sick missionaries of the Society of Foreign Missions (Société des Missions",
          "Étrangères) which is also known as the Paris Foreign Missions Society (Missions",
          "Étrangères de Paris), serving as an important base of the French Catholic",
          "missionary work in the East Asia."
        ],[
          "The Bethanie served as a place for priests and missionaries from all over",
          "Asia to recover from tropical diseases before returning to their missions. It",
          "received some 6,000 missionaries between 1875 and 1974. The Society of Foreign",
          "Missions closed down the Bethanie in 1974. The premises was later taken over by",
          "the Government and was leased to The University of Hong Kong from 1978 to",
          "1997. In 2002, the Government decided to lease the Bethanie to The Hong Kong",
          "Academy for Performing Arts for conversion into the School of Film and",
          "Television of the Academy. The restoration and conversion works were completed",
          "in 2006 and the Bethanie has served as the second campus of the Academy",
          "since then."
        ],[
          "The building is of Neo-Gothic style and consists of three parts, i.e. the",
          "chapel, the sanatorium and the service wing. It is in symmetrical form with",
          "verandahs on all four sides. Rubble and ashlar plinth wall at the basement level,",
          "ornamental balustrade and arched colonnades to verandahs form the elevations of",
          "the building. The most impressive part of the building is its beautiful Neo-Gothic",
          "chapel."
        ],[
          "The Bethanie was declared as a monument on 22 November 2013 and is",
          "protected under the Antiquities and Monuments Ordinance."
        ]
      ];
      let ey=184;
      for(const para of enParas){
        for(const line of para){c.fillText(line,68,ey);ey+=18;}
        ey+=12;
      }
      c.textAlign="center";c.font="700 19px Georgia, serif";
      c.fillText("ANTIQUITIES AUTHORITY",w*0.27,678);

      // Verbatim Traditional Chinese vertical heading & columns from 08.jpg!
      c.textAlign="center";c.font="700 32px 'Noto Serif TC', serif";
      const zhHead="法定古蹟 伯大尼修院";
      for(let i=0;i<zhHead.length;i++)if(zhHead[i]!==" ")c.fillText(zhHead[i],w-84,96+i*36);

      c.font="500 16px 'Noto Serif TC', serif";
      const zhCols=[
        "建於一八七五年的伯大尼修院，是法國外方傳道會（又稱巴黎外方傳教會）在東亞",
        "地區首間為患病傳教士而設的療養院，曾是法國天主教會在東亞地區從事傳道工作的重",
        "要地點。",
        "伯大尼修院為來自亞洲各地罹患熱帶疾病的神父和傳教士提供休養的地方，待他們康",
        "復後返回各自的傳教區。修院自一八七五年至一九七四年期間，接待了約六千名傳教士。",
        "法國外方傳道會在一九七四年關閉伯大尼修院，其後修院由政府接管，並於一九七八年至",
        "一九九七年期間租予香港大學使用。二○○二年，政府決定將伯大尼修院租予香港演藝學",
        "院，改建為其電影電視學院的校舍。伯大尼修院的修復及改建工程於二○○六年完成，修",
        "院自此成為演藝學院的第二校舍。",
        "伯大尼修院具新哥德式建築風格，主要由小教堂、療養院和僱工區三部分組成，設計",
        "布局對稱。建築物四面均有外廊，外牆由底層基座的毛石及硺石牆、裝飾扶欄，以及尖拱",
        "柱組游廊構成。整幢建築物以其美侖美奐的新哥德式小教堂最具特色。",
        "伯大尼修院於二○一三年十一月二十二日列為古蹟，受《古物及古蹟條例》保護。"
      ];
      zhCols.forEach((col,ci)=>{
        const cx=w-136-ci*27;
        for(let ri=0;ri<col.length;ri++)c.fillText(col[ri],cx,92+ri*17.5);
      });
      c.font="700 22px 'Noto Serif TC', serif";
      "古物事務監督".split("").forEach((ch,i)=>c.fillText(ch,w-492,542+i*25));
    });
    amoTex.colorSpace=T.SRGBColorSpace;amoTex.anisotropy=8;

    // Physical 3D bevelled mahogany wood frame + brushed golden brass plate + 4 raised brass dome studs!
    const px=MX-1.58,py=Y.gfFloor+1.62,pz=doorZ+0.03;
    const pw=0.72,ph=0.54;
    const pGrp=new T.Group();pGrp.position.set(px,py,pz);
    const frameMat=mat(0x522a16,0.58,0.06);
    // 4-piece bevelled mahogany frame
    box(pGrp,frameMat,0,ph/2+0.025,0.015,pw+0.09,0.05,0.045);
    box(pGrp,frameMat,0,-ph/2-0.025,0.015,pw+0.09,0.05,0.045);
    box(pGrp,frameMat,-pw/2-0.025,0,0.015,0.05,ph,0.045);
    box(pGrp,frameMat,pw/2+0.025,0,0.015,0.05,ph,0.045);
    // High-metalness brushed golden brass plate (luminous golden specular sheen matching 08.jpg!)
    const brassMat=new T.MeshStandardMaterial({map:amoTex,color:0xfff4d4,roughness:0.22,metalness:0.72});
    mats.shade(brassMat,"brushed-brass",`
      vec3 n=btN,ray=hsRay();
      float brush=.96+.09*hsValue(vec2(hkPos.x*220.,hkPos.y*12.));
      float spec=pow(max(dot(reflect(ray,n),normalize(vec3(.35,.65,.65))),0.),9.);
      outgoingLight=outgoingLight*brush*1.18+vec3(.44,.38,.20)*spec*hkStrength;
    `);
    const plate=new T.Mesh(new T.PlaneGeometry(pw,ph),brassMat);
    plate.position.z=0.024;pGrp.add(plate);
    // 4 raised 3D round brass dome studs (08.jpg!)
    const studMat=new T.MeshStandardMaterial({color:0xb89c4c,roughness:0.22,metalness:0.86});
    const studGeo=new T.SphereGeometry(0.014,8,6);
    for(const [sx,sy] of [[-pw/2+0.04,ph/2-0.04],[pw/2-0.04,ph/2-0.04],[-pw/2+0.04,-ph/2+0.04],[pw/2-0.04,-ph/2+0.04]]){
      const st=new T.Mesh(studGeo,studMat);st.position.set(sx,sy,0.026);pGrp.add(st);
    }
    body.add(pGrp);

    // Main Entrance Cream Double Doors: delicate stepped cream geometric grille, MEP cross oval, twin narrow lower panels & silver handle (exact 04.jpg & 24.jpg!)
    const doorTex=hk.canvas(512,1024,(c,w,h)=>{
      c.fillStyle="#ece3c4";c.fillRect(0,0,w,h);
      c.strokeStyle="#c8be9d";c.lineWidth=6;
      c.strokeRect(4,4,w/2-6,h-8);c.strokeRect(w/2+2,4,w/2-6,h-8);
      // Center seam shadow
      c.fillStyle="#988e72";c.fillRect(w/2-3,0,6,h);
      for(const dx of [24,w/2+18]){
        const lw=w/2-42;
        // Upper horizontal transom light with stepped cream iron bars (04, 24!)
        c.fillStyle="#1a1f24";c.fillRect(dx+12,26,lw-24,116);
        c.strokeStyle="#ece3c4";c.lineWidth=7;
        for(const yy of [52,84,116]){
          c.beginPath();c.moveTo(dx+12,yy);c.lineTo(dx+lw*0.32,yy);c.lineTo(dx+lw*0.36,yy-9);
          c.lineTo(dx+lw*0.64,yy-9);c.lineTo(dx+lw*0.68,yy);c.lineTo(dx+lw-12,yy);c.stroke();
        }
        // Main glazed panel with delicate STEPPED CREAM geometric ironwork & central oval MEP emblem (04, 24!)
        const gx=dx+32,gw=lw-64,gy=204,gh=444;
        c.fillStyle="#181d22";c.fillRect(gx,gy,gw,gh);
        c.strokeStyle="#d6cca9";c.lineWidth=6;c.strokeRect(gx-4,gy-4,gw+8,gh+8);
        c.strokeStyle="#ece3c4";c.lineWidth=5.5;
        // Stepped geometric crossbars framing top & bottom of grille
        for(let i=0;i<9;i++){
          const yy=gy+28+i*48;
          const stepY=(i===0||i===8)?12:(i===1||i===7)?7:0;
          c.beginPath();c.moveTo(gx,yy);c.lineTo(gx+gw*0.26,yy);c.lineTo(gx+gw*0.32,yy-stepY);
          c.lineTo(gx+gw*0.68,yy-stepY);c.lineTo(gx+gw*0.74,yy);c.lineTo(gx+gw,yy);c.stroke();
        }
        // Vertical inner rails
        for(const vx of [gx+gw*0.22,gx+gw*0.78]){
          c.beginPath();c.moveTo(vx,gy);c.lineTo(vx,gy+gh);c.stroke();
        }
        // Central oval MEP + cross emblem (exact 04.jpg & 24.jpg!)
        const cx=gx+gw/2,cy=gy+gh/2;
        c.fillStyle="#181d22";c.beginPath();c.ellipse(cx,cy,36,74,0,0,Math.PI*2);c.fill();
        c.strokeStyle="#f0e8cb";c.lineWidth=5;c.stroke();
        c.lineWidth=4.5;
        c.beginPath();
        c.moveTo(cx,cy-58);c.lineTo(cx,cy+54);
        c.moveTo(cx-15,cy-42);c.lineTo(cx+15,cy-42);
        c.moveTo(cx-22,cy+18);c.lineTo(cx-22,cy-22);c.lineTo(cx,cy+6);c.lineTo(cx+22,cy-22);c.lineTo(cx+22,cy+18);
        c.stroke();
        // TWO narrow vertical recessed bottom panels per door leaf (exact 04.jpg & 24.jpg!)
        const pW=(lw-44)/2;
        for(const k of [0,1]){
          const px0=dx+14+k*(pW+16);
          c.fillStyle="#e2d9b8";c.fillRect(px0,726,pW,234);
          c.strokeStyle="#b8ae8e";c.lineWidth=5;c.strokeRect(px0,726,pW,234);
          c.strokeStyle="#f6efd4";c.lineWidth=3;c.strokeRect(px0+6,732,pW-12,222);
        }
      }
      // Silver lever door handle & escutcheon plate on right leaf (24.jpg!)
      c.fillStyle="#b8bcc0";c.fillRect(w/2+14,672,14,76);
      c.fillStyle="#d0d4d8";c.fillRect(w/2+18,690,46,12);
    });
    doorTex.colorSpace=T.SRGBColorSpace;doorTex.anisotropy=8;
    // Recessed cleanly inside granite jamb surround (z = doorZ + 0.04, ZERO coplanar face with wall!)
    const doorPlane=new T.Mesh(new T.PlaneGeometry(1.64,2.68),new T.MeshStandardMaterial({map:doorTex,roughness:0.52,metalness:0.06}));
    doorPlane.position.set(MX,Y.gfFloor+1.36,doorZ+0.045);body.add(doorPlane);

    // Black RFID card reader & small white wall plaque on right roughcast jamb wall (exact 04.jpg & 24.jpg!)
    box(body,bronzeDark,MX+1.32,Y.gfFloor+1.32,doorZ+0.03,0.065,0.11,0.04);
    box(body,cowshedStucco,MX+1.60,Y.gfFloor+1.64,doorZ+0.025,0.22,0.28,0.025);
  }

  // Scrolled Arched Wrought-Iron Railing helper (01, 02, 05, 38 — Finding #18!)
  const scrollTex=hk.canvas(256,128,(c,w,h)=>{
    c.clearRect(0,0,w,h);
    c.strokeStyle="#15181c";c.lineWidth=6;
    // Top & bottom border bars
    c.fillStyle="#15181c";c.fillRect(0,6,w,7);c.fillRect(0,h-13,w,7);
    // Repeated arched Gothic wrought-iron scroll panels with central rings (exact 01, 02, 38!)
    const n=4,pw=w/n;
    for(let i=0;i<n;i++){
      const x0=i*pw,xm=x0+pw/2;
      c.beginPath();c.moveTo(x0+3,10);c.lineTo(x0+3,h-10);c.stroke();
      // Pointed scroll arch
      c.beginPath();c.moveTo(x0+6,h-14);c.quadraticCurveTo(x0+10,22,xm,16);c.quadraticCurveTo(x0+pw-10,22,x0+pw-6,h-14);c.stroke();
      // Decorative wrought-iron ring + S-scroll curl inside arch
      c.beginPath();c.arc(xm,h*0.42,pw*0.20,0,Math.PI*2);c.stroke();
      c.beginPath();c.arc(xm,h*0.72,pw*0.14,0,Math.PI*2);c.stroke();
    }
  });
  scrollTex.colorSpace=T.SRGBColorSpace;
  scrollTex.wrapS=T.RepeatWrapping;scrollTex.wrapT=T.ClampToEdgeWrapping;
  const scrollMat=new T.MeshStandardMaterial({map:scrollTex,alphaTest:0.4,transparent:false,roughness:0.45,metalness:0.55,side:T.DoubleSide});

  function addScrollFence(pA,pB,h=1.18){
    const dx=pB[0]-pA[0],dy=pB[1]-pA[1],dz=pB[2]-pA[2];
    const run=Math.hypot(dx,dz);
    if(run<0.2)return;
    const len=Math.hypot(run,dy);
    const ry=Math.atan2(-dz,dx),pitch=Math.atan2(dy,run);
    const geo=new T.PlaneGeometry(len,h);
    const uv=geo.attributes.uv;
    const rep=Math.max(1,Math.round(len/1.4));
    for(let i=0;i<uv.count;i++)uv.setX(i,uv.getX(i)*rep);
    const m=new T.Mesh(geo,scrollMat);
    m.position.set((pA[0]+pB[0])/2,(pA[1]+pB[1])/2+h/2,(pA[2]+pB[2])/2);
    m.rotation.set(0,ry,pitch,"YXZ");
    ground.add(m);
    // Solid black top/bottom rails & end stanchions
    beam(ground,bronzeDark,[pA[0],pA[1]+h,pA[2]],[pB[0],pB[1]+h,pB[2]],0.045,0.045);
    beam(ground,bronzeDark,[pA[0],pA[1]+0.05,pA[2]],[pB[0],pB[1]+0.05,pB[2]],0.04,0.04);
    box(ground,bronzeDark,pA[0],pA[1]+h/2,pA[2],0.06,h,0.06);
  }

  // SIGN 3: Pok Fu Lam Road North Entrance Warm Buff-Granite Sign Wall, Buff Piers, Ring-Band Iron Gate & 2026-04 Drainage Channel (01, 02, 03, 06!)
  function buildNorthEntranceGate(){
    const signTex=hk.canvas(1024,512,(c,w,h)=>{
      // Rich warm buff-ochre horizontal coursed rough-dressed granite blocks (exact 06.jpg & 01.jpg!)
      c.fillStyle="#ceb486";c.fillRect(0,0,w,h);
      const r=hk.rng(139);
      const rowH=h/5;
      for(let row=0;row<5;row++){
        const off=(row%2)*96;
        for(let x=-96;x<w+96;x+=192){
          const tone=r()>0.5?"#d9c092":"#c2a678";
          c.fillStyle=tone;c.fillRect(x+off+3,row*rowH+3,186,rowH-6);
          // Coarse split-granite chisel texture
          for(let k=0;k<280;k++){
            c.fillStyle=r()>0.5?"#e8d4ad":"#856f4d";c.globalAlpha=0.28;
            c.fillRect(x+off+4+r()*180,row*rowH+4+r()*(rowH-8),4,2);
          }
          c.globalAlpha=1;
          c.strokeStyle="#6a5940";c.lineWidth=3.5;c.strokeRect(x+off+2,row*rowH+2,188,rowH-4);
        }
      }
      // Subtle top weather stain (01, 06!)
      const gTop=c.createLinearGradient(0,0,0,105);
      gTop.addColorStop(0,"rgba(58,50,38,0.34)");gTop.addColorStop(1,"rgba(58,50,38,0)");
      c.fillStyle=gTop;c.fillRect(0,0,w,105);

      // Raised cast-metal drop shadow + dark bronze solid 3-pointed-arch logo & verbatim typography (06.jpg!)
      c.save();c.shadowColor="rgba(20,18,14,0.65)";c.shadowOffsetX=4;c.shadowOffsetY=5;c.shadowBlur=3;
      drawBethanieLogo(c,186,204,2.85,"#1a1e20");
      c.fillStyle="#1a1e20";
      c.font="700 112px Georgia, serif";c.fillText("Béthanie",312,174);
      c.font="700 28px Georgia, serif";c.fillText("THE ACADEMY'S LANDMARK",318,214);
      // Full-width justified "HERITAGE    CAMPUS" matching 06.jpg!
      c.fillText("HERITAGE",318,248);c.fillText("CAMPUS",618,248);
      c.font="700 44px 'Noto Serif TC', serif";c.fillText("演藝學院古蹟校園",316,302);
      c.font="700 80px 'Noto Serif TC', serif";
      c.fillText("伯",832,146);c.fillText("大",832,232);c.fillText("尼",832,318);
      c.font="700 36px 'Noto Serif TC', Georgia, serif";
      c.fillText("薄扶林道一三九號 139 Pokfulam Road",116,368);
      c.restore();
    });
    signTex.colorSpace=T.SRGBColorSpace;signTex.anisotropy=8;

    const gx=3.8,gz=-48.6,gy=0.14;
    const g=new T.Group();g.position.set(gx,gy,gz);g.rotation.y=2.38;
    // Sign wall & twin gate piers use warm buff rough-dressed granite (buffAshlar — exact 01, 02, 06!)
    const signWall=new T.Mesh(new T.BoxGeometry(6.2,2.75,0.68),buffAshlar);
    signWall.position.set(-5.0,1.375,0);signWall.castShadow=true;signWall.receiveShadow=true;g.add(signWall);
    const signCap=new T.Mesh(new T.BoxGeometry(6.32,0.12,0.78),buffAshlar);
    signCap.position.set(-5.0,2.78,0);g.add(signCap);
    const signFace=new T.Mesh(new T.PlaneGeometry(6.0,2.62),new T.MeshStandardMaterial({map:signTex,roughness:0.86,metalness:0.04,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));
    signFace.position.set(-5.0,1.40,0.346);g.add(signFace);

    // 2026-04 Stepped Concrete Drainage Channel & Grassy Soil Verge in front of sign wall (01, 03 — replaces removed 2017 hedge!)
    const chanW=1.35,chanL=3.4;
    box(g,graniteAshlar,-5.4,0.05,2.05,chanW,0.10,chanL);
    for(let s=0;s<9;s++)box(g,trim,-5.4,0.09,0.55+s*0.36,chanW-0.18,0.04,0.14);

    // Right-hand scrolled wrought-iron fence wing continuing NW along driveway (01.jpg!)
    for(const hy of [0.16,0.44,1.15,1.86,2.12])box(g,bronzeDark,7.9,hy,0,3.2,0.045,0.045);
    for(let i=0;i<=12;i++)box(g,bronzeDark,6.35+i*0.26,1.14,0,0.026,1.98,0.026);
    const smRingGeo=new T.TorusGeometry(0.135,0.020,6,14);
    for(let rx=6.6;rx<=9.2;rx+=0.52)for(const ry of [0.30,1.99]){
      const cr=new T.Mesh(smRingGeo,bronzeDark);cr.position.set(rx,ry,0);g.add(cr);
    }

    // Upper retaining wall concrete coping + SCROLLED ARCHED BLACK WROUGHT-IRON RAILING (exact 01, 02, Finding #18!)
    box(ground,stucco,1.8,Y.plaza-0.25,-42.0,21.0,0.45,0.44);
    addScrollFence([-8.5,Y.plaza-0.02,-42.0],[12.0,Y.plaza-0.02,-42.0],1.16);

    // Pedestrian side gate between signWall right edge (-1.9) and left driveway pier (-0.5) (01, 05!)
    for(const hy of [0.16,0.44,1.10,1.86,2.10])box(g,bronzeDark,-1.20,hy,0,1.26,0.045,0.045);
    for(let i=0;i<=5;i++)box(g,bronzeDark,-1.80+i*0.24,1.12,0,0.026,1.96,0.026);

    // Twin warm buff-granite gate piers crowned with VINTAGE BLACK HEXAGONAL POINTED-ROOF PIER LANTERNS (01, 02!)
    for(const px of [-0.5,5.9]){
      const pier=new T.Mesh(new T.BoxGeometry(0.76,2.55,0.76),buffAshlar);
      pier.position.set(px,1.275,0);pier.castShadow=true;pier.receiveShadow=true;g.add(pier);
      const cap=new T.Mesh(new T.BoxGeometry(0.88,0.14,0.88),buffAshlar);
      cap.position.set(px,2.60,0);g.add(cap);
      addHexLanternHead(g,px,2.68,0,0.82);
    }

    // Double Gothic wrought-iron driveway gate with central quatrefoil rose + FULL TOP & BOTTOM RING BANDS (exact 01, 05, Finding #18!)
    const gw=5.6,gh=2.12,gmid=2.7;
    for(const hy of [0.14,0.44,1.14,1.84,2.14])box(g,bronzeDark,gmid,hy,0,gw,0.048,0.048);
    for(let i=0;i<=22;i++){
      const bx=gmid-gw/2+gw*i/22;
      box(g,bronzeDark,bx,1.14,0,0.026,gh,0.026);
    }
    const ringGeo=new T.TorusGeometry(0.56,0.025,6,20);
    const bigRing=new T.Mesh(ringGeo,bronzeDark);bigRing.position.set(gmid,1.14,0);g.add(bigRing);
    for(const [dx,dy] of [[-0.28,0],[0.28,0],[0,0.28],[0,-0.28]]){
      const sr=new T.Mesh(new T.TorusGeometry(0.28,0.022,6,16),bronzeDark);
      sr.position.set(gmid+dx,1.14+dy,0);g.add(sr);
    }
    // Full top & bottom decorative ring rows across the entire double gate (exact 01.jpg & 05.jpg!)
    for(let i=0;i<10;i++){
      const rx=gmid-gw/2+0.28+i*(gw-0.56)/9;
      for(const ry of [0.29,1.99]){
        const cr=new T.Mesh(smRingGeo,bronzeDark);cr.position.set(rx,ry,0);g.add(cr);
      }
    }
    ground.add(g);
  }

  // SIGN 4: Enlarged East Staircase Central Vertical Grey Granite Commemorative Plaque (35.jpg — enlarged, blank because text unreadable in photos!)
  function buildEastStairPlaque(){
    const tex=hk.canvas(256,320,(c,w,h)=>{
      c.fillStyle="#8a857e";c.fillRect(0,0,w,h);
      const r=hk.rng(35);
      for(let i=0;i<4200;i++){
        c.fillStyle=r()>0.5?"#a6a19a":"#66615a";c.globalAlpha=0.26;c.fillRect(r()*w,r()*h,2,2);
      }
      c.globalAlpha=1;
      c.strokeStyle="#58534c";c.lineWidth=7;c.strokeRect(8,8,w-16,h-16);
      c.fillStyle="rgba(62,57,51,0.26)";
      for(const [y,rw] of [[56,120],[88,162],[122,148],[156,168],[192,154],[228,160],[262,118]])c.fillRect((w-rw)/2,y,rw,5);
    });
    tex.colorSpace=T.SRGBColorSpace;
    // Larger prominent vertical granite slab centered on East twin-stair landing wall (35.jpg, Finding #16!)
    makeSignPlane(body,1.08,1.32,X1+2.22,Y.plaza+0.96,16.8,Math.PI/2,tex,0x7e7871,0.05);
  }

  // Exterior White Rainwater Downpipes (Chapel aisle piers & all 4 Porte-Cochere buttresses — 32, 33, 39, 40, 46!)
  function buildRainwaterPipes(){
    const chBayZs=[CHAPEL_Z1-0.05,CHAPEL_Z1-4.75,CHAPEL_Z1-9.45,CHAPEL_Z0+0.05];
    for(const sx of [-1,1]){
      const xPipe=CHAPEL_X+sx*5.72;
      for(const bz of chBayZs){
        tube(body,trim,xPipe,9.15,bz+0.42,0.068,6.5,0.068,8);
      }
    }
    // Porte-Cochere white vertical downspouts flanking front buttress setbacks (exact 39, 40, 46!)
    for(const sx of [-1,1]){
      tube(body,trim,MX+sx*2.60,Y.plaza+3.35,Z1+6.88,0.065,6.6,0.065,8);
    }
  }

  // Chapel West Ramp with Scrolled Black Wrought-Iron Handrail (38.jpg, Finding #18!)
  function buildChapelWestRamp(){
    const rA=[-11.3,Y.gfFloor,Z0-0.1],rB=[-11.3,Y.plaza,Z0-4.2];
    face(ground,paveBrick,[rA[0]-0.85,rA[1],rA[2]],[rA[0]+0.85,rA[1],rA[2]],[rB[0]+0.85,rB[1],rB[2]],[rB[0]-0.85,rB[1],rB[2]]);
    addScrollFence([rA[0]-0.82,rA[1],rA[2]],[rB[0]-0.82,rB[1],rB[2]],1.04);
    addScrollFence([rA[0]+0.82,rA[1],rA[2]],[rB[0]+0.82,rB[1],rB[2]],1.04);
  }

  // Upper Driveway Automatic Red-and-White Drop-Arm Barrier, Intercom Post (19.jpg) & West Walkway Convex Mirror (31.jpg, Finding #20!)
  function buildDrivewayFurniture(){
    // Automatic red-and-white drop-arm barrier & intercom post on upper approach ramp curve (exact 19.jpg!)
    const bx=-11.2,by=3.22,bz=62.4;
    box(ground,cowshedStucco,bx,by+0.55,bz,0.34,1.10,0.34);
    box(ground,bronzeDark,bx,by+1.12,bz,0.38,0.06,0.38);
    // Striped red & white barrier boom arm projecting across half the driveway
    const boom=new T.Group();boom.position.set(bx+0.15,by+0.96,bz);boom.rotation.y=-0.12;
    const redMat=mat(0xc82428,0.55,0.08);
    for(let i=0;i<7;i++)box(boom,i%2===0?cowshedStucco:redMat,0.22+i*0.42,0,0,0.42,0.08,0.04);
    ground.add(boom);
    // Grey intercom pedestal next to barrier
    tube(ground,bronzeDark,bx-0.55,by+0.68,bz-0.55,0.04,1.36,0.04,8);
    box(ground,graniteAshlar,bx-0.55,by+1.36,bz-0.55,0.22,0.28,0.14);

    // Orange-rimmed convex traffic mirror mounted on slim pole beside West walkway left parapet (exact 31.jpg!)
    const mx=-18.0,my=Y.plaza,mz=-9.8;
    tube(ground,graniteAshlar,mx,my+1.25,mz,0.032,2.50,0.032,8);
    const mirGrp=new T.Group();mirGrp.position.set(mx+0.18,my+2.28,mz);mirGrp.rotation.y=0.55;
    const rim=new T.Mesh(new T.TorusGeometry(0.32,0.045,8,16),mat(0xd85c24,0.45,0.08));
    mirGrp.add(rim);
    const lens=new T.Mesh(new T.CircleGeometry(0.30,16),new T.MeshStandardMaterial({color:0xb8c4c8,roughness:0.12,metalness:0.85}));
    mirGrp.add(lens);
    ground.add(mirGrp);
  }

  // Recessed cream louvered double veranda doors (with optional partially-open shutter leaves, 25.jpg, Finding #11!)
  function addLouverDoor(parent,e,u,yBot,w,h,wallT=0.0,openAmt=0){
    const yc=yBot+h/2;
    // Recessed dark frame interior + cream surround
    e.panel(parent,innerDark,u,yc,wallT+0.015,w-0.06,h-0.06,0.04);
    e.panel(parent,trim,u,yc,wallT+0.045,w,h,0.06);
    if(openAmt<=0.05){
      e.panel(parent,stuccoShade,u,yc,wallT+0.068,w-0.16,h-0.16,0.03);
      e.panel(parent,trim,u,yc,wallT+0.082,0.07,h-0.06,0.04);
      e.panel(parent,trim,u,yBot+h*0.74,wallT+0.082,w-0.06,0.07,0.04);
      for(let yy=yBot+0.18;yy<yBot+h-0.14;yy+=0.15){
        if(Math.abs(yy-(yBot+h*0.74))<0.08)continue;
        e.panel(parent,stuccoShade,u,yy,wallT+0.086,w-0.22,0.036,0.022);
      }
    }else{
      // Hinged cream louvered shutters swung outward into veranda (exact 25.jpg!)
      const leafW=(w-0.16)/2;
      for(const s of [-1,1]){
        const hinge=e.pt(u+s*(w/2-0.08),yc,wallT+0.075);
        const lg=new T.Group();lg.position.set(hinge[0],hinge[1],hinge[2]);
        lg.rotation.y=e.r+s*(Math.PI/2-openAmt*0.55);
        box(lg,trim,-s*leafW/2,0,0,leafW,h-0.12,0.045);
        box(lg,stuccoShade,-s*leafW/2,0,0.015,leafW-0.12,h-0.24,0.03);
        parent.add(lg);
      }
    }
  }

  // Vintage Black Hexagonal Pointed-Roof Iron Lantern Head (shared by colonial posts & North Gate piers! 18, 19, 41, Finding #18!)
  const lanternGlassMat=new T.MeshStandardMaterial({
    color:0xf8f3e4,emissive:0xffd888,emissiveIntensity:0.32,roughness:0.18,metalness:0.06,transparent:true,opacity:0.76
  });
  function addHexLanternHead(parent,x,y,z,sc=1.0){
    const g=new T.Group();g.position.set(x,y,z);g.scale.setScalar(sc);
    // Cast-iron scroll bracket collar
    tube(g,bronzeDark,0,0.08,0,0.08,0.16,0.05,6);
    tube(g,bronzeDark,0,0.18,0,0.14,0.05,0.10,6);
    // Translucent warm-white hexagonal glass lantern body (NOT opaque yellow cone!)
    const glassM=new T.Mesh(new T.CylinderGeometry(0.19,0.12,0.34,6),lanternGlassMat);
    glassM.position.y=0.36;g.add(glassM);nightLights.push(glassM);
    // 6 crisp black wrought-iron corner ribs framing the glass panes
    for(let k=0;k<6;k++){
      const a=k*Math.PI/3;
      beam(g,bronzeDark,[Math.cos(a)*0.12,0.19,Math.sin(a)*0.12],[Math.cos(a)*0.19,0.53,Math.sin(a)*0.19],0.022,0.022);
    }
    // Overhanging pointed hexagonal black iron pagoda roof + sharp finial spire (exact 19.jpg & 41.jpg!)
    const eave=new T.Mesh(new T.CylinderGeometry(0.24,0.25,0.04,6),bronzeDark);
    eave.position.y=0.54;g.add(eave);
    const roofC=new T.Mesh(new T.ConeGeometry(0.24,0.22,6),bronzeDark);
    roofC.position.y=0.67;g.add(roofC);
    tube(g,bronzeDark,0,0.84,0,0.014,0.16,0.028,6);
    parent.add(g);
  }

  function addColonialLamp(x,y,z){
    const g=new T.Group();g.position.set(x,y,z);
    tube(g,bronzeDark,0,0.35,0,0.13,0.70,0.09,8);
    tube(g,bronzeDark,0,1.80,0,0.065,2.30,0.048,8);
    addHexLanternHead(g,0,2.94,0,1.0);
    ground.add(g);
  }

  function addWallSconce(x,y,z){
    const lamp=new T.Mesh(new T.SphereGeometry(0.085,8,6),warmGlow);
    lamp.position.set(x,y,z);body.add(lamp);nightLights.push(lamp);
  }

  return {
    mats,
    addBalustrade(x,y,z,ry,spanW,scaleY=1,rx=0,rz=0){
      balPool.add(x,y,z,ry,spanW/3.20,scaleY,1.0,rx,rz);
    },
    addFrieze(x,y,z,ry,spanW){
      friezePool.add(x,y,z,ry,spanW/3.96,1.0,1.0);
    },
    addPinnacle(x,y,z,ry=0,sc=1.0){
      pinPool.add(x,y,z,ry,sc,sc,sc);
    },
    addChapelWindow(x,y,z,ry,sx=1.0,sy=1.0){
      cwinPool.add(x,y,z,ry,sx,sy,1.0);
    },
    addFlyingButtress(x,y,z,ry,sc=1.0){
      fbutPool.add(x,y,z,ry,sc,sc,sc);
    },
    addCupola(x,y,z,ry=0,sc=1.0){
      cupPool.add(x,y,z,ry,sc,sc,sc);
    },
    addLouverDoor,
    addColonialLamp,
    addWallSconce,
    addScrollFence,
    finalize(){
      balPool.commit(body);
      friezePool.commit(roof);
      pinPool.commit(roof);
      cwinPool.commit(body);
      fbutPool.commit(body);
      cupPool.commit(roof);
      buildMainDoorDetails();
      buildNorthEntranceGate();
      buildEastStairPlaque();
      buildRainwaterPipes();
      buildChapelWestRamp();
      buildDrivewayFurniture();
      window.bethaniePlanting(kit,ctx);
      window.bethanieStreet(kit,ctx);
    }
  };
};
