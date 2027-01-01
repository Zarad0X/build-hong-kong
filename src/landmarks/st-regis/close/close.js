// 香港瑞吉酒店, near by only: joints of the folded sheets, stone, the forecourt and its door, signs, lamps, moving stairs,
// railings, hedges and the garden on the podium. Sources and what is estimated: studio/landmarks/st-regis.md.
window.stRegisClose=({T,hk,root,std,materials:M0})=>{
  const V=(x,y,z)=>new T.Vector3(x,y,z),aged=window.HK_PROPS.weather({hk}),lights=[];

  // ---- joints along the edges of every folded sheet. `seam` holds the distance to each edge in metres, then the tone.
  {const m=M0.shell,base=m.onBeforeCompile,key=m.customProgramCacheKey(),look=window.HK_LOOK.of(m);
    m.customProgramCacheKey=()=>"st-regis-seam|"+key;
    m.onBeforeCompile=(s,r)=>{base(s,r);
      s.vertexShader="attribute vec4 seam;varying vec4 vSeam;\n"+s.vertexShader.replace("#include <project_vertex>","vSeam=seam;\n#include <project_vertex>");
      s.fragmentShader="varying vec4 vSeam;\n"+s.fragmentShader.replace("#include <opaque_fragment>",`{float d=min(min(vSeam.x,vSeam.y),vSeam.z),w=max(fwidth(d),.0004),k=clamp((.007-d)/w+.5,0.,1.)*clamp(.016/w,.1,1.);
        vec3 wn=inverseTransformDirection(normal,viewMatrix);vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y)*vec2(.55,.42)+wn.xz*3.;
        outgoingLight*=vSeam.w*(1.+.17*(cWave(q)*.65+cWave(q*2.3+7.)*.35-.5))*mix(vec3(1.),vec3(1.03,1.,.965),.15);
        outgoingLight+=reflectedLight.directSpecular*7.*clamp(cDay,0.,1.);outgoingLight+=emissive*(.095-.06*wn.y)*vSeam.w;outgoingLight*=1.-.7*k;}\n#include <opaque_fragment>`);};
    window.HK_LOOK.set(m,{},{},look);m.userData.mergeable=false;}

  // ---- painted surfaces, in metres --------------------------------------------------------------
  const shade=(hex,k)=>{const c=new T.Color(hex);c.multiplyScalar(k);return "#"+c.getHexString();};
  const paint=(m,w,h,px,draw,at=[0,0])=>{const t=hk.canvas(Math.round(w*px),Math.round(h*px),(c,W,H)=>{c.save();c.scale(px,px);draw(c,w,h,hk.rng("st-regis-"+m.name));c.restore();
      const r=hk.rng("grain-"+m.name);for(let i=0;i<W*H/30;i++){c.fillStyle=r()<.5?"#00000012":"#ffffff0d";c.fillRect(r()*W,r()*H,1+r()*2,1+r()*2);}});
    t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1/w,1/h);t.offset.set(at[0],at[1]);t.anisotropy=8;m.map=t;m.color.set("#ffffff");m.needsUpdate=true;};
  const {stone,ashlar,slate,paving,deck,floor,render,lawn,pool}=M0,soffit=std("soffit","#ffffff",.6),coffer=std("coffer","#ffffff",.85),cream=std("cream","#ffffff",.85),green=std("water_wall","#ffffff",.35);
  // Band of the podium: four courses of split-faced grey granite, every block a little lighter or darker (January 2022, April 2024).
  paint(stone,7.2,1.45,140,(c,w,h,r)=>{const n=4,b=h/n;for(let j=0;j<n;j++)for(let i=-1;i<7;i++){const x=i*1.2+(j%2)*.6,k=.93+r()*.15;c.fillStyle=shade("#545656",k);c.fillRect(x,j*b,1.2,b);
      c.fillStyle="#2b2c2c";c.fillRect(x,j*b,1.2,.009);c.fillRect(x,j*b,.008,b);}},[0,.517]);
  // Street walls: upright slabs of brown granite, no two alike, flamed (September 2019).
  paint(ashlar,12.6,6,130,(c,w,h,r)=>{const tones=["#776d64","#70675f","#6a6159","#7b7168","#655c55","#746b62"];let x=0;
    while(x<w-.01){let q=.58+r()*.42;if(w-x-q<.5)q=w-x;let y=-r()*1.2;while(y<h){const d=.9+r()*1.2;c.fillStyle=shade(tones[Math.floor(r()*tones.length)],.93+r()*.16);c.fillRect(x,y,q,d);c.fillStyle="#282523";c.fillRect(x,y,q,.01);y+=d;}c.fillStyle="#282523";c.fillRect(x,0,.01,h);x+=q;}});
  paint(slate,6,3.3,110,(c,w,h,r)=>{for(let j=0;j<6;j++)for(let i=-1;i<4;i++){const x=i*1.8+(j%2)*.9;c.fillStyle=shade("#4c4947",.9+r()*.2);c.fillRect(x,j*.55,1.8,.55);c.fillStyle="#2a2827";c.fillRect(x,j*.55,1.8,.008);c.fillRect(x,j*.55,.008,.55);}});
  paint(render,4.8,2.9,100,(c,w,h,r)=>{for(let i=0;i<4;i++)for(let j=0;j<2;j++){c.fillStyle=shade("#a9a396",.94+r()*.11);c.fillRect(i*1.2,j*1.45,1.2,1.45);c.fillStyle="#6b665d";c.fillRect(i*1.2,j*1.45,1.2,.008);c.fillRect(i*1.2,j*1.45,.008,1.45);}});
  paint(deck,3.6,2.4,90,(c,w,h,r)=>{for(let i=0;i<6;i++)for(let j=0;j<4;j++){c.fillStyle=shade("#8b8983",.9+r()*.2);c.fillRect(i*.6,j*.6,.6,.6);c.fillStyle="#55534f";c.fillRect(i*.6,j*.6,.6,.006);c.fillRect(i*.6,j*.6,.006,.6);}});
  paint(paving,4,3,100,(c,w,h,r)=>{for(let j=0;j<10;j++){let x=-r();while(x<w){const q=.5+r()*.7;c.fillStyle=shade(["#7f7f7d","#797977","#848380","#757573"][Math.floor(r()*4)],.97+r()*.06);c.fillRect(x,j*.3,q,.3);c.fillStyle="#45423d";c.fillRect(x,j*.3,q,.006);c.fillRect(x,j*.3,.006,.3);x+=q;}}});
  paint(lawn,5,5,60,(c,w,h,r)=>{c.fillStyle="#4c5933";c.fillRect(0,0,w,h);for(let i=0;i<5000;i++){c.fillStyle=["#58683688","#3f4e2a88","#66754066","#48582d88"][Math.floor(r()*4)];c.fillRect(r()*w,r()*h,.03+r()*.07,.03+r()*.07);}});
  // Forecourt: small grey setts crossed by paler ones in a large plaid (September 2019).
  paint(floor,6.6,6.6,150,(c,w,h,r)=>{const n=60,s=w/n,edge=(i,j,a,b,c,d,t)=>i>=a&&i<c&&j>=b&&j<d&&(i<a+t||i>=c-t||j<b+t||j>=d-t),pale=(i,j)=>i<3||j<3||edge(i,j,10,10,41,41,2)||edge(i,j,41,41,55,55,2)||edge(i,j,10,43,24,55,2)||edge(i,j,43,10,55,24,2);
    for(let i=0;i<n;i++)for(let j=0;j<n;j++){c.fillStyle=shade(pale(i,j)?"#948b80":"#645d57",.86+r()*.26);c.fillRect(i*s,j*s,s,s);c.fillStyle="#3d3936";c.fillRect(i*s,j*s,s,.009);c.fillRect(i*s,j*s,.009,s);}});
  // White ceiling of the forecourt: bays of 4 by 3.8 m, each divided in sixteen, with doubled ribs between.
  paint(coffer,4,3.8,128,(c,w,h,r)=>{for(let i=0;i<4;i++)for(let j=0;j<4;j++){c.fillStyle=shade("#c9c2b6",.97+r()*.05);c.fillRect(i,j*.95,1,.95);}c.fillStyle="#8d867c";for(let i=0;i<4;i++){c.fillRect(i,0,.008,h);c.fillRect(0,i*.95,w,.008);}
    for(const x of [0,.34]){c.fillStyle="#6f6960";c.fillRect(x,0,.022,h);c.fillRect(0,x,w,.022);c.fillStyle="#ddd7cb";c.fillRect(x+.022,0,.03,h);c.fillRect(0,x+.022,w,.03);}});
  paint(soffit,3,1.2,120,(c,w,h)=>{c.fillStyle="#b9babb";c.fillRect(0,0,w,h);for(let j=0;j<6;j++){c.fillStyle="#3a3b3c";c.fillRect(0,j*.2,w,.022);c.fillStyle="#cfd0d0";c.fillRect(0,j*.2+.022,w,.012);}c.fillStyle="#7d7e7f";c.fillRect(0,0,.006,h);});
  const across=std("soffit_across","#ffffff",.6);across.map=soffit.map.clone();across.map.rotation=Math.PI/2;across.map.repeat.set(1/1.2,1/3);
  paint(cream,3.6,2.4,110,(c,w,h,r)=>{for(let j=0;j<4;j++){const x=j%2?1.8:0;for(const k of [x-1.8,x,x+1.8]){c.fillStyle=shade("#95857d",.97+r()*.05);c.fillRect(k,j*.6,1.8,.6);c.fillStyle="#564b44";c.fillRect(k,j*.6,1.8,.01);c.fillRect(k,j*.6,.006,.6);}}});
  {const t=hk.canvas(256,384,(c,w,h)=>{const r=hk.rng("st-regis-water");for(let j=0;j<6;j++)for(let i=0;i<4;i++){c.fillStyle=shade("#4c5247",.85+r()*.3);c.fillRect(i*64,j*64,64,64);c.fillStyle="#2c302a";c.fillRect(i*64,j*64,64,1);c.fillRect(i*64,j*64,1,64);}for(let i=0;i<420;i++){c.fillStyle=r()<.55?"#c3c9b10e":"#0000000f";c.beginPath();c.ellipse(r()*w,r()*h,6+r()*22,5+r()*16,r()*3,0,7);c.fill();}});
   const e=hk.canvas(64,256,(c,w,h)=>{const g=c.createLinearGradient(0,h,0,0);g.addColorStop(0,"#fbfbe6");g.addColorStop(.07,"#c9cdb0");g.addColorStop(.2,"#6d745c");g.addColorStop(.45,"#31372c");g.addColorStop(1,"#20251d");c.fillStyle=g;c.fillRect(0,0,w,h);});
   green.map=t;green.emissiveMap=e;green.emissive=new T.Color("#ffffff");lights.push([green,.55,.9]);}

  paint(pool,2.4,2.4,110,(c,w,h,r)=>{for(let i=0;i<24;i++)for(let j=0;j<24;j++){c.fillStyle=shade("#2b8483",.86+r()*.3);c.fillRect(i*.1,j*.1,.1,.1);c.fillStyle="#1c6f70";c.fillRect(i*.1,j*.1,.1,.005);c.fillRect(i*.1,j*.1,.005,.1);}});
  // Under the podium it is always evening: the lamps, not the sky, light these. By the photographs taken there in September 2019.
  const lit=(m,day,night=day,tone="#ffe9da")=>{m.emissive=new T.Color(tone);m.emissiveMap=m.map;m.emissiveIntensity=day;lights.push([m,day,night]);};
  const timber=std("timber","#ffffff",.6),grey=std("grey_stone","#ffffff",.8),{taupe,plain}=M0;
  paint(timber,2.4,2.4,110,(c,w,h,r)=>{for(let i=0;i<12;i++){c.fillStyle=shade("#604a39",.82+r()*.3);c.fillRect(i*.2,0,.2,h);for(let k=0;k<14;k++){c.fillStyle="#3a211418";c.fillRect(i*.2+r()*.2,0,.004+r()*.008,h);}c.fillStyle="#2c1a10";c.fillRect(i*.2,0,.007,h);}});
  // Mottled stone slabs of the door case and the piers, the grey-green stone beside the water.
  const mottle=(m,hex,w,h,a,b)=>paint(m,w,h,110,(c,W,H,r)=>{for(let x=0;x<W-.01;x+=a)for(let y=0;y<H-.01;y+=b){c.fillStyle=shade(hex,.95+r()*.09);c.fillRect(x,y,a,b);}
    for(let i=0;i<260;i++){c.fillStyle=r()<.5?"#ffffff07":"#00000009";c.beginPath();c.ellipse(r()*W,r()*H,.05+r()*.2,.04+r()*.14,r()*3,0,7);c.fill();}c.fillStyle="#3b3531";for(let x=0;x<W-.01;x+=a)c.fillRect(x,0,.006,H);for(let y=0;y<H-.01;y+=b)c.fillRect(0,y,W,.006);});
  mottle(taupe,"#6b5f55",3.6,2.4,1.2,2.4);mottle(grey,"#5b6058",1.8,2.4,.9,1.2);mottle(plain,"#463c36",2.4,2.4,2.4,2.4);
  lit(taupe,.2);lit(grey,.24);lit(plain,.1);lit(timber,.34,.45);lit(coffer,.3,.36);lit(cream,.24,.3);lit(floor,.42,.42,"#ffd9bd");lit(ashlar,.2,.36);lit(soffit,.3,.4);lit(across,.3,.4);

  // ---- clipped hedges -----------------------------------------------------------------------------
  const plants=new T.Group(),G=window.HK_PROPS.garden({group:plants,seed:"st-regis"}),spray=hk.rng("st-regis-hedge"),boxes=[];
  const leafy=(x0,x1,y0,y1,z0,z1,size=.3)=>{const a=(x1-x0)*(z1-z0),b=(x1-x0)*(y1-y0),c=(z1-z0)*(y1-y0),all=a+2*b+2*c;boxes.push([x0+.1,x1-.1,y0,y1-.1,z0+.1,z1-.1]);
    for(let i=0;i<all*24;i++){let r=spray()*all;const u=spray(),t=spray(),x=x0+(x1-x0)*u,z=z0+(z1-z0)*t,y=y0+(y1-y0)*t;const [p,n]=r<a?[V(x,y1-.02,z),V(0,1,0)]:(r-=a)<b?[V(x,y,z0),V(0,.25,-1)]:(r-=b)<b?[V(x,y,z1),V(0,.25,1)]:(r-=b)<c?[V(x0,y,z0+(z1-z0)*u),V(-1,.25,0)]:[V(x1,y,z0+(z1-z0)*u),V(1,.25,0)];
      G.clip(p,n.normalize(),size,.62+.3*spray(),spray,.35*spray());}};
  const ball=(x,y,z,R)=>{for(let i=0;i<150;i++){const h=1-2*(i+.5)/150,a=i*2.39996,q=Math.sqrt(1-h*h),n=V(Math.cos(a)*q,h,Math.sin(a)*q);G.clip(V(x,y,z).addScaledVector(n,R*(.86+.12*spray())),n,.3,.6+.25*n.y+.15*spray(),spray,.3);}};
  // Long loose grass along the edge of the podium, not a clipped hedge (photographs of 2019 and 2021).
  const hedges=(group,list)=>{const pos=[],nor=[],col=[],c=new T.Color();
    for(const [x0,x1,z0,z1,h] of list){boxes.push([x0+.12,x1-.12,12.3,12.3+h*.62,z0+.12,z1-.12]);
      for(let i=0,n=(x1-x0)*(z1-z0)*95;i<n;i++){const x=x0+(x1-x0)*spray(),z=z0+(z1-z0)*spray(),l=h*(.45+.9*spray()*spray()+.15*spray()),a=spray()*6.283,w=.014+.012*spray(),dx=Math.cos(a),dz=Math.sin(a),lean=l*(.15+.45*spray());
        pos.push(x-dz*w,12.3,z+dx*w,x+dz*w,12.3,z-dx*w,x+dx*lean,12.3+l,z+dz*lean);for(let k=0;k<3;k++)nor.push(dx*.35,.94,dz*.35);
        c.set(["#4d5b2e","#586637","#6a7042","#465428"][Math.floor(spray()*4)]);for(const k of [.45,.45,1.1])col.push(c.r*k,c.g*k,c.b*k);}}
    const g=new T.BufferGeometry();for(const [n,v] of [["position",pos],["normal",nor],["color",col]])g.setAttribute(n,new T.Float32BufferAttribute(v,3));
    const m=new T.Mesh(g,std("grass","#ffffff",.9,0,{vertexColors:true,side:T.DoubleSide}));m.name="st-regis_grass";m.receiveShadow=true;plants.add(m);group.add(plants);};

  function build({S,group,clad,dice,M,podium,garden,roof}){
    const front=group("entrance"),{shell,frame,metal,dark,white,brass,lamp,hedge,rail:pane,beige,ashlar,taupe,plain}=M;
    M.soffit=soffit;const glow=std("lit_room","#d9b98a",.6,0,{emissive:"#ffc98a",emissiveIntensity:.5}),bronze=std("bronze","#c8b594",.3,.8,{emissive:"#a09078",emissiveIntensity:.6}),plaque=std("crest_plate","#45474b",.45,.5,{emissive:"#2c3036",emissiveIntensity:.6}),iron=std("iron","#2b2521",.4,.5),tube=std("lantern","#fff3df",.4,0,{emissive:"#ffe3b6",emissiveIntensity:1.5}),pale=std("pale","#ffffff",.8),crestStone=std("crest_stone","#857468",.85,0,{emissive:"#665b50",emissiveIntensity:.28}),soil=std("soil","#3a2f26",1),fin=std("fin","#6f5848",.7);
    // Clouded grey stone of the wall base, piers, door case and basin: slabs 0.95 m wide, a light edge on top (September 2019).
    paint(pale,3.8,2.1,150,(c,w,h,r)=>{for(let i=0;i<4;i++){c.fillStyle=shade("#92827c",.96+r()*.08);c.fillRect(i*.95,0,.95,h);}
      for(let i=0;i<2600;i++){const q=.01+r()*r()*.08;c.fillStyle=r()<.5?"#d8d0c812":"#2a252413";c.beginPath();c.ellipse(r()*w,r()*h,q,q*(.5+r()*.5),r()*3,0,7);c.fill();}
      c.fillStyle="#3a3430";for(let i=0;i<4;i++)c.fillRect(i*.95,0,.007,h);c.fillRect(0,h-.007,w,.007);c.fillStyle="#aaa097";c.fillRect(0,0,w,.014);},[0,.5]);lit(pale,.24,.32);
    lights.push([glow,.5,1],[tube,1.5,2.6]);clad.metal(bronze,{sky:"#ece0c8",town:"#85765c",panel:[3,3],matte:.3});
    const box=(m,x0,x1,y0,y1,z0,z1,not)=>S.box(m,x0,x1,y0,y1,z0,z1,not);

    // ---- forecourt. Along the north wall, from the photograph of 16 September 2019: door, plaque, water wall, lantern, way out.
    const n=4.3,H=7,discs=[];
    S.down(coffer,-11.2,12.8,4.32,30.19,H-.05);
    const wall=(p,q,y0,y1,m=cream)=>S.wall(m,p,q,y0,y1),face=.06;
    const slab=(x0,x1,z0,z1,not)=>{box(cream,x0,x1,1.05,H-.05,z0,z1,not+"b");const k=.05;box(pale,x0-(not.includes("e")?k:0),x1+(not.includes("w")?k:0),.1,1.05,z0-(not.includes("s")?k:0),z1+(not.includes("n")?k:0),not+"b");};
    // Cream courses on the walls, in front of the plain ones, and grey strips between them.
    wall([-2.8,n+face],[.05,n+face],1.05,H-.05);wall([6.2,n+face],[9.2,n+face],1.05,H-.05);wall([9.2,n+face],[12.74,n+face],2.75,H-.05);
    for(const [a,b] of [[-2.8,.05],[6.2,9.2]])box(pale,a,b,.1,1.05,n,n+.12,"nb");
    for(const x of [-.05,6.15,9.1])box(pale,x-.12,x+.22,.1,H-.05,n,n+.2,"nb");
    for(const [x,d] of [[12.74,-1],[-11.14,1]])for(const [a,b] of x>0?[[7.4,15],[19.9,22.9],[24.9,28.4]]:[[7.6,13],[15,20.5],[22.5,28.4]])d<0?slab(x,12.8,a,b,"e"):slab(-11.2,x,a,b,"w");
    for(const [a,b] of [[22.9,24.9]])box(pale,12.62,12.8,.1,H-.05,a,b,"eb");for(const [a,b] of [[13,15],[20.5,22.5]])box(pale,-11.2,-11.02,.1,H-.05,a,b,"wb");
    slab(-7,-3.2,30.13,30.2,"s");slab(-10.9,-8.2,30.13,30.2,"s");
    // Door: a stone frame with two lit windows and bronze leaves standing open.
    for(const [a,b] of [[-11.1,-10.3],[-8.72,-8.2],[-5.35,-4.72],[-3.1,-2.75]])box(pale,a,b,.1,4.75,n,n+.5,"nb");box(pale,-11.1,-2.75,4.75,5.25,n,n+.62,"n");box(pale,-11.1,-8.3,5.25,H-.05,n,n+.18,"nb");box(pale,-5.3,-2.75,5.25,H-.05,n,n+.18,"nb");
    S.wall(iron,[-8.3,n+.03],[-5.3,n+.03],5.25,H-.05);for(let x=-8.28;x<-5.33;x+=.085)box(taupe,x,x+.035,5.25,H-.05,n+.03,n+.11,"nb");
    for(const [a,b] of [[-10.3,-8.72],[-4.72,-3.1]]){for(const x of [a+.02,a+.3,b-.36,b-.08])box(iron,x,x+.06,.1,4.75,n+.1,n+.2,"nb");for(const y of [.12,.55,3.95,4.3])box(iron,a,b,y,y+.05,n+.1,n+.19,"n");}
    S.wall(iron,[-8.2,n+.1],[-5.35,n+.1],3.75,4.75);
    // The hall behind the door: marble floor, timber and a lit end wall, two metres deep only.
    S.up(pale,-10.3,-3.1,.9,n,.125);S.down(cream,-10.3,-3.1,.9,n,4.75);S.wall(timber,[-10.3,.9],[-9.6,.9],.1,4.5);S.wall(cream,[-9.6,.9],[-3.8,.9],.1,4.5);S.wall(timber,[-3.8,.9],[-3.1,.9],.1,4.5);S.wall(glow,[-10.3,.9],[-3.1,.9],4.5,4.75);S.wall(timber,[-10.3,n],[-10.3,.9],.1,4.75);S.wall(timber,[-3.1,.9],[-3.1,n],.1,4.75);
    for(const [a,b] of [[-8.72,-8.3],[-5.3,-4.72]])box(timber,a,b,.1,4.75,n-.5,n-.02,"s");
    for(const x of [-7.7,-6.3])box(timber,x,x+.4,.1,3.75,1,1.2,"nb");
    for(const [x,t] of [[-8.18,-1.2],[-5.38,1.2]]){const leaf=new T.Mesh(new T.BoxGeometry(1.35,3.6,.07),iron),pull=new T.Mesh(new T.BoxGeometry(.05,1.5,.14),bronze),g=new T.Group();leaf.position.set(x<-7?.68:-.68,1.9,0);pull.position.set(x<-7?1.2:-1.2,1.5,0);g.add(leaf,pull);g.position.set(x,0,n+.3);g.rotation.y=t;front.add(g);}
    // Water wall, leaning back in its niche, lit from below.
    {const a=.95,b=5.35,g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute([a,.62,n+.75,b,.62,n+.75,b,H-.05,n+.2,a,H-.05,n+.2],3));g.setAttribute("uv",new T.Float32BufferAttribute([0,0,1,0,1,1,0,1],2));g.setIndex([0,1,2,0,2,3]);g.computeVertexNormals();const m=new T.Mesh(g,green);m.name="st-regis_water_wall";front.add(m);
      S.wall(grey,[.17,n+.1],[6.03,n+.1],.6,H-.05);for(const [p,q] of [[.72,.9],[5.4,5.58]])S.wall(dark,[p,n+.12],[q,n+.12],.62,H-.05);box(pale,.1,6.2,.1,.62,n,n+1.15,"nb");box(pale,-5.5,.1,.1,.42,n+.62,n+1.15,"b");}
    box(soil,-5.42,0,.42,.46,n+.66,n+1.11,"b");for(let i=0;i<1700;i++)G.clip(V(-5.4+5.36*spray(),.47+.17*spray()*spray(),n+.67+.43*spray()),V(spray()-.5,1,spray()-.3).normalize(),.095,.5+.4*spray(),spray,.5);
    for(const x of [-10.15,-4.4]){box(pale,x-.5,x+.5,.1,.85,n+1.15,n+2.1,"b");ball(x,1.25,n+1.62,.55);}
    for(const [x,z] of [[12.1,23.9],[12.1,12],[-10.5,14],[-10.5,21.5]]){box(taupe,x-.38,x+.38,.1,1.5,z-.38,z+.38,"b");ball(x,1.8,z,.48);}
    // Concierge desk beside the western way out.
    box(pale,-10.9,-9.9,.1,1.15,7.9,9.9,"b");box(iron,-10.95,-9.85,1.15,1.2,7.85,9.95);S.wall(glow,[-9.88,9.7],[-9.88,8.1],.2,.28);
    // Lanterns: two glass tubes in a bronze frame on a long rod.
    const rod=new T.CylinderGeometry(.018,.018,1,6),pipe=new T.CylinderGeometry(.062,.062,.78,12),cap=new T.CylinderGeometry(.085,.085,.05,12),hung=[[],[],[]];
    const put=(k,x,y,z,s=1)=>hung[k].push(new T.Matrix4().makeScale(1,s,1).setPosition(x,y,z));
    const lantern=(x,z,dx,dz,y=2)=>{for(const o of [-.1,.1]){const a=x+(dz?o:0)+dx*.16,b=z+(dx?o:0)+dz*.16;put(1,a,y+.42,b);put(1,a,y+1.28,b);for(const h of [0,.85,1.7])put(2,a,y+h,b);put(0,a,y+2.1,b,.9);}
      const a=x+dx*.16,b=z+dz*.16;put(0,a,y+2.75,b,.8);box(iron,a-(dz?.14:.02),a+(dz?.14:.02),y+2.5,y+2.54,b-(dx?.14:.02),b+(dx?.14:.02));for(const h of [.84,2.7])box(iron,Math.min(x,a)-.02,Math.max(x,a)+.02,y+h,y+h+.03,Math.min(z,b)-.02,Math.max(z,b)+.02);};
    lantern(7.75,n+face,0,1);for(const z of [21.4,26.6,11.2])lantern(12.74,z,-1,0);for(const z of [11.5,17.7,25.4])lantern(-11.14,z,1,0);
    hung.forEach((l,k)=>{const m=new T.InstancedMesh([rod,pipe,cap][k],[iron,tube,iron][k],l.length);l.forEach((q,i)=>m.setMatrixAt(i,q));m.name="st-regis_lanterns";front.add(m);});
    // Light on the stone behind each lantern and on the ceiling over the water.
    {const t=hk.canvas(128,256,(c,w,h)=>{const g=c.createRadialGradient(w/2,h*.55,2,w/2,h*.55,w/2);g.addColorStop(0,"#ffeedd");g.addColorStop(.45,"#5f544a");g.addColorStop(1,"#000000");c.fillStyle="#000";c.fillRect(0,0,w,h);c.save();c.translate(0,-h*.35);c.scale(1,1.7);c.fillStyle=g;c.fillRect(0,0,w,h);c.restore();});
      const pool=new T.MeshBasicMaterial({map:t,transparent:true,opacity:.62,blending:T.AdditiveBlending,depthWrite:false,toneMapped:true});pool.name="st-regis_light";pool.userData.mergeable=false;
      const put=(w,h,x,y,z,ry,rx=0)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),pool);m.position.set(x,y,z);m.rotation.set(rx,ry,0);m.renderOrder=3;front.add(m);};
      put(3.2,6,7.75,3.4,n+face+.02,0);for(const z of [21.4,26.6,11.2])put(3.2,6,12.72,3.4,z,-Math.PI/2);for(const z of [11.5,17.7,25.4])put(3.2,6,-11.12,3.4,z,Math.PI/2);put(9,8,3.15,H-.07,n+2.6,0,Math.PI/2);}
    // Spotlights of the ceiling in fours, and two rows along the arcade.
    for(let x=-9;x<12;x+=4)for(let z=6.1;z<30;z+=3.8)for(const [a,b] of [[-.28,-.22],[.28,-.22],[-.28,.22],[.28,.22]])discs.push([x+a,H-.06,z+b,.075]);
    for(let x=-16;x<12.5;x+=2.9)for(const z of [31.7,33.9])discs.push([x,5.33,z,.07]);
    for(let z=-46;z<27;z+=3.4)discs.push([-15.2,4.53,z,.06]);
    for(let x=15;x<33;x+=3)discs.push([x,4.23,33.5,.06]);
    {const disc=new T.CircleGeometry(1,14).rotateX(Math.PI/2),m=new T.InstancedMesh(disc,lamp,discs.length),q=new T.Matrix4();discs.forEach(([x,y,z,r],i)=>m.setMatrixAt(i,q.makeScale(r,1,r).setPosition(x,y-.01,z)));m.name="st-regis_spotlights";front.add(m);}

    // ---- arcade ceilings: white strips over the south walk, the east and west sides ---------------
    S.down(across,-13.1,12.7,30.45,35,5.345);for(const [x0,x1,z0,z1,y] of [[-17.3,-13.1,30.45,35,5.4],[-17.3,-13,-52.5,27.8,4.6],[12.9,33.6,30.45,36.2,4.3],[-10,13.6,-52.5,-48.1,3.6],[10.9,13.6,-48,-25.6,3.6],[10.9,13.6,-25.4,-1.8,4.1]])S.down(soffit,x0,x1,z0,z1,y-.055);
    // Doors: bronze frames in the recesses of the west, north and east walls. What is behind them is not known.
    for(const [a,b,c,d,y] of [[-11.95,-12.4,-11.95,-9.7,2.8],[8,-9.8,8,-11.7,2.7]])S.into(front);
    const leaf=(along,at,a,b,y1,out)=>{const k=Math.max(1,Math.round((b-a)/1)),w=(b-a)/k;for(let i=0;i<=k;i++){const u=a+i*w;along==="z"?box(bronze,Math.min(at,at+out),Math.max(at,at+out),.1,y1,u-.04,u+.04):box(bronze,u-.04,u+.04,.1,y1,Math.min(at,at+out),Math.max(at,at+out));}
      for(const y of [.1,y1-.1,1.05])along==="z"?box(bronze,Math.min(at,at+out*.8),Math.max(at,at+out*.8),y,y+.08,a,b):box(bronze,a,b,y,y+.08,Math.min(at,at+out*.8),Math.max(at,at+out*.8));};
    leaf("z",-12,-12.4,-9.7,2.8,-.1);leaf("z",8,-11.7,-9.8,2.7,.1);leaf("x",-47.4,-5,-2.3,2.8,-.1);

    // ---- the gap, the deck: glass screen and its rails ---------------------------------------------
    const screen=(x0,z0,x1,z1)=>{const l=Math.hypot(x1-x0,z1-z0),k=Math.round(l/1.2),ux=(x1-x0)/l,uz=(z1-z0)/l;S.wall(pane,[x0,z0],[x1,z1],7.2,9.85);
      for(let i=0;i<=k;i++){const x=x0+ux*l*i/k,z=z0+uz*l*i/k;box(metal,x-.035,x+.035,7.2,9.9,z-.035,z+.035,"tb");}
      for(const y of [8.05,8.2])box(metal,Math.min(x0,x1)-.02+uz*-.07,Math.max(x0,x1)+.02+uz*-.07,y,y+.04,Math.min(z0,z1)-.02+ux*.07,Math.max(z0,z1)+.02+ux*.07);};
    screen(13.5,-52.45,-4.8,-52.45);screen(13.55,-16.8,13.55,-36.2);
    // Brown boards in front of that glass, one every 1.2 m and turned to the light (photograph of 5 October 2019, official east elevation).
    for(let z=-17.406;z>-36;z-=1.2125){const c=.27,t=.035,x=13.655,a=[x-t,z-c],b=[x+t,z+c],e=.03;S.wall(fin,b,a,7.05,9.85);S.wall(fin,[a[0]-e,a[1]+e],[b[0]-e,b[1]+e],7.05,9.85);S.wall(fin,[b[0]-e,b[1]+e],b,7.05,9.85);S.wall(fin,a,[a[0]-e,a[1]+e],7.05,9.85);}
    const R=window.HK_PROPS.railing({hk}),glass={height:1.3,infill:"glass",posts:1.2,fixings:"plates",gap:.08,pane:1.2,colour:"#8f9496",topShape:"round",finish:"steel"};
    for(const path of [[[-17.28,7,-52.45],[-17.28,7,36.2]],[[-12.2,7,36.22],[33.55,7,36.22]],[[-17.28,7,-52.45],[-10.5,7,-52.45]],[[13.55,7,-52.3],[13.55,7,-36.3]],[[13.55,7,-16.7],[13.55,7,-1.65],[33.55,7,-1.65]],[[11,7,-34.4],[11,7,-47.6]],[[9.2,7,-34.3],[11,7,-34.3]],[[11,7,-4.2],[11,7,-17.4]],[[9.2,7,-17.5],[11,7,-17.5]]])R({path,...glass});
    R({path:[[17.95,12.3,30.45],[25.75,12.3,30.45],[25.75,12.3,4.4],[17.95,12.3,4.4]],...glass,height:1.05,pane:1.5,posts:1.5});
    R.finish(podium);
    for(const [z,t] of [[-30.6,1],[-21.2,-1]]){const e=window.HK_PROPS.escalator({hk,rise:6.88,angle:30,step:1,skirt:"#a9aaa8",panel:"#a9aaa8"});e.position.set(10.03,.12,z);e.rotation.y=t*Math.PI/2;podium.add(e);}

    // ---- signs: letters from the photographs of 16 September 2019 -----------------------------------
    const sans="Arial,sans-serif",L=window.HK_PROPS.lettering({hk}),serif="Georgia,'Times New Roman',serif",cut={depth:.035,off:.03,colour:"#dcc4a4",side:"#7a5d31",finish:"paint",weight:400};
    // The crest and its letters, traced from the photograph of 16 September 2019; numbers are pixels of that picture, .00139 m each.
    const k=.00139,axis=y=>826+(y-122)*.0205,pt=([x,y],s)=>V((x-axis(y))*k*s,(320-y)*k*s,0);
    const path=(runs,s,from=q=>q)=>{const out=[];for(const run of runs){const l=run.map(q=>pt(from(q),s)),c=l.length>2?new T.CatmullRomCurve3(l,false,"centripetal").getPoints(l.length*(s<.6?1:3)):l;out.push(...c.slice(out.length?1:0));}return new T.Shape(out.map(v=>new T.Vector2(v.x,v.y)));};
    const mono=([x,y])=>[705+x/6,182+y/6],letters=[
      [[[335,60],[370,105],[450,128],[600,125]],[[600,125],[920,118]],[[920,118],[1040,155],[1130,250],[1168,380],[1155,480],[1110,580],[1050,640],[985,672]],[[985,672],[1050,760],[1110,880],[1160,990],[1210,1070],[1265,1135]],[[1265,1135],[1310,1146],[1350,1142]],[[1350,1142],[1300,1122],[1280,1092],[1300,1040],[1360,1008],[1410,1030],[1445,1090],[1435,1160],[1390,1220],[1310,1248],[1230,1230],[1160,1180],[1100,1110],[1050,1030],[1000,900],[950,810],[890,740],[830,700],[770,690]],
        [[770,690],[565,690]],[[565,690],[560,945]],[[560,945],[470,940]],[[470,940],[475,700],[465,370]],[[465,370],[555,375]],[[555,375],[565,590]],[[565,590],[900,578]],[[900,578],[990,550],[1050,490],[1078,400],[1060,310],[1000,240],[920,212]],[[920,212],[600,222]],[[600,222],[450,222],[390,195],[350,145],[335,62]]],
      [[[785,285],[740,300],[680,318],[650,300],[590,260],[500,245],[420,255],[340,300],[285,370],[268,450],[290,530],[350,600],[432,638]],[[432,638],[432,545]],[[432,545],[390,510],[368,450],[385,390],[440,345],[510,338],[570,355],[620,385],[662,418]],[[662,418],[784,287]]],
      [[[625,718],[742,710]],[[742,710],[770,770],[775,860],[745,950],[690,1020],[610,1065],[520,1068],[430,1045],[350,1000]],[[350,1000],[345,1045]],[[345,1045],[265,1025]],[[265,1025],[265,820]],[[265,820],[305,820]],[[305,820],[340,880],[400,935],[480,965],[560,970],[630,935],[675,870],[675,790],[626,720]]],
      [[[430,1080],[520,1105]],[[520,1105],[400,1260]],[[400,1260],[350,1210],[290,1150],[220,1118],[150,1135],[125,1180],[150,1230],[200,1240],[240,1215],[250,1175]],[[250,1175],[300,1200]],[[300,1200],[275,1250],[210,1288],[140,1280],[85,1240],[65,1175],[80,1110],[130,1055],[210,1038],[290,1050],[350,1090],[400,1135]],[[400,1135],[429,1082]]],
      [[[885,335],[890,435]],[[890,435],[952,432]],[[952,432],[950,487]],[[950,487],[892,487]],[[892,487],[890,558]],[[890,558],[800,558]],[[800,558],[800,487]],[[800,487],[728,490]]],
      [[[805,730],[840,738],[890,770]],[[890,770],[900,850],[910,1045]],[[910,1045],[970,985]],[[970,985],[1005,1020]],[[1005,1020],[820,1208]]],
      [[[1183,690],[1255,752]],[[1255,752],[1195,828]],[[1195,828],[1115,768]]]];
    const crest=(x,y,z,turn,s,metal_=bronze,depth=1)=>{const g=new T.Group(),add=(shape,m,z0,d,bevel=0)=>{const q=new T.Mesh(new T.ExtrudeGeometry(shape,{depth:d,bevelEnabled:bevel>0,bevelSize:bevel*.7,bevelThickness:bevel,bevelOffset:-bevel*.7,bevelSegments:1}),m);q.position.z=z0;q.castShadow=true;g.add(q);};
      // Half of the plate; it runs under the middle of the scrolls, so that no wall shows between the two.
      const half=[[[826,152],[812,140],[790,148],[765,156],[740,152],[731,172],[714,192],[700,206]],[[700,206],[698,232],[696,262],[684,292],[664,314]],[[664,314],[648,345],[647,384],[661,425],[690,453],[720,463],[742,458]],[[742,458],[770,452],[800,458],[834,478]]],flip=([a,b])=>[2*axis(b)-a,b];
      add(path([...half,...[...half].reverse().map(r=>[...r].reverse().map(flip))],s),depth===1?plaque:iron,.012*depth,.014*depth);
      for(const c of [[[814,132],[800,122],[775,134],[752,142],[739,135]],[[724,151],[732,161],[730,180],[715,195],[696,195]],[[681,214],[695,222],[697,260],[685,295],[662,304]],[[664,327],[650,340],[646,380],[660,425],[690,455],[720,465],[737,455]],[[754,482],[750,467],[770,457],[800,462],[822,482],[821,505]]])for(const f of [0,1]){const l=c.map(q=>pt(f?flip(q):q,s));
        const m=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(l),s<.6?8:16,.0078*s,s<.6?4:7),metal_);m.position.z=.034*depth;g.add(m);for(const q of [l[0],l[l.length-1]]){const e=new T.Mesh(new T.CylinderGeometry(.0125*s,.0125*s,.02*depth,s<.6?8:14).rotateX(Math.PI/2),metal_);e.position.copy(q).setZ(.034*depth);g.add(e);}}
      for(const l of letters)add(path(l,s,mono),metal_,.036*depth,.012*depth,depth===1?.0022:0);
      g.position.set(x,y,z);g.rotation.y=turn;front.add(g);};
    const sign=(x,z,y,turn,s)=>{const c=Math.cos(turn),word=(text,u,v,height,width,more)=>L({text,font:serif,at:[x+u*s*c,y+v*s,z],turn,height:height*s,width:width*s,...cut,...more});
      word("S",-.75,0,.19,.195);word("T",-.506,.022,.138,.205);word("REGIS",.274,0,.181,1.176,{spacing:.08});word("HONG KONG",0,-.287,.1,.98,{font:sans,depth:.025,weight:400,spacing:.14});
      const dot=new T.Mesh(new T.BoxGeometry(.044*s,.044*s,.03),bronze),g=new T.Group();dot.rotation.z=Math.PI/4;dot.position.set(-.506*s,-.1*s,.05);g.add(dot);g.position.set(x,y,z);g.rotation.y=turn;front.add(g);crest(x,y+.55*s,z,turn,s);};
    mottle(crestStone,"#7d7268",3.6,4.8,3.6,4.8);
    // The slab behind them: one pale stone, its joints to the left and right of the crest.
    box(iron,-2.25,-1.39,1.61,2.93,30.4,30.404,"n");box(crestStone,-2.244,-1.396,1.616,2.924,30.4,30.406,"n");
    sign(-1.8,30.4,2.05,0,1);sign(-12,-48.05,1.9,Math.PI,.8);
    L({text:"1 HARBOUR DRIVE",font:serif,at:[-10.5,1.9,30.4],height:.16,width:2.05,...cut,finish:"steel",colour:"#8f8a80",side:"#4a4641"});
    // The lit black plaque beside the door.
    box(iron,-1.72,-.98,1.62,2.24,n+.1,n+.15);S.wall(glow,[-1.8,n+.085],[-.9,n+.085],1.54,2.32);
    const cut2=std("plaque_face","#fff3dc",.5,0,{emissive:"#fff0d0",emissiveIntensity:.9});crest(-1.35,2.04,n+.15,0,.42,cut2,.25);{const k=.31,o=new T.Mesh(new T.PlaneGeometry(.044*k,.044*k),cut2);for(const [text,u,v,height,width] of [["S",-.75,0,.19,.195],["T",-.506,.022,.138,.205],["REGIS",.274,0,.181,1.176]])L({text,font:serif,at:[-1.35+u*k,1.825+v*k,n+.16],height:height*k,width:width*k,depth:0,colour:"#fff3dc",light:"face",weight:700});o.rotation.z=Math.PI/4;o.position.set(-1.35-.506*k,1.825-.1*k,n+.161);front.add(o);}L({text:"HONG KONG",font:sans,at:[-1.35,1.725,n+.16],height:.036,width:.31,depth:0,colour:"#fff3dc",light:"face",weight:400});
    L.finish(front);

    // ---- garden on the podium: pergola, parasols, fire trough, wall with a planter ------------------
    // Slats on top of the raised edge, running along it (official roof).
    for(let z=-47.6;z<-46;z+=.2)box(metal,-1.95,8.1,14.4,14.43,z,z+.14,"b");for(let x=6.45;x<8.05;x+=.2)box(metal,x,x+.14,14.4,14.43,-45.9,-37.15,"b");
    for(const x of [-11,-7.1,-3.2])box(metal,x-.07,x+.07,12.3,17.1,-38.8,-38.66,"b");box(metal,-11.1,-3.1,17.1,17.28,-38.85,-38.65);box(metal,-11.1,-3.1,17.1,17.28,-37.5,-37.35);for(let x=-11.05;x<-3.1;x+=.3)box(metal,x,x+.07,17.1,17.24,-38.65,-37.5,"ns");
    box(stone,-8.6,-2.8,12.3,12.75,-44.35,-43.65,"b");box(dark,-8.4,-3,12.75,12.8,-44.2,-43.8,"b");
    const parasol=(x,z,sides,r)=>{const top=new T.Mesh(new T.ConeGeometry(r,.55,sides,1,true),white),pole=new T.Mesh(new T.CylinderGeometry(.03,.03,2.6,8),metal);white.side=T.DoubleSide;top.rotation.y=sides===4?Math.PI/4:0;top.position.set(x,14.95,z);pole.position.set(x,13.6,z);top.castShadow=true;garden.add(top,pole);
      box(timber,x-.35,x+.35,13,13.05,z-.35,z+.35);box(iron,x-.03,x+.03,12.3,13,z-.03,z+.03);for(const [a,b] of [[-.75,0],[.75,0],[0,-.75],[0,.75]]){box(white,x+a-.24,x+a+.24,12.65,12.78,z+b-.24,z+b+.24);box(iron,x+a-.2,x+a+.2,12.3,12.65,z+b-.2,z+b+.2,"b");if(a)box(white,x+a*1.3-.03,x+a*1.3+.03,12.78,13.15,z-.24,z+.24);else box(white,x-.24,x+.24,12.78,13.15,z+b*1.3-.03,z+b*1.3+.03);}};
    for(const [x,z,s,r] of [[-11.2,-46.2,8,1.6],[-10.9,-42.4,8,1.6],[-7.6,-41,8,1.6],[-6,-46.4,4,1.9],[1.2,-43.6,4,1.9],[4.8,-41.2,8,1.6]])parasol(x,z,s,r);
    for(const b of boxes)box(hedge,...b,"b");
    // Flags of January 2022: Hong Kong, China, and the plain yellow of the owner's, without its mark.
    const star=(c,x,y,r,t=0)=>{c.beginPath();for(let i=0;i<10;i++){const a=t-Math.PI/2+i*Math.PI/5,q=i%2?r*.382:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q);}c.fill();};
    [[22.2,(c,w,h)=>{c.fillStyle="#de2910";c.fillRect(0,0,w,h);c.fillStyle="#fff";for(let i=0;i<5;i++){c.save();c.translate(w/2,h/2);c.rotate(i*Math.PI*.4);c.beginPath();c.moveTo(0,-2);c.bezierCurveTo(-h*.2,-h*.1,-h*.14,-h*.3,h*.02,-h*.31);c.bezierCurveTo(h*.16,-h*.24,h*.02,-h*.12,0,-2);c.fill();c.restore();}},.8],
     [25.7,(c,w,h)=>{c.fillStyle="#de2910";c.fillRect(0,0,w,h);c.fillStyle="#ffde00";star(c,w/6,h/4,h*.15);for(const [x,y] of [[10,2],[12,4],[12,7],[10,9]])star(c,w*x/30,h*y/20,h*.05,Math.atan2(y-5,x-5)+Math.PI/2);},1],[29.2,(c,w,h)=>{c.fillStyle="#e2a51c";c.fillRect(0,0,w,h);},.8]].forEach(([x,draw,s],i)=>{
      const g=new T.PlaneGeometry(1.92*s,1.28*s,16,4),p=g.attributes.position;for(let j=0;j<p.count;j++){const u=p.getX(j)/(1.92*s)+.5;p.setZ(j,.16*Math.sin(u*7+i)*u);p.setY(j,p.getY(j)-.28*u*u);}g.computeVertexNormals();
      const m=new T.Mesh(g,std("flag_"+i,"#ffffff",.9,0,{side:T.DoubleSide,map:hk.canvas(192,128,draw)}));m.position.set(x+.08+.96*s,21.3,34.3);m.castShadow=true;podium.add(m);});
    S.into(front);G.plant("st-regis");garden.add(plants);

    for(const m of [stone,slate,M.render])aged(m,"stone",{runs:.3,foot:.12});aged(paving,"tile");aged(deck,"tile",{top:.3});
    for(const m of [beige,M.ceiling,M.back,M.inner])aged(m,"shade");
  }
  return {build,hedges,age:()=>aged.finish(root),night(on){for(const [m,day,dark] of lights)m.emissiveIntensity=on?dark:day;}};
};
