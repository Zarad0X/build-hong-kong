// Lower street at -Z, raised vehicle court at +Z. The side gardens connect
// these two levels. Entrance finishes are reconstructed from photographs.
window.buildBocPodium=function({T,map,exterior,m,g,v,box,cyl,bar,mesh,panel,add,random}){
  const pi=Math.PI, group=g("granite_base"),court=g("garden_road_portal",group);
  const back=g("upper_vehicle_entrance",group),grounds=g("boc_gardens",group);
  const {black,granite,polished,frames,metal,mullion,light,lobbyGlass,seam,standard,tex}=m;
  const material=(c,roughness=.63)=>standard(c,{roughness});
  const stone=material(0x9a968e),grey=material(0x817e7d),pale=material(0xccc6b6);
  const green=standard(0x163637,{roughness:.24,...m.env});
  const red=material(0x962535),gilt=standard(0xdab474,{roughness:.35,metalness:.51,...m.env});
  const white=material(0xe0dcd0);
  const pool=standard(0x436264,{roughness:.17,metalness:.38,...m.env});
  const basalt=material(0x4e4e47),mist=standard(0xc2deda,{transparent:true,opacity:.68,roughness:.21});
  const foliage=[0x23452f,0x395c38,0x506d3a,0x658445,0x819a4c].map(c=>material(c));
  const leaf=new T.IcosahedronGeometry(1,map||exterior?0:1),twig=material(0x60503e);
  const spray=new T.IcosahedronGeometry(1,0);
  const rock=new T.DodecahedronGeometry(1,exterior?0:1);
  const bark=rock.attributes.position;
  for(let i=0;i<bark.count;i++){
    const x=bark.getX(i),y=bark.getY(i),z=bark.getZ(i);
    const amount=.93+.18*Math.sin(x*6.8+3*y-4*z);
    bark.setXYZ(i,x*amount,y*amount,z*amount);
  }
  rock.computeVertexNormals();
  const shadow=map?null:new T.MeshBasicMaterial({
    map:tex(128,128,(c,w,h)=>{
      const grad=c.createRadialGradient(64,64,1,64,64,64);
      grad.addColorStop(0,"rgba(0,0,0,.72)");grad.addColorStop(.62,"rgba(0,0,0,.26)");grad.addColorStop(1,"rgba(0,0,0,0)");
      c.fillStyle=grad;c.fillRect(0,0,w,h);
    }),transparent:true,depthWrite:false});
  const patch=new T.PlaneGeometry(1,1);
  function contact(p,x,y,z,w,d){
    if(shadow)add(p,patch,shadow,v(x,y,z),v(w,d,1),rot(-pi/2,0,0));
  }
  if(!map){
    pool.bumpMap=tex(256,256,(ctx,w,h)=>{
      ctx.fillStyle="#a9a9a9";ctx.fillRect(0,0,w,h);
      for(let i=0;i<1200;i++){
        ctx.fillStyle=random()<.5?"#989898":"#c2c2c2";
        ctx.fillRect(random()*w,random()*h,random()*15+2,random()*2);
      }
    },true);
    pool.bumpScale=.037;
  }
  const rot=(x,y,z)=>new T.Quaternion().setFromEuler(new T.Euler(x,y,z));
  function bush(p,x,y,z,r,t){
    add(p,leaf,foliage[t],v(x,y,z),v(r,r*.72,r*.93),rot(0,random()*pi,.2));
    if(map)return;
    const clusters=exterior?5:12;
    for(let j=0;j<clusters;j++){
      const a=j*2.4,s=r*(.28+random()*.30),rad=.81*r*Math.sqrt(j/clusters);
      add(p,r<.91?spray:leaf,foliage[Math.min(4,t+(j%3))],v(x+Math.sin(a)*rad,y+.36*r*(1-j/clusters),z+Math.cos(a)*rad),v(s,s*.82,s),rot(random(),a,0));
    }
  }
  function tree(x,y,z,h){
    const p=grounds,root=v(x,y,z);
    contact(p,x,y+.12,z,6,6);
    cyl(p,twig,.13,h*.74,x,y+h*.37,z);
    for(let i=0;i<(map?4:11);i++){
      const a=2.4*i+.15,r=h*(.09+.19*random()),tip=v(x+Math.cos(a)*r,y+h*(.62+.23*random()),z+Math.sin(a)*r);
      bar(p,twig,root.clone().lerp(v(x,y+h,z),.37),tip,.069,.069,null,true);
      bush(p,tip.x,tip.y,tip.z,h*(map?.235:.165),i%3);
      if(!map&&!exterior)for(let j=0;j<42;j++){
        const a=random()*pi*2,b=.5-random(),u=h*.15*Math.sqrt(1-b*b*4),s=h*(.017+random()*.052);
        add(p,spray,foliage[Math.floor(random()*3)+(b>0?2:0)],
          v(tip.x+Math.cos(a)*u,tip.y+b*h*.28,tip.z+Math.sin(a)*u),v(s,s*.63,s*.9),rot(a,b,random()));
      }
    }
  }
  function arch(p,mat,r,R,depth,y,z,segments=36){
    const s=new T.Shape();s.moveTo(R,0);s.absarc(0,0,R,0,pi,false);
    s.lineTo(-r,0);s.absarc(0,0,r,pi,0,true);s.closePath();
    const part=mesh(p,new T.ExtrudeGeometry(s,{depth,bevelEnabled:false,curveSegments:segments}),mat,"vault_rib");
    part.position.set(0,y,z-depth/2);return part;
  }
  function lettering(p,txt,x,y,z,w,h,side,ink="#e1bf8c",font="serif"){
    const t=tex(768,128,(ctx,W,H)=>{
      ctx.shadowColor="#211c14";ctx.shadowOffsetX=3;ctx.shadowOffsetY=4;ctx.shadowBlur=3;ctx.fillStyle=ink;ctx.textAlign="center";ctx.textBaseline="middle";
      ctx.font='bold 102px '+font;
      ctx.fillText(txt,W/2,H*.53,W*.99);
    });
    const mat=new T.MeshStandardMaterial({map:t,transparent:true,roughness:.41,emissive:0x594221,emissiveMap:t,depthWrite:false});
    const sign=mesh(p,new T.PlaneGeometry(w,h),mat,"architectural_lettering");
    sign.position.set(x,y,z);sign.rotation.y=side<0?pi:0;
  }
  function logo(p,x,y,z,side){
    const blood=standard(0xc70e21,{metalness:.14,roughness:.32,emissive:0x340004});
    const mark=g("boc_seal",p);mark.position.set(x,y,z);
    const ring=mesh(mark,new T.TorusGeometry(.84,.113,8,48),blood);
    ring.scale.z=.65;
    for(const s of [-1,1]){
      box(mark,blood,.72,.13,.13,0,s*.307,0);
      box(mark,blood,.133,.68,.13,s*.298,0,0);
      box(mark,blood,.145,.48,.13,0,s*.561,0);
    }
    lettering(p,side<0?"中 銀 大 廈":"中 國 銀 行",x,y-1.9,z,5.5,1.27,side);
    lettering(p,side<0?"Bank of China Tower":"BANK OF CHINA",x,y-2.98,z,7.4,.83,side);
  }
  // The ventilated mechanical band is recessed behind nine individual screens per face.
  const grillMap=tex(map?128:512,map?128:512,(ctx,W,H)=>{
    ctx.fillStyle="#172023";ctx.fillRect(0,0,W,H);
    for(let i=0;i<=32;i++){
      ctx.fillStyle=i%4?"#42494a":"#9b9c93";
      ctx.fillRect(i*W/32,0,W*(i%4?.003:.007),H);
      ctx.fillRect(0,i*H/32,W,H*(i%4?.003:.007));
    }
  });
  const lowWindows=map?null:tex(768,384,(ctx,w,h)=>{
    const grad=ctx.createLinearGradient(0,0,0,h);
    grad.addColorStop(0,"#3c596b");grad.addColorStop(.36,"#bed2dc");grad.addColorStop(1,"#587d86");
    ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
    for(let x=0;x<w;){
      const dy=random()*200+50,dx=30+random()*86;
      ctx.fillStyle=["#41545d","#968978","#756e60","#607983"][Math.floor(random()*4)];
      ctx.fillRect(x,dy,dx,300);
      for(let y=dy+4;y<h;y+=11){
        ctx.fillStyle="rgba(20,31,36,.55)";ctx.fillRect(x,y,dx,7);
        ctx.fillStyle="rgba(255,245,204,.58)";ctx.fillRect(x,y+8,dx,1);
      }
      ctx.fillStyle="#b4b7a4";for(let u=x;u<x+dx;u+=10)ctx.fillRect(u,dy,1,h);
      x+=dx+12;
    }
  });
  const mapWindow=exterior?new T.MeshBasicMaterial({map:lowWindows,color:0xe6f3f6}):null;
  const grille=standard(0xb4b0a7,{map:grillMap});
  box(group,black,50,7.2,50,0,22.6,0);
  for(let side=0;side<4;side++){
    const face=g("ventilated_screen",group);face.rotation.y=side*pi/2;
    for(const [y,h,d,mat] of [[25.76,.98,.69,frames],[25.21,.12,.76,mullion],[19.73,1.04,.69,metal],[19.14,.17,.73,seam],[18.88,.4,.82,frames]])
      box(face,mat,52.46,h,d,0,y,-25.84);
    for(let j=-4;j<=4;j++){
      const x=5.38*j;
      box(face,grille,4.88,5.04,.20,x,22.72,-25.78);
      if(!map){
        for(const s of [-1,1]){
          box(face,metal,.091,4.98,.13,x+s*2.373,22.72,-25.96);
          box(face,metal,4.76,.074,.14,x,22.72+s*2.426,-25.97);
          box(face,frames,.37,5.15,.62,x+s*2.688,22.72,-25.87);
        }
        for(let k=-3;k<=3;k++){
          box(face,mullion,.024,4.78,.055,x+k*.59,22.72,-25.925);
          box(face,mullion,4.78,.024,.055,x,22.72+k*.602,-25.923);
        }
      }
    }
    for(const s of [-1,1]){
      box(face,metal,2.14,14.87,1.18,s*25.03,18.96,-25.52);
      box(face,granite,2.56,6.54,1.69,s*25.0,8.29,-25.38);
      if(!map){
        box(face,mullion,.053,14.59,.08,s*24.31,18.98,-26.12);
        for(let j=0;j<9;j++)box(face,mullion,2.08,.025,.06,s*25,12.37+j*1.6,-26.12);
      }
    }
    if(side===2)continue;
    box(face,seam,47.99,7.76,.45,0,14.96,-23.26);
    box(face,black,48,.23,3.7,0,18.65,-24.23);
    for(let i=-4;i<=4;i++){
      const x=i*4.66;
      box(face,lobbyGlass,4.27,6.62,.12,x,14.76,-24.73);
      if(exterior){
        // A single atlas batch across the whole podium, with a distinct crop per bay.
        const u=(i+4)*.195;
        panel(face,mapWindow,[v(x+2.09,11.585,-24.2),v(x-2.09,11.585,-24.2),
          v(x-2.09,18.015,-24.2),v(x+2.09,18.015,-24.2)],[u,0,u+.22,0,u+.22,1,u,1]);
      }else if(!map){
        const pane=lowWindows.clone();pane.repeat.set(.22,1);pane.offset.x=(i+4)*.195;pane.needsUpdate=true;
        const mat=new T.MeshBasicMaterial({map:pane,color:0xe6f3f6});
        box(face,mat,4.18,6.43,.042,x,14.8,-24.18);
      }
      box(face,granite,4.56,.49,1.06,x,11.49,-25.03);
      if(!map){
        box(face,metal,4.38,.088,.24,x,17.96,-25.02);
        box(face,polished,4.45,.16,.46,x,18.22,-25.0);
        for(const s of [-1,1])box(face,mullion,.062,6.39,.13,x+s*1.91,14.81,-24.87);
        for(let k=0;k<13;k++)box(face,grey,4,.018,.05,x,17.97-k*.246,-24.23);
      }
    }
    for(let j=0;j<10;j++){
      const x=(j-4.5)*4.66;
      box(face,granite,.73,6.57,.84,x,14.77,-25.20);
      box(face,metal,.42,6.23,.94,x,14.8,-25.29);
      if(!map){
        box(face,frames,.52,.52,.78,x,18.05,-25.27,rot(0,0,pi/4));
        box(face,granite,.91,1.19,.98,x,11.00,-25.38,rot(.29,0,0));
      }
    }
  }
  // Lower granite portal, voussoirs and dark inset arches, open through the centre.
  const spring=4.15;
  for(const s of [-1,1]){
    box(court,granite,19.5,11.32,2,s*16.75,5.84,-25);
    box(court,polished,19.58,1.36,2.06,s*16.78,.82,-25.02);
    box(court,black,3.09,spring,1.8,s*5.455,spring/2,-23.25);
    box(court,polished,.85,spring,2.71,s*4.04,spring/2,-25.18);
    box(court,polished,.98,spring,2.2,s*6.68,spring/2,-25.16);
    if(!map){
      box(court,polished,2.98,.48,2.2,s*5.42,spring-.06,-25.15);
      box(court,polished,.49,4.1,2.8,s*3.68,2.1,-25.03);
      box(court,polished,1.04,4.10,.77,s*6.73,2.07,-24.12);
      box(court,light,.135,3.04,.068,s*4.04,2.16,-26.55);
      logo(court,s*13.06,6.76,-26.145,-1);
      contact(court,s*19.42,.049,-28.57,4.65,4.65);
      box(court,polished,2.35,.73,2.35,s*19.42,.47,-28.57);
      box(court,pale,2.48,.15,2.48,s*19.42,.9,-28.57);
      bush(court,s*19.42,1.35,-28.57,1.1,1);
      const post=g("faceted_entrance_lamp",court);post.position.set(s*7.35,.30,-29.14);
      box(post,polished,1.02,3.35,1.02,0,1.65,0);
      box(post,seam,1.86,.82,1.86,0,3.63,0);
      box(post,light,1.37,.88,1.37,0,5.093,0);
      const diffuser=mesh(post,new T.CylinderGeometry(.975,1.31,.68,4),light,"tapered_lantern");
      diffuser.rotation.y=pi/4;diffuser.position.y=4.34;
      box(post,seam,1.46,.068,1.46,0,4.68,0);
      box(post,polished,1.92,.044,1.92,0,4.02,0);
      for(let j=0;j<6;j++)box(post,seam,1.04,.023,1.04,0,j*.49+.38,0);
      box(post,seam,1.46,.09,1.46,0,5.59,0);
      for(let j=0;j<4;j++){
        const edge=g("lamp_frame",post);edge.rotation.y=j*pi/2;
        box(edge,polished,.083,.93,.083,.69,5.13,.69);
        for(const u of [-1,1])bar(edge,polished,v(0,4.7,.701),v(u*.925,4.04,.925),.066);
      }
    }
  }
  // Masonry above the arch. Each wedge terminates exactly at the circular reveal.
  const fill=new T.Shape();fill.moveTo(-7,11.56);fill.lineTo(-7,spring);
  fill.absarc(0,spring,7,pi,0,true);fill.lineTo(7,11.56);fill.closePath();
  const spandrel=mesh(court,new T.ExtrudeGeometry(fill,{depth:1.9,bevelEnabled:false,curveSegments:36}),granite);
  spandrel.position.z=-26;
  arch(court,polished,6.44,7.02,2.39,spring,-25.19);
  arch(court,seam,3.64,4.48,2.54,spring,-25.31);
  arch(court,black,4.48,6.44,.45,spring,-23.19);
  arch(court,polished,4.29,4.45,2.71,spring,-25.14);
  arch(court,seam,6.88,7.02,.09,spring,-26.4);
  arch(court,metal,3.55,3.74,1.04,spring,-25.7);
  box(court,polished,.68,3.88,1.46,0,9.77,-25.94);
  for(let i=0;i<4;i++)box(court,polished,17.8-i*.55,.14,5.55-i*.39,0,.035+i*.136,-27.66+i*.195);
  box(court,red,6.45,.035,4.65,0,.525,-27.56);
  if(!map){
    for(let i=1;i<17;i++){
      const a=i*pi/17;
      bar(court,mullion,v(6.48*Math.cos(a),spring+6.48*Math.sin(a),-26.39),v(7*Math.cos(a),spring+7*Math.sin(a),-26.39),.019,.019);
    }
  }
  if(exterior){
    // Recess the portal without adding indoor lights to the entire map scene.
    box(court,black,8.2,9,.25,0,4,-13);
    box(court,stone,7.5,.18,13,0,.412,-19.45);
    for(let i=0;i<8;i++)box(court,grey,7.4,.01,.04,0,.505,-25+i*1.5);
    for(const x of [-3.52,3.52]){
      box(court,green,.25,5.6,12,x,2.8,-19.3);
      box(court,light,.11,.13,11.4,x*.95,3.96,-19.3);
      for(let j=0;j<3;j++)box(court,pale,.46,3.45,.76,x,2.18,-22.55+j*4.28);
    }
    contact(court,0,.52,-16.8,14,15);
  }else if(!map){
    // Barrel-vaulted pedestrian passage and paired escalators.
    const hall=g("barrel_vault",court);
    const paving=tex(512,1024,(ctx,w,h)=>{
      const grad=ctx.createLinearGradient(0,0,0,h);
      for(const [t,c] of [[0,"#45443d"],[.45,"#716e62"],[.6,"#b5b2a6"],[.85,"#edebda"],[1,"#ada893"]])grad.addColorStop(t,c);
      ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
      for(let i=0;i<5200;i++){
        ctx.fillStyle="rgba(81,70,52,.06)";ctx.fillRect(random()*w,random()*h,random()*13,1);
      }
      for(let x=0;x<=w;x+=w/5){
        ctx.fillStyle="rgba(53,47,36,.26)";ctx.fillRect(x,0,1.8,h);
      }
      for(let j=0;j<28;j++)ctx.fillRect(0,h*j/28,w,1.9);
    });
    const marble=standard(0xebe6db,{roughness:.27,map:paving,metalness:.06,...m.env});
    const vault=standard(0xb7b3ab,{roughness:.76});
    box(hall,green,19,.32,40,0,.35,-6);
    box(hall,marble,6.38,.035,32,0,.52,-8.9);
    box(hall,black,19,1,35,0,9.16,-7);
    const segments=24;
    for(let j=0;j<segments;j++){
      const a=(j+.5)*pi/segments;
      box(hall,vault,.18,2*3.72*Math.tan(pi/segments/2)+.012,25,
        3.72*Math.cos(a),spring+3.72*Math.sin(a),-11.64,rot(0,0,a));
    }
    for(let j=0;j<=24;j++){
      const a=j*pi/24;
      box(hall,grey,.023,.018,24,3.623*Math.cos(a),spring+3.623*Math.sin(a),-11.64,rot(0,0,a));
    }
    for(let j=0;j<17;j++)arch(hall,j%3===0?pale:grey,j%3===0?3.53:3.61,3.79,.038,spring,-23.78+j*1.49,18);
    for(const s of [-1,1]){
      box(hall,granite,.65,8.5,27,s*7.9,4.25,-11);
      box(hall,green,.65,.44,26,s*3.85,4.04,-11.3);
      for(let j=0;j<6;j++){
        const z=-22.55+j*4.28;
        contact(hall,3.73*s,.563,z,4.2,3.86);
        for(let k=0;k<4;k++)box(hall,grey,.847,.016,.849,3.86*s,1.62+k*.66,z);
        box(hall,white,.84,3.54,.84,3.86*s,2.33,z);
        box(hall,green,.89,.79,.89,3.86*s,.94,z);
        box(hall,light,.102,.072,3.85,3.574*s,3.98,z+1.9);
        box(hall,marble,1.62,.13,.89,4.24*s,4.14,z);
        box(hall,grey,.98,.07,4.12,s*6.45,.92,z+1.92);
        box(hall,green,.39,.32,2.93,s*3.41,4.6,z+1.72);
        box(hall,light,.13,.044,2.73,s*3.39,4.432,z+1.72);
        box(hall,polished,1.14,4.4,1.09,s*6.83,2.22,z);
        box(hall,green,1,.13,1,s*3.86,3.99,z);
      }
      for(let j=0;j<31;j++){
        box(hall,mullion,1.46,.188,.365,s*.96,.63+j*.174,-8.41+j*.331);
        box(hall,black,1.44,.065,.044,s*.96,.73+j*.174,-8.58+j*.331);
      }
      for(const u of [.12,1.79]){
        bar(hall,polished,v(s*u,1.03,-8.68),v(s*u,6.64,2),.124,.944);
        bar(hall,black,v(s*u,1.49,-8.8),v(s*u,7.1,2),.15,.117);
      }
    }
    box(hall,green,15,8,.25,0,4.1,3.2);
    box(hall,seam,4.4,.08,.84,0,.58,-8.98);
    for(const x of [-1.74,1.74])box(hall,light,.057,.067,1.22,x,.704,-8.79);
    for(const x of [-1,1]){
      box(hall,green,1.16,.53,.24,x,7.2,2.86);
      box(hall,light,.37,.14,.09,x,7.2,2.68);
    }
    contact(hall,0,.553,-8.25,9,6.15);
    for(const z of [-21,-15,-9,-3]){
      const lamp=new T.PointLight(0xffedd7,18,10,2);lamp.position.set(0,4,z);hall.add(lamp);
    }
  }
  // Raised south court and folded glass canopy.
  box(back,polished,52,5.91,43,0,3,24);
  box(back,stone,53,.34,20,0,5.94,35.92);
  box(back,seam,45.9,13.2,1,0,12.02,20);
  box(back,black,49,.55,7.1,0,18.48,22.5);
  for(const s of [-1,1]){
    box(back,black,3.65,12.7,4.22,s*23.32,12.33,22.3);
    box(back,granite,12.91,12.7,2.9,s*15.31,12.33,23.2);
    for(let j=0;j<6;j++)box(back,polished,12.97,.53,.12,s*15.31,6.4+j*2.13,24.7);
    box(back,polished,.91,5.23,.91,s*6.42,8.7,30.27);
    if(!map&&s===1)logo(back,14.65,12.52,24.94,1);
  }
  if(!map){
    const warm=standard(0x9e8267,{emissive:0x4a2b15});
    box(back,warm,17.65,11,.32,0,12.3,20.7);
    for(let j=-5;j<=5;j++){
      box(back,light,.23,.086,2.32,j*1.44,16.17,22.72);
      box(back,metal,1.52,.075,.16,j*1.46,12.14,24.82);
    }
    box(back,polished,12.4,.53,.32,0,11.19,32.19);
    lettering(back,"BANK    OF    CHINA",0,11.18,32.38,6.15,.47,1);
    for(const x of [-4.82,0,4.82]){
      box(back,metal,3.52,.12,.24,x,9.69,23.36);
      for(const s of [-1,1]){
        box(back,metal,.11,3.52,.13,x+s*1.68,7.93,23.38);
        cyl(back,gilt,.048,.88,x+s*.185,7.51,23.52);
      }
    }
  }
  box(back,lobbyGlass,17.75,6.21,.1,0,15.19,24.72);
  box(back,lobbyGlass,17.75,5,.12,0,8.55,23.11);
  box(back,metal,19.18,.53,8.67,0,11.17,27.84);
  box(back,polished,19.21,.11,8.71,0,11.28,27.84);
  for(let j=-6;j<=6;j++){
    const x=j*1.46;
    box(back,metal,.096,6.17,.17,x,15.15,24.84);
    box(back,metal,.105,5,.13,x,8.55,23.22);
    bar(back,metal,v(x,12.12,24.84),v(x,11.29,26.39),.119);
    if(!map){
      box(back,light,.1,.09,6.2,x,10.86,27.42);
      box(back,gilt,.067,9.23,.21,x,12,21.8);
    }
  }
  if(!map){
    box(back,red,8,.035,6.52,0,6.14,26.87);
    box(back,grey,51,.056,7.84,0,6.14,36.38);
    box(back,green,41,.66,4.47,0,6.48,42.97);
    for(let j=-11;j<=11;j++)bush(back,j*1.74,6.9,42.23,1.22,1);
    for(let j=-3;j<=3;j++)tree(5.48*j,6.59,43.22,4.66+random()*1.35);
    for(let j=-7;j<=7;j++)box(back,pale,1.88,.02,.085,j*3.16,6.18,39.54);
  }
  // Side pools run downhill to the harbour side. Position landings independently.
  box(grounds,stone,96,.75,64,0,-.413,-.5);
  box(grounds,pale,83,.29,8.93,0,-.115,-30.86);
  for(let s of [-1,1]){
    const wing=g("cascade",grounds);
    box(wing,granite,2.22,11.28,51.2,s*24.97,5.76,0);
    box(wing,polished,1.67,1.24,52,s*25.36,.62,0);
    for(let j=-4;j<=4;j++){
      box(wing,polished,.29,1.89,2.15,s*26.165,8.58,j*4.65);
      box(wing,black,.32,1.51,1.78,s*26.196,8.58,j*4.65);
      box(wing,mullion,.43,.11,2.19,s*26.219,7.66,j*4.65);
    }
    box(wing,polished,13.13,.83,51.56,s*33.11,.44,0);
    box(wing,pool,12.34,.081,51.12,s*33.1,.86,0);
    box(wing,polished,4.37,2.7,1.72,s*27.08,1.39,-18.2);
    box(wing,black,12.1,.93,12.21,s*33.51,1.01,-9.61);
    box(wing,foliage[0],10.93,.2,11.14,s*33.51,1.52,-9.61);
    tree(s*(s>0?35.4:33.3),1.53,-10.3,s>0?6.8:7.45);
    if(!map){
      for(let j=0;j<114;j++){
        const x=s*33.52+10.42*(random()-.5),z=-9.6+10.81*(random()-.5);
        add(wing,spray,foliage[j%4],v(x,1.91+random()*.14,z),v(.71,.42,.78),rot(0,j,0));
      }
      for(let j=0;j<17;j++){
        const x=s*33.4+10*(random()-.5),z=-16-random()*1.51;
        add(wing,rock,j%2?grey:basalt,v(x,1.05,z),v(.68,.3+.61*random(),.71),rot(.32,j*.48,.3));
      }
    }
    if(!map)for(let i=0;i<54;i++)bush(wing,s*(28.4+random()*10.1),1.66,-14.78+random()*10.2,.44+random()*.36,i%3);
    for(let i=0;i<12;i++){
      const y=1.26+i*.435,z=-2.31+i*1.86;
      box(wing,basalt,12.39,y,1.92,s*33.16,y/2,z);
      box(wing,pool,12.37,.067,1.9,s*33.16,y+.02,z);
      for(const side of [-1,1])box(wing,polished,2.26,.18,2.02,s*33.16+side*5.1,y+.09,z);
      if(!map){
        for(let j=0;j<4;j++){
          const x=s*33.16+(random()-.5)*7.5;
          add(wing,rock,j%2?basalt:stone,v(x,y+.04,z),v(.35+random()*.56,.18+random()*.79,.41+random()*.37),rot(random(),random(),random()));
        }
        for(let j=0;j<23;j++){
          const x=s*33.16+(random()-.5)*7.4;
          bar(wing,mist,v(x,y+.09,z-.84),v(x+.045,y-.38,z-1.22),.05+random()*.21,.07);
        }
      }
    }
    box(wing,granite,13,6,6.42,s*33.07,3,22.82);
    for(const z of [20.7,24.14])tree(s*(32+random()*4),6,z,4.91+random()*1.5);
    if(!map){
      for(let i=0;i<3;i++){
        const x=s*(29.48+i*4);
        bush(wing,x,6.26,22.4,1.42,1);
        contact(wing,x,6.038,22.4,4,3);
      }
      for(let i=0;i<10;i++){
        const z=-22.77+i*5.16;
        cyl(wing,metal,.044,.76,s*40.56,.87+i*.667,z);
      }
      bar(wing,metal,v(s*40.56,1.08,-23.33),v(s*40.56,7.21,24.76),.061,.061,null,true);
    }
    for(let j=0;j<37;j++){
      const y=.167*(j+1);
      box(wing,pale,5.49,y,1.33,s*42.8,y/2,-23.04+j*1.305);
      if(!map)box(wing,grey,5.36,.036,.071,s*42.8,y,-23.61+j*1.305);
    }
    for(const x of [39.89,45.73]){
      bar(wing,granite,v(s*x,.54,-23.73),v(s*x,6.67,24.74),.48,1.02);
      bar(wing,metal,v(s*x,1.11,-23.7),v(s*x,7.26,24.75),.06,.06,null,true);
    }
    if(!map){
      for(let j=0;j<26;j++){
        if(s===1)box(grounds,grey,.025,.014,8.89,(j-12.5)*3.16,.033,-30.87);
        if(j<7||j>18){
          const x=s*(12+j*.95);
          cyl(wing,polished,.089,.73,x,.406,-34.26);
          cyl(wing,metal,.098,.053,x,.722,-34.26);
          contact(wing,x,.048,-34.26,.79,.61);
        }
      }
    }
  }
};
