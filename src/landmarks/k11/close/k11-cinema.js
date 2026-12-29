// K11 Art House · the ticket hall on the fourth floor, after the designer's photographs (OFT Interiors); seen only in the viewer,
// from three views of its own. Kept from the first model of this landmark; the posters are drawings of our own.
window.K11Cinema=({T,root,hk})=>{
  const finish=hk,p0=new T.Group();p0.name="k11_arthouse_preview";root.add(p0);const artHouse=p0;
  const v=(x,y,z)=>new T.Vector3(x,y,z),mat=(color,options={})=>new T.MeshStandardMaterial({color,roughness:.72,...options});
  const unit=new T.BoxGeometry(1,1,1),plane=new T.PlaneGeometry(1,1),cylinder=new T.CylinderGeometry(1,1,1,9),twig=new T.IcosahedronGeometry(1,0);
  const dummy=new T.Object3D(),batches=new Map(),north=v(0,1,0);
  function inst(p,g,m,x,y,z,w,h,d,angle=0,rotation=null){const key=g.id+"/"+m.id;if(!batches.has(key))batches.set(key,{g,m,items:[]});dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.set(0,angle,0);if(rotation)dummy.quaternion.copy(rotation);dummy.updateMatrix();batches.get(key).items.push(dummy.matrix.clone());}
  const box=(p,m,x,y,z,w,h,d,angle=0)=>inst(p,unit,m,x,y,z,w,h,d,angle),round=(p,m,x,y,z,r,h)=>inst(p,cylinder,m,x,y,z,r,h,r),panel=(p,m,x,y,z,w,h,angle=0)=>inst(p,plane,m,x,y,z,w,h,1,angle);
  function beam(p,m,a,b,w,d=w,geometry=unit){const e=b.clone().sub(a),q=new T.Quaternion().setFromUnitVectors(north,e.clone().normalize()),c=a.clone().addScaledVector(e,.5);inst(p,geometry,m,c.x,c.y,c.z,w,e.length(),d,0,q);}
  const mesh=(p,g,m)=>{const r=new T.Mesh(g,m);p.add(r);return r;};
  const random=seed=>()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;};
  const texture=(w,h,paint)=>{const t=hk.canvas(w,h,paint);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;return t;};
  const local=(p,x,z,angle)=>{const cos=Math.cos(angle),sin=Math.sin(angle);return {box:(m,a,y,b,w,h,d)=>box(p,m,x+a*cos+b*sin,y,z-a*sin+b*cos,w,h,d,angle),panel:(m,a,y,b,w,h)=>panel(p,m,x+a*cos+b*sin,y,z-a*sin+b*cos,w,h,angle)};};
  const dark=mat(0x39302a),brightMetal=mat(0xab8c63,{metalness:.34,roughness:.39}),lit=mat(0xe8bf80,{emissive:0xffae56,emissiveIntensity:.35});
    const woodMap=texture(512,512,(ctx,w,h)=>{
      const rand=random(6135);
      ctx.fillStyle="#947357";ctx.fillRect(0,0,w,h);
      for(let x=0;x<w;x+=32){
        ctx.fillStyle=rand()>.45?"#a4876969":"#2e1d1257";ctx.fillRect(x,0,31,h);
        ctx.fillStyle="#2d211942";ctx.fillRect(x,0,.8,h);
        for(let i=0;i<105;i++){
          ctx.fillStyle=rand()>.26?"#f4deb326":"#30201839";
          ctx.fillRect(x+rand()*31,rand()*h,.6+rand()*1.20,4+rand()*61);
        }
      }
    });
    const timber=mat(0x886448,{map:woodMap});
    const trim=mat(0x5e3b26,{map:woodMap});
    const rafters=mat(0x3d3025,{map:woodMap});
    const concrete=mat(0x5a4d44);
    const stage=new T.MeshStandardMaterial({color:0x493a30,roughness:.7});
    const floorMap=texture(1024,1024,(ctx,w,h)=>{
      const rand=random(15026);
      ctx.fillStyle="#5d4736";ctx.fillRect(0,0,w,h);
      for(let x=0;x<w;x+=64) for(let y=-80;y<h+80;y+=13){
        const offset=(x/64)%2===0?0:64;
        const other=64-offset;
        const warm=109+Math.round(rand()*33);
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(x+.3,y+offset+.3);ctx.lineTo(x+63.8,y+other+.3);
        ctx.lineTo(x+63.8,y+other+12.8);ctx.lineTo(x+.3,y+offset+12.8);ctx.closePath();
        ctx.clip();
        ctx.fillStyle=`rgb(${warm+30},${warm+3},${warm-24})`;
        ctx.fillRect(x,y,w,79);
        ctx.strokeStyle="#e6bb8929";ctx.lineWidth=.56;
        for(let i=0;i<9;i++){
          const grain=rand()*14;
          ctx.beginPath();ctx.moveTo(x,y+offset+grain);
          ctx.lineTo(x+64,y+other+grain+rand()*3);ctx.stroke();
        }
        ctx.restore();
      }
    });
    const woodFloor=mat(0xd1ae8e,{map:floorMap,roughness:.51});
    const lamps=mat(0xeacf92,{emissive:0xffc178,emissiveIntensity:1.45});
    const bulbGlass=new T.MeshBasicMaterial({color:0xffdda1});
    const black=mat(0x362b24);
    const casing=mat(0x6c4f32,{metalness:.24,roughness:.44});
    const ticketScreen=texture(256,192,(ctx,w,h)=>{
      const bg=ctx.createLinearGradient(0,0,0,h);
      bg.addColorStop(0,"#172738");bg.addColorStop(1,"#304b5f");
      ctx.fillStyle=bg;ctx.fillRect(0,0,w,h);
      ctx.fillStyle="#d2c9af";ctx.fillRect(18,19,w-36,1.3);
      ctx.font="21px Georgia,serif";ctx.fillText("Art House",19,46);
      ctx.font="11px Arial";ctx.fillText("TICKETS",21,70);
      for(let row=0;row<3;row++){
        const y=80+row*26;
        ctx.fillStyle="#7597a6";ctx.fillRect(20,y,141,13);
        ctx.fillStyle="#b19b76";ctx.fillRect(170,y,62,13);
        ctx.fillStyle="#203642";ctx.fillRect(25,y+6,113-row*12,1.1);
      }
    });
    const led=mat(0xadc5cb,{map:ticketScreen,emissive:0x637f95,emissiveIntensity:.27});
    const p=artHouse;
    // Original photographic references inform the proportions and woodwork;
    // the small theatre posters are hand-drawn graphic fills.
    box(p,stage,0,-.21,1,21.35,.24,13.6);
    box(p,woodFloor,0,-.063,1,21.35,.126,13.6);
    box(p,rafters,0,4.35,.68,21.3,.28,13.0);
    box(p,trim,0,2.12,-5.54,21.38,4.26,.32);
    for(let i=0;i<4;i++){
      const z=-4.65+i*3.2;
      box(p,trim,0,4.00,z,21.09,.36,.40);
      for(const x of [-8.3,-4.14,0,4.14,8.3]){
        box(p,brightMetal,x,3.85,z-.29,.23,.06,.15);
        box(p,bulbGlass,x,3.813,z-.29,.14,.02,.095);
      }
    }
    for(const sign of [-1,1]){
      const x=sign*10.53;
      box(p,trim,x,2.14,.4,.34,4.23,12.05);
      box(p,rafters,x,4,.4,.46,.39,12.18);
      for(let i=0;i<5;i++){
        const z=-4.71+i*2.34;
        box(p,trim,x-sign*.13,2.08,z,.42,4.18,.21);
        box(p,concrete,x-sign*.187,2.0,z+.94,.15,2.93,1.44);
        box(p,bulbGlass,x-sign*.27,2.65,z,.10,.26,.09);
        box(p,brightMetal,x-sign*.267,2.5,z,.14,.05,.12);
      }
    }
    box(p,trim,0,3.76,6.32,20.98,.78,.88);
    box(p,rafters,0,3.329,6.35,20.97,.085,.98);
    for(const x of [-9.9,9.9]){
      box(p,trim,x,1.87,6.3,.95,3.73,.91);
      for(let i=0;i<7;i++) box(p,rafters,x+(i-3)*.105,1.87,6.77,.024,3.72,.025);
    }
    const wordMark=texture(640,176,(ctx,w,h)=>{
      ctx.fillStyle="#ffdca3";ctx.textAlign="center";ctx.textBaseline="middle";
      ctx.font="italic 104px 'Snell Roundhand','Apple Chancery', cursive";
      ctx.fillText("Art House",w*.44,h*.54,w*.68);
      ctx.font="600 46px Georgia, serif";
      ctx.fillText("K11",w*.86,h*.62);
    });
    const lettering=new T.MeshBasicMaterial({map:wordMark,alphaTest:.12,transparent:true});
    panel(p,lettering,0,3.73,6.771,3.91,.97,0);
    panel(p,lettering,3.42,2.60,-5.21,2.69,.735,0);
    box(p,casing,6.17,1.94,-5.211,.73,.34,.061);

    // The stepped ticket desk sits in front of the dark framed display wall.
    box(p,concrete,1.27,2.57,-5.34,16.85,2.69,.16);
    box(p,trim,1.27,3.84,-5.17,17.1,.19,.39);
    box(p,lit,1.27,3.74,-4.96,16.44,.062,.02);
    box(p,black,1.48,.10,-3.48,11.95,.19,1.54);
    box(p,timber,1.48,.555,-3.48,11.9,.83,1.43);
    box(p,trim,1.48,1.02,-3.48,12.09,.146,1.66);
    box(p,lit,1.48,.903,-2.765,11.75,.025,.066);
    for(let x=-4.29;x<7.27;x+=.31) box(p,trim,x,.556,-2.755,.018,.81,.04);
    for(const x of [-3.91,-1.92,.14,2.16,4.15,6.34]){
      box(p,black,x,1.095,-3.4,.57,.10,.43);
      box(p,led,x,1.35,-3.45,.40,.32,.054);
    }
    for(const [x,z] of [[-7.21,-.64],[-7.17,-2.54],[-8.75,-3.62]]){
      box(p,timber,x,.53,z,1.27,1.06,.76);
      box(p,trim,x,1.10,z,1.39,.09,.89);
      box(p,black,x,1.34,z,.88,.37,.18);
      box(p,led,x,1.38,z+.096,.76,.26,.017);
    }
    const posterPalettes=[["#687780","#101e2b"],["#b89d76","#3d2b20"],["#777a88","#1a2938"],["#767570","#23272d"]];
    function movie(x,y,z,width,height,angle,index){
      const a=local(p,x,z,angle);
      a.box(rafters,0,y,0,width+.17,height+.17,.12);
      const palette=posterPalettes[index%posterPalettes.length];
      const image=texture(192,224,(ctx,w,h)=>{
        const gr=ctx.createLinearGradient(0,0,0,h);
        gr.addColorStop(0,palette[0]);gr.addColorStop(1,palette[1]);
        ctx.fillStyle=gr;ctx.fillRect(0,0,w,h);
        ctx.fillStyle="#d9d4c1a8";
        ctx.beginPath();ctx.arc(w*.62,h*.32,20+index*2,0,Math.PI*2);ctx.fill();
        ctx.fillStyle=palette[1];
        ctx.beginPath();ctx.moveTo(0,h*.66);
        ctx.lineTo(w*.35,h*.27);ctx.lineTo(w*.56,h*.58);ctx.lineTo(w*.72,h*.47);
        ctx.lineTo(w,h*.63);ctx.lineTo(w,h);ctx.lineTo(0,h);ctx.fill();
        ctx.fillStyle="#dec29d9c";for(let y=h*.9;y<h*.969;y+=4) ctx.fillRect(w*.26,y,w*.49,1);
      });
      a.panel(mat(0xc3c1b8,{map:image,emissive:0x725d4c,emissiveIntensity:.12}),0,y,.065,width,height);
    }
    movie(-1.37,2.73,-5.14,4.35,1.73,0,0);
    movie(7.41,2.73,-5.14,3.16,1.64,0,1);
    for(const [n,z] of [-4.17,-2.18,-.04,2.08,4.53].entries()){
      movie(-10.26,2.42,z,1.19,1.77,Math.PI*.5,n);
      movie(10.26,2.42,z,1.18,1.71,-Math.PI*.5,n+1);
    }
    // Recessed brass floor studs and the line of fittings under the ticket desk.
    for(let i=-7;i<=7;i++)for(const z of [.18,3.95,5.87]){
      round(p,casing,i*1.21,.002,z,.046,.009);
      round(p,bulbGlass,i*1.21,.009,z,.021,.007);
    }
    box(p,casing,1.47,.138,-2.689,11.89,.075,.036);
    const wheel=new T.TorusGeometry(1,.041,8,36);
    for(const [x,z,r] of [[1.34,-.61,1.19],[3.67,2.16,.73]]){
      const ring=mesh(p,wheel,brightMetal);
      ring.position.set(x,3.14,z);
      ring.scale.setScalar(r);
      ring.rotation.x=Math.PI*.5;
      beam(p,brightMetal,v(x,3.14,z),v(x,4.03,z),.024,.024,cylinder);
      for(let i=0;i<12;i++){
        const a=i*Math.PI/6;
        const q=v(x+r*Math.cos(a),3.13,z+r*Math.sin(a));
        if(i%2===0) beam(p,brightMetal,v(x,3.88,z),q,.024,.023,cylinder);
        round(p,casing,q.x,3.16,q.z,.045,.068);
        round(p,lamps,q.x,3.27,q.z,.043,.17);
      }
    }
    // Recessed display cabinet, brass desk inlays and prismatic pendant glass.
    for(let x=-4.19;x<7.36;x+=.621){
      box(p,casing,x,.56,-2.735,.034,.79,.028);
      box(p,trim,x+.055,.56,-2.732,.021,.79,.022);
    }
    for(const x of [-3.91,-1.92,.14,2.16,4.15,6.34]){
      box(p,black,x,1.23,-3.457,.062,.19,.055);
      box(p,casing,x,1.348,-3.466,.441,.354,.04);
      box(p,black,x+.41,1.149,-3.12,.196,.123,.242);
      box(p,led,x+.41,1.177,-2.993,.141,.063,.019);
    }
    for(const x of [-5.37,1.51,5.364,9.41]){
      box(p,trim,x,2.41,-5.172,.235,2.55,.204);
      for(const side of [-1,1])box(p,casing,x+side*.097,2.41,-5.056,.016,2.55,.039);
    }
    for(const x of [-6.43,-4.52,2.36,4.58,8.96])for(const y of [1.55,2.12,3.47]){
      box(p,timber,x,y,-5.04,1.05,.058,.42);
      box(p,lamps,x,y-.037,-4.91,.87,.013,.032);
      for(let i=0;i<5;i++)box(p,[dark,trim,casing][i%3],x-.38+i*.18,y+.154,-5.005,.125,.244,.13);
    }
    for(let i=-10;i<=10;i++){
      box(p,rafters,i*.94,4.159,1,.051,.121,12.54);
      for(const z of [-4.39,-1.24,1.96,5.16])box(p,casing,i*.94,4.074,z,.119,.123,.143);
    }
    for(const [x,z,r] of [[1.34,-.61,1.19],[3.67,2.16,.73]]){
      for(let i=0;i<48;i++){
        const a=i*Math.PI/24,u=x+r*Math.cos(a),w=z+r*Math.sin(a);
        const l=.081+.083*Math.sin(3*a)**2;
        round(p,casing,u,3.105,w,.016,.08);
        inst(p,twig,i%4===0?lamps:brightMetal,u,3.041-l*.4,w,.026,l,.026,a);
      }
      finish.contact(p,x,.009,z,4.55,3.71,.18);
    }
    for(const x of [-7.21,-4.1,2.91,6.91])finish.contact(p,x,.008,-2.91,5,2.71,.58);
    for(let x=-8.2;x<9;x+=.286)box(p,casing,x,3.766,6.767,.019,.68,.018);
    for(const x of [-8.89,8.94]){
      box(p,trim,x,1.66,5.55,1.08,3.21,.51);
      for(const y of [.34,1.06,1.75,2.45,3.12]){
        box(p,casing,x,y,5.87,1.131,.073,.23);
        box(p,lamps,x,y-.052,5.921,.91,.026,.012);
      }
    }
    const light=new T.PointLight(0xffbb7b,51,13,1.72);
    light.position.set(1.34,3.28,-.61);
    p.add(light);
    const fill=new T.PointLight(0xffc48b,26,12,1.65);
    fill.position.set(-5.45,3.15,2.51);
    p.add(fill);
  for(const {g,m,items} of batches.values()){const b=new T.InstancedMesh(g,m,items.length);items.forEach((q,i)=>b.setMatrixAt(i,q));b.computeBoundingBox();b.name="k11_arthouse";artHouse.add(b);}
  return artHouse;
};
