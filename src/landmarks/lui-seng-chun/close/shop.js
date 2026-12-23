// Lui Seng Chun, close range: the herbal-tea shop behind the ground-floor glass. One lit hall seen through every opening:
// timber screen with the two gilt boards at the corner door, white ceiling with sunk lamps, counter with two bronze
// urns, glass cabinets of porcelain, white wall with a carved board, lift. After December 2020 SS2_35, SS2_22, SS2_10
// and December 2022 Px3_08, Px3_12, Px3_13. Notices, papers and people are left out.
window.luiSengChunShop=(L,{glyphs,SONG})=>{
  const {kit,m,xz,turn,flat,wall,quad}=L,{T,hk,emit,box,tube,beam,base}=kit,B=base,G=.12,mesh=n=>window["luiSengChun"+n](T),LT=window.luiSengChunLettering;
  const span=(mt,u0,u1,v0,v1,y0,y1)=>{const w=wall([u0,v1],[u1,v1]);w.box(B,mt,0,u1-u0,y0,y1,v0-v1,0);};
  const R=[[.25,-3.2],[13.62,-3.2],[13.62,-5.85],[9.50,-9.08],[8.53,-5.5],[.25,-5.5]];

  // ---- Own light of the room: white lamps overhead, so ceilings and tops are bright and feet are darker.
  const lit=(key,hex,gain,extra="",rough=.7)=>{const x=new T.MeshStandardMaterial({color:hex,roughness:rough,side:T.DoubleSide});
    L.shade(x,"shop-"+key,`vec3 n=lsN;vec2 q=lsFace(hkPos,n);float k=${gain.toFixed(3)}*(.80+.20*smoothstep(.1,2.6,hkPos.y))*(.92+.12*n.y+.06*n.x)*(1.+.10*lsNight);vec3 own=diffuseColor.rgb*k*vec3(1.,.965,.90);${extra}outgoingLight=own;`);return x;};
  const GLOSS=(a,b)=>`{vec3 ray=hsRay(),r=reflect(ray,n);float s=smoothstep(.55,1.,r.y)*(.5+.5*smoothstep(.35,.7,hsValue(hkPos.xz*2.3+r.xz*2.)));own+=vec3(1.,.95,.86)*s*${a}+vec3(.5,.5,.48)*${b}*pow(1.-abs(dot(n,ray)),4.);}`;
  const white=lit("white",0xe8e5dc,.80,"own*=.97+.05*hsValue(q*1.3);"),cream=lit("cream",0xe2d8c2,.72),brown=lit("brown",0x57352a,.62,"own*=.80+.32*hsValue(vec2(q.x*70.,q.y*2.4))+.1*hsValue(q*4.);"+GLOSS(".05",".20"),.4),
    stone=lit("stone",0x37332f,.55,"own*=.75+.6*hsValue(q*60.);"+GLOSS(".16",".5"),.2),bronze=lit("bronze",0x6b4a34,.70,"own*=.85+.25*hsValue(vec2(q.x*60.,q.y));"+GLOSS(".22",".45"),.3),
    lift=lit("lift",0x6e5a44,.74,"own*=.84+.10*hsValue(vec2(q.x*260.,q.y*1.5))+.16*smoothstep(.2,1.,.5+.5*sin(q.x*7.+1.2*hsValue(q*vec2(.8,.5))));"+GLOSS(".20",".40"),.3),dim=lit("dim",0x33241d,.45),black=lit("black",0x2a211d,.6,GLOSS(".07",".25"),.4),grey=lit("grey",0xb7b8b8,.62),panel=lit("panel",0xf4e6c6,.92),rear=lit("rear",0xa88a68,.62,"own*=.7+.5*smoothstep(1.,2.6,hkPos.y)+.1*hsValue(q*3.);");
  const tiles=new T.MeshStandardMaterial({color:0x9c3f22,roughness:.4});
  L.shade(tiles,"shopfloor",`vec2 w=lsUV(hkPos);vec2 g=w/.20,r=fract(g)-.5;vec2 c=fract(g+.5)-.5;float fw=lsFine(w);
    vec3 a=vec3(.290,.072,.036)*(.75+.5*hsHash(floor(g)));float d=abs(c.x)+abs(c.y);
    a=mix(a,vec3(.50,.30,.11),(1.-smoothstep(.17,.18+fw*4.,d)));a*=1.-.35*(1.-smoothstep(.012,.02+fw*4.,.5-max(abs(r.x),abs(r.y))));
    // Polished: the rows of ceiling lamps and the bright walls lie in it.
    vec3 ray=hsRay();vec2 up=w+vec2(dot(ray.xz,vec2(${L.S.toFixed(4)},${L.C.toFixed(4)})),dot(ray.xz,vec2(${(-L.C).toFixed(4)},${L.S.toFixed(4)})))/max(-ray.y,.06)*2.6+.05*(vec2(hsValue(w*9.),hsValue(w*9.+5.))-.5);
    vec2 l=(fract(up/vec2(1.5,.9))-.5)*vec2(1.5,.9);float lamp=.16+.62*exp(-dot(l,l)*7.),fr=min(.42,.035+.5*pow(1.-max(-ray.y,0.),4.));
    outgoingLight=a*(.60+.08*lsNight)+(vec3(1.,.95,.86)*lamp*.7+vec3(.30,.27,.23))*fr;`);
  flat(B,tiles,R,G+.012);flat(B,white,R,4.5,false);
  for(let i=3;i<R.length;i++){const w=wall(R[(i+1)%R.length],R[i]);w.quad(B,white,0,w.w,G,4.5,0,"m");w.box(B,brown,0,w.w,G,.26,0,.02);}

  // ---- Sunk ceiling over the shop, its edge beam joined to the street wall, lamps let into the underside.
  const lampAt=(u,v,y)=>{const[x,z]=xz(u,v),r=turn(0,1);box(B,m.shop,x,y-.004,z,.20,.008,.20,r);box(B,grey,x,y-.002,z,.25,.006,.25,r);};
  span(white,.25,3.9,-5.5,-3.2,3.02,3.10);span(white,3.9,8.9,-3.55,-3.2,2.78,3.10);span(white,3.9,8.9,-5.5,-5.05,2.78,3.10);span(white,3.9,4.25,-5.05,-3.55,2.78,3.10);span(white,4.25,8.5,-5.05,-3.55,3.34,3.40);
  span(white,8.45,8.95,-5.5,-3.06,2.56,2.86);for(const v of[-3.45,-4.1,-4.75,-5.3])lampAt(8.70,v,2.56);
  for(const u of[4.6,5.6,6.6,7.6]){lampAt(u,-3.38,2.78);lampAt(u,-5.27,2.78);}for(const u of[1.0,2.1,3.2])for(const v of[-3.8,-4.7])lampAt(u,v,3.02);
  for(const[u,v]of[[5.3,-4.2],[6.9,-4.2]]){const[x,z]=xz(u,v);tube(B,black,x,3.06,z,.007,.56,.007,6);tube(B,white,x,2.74,z,.105,.12,.055,20);tube(B,m.shop,x,2.677,z,.085,.012,.085,20);}
  // Air conditioners, louvred grille, brown lattice windows above the beam.
  const cooler=(w,s,y,l=.92)=>{w.box(B,white,s-l/2,s+l/2,y,y+.29,.02,.21);w.box(B,black,s-l/2+.05,s+l/2-.05,y+.025,y+.050,.20,.214);w.box(B,grey,s-l/2,s+l/2,y+.075,y+.080,.20,.213);};
  {const w=wall([4.27,-5.04],[4.27,-3.56]);w.box(B,white,0,w.w,3.0,3.4,-.06,0);cooler(w,.74,3.05,1.1);}
  {const w=wall([8.52,-5.5],[8.52,-3.06]);w.quad(B,white,0,w.w,2.86,4.5,0);w.quad(B,grey,.18,2.36,3.16,3.98,.006);for(let i=0;i<=7;i++)w.box(B,brown,.16+i*.31,.20+i*.31,3.12,4.02,.005,.03);for(const y of[3.12,3.40,3.70,3.98])w.box(B,brown,.16,2.38,y,y+.04,.005,.03);cooler(w,1.36,2.98,1.05);w.box(B,black,.24,.54,2.90,3.12,.01,.03);}

  // ---- Far end: tiled wall with the double doors of the lift, back of the window display on the street side.
  {const w=wall([.27,-5.45],[.27,-3.25]);for(let i=1;i<6;i++)w.box(B,grey,i*.37,i*.37+.004,G,3.0,0,.004);
    w.box(B,brown,.50,1.62,G,2.36,0,.05);for(const[a,b]of[[.56,1.055],[1.065,1.56]])w.box(B,lift,a,b,G,2.30,.03,.062);w.box(B,black,1.055,1.065,G,2.30,.03,.056);w.box(B,grey,.98,1.14,2.31,2.345,.05,.056);w.box(B,grey,1.72,1.80,1.12,1.34,0,.02);lampAt(.7,-4.4,3.02);}
  {const w=wall([3.95,-3.84],[1.0,-3.84]);w.box(B,white,0,w.w,G,2.93,-.03,0);w.box(B,brown,0,w.w,G,.30,-.02,.012);for(let i=0;i<4;i++)for(let j=0;j<3;j++){const s=.28+i*.36,y=.95+j*.56;w.quad(B,panel,s,s+.24,y,y+.40,.004);w.box(B,grey,s,s+.24,y+.19,y+.20,.003,.008);}}

  // ---- Counter: cream panels, dark stone top, brown foot, one corner cut off; the two urns at the far end.
  {const a=[[3.2,-4.42],[7.35,-4.42],[7.62,-4.62],[7.62,-5.02],[3.2,-5.02]],foot=a.map(([u,v])=>[u-(u>7.5?.05:0),v-(v>-4.7?.05:0)]);
    const solid=(poly,mt,y0,y1)=>{poly.forEach((p,i)=>{const q=poly[(i+1)%poly.length],w=wall(p,q);w.quad(B,mt,0,w.w,y0,y1,0);});flat(B,mt,poly,y1);};
    solid(foot,brown,G,.26);solid(a,cream,.26,1.00);solid(a.map(([u,v])=>[u+(u>7.3?.05:-.02),v+(v>-4.7?.06:-.03)]),stone,1.00,1.055);
    const w=wall(a[0],a[1]);for(let i=0;i<=5;i++)w.box(B,grey,i*.83,i*.83+.006,.28,.99,0,.003);}
  // Matt bronze of the urns, grey-brown with rubbed high places; the reliefs are brighter.
  const metal=(key,base,hi)=>{const x=new T.MeshStandardMaterial({color:base,roughness:.45,metalness:.4});
    L.shade(x,key,`vec3 n=lsN,ray=hsRay(),r=reflect(ray,n);vec2 q=lsFace(hkPos,n);float up=.42+.38*n.y+.20*max(dot(n,normalize(vec3(-.3,.2,.6))),0.);
      float lamp=smoothstep(.62,.98,r.y+.10*(hsValue(q*6.)-.5))*.34+smoothstep(.80,.97,dot(r,normalize(vec3(-.45,.35,.75))))*.30;
      outgoingLight=diffuseColor.rgb*(.22+1.0*up)*(.92+.14*hsValue(hkPos.xy*13.+hkPos.z*9.))+vec3(${hi})*(lamp+.22*pow(1.-abs(dot(n,ray)),3.));`);return x;};
  const urnMetal=metal("urn",0x514539,".36,.31,.25"),gilt=metal("gilt",0x6f5a42,".46,.38,.26");
  {const urn=mesh("TeaUrn"),dragon=mesh("UrnDragon"),band=glyphs(1280,512,(c,W,H)=>{
      c.fillStyle=c.strokeStyle="#76654f";[..."堂春生雷"].forEach((k,i)=>LT.glyph(c,k,180+i*250,290,170));
      // Fret of the neck: pairs of square hooks.
      c.lineWidth=13;c.lineJoin="miter";for(let i=0;i<4;i++){const x=70+i*320,y=40;for(const k of[0,1]){const f=q=>k?x+180-q:x+q;c.beginPath();[[84,104],[84,10],[6,10],[6,82],[58,82],[58,38],[32,38],[32,58]].forEach(([a,b],j)=>c[j?"lineTo":"moveTo"](f(a),y+b));c.stroke();}}});
    for(const u of[6.05,6.55]){const[x,z]=xz(u,-4.70),r=turn(.25,1);emit(B,urnMetal,urn,x,1.055,z,1,1,1,r);emit(B,gilt,dragon,x,1.055,z,1,1,1,r);
      // Lettering and fret lie round the bell and the neck.
      const p=(a,y,q)=>[x+Math.sin(a+r)*q,1.055+y,z+Math.cos(a+r)*q],N=20,span2=1.15;
      for(const[y0,y1,q0,q1,v0,v1]of[[.468,.500,.1572,.1578,0,.14],[.500,.533,.1578,.1558,.14,.28],[.533,.566,.1558,.1500,.28,.42],[.706,.760,.1212,.1206,.70,1]])for(let i=0;i<N;i++){const a=-span2+2*span2*i/N,b=-span2+2*span2*(i+1)/N;quad(B,band,p(a,y0,q0),p(b,y0,q0),p(b,y1,q1),p(a,y1,q1),[[i/N,v0],[(i+1)/N,v0],[(i+1)/N,v1],[i/N,v1]]);}}
    // Steel pots and a lamp-lit tray beside them.
    for(const[u,v,q]of[[5.35,-4.62,.075],[5.12,-4.75,.085],[5.55,-4.80,.07]]){const[x,z]=xz(u,v);tube(B,grey,x,1.055+q*1.4,z,q,q*2.8,q*.86,20);tube(B,grey,x,1.055+q*2.95,z,q*.3,q*.3,q*.2,12);}}

  // ---- Bronze-framed glass cabinets along the back wall with porcelain on glass shelves; one case stands at the counter's end.
  const glaze=[0xc9c7be,0x35584a,0x7d3a30,0xa98a45,0x402a22,0x4a5b7a].map((hex,i)=>{const x=new T.MeshStandardMaterial({color:hex,roughness:.15});
    const deco=["own=mix(own,vec3(.10,.15,.30),step(.60,hsValue(vec2(atan(n.x,n.z)*7.,hkPos.y*75.)))*step(.25,fract(hkPos.y*9.)));","own*=.75+.5*hsValue(q*24.);","own=mix(own,vec3(.62,.50,.24),step(.72,hsValue(vec2(atan(n.x,n.z)*8.,hkPos.y*90.))));","own=mix(own,vec3(.10,.24,.16),step(.66,hsValue(vec2(atan(n.x,n.z)*7.,hkPos.y*80.))));","own*=.8+.4*hsValue(q*40.);","own=mix(own,vec3(.58,.59,.56),step(.52,hsValue(vec2(atan(n.x,n.z)*8.,hkPos.y*84.))));"][i];
    L.shade(x,"glaze"+i,`vec3 n=lsN,ray=hsRay(),r=reflect(ray,n);vec2 q=lsFace(hkPos,n);vec3 own=diffuseColor.rgb*(.62+.34*n.y+.12);${deco}outgoingLight=own+vec3(1.,.95,.86)*(smoothstep(.86,.97,r.y)*.7+.25*pow(1.-abs(dot(n,ray)),4.));`);return x;});
  const vase=[[[.045,0],[.050,.02],[.090,.10],[.082,.16],[.030,.215],[.024,.30],[.036,.325]],[[.050,0],[.054,.03],[.066,.10],[.108,.21],[.100,.265],[.050,.292],[.046,.315],[.058,.33]],[[.040,0],[.044,.022],[.090,.055],[.125,.110],[.128,.118],[.10,.075],[.0,.045]],
    [[.052,0],[.092,.05],[.108,.12],[.090,.19],[.052,.21],[.056,.225],[.075,.232],[.062,.262],[.018,.280],[.014,.298],[.0,.302]],[[.045,0],[.078,.05],[.082,.10],[.046,.150],[.058,.19],[.056,.225],[.026,.262],[.022,.315],[.030,.33]],[[.058,0],[.060,.02],[.050,.035],[.072,.10],[.076,.20],[.052,.245],[.046,.30],[.070,.335]]]
    .map(p=>new T.LatheGeometry(p.map(q=>new T.Vector2(...q)),20));
  const pot=(u,v,y,i,j,s=1)=>{const[x,z]=xz(u,v);emit(B,glaze[j],vase[i],x,y,z,s,s,s,i+u);};
  const shelf=lit("shelf",0x7f928c,.62);
  function cabinet(u0,u1,v0,v1,y0,y1,rows,seed,posts=[u0,u1]){
    for(const u of posts)for(const v of[v0,v1])span(bronze,Math.min(u,u1-.035),Math.min(u,u1-.035)+.035,v,v+.035,y0,y1);
    span(bronze,u0,u1,v0,v1+.035,y1-.06,y1);span(bronze,u0,u1,v0,v1+.035,y0,y0+.05);span(m.shop,u0+.08,u1-.08,v0+.08,v1-.05,y1-.068,y1-.061);
    const r=hk.rng(seed),h=(y1-y0-.1)/rows;let k=seed;
    for(let j=0;j<rows;j++){const y=y0+.05+h*j;if(j)span(shelf,u0+.02,u1-.02,v0+.03,v1,y-.007,y);
      const n=Math.max(1,Math.round((u1-u0)/.42));for(let i=0;i<n;i++){const s=Math.min(1.25,(h-.06)/.335)*(.80+.2*r());pot(u0+(u1-u0)*(i+.5)/n+(r()-.5)*.08,(v0+v1)/2+(r()-.5)*.06,y+.002,k%6,(k*5+j)%6,s);k++;}}
  }
  span(brown,3.2,8.35,-5.48,-5.10,G,.95);span(rear,3.2,8.35,-5.49,-5.475,.95,2.72);
  cabinet(3.2,5.75,-5.44,-5.14,.95,2.70,4,3,[3.2,4.05,4.90,5.75]);cabinet(5.85,8.35,-5.44,-5.14,.95,2.70,4,8,[5.85,6.68,7.52,8.35]);
  span(brown,7.78,8.34,-5.02,-4.42,G,1.02);cabinet(7.78,8.34,-4.98,-4.46,1.02,2.52,3,5);

  // ---- Name of the clinic on a cream light box, hung in front of the counter; yellow stand by the door.
  {const w=wall([4.85,-3.98],[7.75,-3.98]);w.quad(B,L.sheet(1280,150,(c,W,H)=>{c.fillStyle="#f3e9cf";c.fillRect(0,0,W,H);c.fillStyle="#33291d";c.font=`600 66px ${SONG}`;c.textAlign="center";c.textBaseline="middle";c.fillText("香港浸會大學中醫藥學院-雷生春堂",W/2,H/2+4,W-60);},{glow:.95}),0,w.w,2.20,2.52,.03);w.box(B,bronze,-.025,w.w+.025,2.175,2.545,-.06,.02);for(const s of[.3,2.6])w.box(B,bronze,s,s+.015,2.545,3.36,-.02,.0);}

  // ---- White column, white wall with its two doors, the carved board, the underside of the stair, white cupboards.
  span(white,8.52,8.80,-5.36,-5.08,G,2.60);
  {const back=wall([8.55,-5.42],[9.44,-8.66]),W=back.w,w={w:W,r:back.r,pt:(s,...o)=>back.pt(W-s,...o),box:(g,mt,a,b,...o)=>back.box(g,mt,W-b,W-a,...o),quad:(g,mt,a,b,...o)=>back.quad(g,mt,W-b,W-a,...o)};w.box(B,white,0,w.w,G,4.5,-.05,.02);
    const door=(a,b,h)=>{for(const[x0,x1,y0,y1]of[[a,a+.012,G,h],[b-.012,b,G,h],[a,b,h-.012,h]])w.box(B,grey,x0,x1,y0,y1,.015,.024);};
    const e=w.w;door(e-1.06,e-.16,2.16);door(e-2.12,e-1.22,2.06);w.box(B,black,e-.98,e-.92,1.02,1.18,.02,.03);w.box(B,black,e-1.36,e-1.30,1.02,1.18,.02,.03);
    // Brass plaque in a black frame; its text cannot be read in the photographs and is only suggested by fine lines.
    w.box(B,black,e-.86,e-.34,1.22,2.0,.02,.045);w.quad(B,L.sheet(256,384,(c,W,H)=>{const g=c.createLinearGradient(0,0,W,0);[[0,"#7d6a42"],[.35,"#c9b27c"],[.6,"#8f7a4c"],[1,"#b8a06a"]].forEach(([k,v])=>g.addColorStop(k,v));c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle="rgba(70,56,34,.45)";for(let y=46;y<H-60;y+=13)c.fillRect(58,y,140-(y*7%50),2);},{glow:.25,rough:.3,metal:.5}),e-.82,e-.38,1.26,1.96,.048);
    emit(B,brown,mesh("BatBoard"),...w.pt(e-.61,3.02,.07),1.02,.98,1,w.r);
    // White cupboards with louvred doors; two pipes come down behind their top.
    w.box(B,white,.03,e-2.32,G,2.95,.02,.10);w.box(B,black,.03,e-2.32,2.95,2.99,.02,.06);for(let j=0;j<2;j++){const s=.06+j*.44;w.box(B,grey,s,s+.40,.30,2.55,.10,.104);for(let i=0;i<30;i++)w.box(B,white,s+.03,s+.37,.38+i*.07,.42+i*.07,.103,.118);}
    for(const s of[2.46,2.62]){const[x,,z]=w.pt(e-s,3.4,.075);tube(B,white,x,3.73,z,.042,1.54,.042,14);}
    // Underside of the stair above the second door: one closed body of folded plaster faces, from the wall up to the ceiling.
    const f=[[1.10,2.14,.02],[1.06,2.98,.56],[1.00,3.20,.66],[.98,3.44,.60],[.98,4.5,.64]],g=[[2.31,2.10,.02],[2.31,2.78,.64],[2.31,3.16,.76],[2.31,3.40,.67],[2.31,4.5,.72]];
    const soffit=lit("soffit",0xe8e5dc,.80,"own*=1.+.62*min(n.y,0.)+.04*hsValue(q*1.7);"),pt=([s,y,t])=>w.pt(e-s,y,t);
    for(let i=1;i<f.length;i++)quad(B,soffit,pt(g[i-1]),pt(f[i-1]),pt(f[i]),pt(g[i]));
    for(const h of[f,g])for(let i=1;i<h.length;i++)quad(B,soffit,pt([h[i-1][0],h[i-1][1],.02]),pt([h[i-1][0],h[i-1][1],h[i-1][2]+.0005]),pt(h[i]),pt([h[i][0],h[i][1],.02]));}

  // ---- Black chairs and the dark table of the waiting corner.
  const chair=(u,v,a)=>{const p=(s,o,y)=>{const[x,z]=xz(u+Math.cos(a)*s-Math.sin(a)*o,v+Math.sin(a)*s+Math.cos(a)*o);return[x,y,z];},bar=(a0,b0,r=.032)=>beam(B,black,p(...a0),p(...b0),r);
    for(const s of[-.21,.21]){bar([s,.20,G],[s,.20,.58],.036);bar([s,-.20,G],[s,-.23,1.10],.036);bar([s,.20,.30],[s,-.20,.30],.024);}
    beam(B,black,p(0,.22,.585),p(0,-.22,.585),.48,.035);bar([-.27,-.235,1.10],[.27,-.235,1.10],.042);for(const s of[-.07,.07])bar([s,-.205,.60],[s,-.23,1.09],.026);bar([-.07,-.22,.88],[.07,-.22,.88],.024);bar([-.21,.20,.32],[.21,.20,.32],.024);bar([-.21,-.20,.36],[.21,-.20,.36],.024);};
  chair(10.55,-6.35,-2.2);chair(9.75,-7.55,-.9);chair(11.45,-6.75,2.5);
  {const w=wall([11.35,-7.15],[12.55,-6.25]);w.box(B,black,0,w.w,.80,.86,-.05,.55);w.box(B,black,.05,w.w-.05,.70,.80,.0,.50);for(const s of[.06,w.w-.12])for(const t of[.02,.44])w.box(B,black,s,s+.06,G,.72,t,t+.06);}

  // ---- Timber screen inside the corner door: two halves that meet at a post, each with a gilt board and a carved valance.
  const frame=lit("frame",0x8f8779,.6),apex=[11.0,-4.66],ends=[[11.55,-3.12],[11.72,-6.45]],names=["name","hall"],valance=mesh("ScreenValance");
  names.forEach((key,i)=>{
    const w=i?wall(apex,ends[1]):wall(ends[0],apex),c=w.w/2,f=1,W=.67*f,y0=2.86,H=.438*f;
    // The wall object must face the door (+u).
    const k=(()=>{const a=w.pt(0,0,0),b=w.pt(0,0,1),d=[b[0]-a[0],b[2]-a[2]];return d[0]*L.S+d[1]*L.C>0?w:wall(w.b,w.a);})();
    k.box(B,brown,0,k.w,2.74,4.45,-.03,.01);k.box(B,brown,0,k.w,3.42*1,3.50,-.05,.05);k.box(B,brown,0,k.w,2.74,2.80,-.04,.04);
    const gold=L.sheet(1330,434,(g,w0,h0)=>{const r=hk.rng(35+i),q=g.createLinearGradient(0,0,0,h0);q.addColorStop(0,"#5f4620");q.addColorStop(.6,"#856632");q.addColorStop(1,"#ab8a4e");g.fillStyle=q;g.fillRect(0,0,w0,h0);
      for(let j=0;j<520;j++){g.fillStyle=`rgba(${88+r()*60},${64+r()*40},${22+r()*26},.22)`;g.fillRect(r()*w0,r()*h0,3+r()*34,1+r()*5);}g.strokeStyle="#4a2412";g.lineWidth=5;g.strokeRect(16,14,w0-32,h0-28);g.fillStyle="#14100b";LT.outline(g,LT.boards[key],0,0,w0);},{glow:.38,rough:.4});
    k.quad(B,gold,c-W,c+W,y0,y0+H,.032);
    // Pale frame with a row of beads.
    for(const[a,b,p,q]of[[c-W-.045,c+W+.045,y0-.045,y0],[c-W-.045,c+W+.045,y0+H,y0+H+.045],[c-W-.045,c-W,y0,y0+H],[c+W,c+W+.045,y0,y0+H]])k.box(B,frame,a,b,p,q,0,.045);
    const bead=L.bead??=new T.SphereGeometry(.0095,7,5);for(let j=0;j<=54;j++)for(const y of[y0-.022,y0+H+.022])emit(B,grey,bead,...k.pt(c-W+2*W*j/54,y,.046),1,1,1,0);for(let j=1;j<18;j++)for(const s of[c-W-.022,c+W+.022])emit(B,grey,bead,...k.pt(s,y0+H*j/18,.046),1,1,1,0);
    emit(B,brown,valance,...k.pt(c,2.74,0),k.w,1,1,k.r);
  });
  {const[x,z]=xz(...apex);box(B,brown,x,3.36,z,.13,2.18,.13,turn(1,0));emit(B,brown,mesh("ScreenPendant"),x,2.27,z,1,1,1,0);
    for(const e of ends){const[p,q]=xz(...e);box(B,e===ends[0]?dim:brown,p,2.30,q,.09,4.36,.09,turn(1,0));}}
};
