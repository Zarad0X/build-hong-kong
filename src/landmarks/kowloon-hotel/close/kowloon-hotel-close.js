// The Kowloon Hotel, near: cross bars of the folded glass, forecourt and lobby on Middle Road, the way into the arcade on
// Nathan Road, the clothes shop, the shop fronts on Hankow Road, solid letters, stains.
// Autumn and winter 2022 (photographs 01, 02, 06, 07, 08, 16 of the note). Goods and pictures are our own. Where the lobby's
// walls stand and how the shops go on behind their fronts is an estimate.
window.KowloonHotelClose=k=>{
  const {T,hk,clad,M,std,face,block,wall,flat,rod,rooms,facets,poster,groups,fonts,W,K}=k,{tower,podium,shops,court,ground}=groups,{TOP,Y0,ROW,SILL,SPAN,LAST,CY,GZ,CZ,CR,CX,EAVE,CEIL}=K,{EW,EN,WW,WS}=W;
  const r=hk.rng(20221217),floor=(g,m,x0,x1,z0,z1,y,k=3)=>face(g,m,[[x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0]],[[x0/k,-z1/k],[x1/k,-z1/k],[x1/k,-z0/k],[x0/k,-z0/k]]),pick=a=>a[Math.floor(r()*a.length)],lit=(c,i,e=c,rough=.7)=>std(c,rough,0,{emissive:e,emissiveIntensity:i}),pic=(w,h,paint,i=.35,more={})=>{const map=hk.canvas(w,h,paint);return std("#fff",.6,0,{map,emissive:"#fff",emissiveMap:map,emissiveIntensity:i,...more});};
  const see=std("#2c3a3c",.05,.1,{transparent:true,opacity:.16,depthWrite:false}),steel=std("#b9bcbc",.28,.7),lampM=new T.MeshBasicMaterial({color:"#fff1d6"}),gold=new T.MeshBasicMaterial({color:"#ffcf85"}),
    // cream marble in long slabs with fine streaks along them (13.jpg, 15.jpg); black marble with white veins (13.jpg)
    marble=pic(1024,1024,(c,w,h)=>{for(let j=0;j<2;j++)for(let i=0;i<2;i++){const x=i*w/2,y=j*h/2,v=[-16,4,-5,13][j*2+i]+r()*4;c.save();c.beginPath();c.rect(x,y,w/2,h/2);c.clip();c.fillStyle=`rgb(${216+v},${203+v},${180+v})`;c.fillRect(x,y,w/2,h/2);c.filter="blur(5px)";for(let k=0;k<16;k++){c.strokeStyle=r()>.5?"rgba(150,122,90,.17)":"rgba(250,244,230,.26)";c.lineWidth=5+r()*26;const q=y+r()*h/2,d=(r()-.5)*120;c.beginPath();c.moveTo(x,q);c.bezierCurveTo(x+w/6,q+d,x+w/3,q-d*.4,x+w/2,q+d*.6);c.stroke();}c.restore();c.fillStyle="#b3a48c";c.fillRect(x,y,w/2,1.6);c.fillRect(x,y,1.6,h/2);}},.16,{roughness:.16}),
    nero=pic(1024,512,(c,w,h)=>{c.fillStyle="#161616";c.fillRect(0,0,w,h);for(let k=0;k<230;k++){let x=r()*w,y=r()*h,a=.35+r()*.6;c.strokeStyle=`rgba(222,230,236,${.14+r()*r()*.8})`;c.lineWidth=.5+r()*r()*5;c.beginPath();c.moveTo(x,y);for(let q=0;q<9;q++){x+=Math.cos(a)*(16+r()*34);y+=Math.sin(a)*(8+r()*26);a+=(r()-.5)*1.5;c.lineTo(x,y);}c.stroke();}},.10,{roughness:.16}),
    ceil=lit("#cfc7b8",.22,"#ffe9c8"),warm=lit("#b99b74",.30,"#e0a865"),cream=lit("#bfae88",.24,"#e6c88e"),chain=pic(1024,512,(c,w,h)=>{c.fillStyle="#2c241d";c.fillRect(0,0,w,h);for(let x=0;x<w;x+=3+r()*3){const v=60+r()*85;c.fillStyle=`rgba(${v*1.12},${v*.95},${v*.76},.85)`;c.fillRect(x,0,1.2+r()*1.4,h);}for(let i=0;i<14;i++){const x=r()*w,g=c.createLinearGradient(x,0,x+70,0);g.addColorStop(0,"#0000");g.addColorStop(.5,i%2?"#0a080766":"#d9b98033");g.addColorStop(1,"#0000");c.fillStyle=g;c.fillRect(x,0,70,h);}const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,"#ffd69a66");g.addColorStop(.35,"#0000");c.fillStyle=g;c.fillRect(0,0,w,h);},.34,{roughness:.5,metalness:.2}),
    blackStone=clad.tile(std("#1b1a1a",.12,.05),{color:"#1b1a1a",second:"#2c2a29",share:.3,grout:"#0c0c0c",size:[1200,900],joint:3,bond:0,vary:.2,gloss:.35}),carpet=std("#2c2624",.98),soffitDark=std("#23262b",.35,.2),leather=std("#54433a",.5,0,{emissive:"#54433a",emissiveIntensity:.12}),wood=std("#7b5a3c",.6),green=std("#4a7430",.8),leafy=std("#2f4b27",.7),young=std("#6d8a3c",.8),greens=[leafy,leafy,green,young],greyPot=std("#7c7b79",.7),mat=std("#463b36",.98),shutterM=clad.metal(std("#a9aba9",.5,.4),{sky:"#c4c7c6",town:"#838684",ribs:{pitch:90,width:62,depth:26,run:"across",behind:.45},matte:.6,vary:.05}),
    darkMirror=std("#0c0a09",.18,.2),hoard=std("#d9d5cd",.8),dusk=std("#4a4037",.85,0,{emissive:"#5a4632",emissiveIntensity:.25}),mull=std("#1d1f20",.45,.4),bronze=std("#6b5138",.35,.6);
  Object.assign(M,{nero,dusk,soffitDark,see,steel,marble,ceil,warm,cream,chain,blackStone,carpet,leather,wood,green,leafy,greyPot,mat,shutterM,darkMirror,hoard,mull,bronze});

  // ---- ★ polished surfaces of the forecourt and the lamps above them share one little shader library. qGlow: bulbs behind the cast
  // glass, wherever they happen to be; qRamp: what the glass makes of them, near black to white.
  const TILE=.36,PITCH=6*TILE+.12,LONG=14*TILE+.12,LAMPS=`
      float qH(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
      float qN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(qH(i),qH(i+vec2(1.,0.)),f.x),mix(qH(i+vec2(0.,1.)),qH(i+1.),f.x),f.y);}
      float qGlow(vec2 g,float wide){vec2 z=vec2(1.75,1.14),c=g/z-.5,i=floor(c);float s=0.;for(int k=0;k<4;k++){vec2 o=i+vec2(k&1,k>>1);float h=qH(o+3.);if(h<.74){vec2 d=g-(o+.2+.6*vec2(qH(o+11.),qH(o+9.)))*z;float e=dot(d,d);s+=(.45+.75*h)*(1.7*exp(-e/(.030+wide))/(1.+wide*9.)+.62*exp(-e/(.24+wide))/(1.+wide*2.4));}}return s;}
      vec3 qRamp(float l){vec3 c=mix(vec3(.050,.030,.016),vec3(.40,.265,.13),smoothstep(.02,.42,l));c=mix(c,vec3(.98,.76,.45),smoothstep(.36,.95,l));return mix(c,vec3(2.1,1.95,1.6),smoothstep(.95,1.9,l));}
      vec2 qDiag(vec2 p){return vec2(p.x-p.y,p.x+p.y)*.70711;}`,
    EYE=`vec3 ce=qAtlas?qEye:cameraPosition,v=normalize((hkLocal*vec4(isOrthographic?-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):hkWorld-ce,0.)).xyz);`,
    live={qEye:{value:hk.view.eye},qAtlas:hk.view.onMap,qDay:hk.strength},decl="uniform mat4 hkLocal;uniform vec3 qEye;uniform bool qAtlas;uniform float qDay;"+LAMPS;
  // One ray is followed to the lamps, the tiles, the street with its posts and cars, the next columns or the dark lobby (06.jpg).
  // k: share given back; soft: blur; edge: more at a flat angle; rise: how far heights are drawn out; slab: size of the panels.
  function polish(m,k,{soft=0,edge=0,rise=1,slab=[0,0],steel=0,black=-99}={}){
    hk.shader(m,"kowloon-hotel-polish-"+steel+black,`{
      ${EYE}vec3 n=normalize((hkLocal*vec4(inverseTransformDirection(normal,viewMatrix),0.)).xyz);float px=length(fwidth(hkPos)),joint=1.,cloud=1.;
      if(qS.x>0.){vec2 w=hkPos.xz/qS,i=floor(w),e=(.5-abs(w-i-.5))*qS;n=normalize(n+vec3(qH(i)-.5+(qN(w*3.)-.5)*.5,0.,qH(i+7.)-.5+(qN(w*3.+5.)-.5)*.5)*.07);joint=mix(.16,1.,smoothstep(.005,.013+px,min(e.x,e.y)));cloud=.55+.9*qN(w*.9+i*3.);}
      vec3 r=reflect(v,n);r.y*=qK.w;float c=abs(dot(n,v)),f=qK.x+qK.z*pow(1.-c,3.);if(qS.x>0.&&floor(hkPos.z/qS.y)<${black.toFixed(1)}){f=min(.6,f*1.25);cloud*=.62;outgoingLight*=.06;}   // the row beside the lamps is black mirror (06.jpg)
      vec3 back=qCourt(hkPos+n*.01,r,vec3(qK.y,length(fwidth(r)),px))*cloud;
      ${steel?`// eight lobes: each darkens into the groove beside it, where it sees only its neighbour; the lamps draw thin bright lines along it
      float cx=-30.2+8.643*floor((hkPos.x+30.2)/8.643+.5),l=fract(atan(hkPos.x-cx,hkPos.z-${CZ.toFixed(2)})*1.27324),e=min(l,1.-l);
      back*=mix(.05,1.,smoothstep(.0,.085,e))*mix(.35,1.,smoothstep(.0,.35,c));
      back+=vec3(1.25,1.2,1.1)*smoothstep(.985,.999,dot(normalize(vec2(r.x,r.z)),normalize(vec2(sign(r.x)*.92,.39))))*smoothstep(.2,1.2,hkPos.y)*mix(.35,.9,qDay)*smoothstep(4.9,3.6,hkPos.y);`:""}
      outgoingLight=mix(outgoingLight,back,min(f,.97))*joint;}`,{...live,qK:{value:new T.Vector4(k,soft,edge,rise)},qS:{value:new T.Vector2(...slab)}},decl+`uniform vec4 qK;uniform vec2 qS;
      vec3 qCourt(vec3 p,vec3 r,vec3 soft){   // soft: chosen blur, change of the ray and of the place from pixel to pixel
        float day=mix(.10,1.,qDay),sharp=1.-min(soft.x*1.4,1.);vec3 c,h;
        if(r.z>0.){float z=max(r.z,.03),t=(27.6-p.z)/z,w=t*soft.y+soft.z;h=p+r*t;   // the pale fronts across the road: string courses, windows; brighter up the street
          c=mix(vec3(.13,.20,.27),vec3(.46,.62,.76),smoothstep(1.,22.,h.y));
          float f=(1.-smoothstep(.25,1.1,w))*sharp;vec2 q=abs(fract(vec2(h.x/5.6,h.y/3.1))-.5);c*=1.-.62*f*smoothstep(.34,.29,q.x)*smoothstep(.30,.25,q.y);c*=1.-.40*f*smoothstep(.44,.47,q.y);c+=.14*f*smoothstep(.05,.02,abs(q.x-.37));
          c=mix(c,vec3(1.35,1.45,1.55),smoothstep(45.,47.,abs(h.x))*smoothstep(56.,50.,abs(h.x)));c=mix(c,vec3(.16,.20,.23),smoothstep(52.,72.,abs(h.x)));
          // posts, trees and people at the kerb, dark against it
          t=(11.2-p.z)/z;w=t*soft.y+soft.z;vec2 k=vec2(p.x+r.x*t,p.y+r.y*t);float i=floor(k.x/2.7),a=qH(vec2(i,3.)),b=.05+.42*a*a*a,on=smoothstep(b+w,b-w*.5,abs(k.x-(i+.25+.5*qH(vec2(i,8.)))*2.7))*step(.36,a)*smoothstep(0.,.4,2.2+4.*qH(vec2(i,5.))-k.y)*(1.-smoothstep(.4,1.2,w));
          c=mix(c,qH(vec2(i,6.))>.7?vec3(.035,.085,.045):vec3(.012,.016,.019),on*.95*sharp);
          // a car or two, with light on the glass
          t=(15.-p.z)/z;k=vec2(p.x+r.x*t,p.y+r.y*t);i=floor(k.x/6.4);float u=abs(fract(k.x/6.4)-.5)*6.4,car=step(.45,qH(vec2(i,21.)))*smoothstep(2.3,2.15,u)*smoothstep(1.5,1.4,k.y+.16*u*u);
          c=mix(c,mix(vec3(.05,.055,.065),vec3(.75,.9,1.),smoothstep(.8,.86,k.y)*smoothstep(1.32,1.26,k.y+.1*u*u)),car*sharp);c*=day;}
        else{h=p+r*((-6.2-p.z)/min(r.z,-.03));float art=smoothstep(1.,1.2,h.y)*smoothstep(3.1,2.9,h.y)*smoothstep(-3.6,-3.4,h.x)*smoothstep(14.,13.8,h.x);   // the lobby through its glass
          c=vec3(.020,.015,.012)+vec3(.075,.052,.032)*qN(vec2(h.x*5.,1.));c=mix(c,mix(vec3(.55,.24,.07),vec3(.66,.55,.34),qH(floor(vec2(h.x*.7,h.y*1.6)))),art*.85);
          float t=(${GZ.toFixed(2)}-p.z)/min(r.z,-.03),x=p.x+r.x*t;c=mix(c,vec3(.30,.36,.38),smoothstep(.035,.015,abs(fract(x/1.5)-.5)*1.5)*.8*sharp);
          c+=vec3(1.5,1.1,.6)*smoothstep(.17,.05,length(vec2(abs(fract(h.x/1.35)-.5)*1.35,h.y-3.3)))*sharp;}
        // the columns to the left and right
        if(abs(r.x)>.2){float t=8.64/abs(r.x),z=(p.z+r.z*t-${CZ.toFixed(2)})/.78;if(abs(z)<1.&&t>1.)c=mix(c,mix(vec3(.02),vec3(.55,.62,.68)*day,smoothstep(.0,.5,z))+vec3(.35,.23,.10)*smoothstep(.2,.0,abs(z+.55)),sharp*smoothstep(1.,.93,abs(z)));}
        if(r.y>.002){float t=(${CY.toFixed(3)}-p.y)/r.y,w=t*soft.y+soft.z;vec2 q=p.xz+r.xz*t,g=qDiag(q),e=abs(fract(g/.36)-.5);float fine=(1.-smoothstep(.06,.22,w))*sharp;
          float l=.17+.20*qN(g*1.6)+qGlow(g,.05+w*w+soft.x*1.7);vec3 up=qRamp(l*mix(1.,.25+1.15*smoothstep(.49,.30,max(e.x,e.y))*(.6+.8*qH(floor(g/.36))),fine));
          up=mix(up,vec3(.022,.018,.016)*day,smoothstep(${(EAVE-1.1).toFixed(2)},${(EAVE-.8).toFixed(2)},q.y));c=mix(c,up,smoothstep(6.9,6.3,q.y)*smoothstep(-6.6,-6.,q.y)*smoothstep(38.,35.,abs(q.x)));}
        else if(r.y<-.002){float t=-p.y/r.y,w=t*soft.y+soft.z;vec2 q=p.xz+r.xz*t,e=abs(fract(q*10.)-.5);float fine=(1.-smoothstep(.012,.05,w))*sharp;
          vec3 tile=mix(vec3(.05,.040,.036),vec3(.15,.125,.115),smoothstep(3.,8.,q.y))*mix(.84,1.12-.75*smoothstep(.40,.44,max(e.x,e.y)),fine)*day,g=mix(vec3(.25,.19,.125),tile,smoothstep(${(GZ-.1).toFixed(2)},${(GZ+.1).toFixed(2)},q.y));
          g=mix(g,vec3(.36,.45,.53)*day*(.75+.5*qN(q*vec2(.5,2.))),smoothstep(8.2,9.2,q.y));c=mix(c,g,smoothstep(23.,15.,q.y)*smoothstep(-6.6,-6.,q.y));}
        return c;
      }`);
  }
  polish(M.column,.97,{rise:.5,steel:1});polish(M.soffit,.40,{edge:.4,slab:[1.4415,1.15],black:Math.floor(EAVE/1.15+.12)+1});polish(darkMirror,.15,{edge:.5,slab:[1.4415,1.1]});polish(marble,.07,{soft:.66,edge:.45});polish(nero,.03,{soft:.6,edge:.3});

  // ---- cross bars of the folded glass: they stand out a little and show as teeth along the edge (03.jpg)
  for(const w of facets){
    const lo=w.y0+.1,ys=[];for(let i=0;i<16;i++){const y=SILL-ROW*i;ys.push(y,y-SPAN);}ys.push(LAST,55.3);
    for(const y of ys)if(y>lo)w.bar(tower,M.line,-.03,w.L+.03,y-.013,y+.013,0,.035,false);
  }

  // Letters with a body: thin slices of the same word one behind the other, bright face, dark sides.
  function letters(g,w,text,t0,t1,y0,y1,d,ink,font,weight,{side="#2a2520",glow=0,deep=.06,slices=6,extra,spread=false,halo}={}){
    const H=256,WD=Math.round(H*(t1-t0)/(y1-y0)),draw=col=>hk.canvas(WD,H,(c)=>{c.font=`${weight} 200px ${font}`;c.textBaseline="alphabetic";const m=c.measureText(spread?"HO"+text:text),u=m.actualBoundingBoxAscent,v=m.actualBoundingBoxDescent,l=m.actualBoundingBoxLeft,W0=l+m.actualBoundingBoxRight;c.fillStyle=col;
      if(extra)return extra(c,WD,H,col);
      if(spread){const q=(H-40)/(u+v),a=[...text].map(e=>c.measureText(e).width*q),gap=(WD-40-a.reduce((x,y)=>x+y,0))/(a.length-1);let x=20;[...text].forEach((e,i)=>{c.setTransform(q,0,0,q,x,20);c.fillText(e,0,u);x+=a[i]+gap;});return;}
      c.setTransform((WD-8)/W0,0,0,(H-8)/(u+v),4,4);c.fillText(text,l,u);});
    const face_=draw(ink),mk=(map,more)=>std("#fff",.4,.1,{map,alphaTest:.5,...more}),front=mk(face_,glow?{emissive:"#fff",emissiveMap:face_,emissiveIntensity:glow}:{}),body=mk(draw(side),{}),geo=new T.PlaneGeometry(t1-t0,y1-y0);
    if(halo){const e=.10,map=hk.canvas(Math.min(2048,WD),256,(c,w,h)=>{const kx=w*(t1-t0)/(t1-t0+2*e),ky=h*(y1-y0)/(y1-y0+2*e);for(const [b,n] of [[26,2],[11,2]]){c.filter=`blur(${b}px)`;for(let i=0;i<n;i++)c.drawImage(draw(halo).image,(w-kx)/2,(h-ky)/2,kx,ky);}c.filter="none";}),
      m=new T.Mesh(new T.PlaneGeometry(t1-t0+2*e,y1-y0+2*e),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}));m.position.set(...w.at((t0+t1)/2,(y0+y1)/2,d-.006));m.rotation.y=w.turn;m.name="kowloon-hotel_halo";g.add(m);}
    for(let i=0;i<slices;i++){const m=new T.Mesh(geo,i===slices-1?front:body);m.position.set(...w.at((t0+t1)/2,(y0+y1)/2,d+deep*i/(slices-1)));m.rotation.y=w.turn;m.castShadow=i===slices-1;m.name="kowloon-hotel_letters";g.add(m);}
  }
  const plate=(g,w,t0,t1,y0,y1,d,m)=>w.pane(g,m,t0,t1,y0,y1,d,(t,y)=>[(t-t0)/(t1-t0),(y-y0)/(y1-y0)]);

  // ---- ★ ceiling of prism lamps: strips of glass pyramids on the diagonal, dark mirror between them (06.jpg, 07.jpg)
  const LX0=-28,LX1=26,LZ=-6.2;
  flat(court,darkMirror,[[-35.5,EAVE],[36.6,EAVE],[36.6,GZ],[LX1,GZ],[LX1,LZ],[LX0,LZ],[LX0,GZ],[-35.5,GZ]],CY+.02,false);
  // Fields of six ribs side by side, each rib a row of cast glass lozenges with a scalloped edge; black frames between the fields only.
  // The glass is clear: every facet shows another spot of the space behind it, so the light shifts as one walks (06.jpg, 07.jpg, 13.jpg).
  {const s=TILE,pyr=new T.ConeGeometry(s*Math.SQRT1_2,.15,4,1,true);pyr.rotateX(Math.PI);const spots=[],q=Math.SQRT1_2,o=new T.Object3D(),ZE=EAVE-1.0;
    for(let b=-24;b<24;b++)for(let l=-14;l<14;l++)for(let n=0;n<6;n++)for(let a=0;a<14;a++){const A=l*LONG+.06+(a+.5)*s,B=b*PITCH+.06+(n+.5)*s,x=(A+B)*q,z=(B-A)*q;
        if(x<-35.2||x>36.3||(x>30.9&&z<4.7)||z>ZE+.25||z<LZ+.2||(z<GZ&&(x<LX0+.25||x>LX1-.25))||CX.some(p=>Math.hypot(x-p,z-CZ)<CR+.12))continue;spots.push([x,z]);}
    const lens=new T.MeshBasicMaterial();M.lens=lens;hk.shader(lens,"kowloon-hotel-lens",`{
      if(hkPos.z>${ZE.toFixed(2)}||abs(hkPos.z-${GZ.toFixed(2)})<.09)discard;
      ${EYE}vec3 n=normalize(cross(dFdx(hkPos),dFdy(hkPos)));if(n.y>0.)n=-n;
      vec2 g=qDiag(hkPos.xz),fd=floor(g/vec2(${LONG.toFixed(3)},${PITCH.toFixed(3)})),f=(g-fd*vec2(${LONG.toFixed(3)},${PITCH.toFixed(3)})-.06)/${s},id=floor(f)+fd*vec2(14.,6.),a=fract(f);
      float px=length(fwidth(g)),near=1.-smoothstep(.02,.10,px),face=dot(sign(n.xz),vec2(1.,2.));
      vec2 dent=(vec2(qN(g*vec2(24.,8.)+id*3.1),qN(g*vec2(9.,30.)+id*5.3))-.5)*mix(.3,1.,near),nd=qDiag(n.xz),vd=qDiag(v.xz)/max(v.y,.3);
      float glow=qGlow(g+nd*.26+vd*.10+dent*.30,0.),lobe=smoothstep(-.42,.42,a.x-.55*sin(3.14159*a.y)+.18*dent.x),t=.55+.85*qH(id*1.7+face);
      float l=(.045+.27*qN(g*.55+4.))*t*mix(.30,1.5,lobe)*(1.+1.5*dent.y)+glow*mix(.34,1.12,lobe)*mix(.7,1.15,t-.5);
      vec3 c=qRamp(l);
      c+=vec3(1.3,1.15,.88)*smoothstep(.74,.97,qN(g*76.+v.xz*22.+n.xz*9.))*(.05+.8*min(glow,1.))*near;   // sparks on the dents
      c+=vec3(.16,.22,.28)*pow(1.-abs(dot(n,v)),3.)*step(hkPos.z,99.)*mix(.2,1.,qDay)*smoothstep(-3.,4.,hkPos.z);      // a little daylight on the edges towards the street
      vec2 e=min(a,1.-a)*${s};c*=mix(.10,1.,smoothstep(.003,.013+px,e.y))*mix(.38,1.,smoothstep(.002,.010+px,e.x));
      outgoingLight=c;}`,live,decl);
    const im=new T.InstancedMesh(pyr,lens,spots.length);spots.forEach(([x,z],i)=>{o.position.set(x,CY-.055,z);o.updateMatrix();im.setMatrixAt(i,o.matrix);});im.name="kowloon-hotel_prisms";court.add(im);
    // edge of the lamps towards the street, a flat black channel
    block(court,mull,-35.4,31.1,CY-.14,CY+.02,ZE-.03,ZE+.03);}
  // rings at the foot and head of the columns
  const foot=std("#c4b59c",.3);M.foot=foot;for(const x of CX){const g=new T.CylinderGeometry(CR+.05,CR+.09,.22,36),m=new T.Mesh(g,foot);m.position.set(x,.13,CZ);m.name="kowloon-hotel_foot";m.receiveShadow=true;court.add(m);const h=new T.Mesh(new T.CylinderGeometry(CR+.03,CR+.03,.10,36,1,true),mull);h.position.set(x,CY-.06,CZ);h.name="kowloon-hotel_head";court.add(h);}
  // glass wall of the lobby: tall sheets edge to edge, two pairs of sliding doors with dark mats
  const G=wall([-35.5,GZ],[36.6,GZ]),doors=[[33.2,36.4],[47.2,50.4]];
  G.pane(court,see,7.5,G.L-10.6,.06,CY);G.pane(court,blackStone,0,7.5,0,CY);G.pane(court,blackStone,G.L-10.6,66.65,0,CY);wall([31.15,GZ],[31.15,5.05]).pane(court,blackStone,0,3.15,0,CY+.02);wall([31.15,5.05],[36.6,5.05]).pane(court,blackStone,0,5.45,0,CY+.02);
  for(let t=7.5;t<=G.L-10.5;t+=1.5)G.bar(court,steel,t-.005,t+.005,.05,CY,0,.012,true,false);G.bar(court,steel,7.5,G.L-10.6,.02,.12,-.03,.04,false);G.bar(court,mull,7.5,G.L-10.6,CY-.12,CY,-.03,.04,false);
  for(const [a,b] of doors){G.bar(court,mull,a-.02,b+.02,2.5,2.57,-.03,.04);for(const t of [a,(a+b)/2,b])G.bar(court,steel,t-.012,t+.012,.05,2.5,-.012,.02,true,false);for(const t of [(a+b)/2-.18,(a+b)/2+.18])rod(court,steel,G.at(t,.85,.12),G.at(t,1.55,.12),.014,.014,8);
    const p=[G.at(a,.06,.05),G.at(b,.06,.05),G.at(b,.06,1.9),G.at(a,.06,1.9)];face(court,mat,p.reverse());face(court,mat,[G.at(a,.06,-.1),G.at(a,.06,-1.7),G.at(b,.06,-1.7),G.at(b,.06,-.1)].reverse());}
  // the lobby
  floor(court,marble,LX0,LX1,LZ,GZ,.055);marble.map.wrapT=T.RepeatWrapping;marble.color.setRGB(.58,.44,.325);marble.emissive.setRGB(.60,.455,.335);
  {const B=wall([LX1,LZ],[LX0,LZ]).L,back=wall([LX0,LZ],[LX1,LZ]),west=wall([LX0,GZ],[LX0,LZ]),east=wall([LX1,LZ],[LX1,GZ]);
    // seen from inside, so the back wall faces +Z
    const cu=(t,y)=>[t/3.2,y/CY],NICHE=[24.5,42];back.pane(court,chain,0,NICHE[0],0,CY,0,cu);back.pane(court,chain,NICHE[1],B,0,CY,0,cu);
    for(const [w,L] of [[west,west.L],[east,east.L]]){const v=w;v.pane(court,chain,0,L,0,CY,0,cu);}
    // behind the desk: a dark recess with sheets of painted glass, washes of orange and yellow on pale grey. It hangs there in 2018
    // (13.jpg) and through the doors in December 2022 (06.jpg); the painting is our own, only its colours are theirs.
    const wash=pic(2048,400,(c,w,h)=>{const n=8,W0=w/n,box=(x,y,a,b,q,o=1)=>{c.globalAlpha=o;c.fillStyle=q;c.fillRect(x,y,a,b);c.globalAlpha=1;},soft=(x,cols,k,y0,y1)=>{c.filter="blur(5px)";for(let i=0;i<k;i++){const a=20+r()*120,b=18+r()*90;box(x+r()*(W0-a*.6),y0+r()*(y1-y0),a,b,pick(cols),.28+.5*r());}c.filter="none";};
        c.fillStyle="#cbbd97";c.fillRect(0,0,w,h);
        for(let i=0;i<n;i++){const x=i*W0;c.save();c.beginPath();c.rect(x,0,W0,h);c.clip();
          if(i===0||i===6){soft(x,["#e3c58a","#e8b765","#d9d6bd"],9,h*.25,h*.7);}
          else if(i===1||i===5){box(x,0,W0,h,"#dba566");soft(x,["#e6b25c","#d98a45","#ead8a6"],14,0,h);box(x+W0*.36,0,W0*.28,h,"#171a1b");const g=c.createLinearGradient(x+W0*.36,0,x+W0*.64,0);g.addColorStop(0,"#0000");g.addColorStop(.45,"#8a7a5c70");g.addColorStop(1,"#0000");c.fillStyle=g;c.fillRect(x+W0*.36,0,W0*.28,h);}
          else if(i===2){box(x,0,W0,h*.2,"#df6f43");soft(x,["#e3a25a","#ecd07e"],7,h*.6,h*.9);const q=W0*.36,b=h*.17;for(let a=0;a<2;a++)for(let e=0;e<2;e++)box(x+18+a*q,h*(.24)+e*b,q,b,(a+e)%2?"#1f2224":"#ece9d8");}
          else if(i===3){soft(x,["#e9b23a","#e2762f","#f0c83f","#e8c987"],20,0,h*.7);for(let k=0;k<6;k++){c.strokeStyle="#d8402c";c.globalAlpha=.75;c.lineWidth=2+r()*6;c.beginPath();c.moveTo(x+r()*W0,r()*h*.7);c.lineTo(x+r()*W0,r()*h*.7);c.stroke();c.globalAlpha=1;}}
          else if(i===4){soft(x,["#f0cc35","#eda63a","#efd67f"],15,0,h*.55);}
          else{box(x,0,W0,h,"#dc9a5c",.7);soft(x,["#d9622f","#c94426","#e8a040","#e6dfc8"],16,0,h*.95);}
          c.restore();box(x-1.5,0,3,h,"#24282a");}
        for(let i=0;i<700;i++)box(r()*w,r()*h,2,3+r()*30,r()>.5?"#ffffff":"#000000",.05);
        for(let i=0;i<n;i++){if(i===1||i===5)continue;const x=w*(i+.5)/n,q=c.createRadialGradient(x,0,3,x,24,105);q.addColorStop(0,"#fffbe8d0");q.addColorStop(1,"#fff6dc00");c.fillStyle=q;c.fillRect(x-110,0,220,150);}},.30),
      inner=std("#1b1a19",.6,0,{emissive:"#3a3026",emissiveIntensity:.25}),[n0,n1]=NICHE,shade=lit("#b4561b",.45,"#ff7a24");Object.assign(M,{wash,inner,shade});
    back.pane(court,inner,n0,n1,0,CY,.02);plate(court,back,n0+.6,n1-.6,1.15,3.05,.12,wash);back.bar(court,inner,n0,n1,3.25,CY,0,2.4,true);for(let t=n0+.8;t<n1;t+=1.35)rod(court,lampM,back.at(t,3.24,1.5),back.at(t,3.22,1.5),.07,.07,12);
    for(const t of [n0,n1])back.bar(court,inner,t-.15,t+.15,0,CY,0,2.4,true,false);
    // desk of black marble with white veins, a strip of light at its foot, orange lamps on top
    for(const [a,b] of [[-2.6,3.4],[4.6,11]]){const w=wall([a,-3.65],[b,-3.65]);w.pane(court,nero,0,w.L,.2,1.08,0,(t,y)=>[t/3,y/1.5]);w.pane(court,gold,0,w.L,.08,.2,-.03);block(court,nero,a,b,.05,1.08,-4.3,-3.655,"uf");block(court,inner,a-.05,b+.05,1.08,1.12,-4.35,-3.6);
      for(const x of [a+.9,b-.9]){rod(court,steel,[x,1.12,-3.95],[x,1.34,-3.95],.02,.02,8);rod(court,shade,[x,1.32,-3.95],[x,1.62,-3.95],.13,.12,14);}for(let x=a+1.9;x<b-1.2;x+=1.5){block(court,inner,x-.2,x+.2,1.2,1.45,-4.22,-4.2);block(court,cream,x+.35,x+.55,1.12,1.3,-3.9,-3.88);}}
    // bright steel posts with a black rope before the desk
    const post=lit("#c9cccc",.10,"#dfe3e4",.2);post.metalness=.5;M.post=post;
    {const X=[-1.6,.2,2,5.4,7.2,9];X.forEach((x,i)=>{rod(court,post,[x,.06,-2.3],[x,1,-2.3],.032,.032,14);rod(court,post,[x,.06,-2.3],[x,.09,-2.3],.18,.16,20);rod(court,post,[x,1,-2.3],[x,1.04,-2.3],.042,.042,14);if(i%3<2){const q=X[i+1];let p=[x,.93,-2.3];for(let k=1;k<=10;k++){const u=k/10,n=[x+(q-x)*u,.93-1.9*u*(1-u),-2.3];rod(court,mull,p,n,.024,.024,6);p=n;}}});}
    // a panelled block with a wreath of light above, the long row of round lamps along the chain curtain (07.jpg)
    block(court,warm,14.2,16.2,.05,CY-.25,-5.4,-5,"u");for(const y of [1.35,2.65])block(court,bronze,14.19,16.21,y,y+.012,-5.41,-4.99);for(let x=17;x<25.6;x+=.42){const d=new T.Vector3(x,CY-.2,LZ+.55);rod(court,lampM,[d.x,d.y,d.z],[d.x,d.y-.02,d.z],.13,.13,10);}block(court,bronze,16.8,25.8,CY-.2,CY-.05,LZ+.3,LZ+.8);
    // the lounge beyond the desk: brown sofas and low tables, a lit counter, half a ring of pale wood standing over it. The ring is only on
    // the photograph of 2018 (13.jpg); chairs still show on the left of 07.jpg (2022-12). Places are estimated.
    {const oak=lit("#b98a55",.12,"#c98f50"),show=pic(512,256,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,"#f4f1e6");g.addColorStop(1,"#d5e2e4");c.fillStyle=g;c.fillRect(0,0,w,h);c.strokeStyle="#20262a";c.lineWidth=7;for(const l of [[0,90,170,90],[170,90,256,220],[256,220,342,90],[342,90,512,90],[256,220,256,256],[120,0,170,90],[392,0,342,90]]){c.beginPath();c.moveTo(l[0],l[1]);c.lineTo(l[2],l[3]);c.stroke();}},.55);Object.assign(M,{oak,show});
      for(const [x,z,L] of [[14.6,-1.9,2.3],[18.3,-3.1,2.3],[17.6,-.3,1.9]]){block(court,leather,x,x+L,.1,.44,z-.45,z+.45);block(court,leather,x,x+L,.44,.86,z+.27,z+.45);for(const e of [x,x+L-.18])block(court,leather,e,e+.18,.44,.66,z-.45,z+.27);for(let i=0;i<3;i++){const a=x+.2+(L-.4)*i/3+.012,b=x+.2+(L-.4)*(i+1)/3-.012;block(court,leather,a,b,.44,.52,z-.44,z+.2,"u");rod(court,leather,[a,.72,z+.2],[b,.72,z+.2],.12,.12,12);}
        for(const e of [x+.09,x+L-.09])rod(court,leather,[e,.66,z-.45],[e,.66,z+.36],.10,.10,14);rod(court,leather,[x,.86,z+.36],[x+L,.86,z+.36],.09,.09,14);for(const [e,g] of [[x+.12,z-.36],[x+L-.12,z-.36],[x+.12,z+.36],[x+L-.12,z+.36]])rod(court,steel,[e,.05,g],[e,.12,g],.03,.03,8);
        const t=new T.Mesh(new T.CylinderGeometry(.38,.38,.04,24),oak);t.position.set(x+L/2,.48,z-1);t.name="kowloon-hotel_table";t.castShadow=true;court.add(t);rod(court,mull,[x+L/2,.06,z-1],[x+L/2,.47,z-1],.04,.04,10);}
      const X=23.2,Z=.05;block(court,nero,X,X+.6,.05,1.08,Z-2.3,Z+1.6);block(court,oak,X-.06,X+.7,1.08,1.13,Z-2.35,Z+1.62);block(court,gold,X-.02,X-.005,.98,1.02,Z-2.2,Z+1.5);
      for(let i=0;i<4;i++){const y=.18+i*.2,h=Math.sqrt(Math.max(0,1.62-(1.32-y)**2))*.98;block(court,oak,X-.035,X-.012,y,y+.09,Z-.3-h,Z-.3+h);}
      const ring=new T.Mesh(new T.TorusGeometry(1.33,.075,8,56),oak);ring.scale.z=1.6;ring.rotation.y=Math.PI/2;ring.position.set(X-.05,1.42,Z-.3);ring.name="kowloon-hotel_ring";ring.castShadow=true;court.add(ring);
      block(court,inner,25.42,25.6,.05,CY-.3,-2.7,1.6,"");face(court,show,[[25.4,1.3,1.4],[25.4,1.3,-2.5],[25.4,2.9,-2.5],[25.4,2.9,1.4]].reverse(),[[1,1],[0,1],[0,0],[1,0]]);
      for(let i=0;i<5;i++){rod(court,steel,[25.1,1.0,-2.2+i*.75],[25.1,1.32,-2.2+i*.75],.07,.06,10);}block(court,inner,24.85,25.35,.05,1,-2.6,1.5);
      // lit shelves with bottles behind the counter, and a stand with our own picture beside the seats (07.jpg)
      for(const y of [1.0,1.13])block(court,oak,24.86,25.3,y,y+.02,-2.55,1.45);for(let i=0;i<26;i++){const z=-2.45+i*.15,h=.14+r()*.12;rod(court,pick([shade,steel,leafy,cream]),[25.0+r()*.16,1.15,z],[25.0+r()*.05,1.15+h,z],.032,.02,8);}for(let i=0;i<4;i++)rod(court,shade,[23.45,1.13,-1.9+i*1.05],[23.45,1.36,-1.9+i*1.05],.10,.09,14);
      rod(court,post,[16.6,.06,1.35],[16.6,.8,1.35],.025,.025,10);rod(court,post,[16.6,.06,1.35],[16.6,.08,1.35],.2,.2,18);{const w=wall([16.6,.95],[16.6,1.75]);w.bar(court,hoard,0,.8,.75,1.9,-.02,.02);poster(court,w,"bowls",.04,.76,.8,1.85,.045);}
      // a board on a stand by the doors, picture our own (07.jpg)
      rod(court,post,[-20.6,.06,.6],[-20.6,.8,.6],.025,.025,10);rod(court,post,[-20.6,.06,.6],[-20.6,.08,.6],.2,.2,18);const w=wall([-21,.62],[-20.2,.62]);w.bar(court,hoard,0,.8,.75,1.85,-.02,.02);poster(court,w,"tea",.04,.76,.8,1.8,.045);}
    // seats and low tables to the west, pots with shrubs
    for(let i=0;i<5;i++){const x=-25+i*3.6,z=-2.6-(i%2)*1.2;for(const [dx,dz,ry] of [[-.9,0,0],[.9,0,1]]){const a=x+dx-.42,b=x+dx+.42;block(court,leather,a,b,.12,.45,z-.42,z+.42);block(court,leather,ry?b-.16:a,ry?b:a+.16,.45,.95,z-.42,z+.42);for(const e of [-.42,.28])block(court,leather,a,b,.45,.66,z+e,z+e+.14);}
      rod(court,mull,[x,.06,z],[x,.52,z],.05,.05,8);const t=new T.Mesh(new T.CylinderGeometry(.42,.42,.04,24),marble);t.position.set(x,.54,z);t.name="kowloon-hotel_table";t.castShadow=true;court.add(t);}
    const leaf=(g,[x,y,z,t],l)=>{const u=t+(r()-.5)*1.6,d=(r()-.6)*l*.9,cx=Math.cos(u),cz=Math.sin(u),e=l*.17,p=(k,q,dy)=>[x+cx*l*k-cz*e*q,y+d*k+dy,z+cz*l*k+cx*e*q];face(g,pick(greens),[p(0,0,0),p(.45,1,.012),p(1,0,0),p(.45,-1,.012)]);};k.leaf=leaf;
    const shrub=(x,z,h=1.05)=>{const s=.28;for(const [y0,y1,a,b] of [[.05,h,s*.72,s]])face(court,greyPot,[[x-a,y0,z+a],[x+a,y0,z+a],[x+b,y1,z+b],[x-b,y1,z+b]]),face(court,greyPot,[[x+a,y0,z-a],[x-a,y0,z-a],[x-b,y1,z-b],[x+b,y1,z-b]]),face(court,greyPot,[[x+a,y0,z+a],[x+a,y0,z-a],[x+b,y1,z-b],[x+b,y1,z+b]]),face(court,greyPot,[[x-a,y0,z-a],[x-a,y0,z+a],[x-b,y1,z+b],[x-b,y1,z-b]]);
      for(let i=0;i<9;i++){const t=r()*6.3,l=.25+r()*.2;rod(court,bronze,[x,h-.05,z],[x+l*Math.cos(t),h+.3+r()*.45,z+l*Math.sin(t)],.012,.007,4);}
      for(let i=0;i<820;i++)leaf(court,(()=>{const t=r()*6.3,f=Math.acos(1-1.75*r()),R=.62*(.45+.55*Math.sqrt(r()))*(.86+.2*Math.sin(t*3+x)),dy=Math.cos(f);return [x+R*Math.sin(f)*Math.cos(t),h+.36+R*.95*dy,z+R*Math.sin(f)*Math.sin(t),t];})(),.12+r()*.09);};
    for(const x of [-3.4,2,10.6,16.1])shrub(x,GZ+.62);shrub(12.6,-4.6);shrub(-13,1.1);}
  leafy.side=green.side=young.side=T.DoubleSide;M.young=young;
  // bollards with a red cap along the forecourt (06.jpg), downlights under the stone skirt, planter leaves
  {const red=std("#b3202a",.4),chev=std("#ffffff",.5,0,{map:hk.canvas(256,256,(c,w,h)=>{c.fillStyle="#e0c81f";c.fillRect(0,0,w,h);c.fillStyle="#17181a";for(let y=-2;y<5;y++)for(const x of [0,w/2]){const a=y*h/3.5;c.beginPath();c.moveTo(x,a);c.lineTo(x+w/4,a+h*.16);c.lineTo(x+w/2,a);c.lineTo(x+w/2,a+h/7);c.lineTo(x+w/4,a+h*.16+h/7);c.lineTo(x,a+h/7);c.fill();}})});Object.assign(M,{chev,red});
    const tube=new T.CylinderGeometry(.095,.095,.80,24,1,true),cap=new T.SphereGeometry(.102,24,10,0,Math.PI*2,0,Math.PI/2),band=new T.CylinderGeometry(.102,.102,.10,24,1,true);
    for(const x of [-26,-17.4,-8.8,-.2,8.4,17,25.6])for(const [g,m,y] of [[tube,chev,.44],[band,red,.88],[cap,red,.93]]){const q=new T.Mesh(g,m);q.position.set(x,y,7.9);q.castShadow=true;q.name="kowloon-hotel_bollard";court.add(q);}
    for(let x=-34;x<36;x+=2.883){const z=5.6,y=K.DROP(z)-.01;rod(court,lampM,[x,y,z],[x,y-.02,z],.07,.07,8);}
    for(let i=0;i<900;i++)k.leaf(court,[-33.8+r()*4.4,1.43+r()*.42,6.72+r()*1.06,r()*6.3],.12+r()*.08);M.leaf.side=T.DoubleSide;}

  // ---- a wall with holes [a,b,y0,y1]
  const front=(g,w,m,L0,L1,Y0_,Y1,holes,d=0)=>{const xs=[...new Set([L0,L1,...holes.flatMap(h=>[h[0],h[1]])])].sort((a,b)=>a-b);
    for(let i=0;i<xs.length-1;i++){const [a,b]=[xs[i],xs[i+1]],cut=holes.filter(h=>h[0]<=a+1e-6&&h[1]>=b-1e-6).sort((p,q)=>p[2]-q[2]);let y=Y0_;for(const h of cut){if(h[2]>y)w.pane(g,m,a,b,y,h[2],d);y=Math.max(y,h[3]);}if(y<Y1)w.pane(g,m,a,b,y,Y1,d);}};

  // ---- ★ Nathan Road: the way into the arcade (08.jpg, 26 October 2022). t runs north from z = 9.
  const A0=4.5,A1=11.1,AH=3.18,AX=27.5,z_=t=>9-t;
  const jamb=std("#96918a",.35,.15);M.jamb=jamb;wall([39.58,-5.79],[41.13,-5.79]).pane(shops,blackStone,0,1.55,0,CEIL+.3);EN.pane(shops,blackStone,0,EN.L,3.12,5.32,-.04);const S0=A1+.42,S1=14.45;
  front(shops,EW,blackStone,0,EW.L,0,CEIL,[[A0,A1,0,AH],[S0,S1,.12,3.05]]);
  for(const [a,b] of [[A0-.09,A0-.002],[A1+.002,A1+.09]])EW.bar(shops,jamb,a,b,0,AH-.02,-.2,.08);
  // flat white bricks with deep dark joints (08.jpg; 03.jpg shows them running on to the corner)
  const brick=std("#ffffff",.45,0,{map:hk.canvas(512,512,(c,w,h)=>{c.fillStyle="#2f2d2b";c.fillRect(0,0,w,h);const n=12,B=h/n;for(let j=0;j<n;j++)for(let i=-1;i<3;i++){const x=(i+(j%2)*.5)*w/3+4,y=j*B,v=r()*16,g=c.createLinearGradient(0,y,0,y+B);g.addColorStop(0,`rgb(${226+v},${223+v},${216+v})`);g.addColorStop(1,`rgb(${196+v},${192+v},${184+v})`);c.fillStyle=g;c.fillRect(x,y+4,w/3-7,B-11);}})});M.brick=brick;brick.map.wrapS=brick.map.wrapT=T.RepeatWrapping;
  EW.bar(shops,mull,.5,A0-.32,0,3.5,0,.05);EW.pane(shops,brick,.52,A0-.34,.05,3.46,.11,(t,y)=>[t/1.2,y/1.26]);
  {const X0=37.1,z0=z_(S0),z1=z_(S1),pale=lit("#d6c9b0",.40,"#ffe2b0"),H=3.05,y0=.12;M.pale=pale;const B=wall([X0,z0],[X0,z1]);B.pane(shops,pale,0,B.L,y0,H);wall([39.6,z0],[X0,z0]).pane(shops,pale,0,39.6-X0,y0,H);wall([X0,z1],[39.6,z1]).pane(shops,pale,0,39.6-X0,y0,H);flat(shops,pale,[[X0,z0],[39.6,z0],[39.6,z1],[X0,z1]],y0+.005);flat(shops,ceil,[[X0,z0],[39.6,z0],[39.6,z1],[X0,z1]],H,false);
    EW.pane(shops,see,S0,S1,y0,H,-.02);for(const t of [S0,(S0+S1)/2,S1])EW.bar(shops,steel,t-.02,t+.02,y0,H-.01,-.05,.03,true,false);for(const y of [1.15,1.95])block(shops,M.white,X0+.02,X0+.42,y,y+.03,z1+.1,z0-.1);
    for(let i=0;i<4;i++)rod(shops,lampM,[38.6,H-.01,z0-.4-i*.7],[38.6,H-.03,z0-.4-i*.7],.07,.07,12);k.rack=()=>{for(const [x,y] of [[X0+.35,1.1],[X0+.35,2.0],[X0+1.35,1.62]])k.rail([x,z0-.2],[x,z1+.2],y);k.rail([X0+.5,z1+.35],[39.2,z1+.35],1.75);};}
  wall([36.6,GZ],[36.6,9]).pane(shops,blackStone,0,7.1,0,CEIL);{const s=wall([36.6,9],[39.6,9]);s.pane(shops,blackStone,0,3,0,CEIL);s.pane(shops,shutterM,.3,2.7,.05,3,.04);}
  {const plan=window.HK_PROPS.escalator.plan({rise:4.4,step:.8,flights:2,gap:.02}),zs=z_(A0),zn=z_(A1),south_=wall([39.6,zs],[AX,zs]),north_=wall([AX,zn],[39.6,zn]),end=wall([AX,1.02],[AX,zn]);
    floor(shops,marble,31.15,41.9,zn,zs,.05);floor(shops,marble,AX,31.15,zn,1.02,.05);flat(shops,mat,[[40,zs+.3],[41.8,zs+.3],[41.8,zn-.3],[40,zn-.3]],.10);
    south_.pane(shops,dusk,0,8.42,0,AH,-.5);wall([31.2,5.05],[31.2,4.4]).pane(shops,dusk,0,.65,0,AH);{const frost=std("#dfe2dc",.25,0,{transparent:true,opacity:.34,depthWrite:false,emissive:"#fff0d8",emissiveIntensity:.10});M.frost=frost;for(let t=.1;t<8.3;t+=2.05){south_.bar(shops,jamb,t-.018,t+.018,.05,AH-.03,-.02,.02,true,false);if(t<6.4)south_.pane(shops,frost,t+.02,t+2.03,.14,AH-.05,0);}south_.bar(shops,jamb,.1,8.4,.05,.14,-.03,.03);flat(shops,marble,[[31.15,zs+.5],[39.55,zs+.5],[39.55,zs],[31.15,zs]],.05);flat(shops,ceil,[[31.15,zs+.5],[39.55,zs+.5],[39.55,zs],[31.15,zs]],AH-.012,false);poster(shops,south_,"elegance",.5,1.5,1.0,2.4,.02);poster(shops,south_,"modern",2.6,3.6,1.0,2.4,.02);}end.pane(shops,warm,0,end.L,0,8.2);north_.pane(shops,cream,0,north_.L,0,8.2);
    // low ceiling over the entrance with a stepped tray, open above the flights going up
    flat(shops,ceil,[[35.4,zs],[39.6,zs],[39.6,zn],[35.4,zn]],AH-.012,false);flat(shops,ceil,[[31.15,zs],[35.4,zs],[35.4,1.1],[31.15,1.1]],AH-.012,false);wall([35.4,1.1],[35.4,zn]).pane(shops,cream,0,1.1-zn,AH,8.2);wall([AX,1.1],[35.4,1.1]).pane(shops,cream,0,35.4-AX,AH,8.2);flat(shops,ceil,[[AX,1.1],[35.4,1.1],[35.4,zn],[AX,zn]],8.2,false);
    for(const [x,z] of [[38.6,3.4],[38.6,.8],[38.6,-1.2],[36.4,2.6],[36.4,0]])rod(shops,lampM,[x,AH-.03,z],[x,AH-.05,z],.09,.09,12);
    // dark end wall of the landing going down, with an original picture for the restaurant below
    {const w=wall([31.2,zs-.05],[31.2,1.02]),rib=std("#ffffff",.7,0,{map:hk.canvas(64,512,(c,W,h)=>{c.fillStyle="#474240";c.fillRect(0,0,W,h);for(let y=0;y<h;y+=16){c.fillStyle="#2c2827";c.fillRect(0,y,W,3);c.fillStyle="#5d5753";c.fillRect(0,y+3,W,2);}})});M.rib=rib;plate(shops,w,0,w.L,.05,AH-.02,0,rib);flat(shops,dusk,[[31.2,1.02],[37.9,1.02],[37.9,zs-.35],[31.2,zs-.35]],.09);
      // the closed side of the flights going up: dark board with a broad white edge that climbs with the steps, down to the floor
      const at=t=>.06+plan.y(t),Z=1.035,ts=[];for(let t=1.1;t<6.38;t+=.33)ts.push(t);ts.push(6.38);
      for(let i=0;i+1<ts.length;i++){const a=ts[i],b=ts[i+1],q=t=>Math.min(AH-.03,at(t)+.10),l=t=>Math.max(.06,q(t)-.62),x=t=>37.6-t;face(shops,dusk,[[x(b),.05,Z],[x(a),.05,Z],[x(a),l(a),Z],[x(b),l(b),Z]]);face(shops,hoard,[[x(b),l(b),Z+.012],[x(a),l(a),Z+.012],[x(a),q(a),Z+.012],[x(b),q(b),Z+.012]]);}
      poster(shops,wall([31.2,Z],[37.6,Z]),"cafe",.25,2.35,.35,2.15,.03);}
    // green patches on the pale wall beside the flights, and the screen
    const tuft=pic(256,256,(c,w,h)=>{c.fillStyle="#2f5a24";c.fillRect(0,0,w,h);for(let i=0;i<1500;i++){c.strokeStyle=`hsl(${88+r()*22},${48+r()*18}%,${28+r()*28}%)`;c.lineWidth=2;const x=r()*w,y=r()*h;c.beginPath();c.moveTo(x,y);c.lineTo(x+(r()-.5)*14,y-4-r()*12);c.stroke();}},.18);M.tuft=tuft;
    const moss=[std("#5f9a35",.9),std("#4a8230",.9),std("#86b54a",.9)];moss.forEach((m,i)=>{m.side=T.DoubleSide;M["moss"+i]=m;});
    for(const [a,b,y0,y1] of [[1.9,3.3,2.5,3.5],[3.6,4.8,3.3,4.7],[5.0,6.2,2.3,3.7],[6.5,7.8,3.2,4.5],[8.0,9.0,2.2,3.3]]){north_.bar(shops,tuft,a,b,y0,y1,0,.05);
      for(let i=0,n=(b-a)*(y1-y0)*560;i<n;i++){const t=a-.03+r()*(b-a+.06),y=y0-.03+r()*(y1-y0+.06),u=r()*6.3,l=.05+r()*.05,p=(q,o,d)=>north_.at(t+Math.cos(u)*q-Math.sin(u)*o,y+Math.sin(u)*q+Math.cos(u)*o,d),d=.05+r()*.05;face(shops,moss[Math.floor(r()*3)],[p(0,-.014,d),p(l,0,d+.05),p(0,.014,d)]);}}
    const screen=pic(640,360,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,"#3aa3d8");g.addColorStop(1,"#bfe4f2");c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle="#ffffffb0";c.beginPath();c.ellipse(w*.62,h*.4,150,96,-.3,0,7);c.fill();c.fillStyle="#1d5d86";for(let i=0;i<3;i++)for(let j=0;j<2;j++){c.beginPath();c.ellipse(w*.72+i*44,h*.24+j*70,17,24,0,0,7);c.fill();}c.fillStyle="#143d58";c.font=`700 54px ${fonts.latin}`;c.fillText("KPM",36,86);c.fillStyle="#fff";c.fillRect(0,h*.72,w,h*.28);c.fillStyle="#2a6f97";c.fillRect(36,h*.78,300,20);c.fillStyle="#e8862e";c.fillRect(36,h*.88,220,20);},.75);M.tv=screen;
    north_.bar(shops,mull,9.3,11.7,1.15,2.65,0,.1);plate(shops,north_,9.38,11.62,1.22,2.58,.13,screen);
    // escalators: two down on the left, two up on the right
    const steps={hk,step:.8,flights:2,gap:.02,balustrade:"glass"};
    const up=window.HK_PROPS.escalator({...steps,rise:4.4,directions:["up","up"],light:"skirt"});up.position.set(37.6,.06,-.45);up.rotation.y=Math.PI;up.name="kowloon-hotel_up";shops.add(up);
    const down=window.HK_PROPS.escalator({...steps,rise:4.4,directions:["down","down"]});down.position.set(38.2-(plan.length??9.6),-4.34,2.9);down.name="kowloon-hotel_down";shops.add(down);
    // nothing may stand below the pavement: the lower ends are closed at street level
    for(const e of [up,down]){e.updateMatrixWorld(true);const v=new T.Vector3();e.traverse(q=>{if(!q.isMesh||q.isInstancedMesh)return;const g=q.geometry=q.geometry.clone(),a=g.attributes.position,back=new T.Matrix4().copy(q.matrixWorld).invert();for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i).applyMatrix4(q.matrixWorld);if(v.y<.02){v.y=.02;v.applyMatrix4(back);a.setXYZ(i,v.x,v.y,v.z);}}});}
    // blue and white sheets on the outer balustrades of the flights going up; plates without words at their feet
    const sheet=pic(1024,128,(c,w,h)=>{c.fillStyle="#cfe6ee";c.fillRect(0,0,w,h);c.font=`700 60px ${fonts.latin}`;for(let i=0;i<4;i++){c.fillStyle="#2b6d92";c.fillText("KPM",40+i*256,84);c.fillStyle="#3f93bd";c.beginPath();c.arc(224+i*256,64,38,0,7);c.fill();}},.5);M.sheet=sheet;
    {const X=t=>37.6-t,n=14,l0=.9,l1=(plan.length??9)-1.2,half=(plan.width??2.9)/2;for(const [z,out] of [[-.45+half+.015,1],[-.45+.02,1],[-.45-.02,-1],[-.45-half-.015,-1]])for(let i=0;i<n;i++){const a=l0+(l1-l0)*i/n,b=l0+(l1-l0)*(i+1)/n,A=.06+plan.y(a),B=.06+plan.y(b),q=[[X(b),B+.16,z],[X(a),A+.16,z],[X(a),A+.82,z],[X(b),B+.82,z]],u=[[1-(i+1)/n,0],[1-i/n,0],[1-i/n,1],[1-(i+1)/n,1]];face(shops,sheet,out>0?q:[q[1],q[0],q[3],q[2]],out>0?u:[u[0],u[1],u[2],u[3]]);}}
    for(const z of [1.35,-.45,-2]){rod(shops,steel,[38.7,.06,z],[38.7,1.15,z],.025,.025,8);rod(shops,steel,[38.7,.06,z],[38.7,.09,z],.17,.17,16);block(shops,hoard,38.72,38.74,1.05,1.32,z-.2,z+.2);}
  }
  // the pale beam with the arcade's name, lit from behind; gold cove above it
  EW.bar(shops,M.white,A0-.35,A1+.5,AH-.03,AH+.56,.004,.35);
  {const d=.375,y=AH+.17,B=A0-.35,geo='"Avenir Next","Futura","Century Gothic","Helvetica Neue",Arial,sans-serif',o={side:"#54585e",deep:.035,spread:true,halo:"#86bbff"};
    letters(shops,EW,"THE KOWLOON HOTEL",B+.10,B+3.18,y+.005,y+.215,d,"#1c1d22",geo,400,o);letters(shops,EW,"購物商場",B+3.62,B+4.78,y-.02,y+.23,d,"#1c1d22",fonts.hei,500,{...o,halo:"#b9d4ff"});
    letters(shops,EW,"KPM",B+5.03,B+5.54,y,y+.21,d,"#c58a3c",geo,700,{side:"#7a5526"});letters(shops,EW,"九龍半島醫學中心",B+5.98,B+7.26,y+.01,y+.18,d,"#7a5236",fonts.hei,600,{side:"#3b271a"});
    const disc=new T.Mesh(new T.CylinderGeometry(.15,.15,.05,28),std("#a02b33",.5));disc.rotation.set(0,0,Math.PI/2);disc.position.set(...EW.at(B+3.38,y+.11,d+.01));disc.name="kowloon-hotel_disc";shops.add(disc);}
  for(const [x0,x1,z0,z1] of [[40.0,40.06,-5.4,8.6],[41.5,41.56,-5.4,8.6]])block(shops,gold,x0,x1,CEIL-.08,CEIL-.06,z0,z1);for(let z=8;z>-5.5;z-=1.7)rod(shops,lampM,[40.8,CEIL-.05,z],[40.8,CEIL-.08,z],.08,.08,12);
  flat(shops,M.grey,[[39.6,-5.8],[41.85,-5.8],[41.85,9.05],[39.6,9.05]],CEIL-.03,false);flat(shops,soffitDark,[[40.06,-5.4],[41.5,-5.4],[41.5,8.6],[40.06,8.6]],CEIL-.055,false);
  // ---- the clothes shop ST (16.jpg, 1 February 2023): glass to the ground, tubes of light, rails, four lit cases beside the door
  {const L=EN.L,H=3.17,D=4.6,X0=41.1-D,at=(t,y,d)=>EN.at(t,y,d),shopWarm=lit("#cfa870",.62,"#f0b765"),shopFloor=lit("#8e7250",.26,"#c98f4a",.35);Object.assign(M,{shopWarm,shopFloor});
    const zN=-17.42;wall([X0,-5.9],[X0,zN]).pane(shops,shopWarm,0,-zN-5.9,0,H);wall([41.1,-5.9],[X0,-5.9]).pane(shops,shopWarm,0,D,0,H);wall([X0,zN],[41.1,zN]).pane(shops,shopWarm,0,D,0,H);flat(shops,shopFloor,[[X0,-5.9],[41.1,-5.9],[41.1,zN],[X0,zN]],.06);flat(shops,ceil,[[X0,-5.9],[41.1,-5.9],[41.1,zN],[X0,zN]],H,false);
    const glassy=[[.35,4.1],[7.2,9.2],[9.35,11.7]],door=[4.25,5.55];
    for(const [a,b] of glassy){EN.pane(shops,see,a,b,.22,H);EN.bar(shops,mull,a,b,.05,.22,-.05,.05,false);for(const t of [a,b])EN.bar(shops,mull,t-.05,t+.05,0,H,-.06,.05,true,false);}
    EN.bar(shops,mull,door[0]-.06,door[0]+.02,0,H,-.06,.05);EN.bar(shops,mull,door[1]-.02,door[1]+.06,0,H,-.06,.05);
    for(const t of [door[0]+.12,door[1]-.12]){const p=at(t,0,-.35);block(shops,M.white,p[0]-.25,p[0]+.25,.06,1.6,p[2]-.03,p[2]+.03);}
    for(const [a,b] of [[0,.36],[5.5,5.66],[7.1,7.22],[9.18,9.37],[11.68,L]])EN.bar(shops,mull,a,b,0,H,-.08,.04);
    // the wall of lit cases, a coat or a dress in each
    EN.pane(shops,shopWarm,5.62,7.15,0,H,0);
    [[5.72,.45],[6.44,.45],[5.72,1.75],[6.44,1.75]].forEach(([t,y],i)=>{const m=pic(256,460,(c,w,h)=>{const g=c.createRadialGradient(w/2,h*.4,20,w/2,h*.5,h*.6);g.addColorStop(0,"#fff0c4");g.addColorStop(1,"#d9a552");c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle=["#26272d","#efe7d6","#5b6a4a","#b59a78"][i];c.beginPath();c.moveTo(w*.38,h*.2);c.lineTo(w*.62,h*.2);c.lineTo(w*.8,h*.36);c.lineTo(w*.74,h*.62);c.lineTo(w*.66,h*.48);c.lineTo(w*(i%2?.78:.66),h*.86);c.lineTo(w*(i%2?.22:.34),h*.86);c.lineTo(w*.34,h*.48);c.lineTo(w*.26,h*.62);c.lineTo(w*.2,h*.36);c.fill();c.strokeStyle="#0003";c.lineWidth=3;for(let j=0;j<5;j++){c.beginPath();c.moveTo(w*(.42+j*.04),h*.4);c.lineTo(w*(.36+j*.07),h*.84);c.stroke();}},.6);M["case"+i]=m;EN.bar(shops,M.white,t-.05,t+.66,y-.05,y+1.17,0,.07);plate(shops,EN,t,t+.61,y,y+1.12,.10,m);});
    // rails with clothes, each on its own hanger
    const cloth=["#33353c","#a3303f","#d8cdb2","#5f7554","#efeadd","#b07a45","#3f5a8c","#c98a96"].map((c,i)=>{const m=std(c,.95);m.side=T.DoubleSide;M["cloth"+i]=m;return m;});
    // rail from p to q (x, z) at height y, clothes across it
    function rail(p,q,y){const w=wall(p,q);rod(shops,mull,w.at(0,y),w.at(w.L,y),.018,.018,8);for(const t of [0,w.L])rod(shops,mull,w.at(t,.06),w.at(t,y),.018,.018,8);let m=pick(cloth);
      for(let t=.08;t<w.L-.05;t+=.055+r()*.04){if(r()>.55)m=pick(cloth);const h=.6+r()*.5,e=.2+r()*.05,j=(r()-.5)*.03;face(shops,m,[w.at(t+j,y-.06-h,-e*.9),w.at(t,y-.06-h,e*.9),w.at(t,y-.2,e),w.at(t,y-.05,.03),w.at(t,y-.05,-.03),w.at(t,y-.2,-e)]);}}
    for(const [t0,t1,d] of [[.6,3.9,-2.1],[.7,3.9,-3.2],[.5,3.9,-4.3],[6,9,-3.9],[6.2,9,-2.9],[7.4,11.4,-2.1],[9.4,11.4,-3.2],[9.3,11.5,-4.3]]){const p=at(t0,0,d),q=at(t1,0,d);rail([p[0],p[2]],[q[0],q[2]],1.72);}
    const tubeM=new T.MeshBasicMaterial({color:new T.Color(1.7,1.42,.95),toneMapped:false});
    // tubes of light standing and leaning in the windows
    for(const [t,l] of [[.9,0],[1.7,.18],[2.6,-.12],[3.6,.08],[7.6,.1],[8.6,-.1],[10,.15],[11.2,0]]){rod(shops,tubeM,at(t,.25,-.9),at(t+l,2.95,-1.1),.032,.032,10);}for(const [t,y] of [[1.1,1.9],[2.3,1.3],[8,1.6],[9.8,2.1]])rod(shops,tubeM,at(t,y,-.95),at(t+1.1,y+.05,-.95),.032,.032,10);
    // figures in the windows
    const skin=std("#d8cfc2",.5),lathe=(pts,m,x,y,z)=>{const q=new T.Mesh(new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),18),m);q.position.set(x,y,z);q.name="kowloon-hotel_figure";q.castShadow=true;shops.add(q);};
    [[1.3,0],[3.1,1],[7.9,3],[9.9,6],[11.1,4]].forEach(([t,c])=>{const [x,,z]=at(t,0,-1.35);lathe([[.17,0],[.2,.25],[.15,.62],[.19,.85],[.17,1.02],[.05,1.08]],cloth[c],x,.62,z);lathe([[.045,0],[.05,.08],[.095,.17],[.10,.27],[.06,.36],[0,.38]],skin,x,1.68,z);for(const e of [-.08,.08])rod(shops,skin,[x,.08,z+e],[x,.66,z+e],.045,.07,8);rod(shops,mull,[x,.06,z],[x,.08,z],.22,.22,18);});
    for(let t=.6;t<L-.4;t+=1.2)for(const d of [-1.4,-3.2])rod(shops,lampM,at(t,H-.01,d),at(t,H-.03,d),.07,.07,10);
    // counter at the back
    {const p=at(5.3,0,-3.9);block(shops,cream,p[0]-.35,p[0]+.35,.06,1.02,p[2]-1.2,p[2]+1.2,"u");}
    // name on the black band: broken strokes of light, S over its lower half, t over a short upright (16.jpg)
    letters(shops,EN,"St",5.68,6.28,3.32,4.12,.86,"#fff3cf",fonts.latin,300,{glow:1.3,side:"#a87c3a",deep:.04,halo:"#ffcf70",extra:(c,W,h,col)=>{c.strokeStyle=col;c.lineWidth=17;c.lineCap="butt";const p=d=>{c.beginPath();d();c.stroke();};c.setTransform(W/192,0,0,1,0,0);
      p(()=>{c.moveTo(86,18);c.bezierCurveTo(30,22,24,74,60,112);});p(()=>{c.moveTo(66,132);c.bezierCurveTo(98,170,84,226,34,236);});p(()=>{c.moveTo(136,16);c.lineTo(136,112);});p(()=>{c.moveTo(104,60);c.lineTo(178,60);});p(()=>{c.moveTo(136,132);c.lineTo(136,238);});p(()=>{c.moveTo(108,152);c.lineTo(138,134);});}});
    k.rail=rail;k.rack?.();}

  // ---- Hankow Road (01.jpg, 17 December 2022). t runs south from z = -9.5.
  {const z=t=>-9.5+t,holes=[[6.9,8.9,0,4.3],[10.7,13.7,0,3.45]];
    front(shops,WW,blackStone,0,WW.L,0,CEIL,holes);
    {const [a,b]=holes[0],h=3.0,rib=std("#ffffff",.5,.1,{map:hk.canvas(64,1024,(c,w,H)=>{c.fillStyle="#e2dfd6";c.fillRect(0,0,w,H);const n=24;for(let i=0;i<n;i++){const y=i*H/n;c.fillStyle="#6b6862";c.fillRect(0,y,w,7);c.fillStyle="#b9b6ac";c.fillRect(0,y+7,w,5);}})}),dark=std("#ffffff",.6,.1,{map:hk.canvas(64,256,(c,w,H)=>{c.fillStyle="#26241f";c.fillRect(0,0,w,H);for(let y=0;y<H;y+=18){c.fillStyle="#4a463e";c.fillRect(0,y,w,7);}})});Object.assign(M,{shutter:rib,slats:dark});
      plate(shops,WW,a,b,.05,h,-.12,rib);plate(shops,WW,a,b,h,4.3,-.12,dark);WW.bar(shops,mull,a,b,h-.05,h+.05,-.12,-.02,false);for(const t of [a,b])WW.bar(shops,bronze,t-.05,t+.05,0,4.32,-.12,.05);WW.bar(shops,bronze,a,b,4.26,4.34,-.12,.05);}
    // two boards and two narrow white strips (01.jpg); the drawing of a raised arm and a patterned dress is our own
    const lady=pic(400,640,(c,w,h)=>{c.fillStyle="#e4e0d6";c.fillRect(0,0,w,h);c.lineCap=c.lineJoin="round";c.strokeStyle="#b98d86";c.lineWidth=4;const p=l=>{c.beginPath();c.moveTo(l[0],l[1]);for(let i=2;i<l.length;i+=4)c.quadraticCurveTo(l[i],l[i+1],l[i+2],l[i+3]);c.stroke();};
      p([130,20,150,110,190,170,230,240,262,262,300,220,318,120]);p([165,20,190,100,222,150,250,190,270,196,286,150,290,60]);p([190,170,170,260,196,330]);p([262,262,300,300,292,340]);c.save();c.beginPath();c.moveTo(192,326);c.quadraticCurveTo(250,350,296,336);c.quadraticCurveTo(330,470,356,640);c.lineTo(140,640);c.quadraticCurveTo(160,470,192,326);c.clip();c.fillStyle="#d6cbb4";c.fillRect(0,300,w,340);for(let i=0;i<330;i++){c.fillStyle=pick(["#8d7a58","#4b463c","#a9875a","#efe8d6"]);c.beginPath();c.ellipse(130+r()*230,320+r()*320,3+r()*8,2+r()*4,r()*3,0,7);c.fill();}c.restore();
      c.fillStyle="#c0392f";for(let i=0;i<4;i++)c.fillRect(20+i*14,150+r()*20,8,70);},.12);M.lady=lady;
    for(const [a,b,m] of [[2.1,3.3,"board"],[3.75,5.65,"lady"]]){WW.bar(shops,bronze,a-.06,b+.06,.05,3.36,0,.05);k["put_"+m]=()=>plate(shops,WW,a,b,.12,3.3,.085,M[m]);}
    for(const [a,b] of [[5.95,6.35],[9.45,10.1]])WW.bar(shops,hoard,a,b,.1,3.2,0,.05);
    // mouth of the arcade: dark, a lit ceiling, glass doors standing open, steps' landing behind
    {const [a,b]=holes[1],D=4.2,q=(m,...p)=>face(shops,m,p.map(e=>WW.at(...e)));floor(shops,marble,-41.4,-41.3+D,z(a),z(b),.05);q(ceil,[a,3.2,-D],[b,3.2,-D],[b,3.2,0],[a,3.2,0]);q(dusk,[a,0,0],[a,0,-D],[a,3.45,-D],[a,3.45,0]);q(dusk,[b,0,-D],[b,0,0],[b,3.45,0],[b,3.45,-D]);WW.pane(shops,mull,a,b,0,3.45,-D);
      const smoke=std("#0c0e10",.06,.2,{transparent:true,opacity:.72,depthWrite:false});M.smoke=smoke;
      for(const [p,e] of [[a+.1,a+1],[a+1.02,a+1.98],[a+2,b-.1]]){WW.pane(shops,smoke,p,e,.1,3.2,-.16);for(const t of [p,e])WW.bar(shops,mull,t-.025,t+.025,.05,3.2,-.2,-.12,true,false);WW.bar(shops,mull,p,e,.05,.14,-.2,-.12);}rod(shops,steel,WW.at(a+1.14,.85,-.08),WW.at(a+1.14,1.5,-.08),.014,.014,8);
      WW.bar(shops,mull,a,b,3.2,3.45,-.2,.03);for(const t of [a+.06,b-.06])WW.bar(shops,steel,t-.05,t+.05,0,3.3,-.1,.05);for(const d of [-1,-2.4,-3.6])for(const t of [a+.8,b-.8])rod(shops,lampM,WW.at(t,3.19,d),WW.at(t,3.17,d),.08,.08,12);
      for(const t of [a+.9,b-.9])rod(shops,steel,WW.at(t,.95,-1.6),WW.at(t,.35,-3.9),.03,.03,8);poster(shops,WW,"tea",a+.5,a+1.5,.9,2.4,-D+.05);poster(shops,WW,"elegance",a+1.8,a+2.6,.9,2.1,-D+.05);}
    // the sign over it: a plain escalator pictogram; no operator's mark, and the two Chinese lines, unreadable on 01.jpg at full size, stay out
    const sign=pic(1024,400,(c,w,h)=>{c.fillStyle="#f1f0ec";c.fillRect(0,0,w,h);c.fillStyle="#7a3038";c.textAlign="center";c.font=`600 34px ${fonts.latin}`;c.fillText("THE KOWLOON HOTEL",w/2,54);c.font=`500 44px ${fonts.latin}`;c.fillText("SHOPPING ARCADE",w/2,100);c.fillStyle="#1d1d1f";
      c.strokeStyle="#1d1d1f";c.lineWidth=15;c.lineCap="round";c.beginPath();c.moveTo(190,190);c.lineTo(232,190);c.lineTo(318,276);c.lineTo(362,276);c.stroke();c.beginPath();c.arc(262,178,13,0,7);c.fill();c.lineWidth=11;c.beginPath();c.moveTo(372,196);c.lineTo(372,248);c.moveTo(352,230);c.lineTo(372,252);c.lineTo(392,230);c.stroke();c.font=`600 40px ${fonts.latin}`;c.fillText("Shop B1-B3",280,352);c.font=`600 40px ${fonts.latin}`;c.fillText("B2",744,352);},.45);M.sign=sign;
    WW.bar(shops,M.white,10.8,13.7,3.62,4.82,0,.16);plate(shops,WW,10.84,13.66,3.66,4.78,.19,sign);
    // pale boards in front of an empty shop, seams and a soft red pattern; the drawing round the corner is our own
    const flowers=pic(512,768,(c,w,h)=>{c.fillStyle="#ece8df";c.fillRect(0,0,w,h);for(let i=0;i<46;i++){const x=r()*w,y=h*(.2+.8*r()),s=14+r()*38;c.strokeStyle=c.fillStyle=pick(["#b5343c","#d98a86","#7c8a62","#3a3a3a","#c9a08a"]);c.lineWidth=2.4;c.globalAlpha=.75;for(let p=0;p<6;p++){c.beginPath();c.ellipse(x+Math.cos(p*1.05)*s*.5,y+Math.sin(p*1.05)*s*.5,s*.46,s*.24,p*1.05,0,7);i%3?c.stroke():c.fill();}c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+20,y+60,x-10+r()*30,y+120);c.stroke();}c.globalAlpha=1;},.12);
    const board=pic(512,512,(c,w,h)=>{c.fillStyle="#dcd9d1";c.fillRect(0,0,w,h);c.fillStyle="#c9c5bb";c.fillRect(w*.5,0,2,h);c.fillStyle="#c98d8a";c.font=`600 26px ${fonts.latin}`;c.textAlign="center";c.fillText("THE KOWLOON HOTEL",w*.5,120);c.font=`400 34px ${fonts.latin}`;c.fillText("SHOPPING ARCADE",w*.5,162);c.strokeStyle="#d9b4b0";c.lineWidth=3;for(let i=0;i<9;i++){c.beginPath();c.arc(w*(.1+i*.1),h*.86+((i%2)*18),22+i*2,Math.PI,0);c.stroke();}},.12);Object.assign(M,{flowers,board});k.put_board();k.put_lady();
    WW.bar(shops,hoard,13.9,16.5,.05,3.5,0,.07);plate(shops,WW,13.92,16.48,.07,3.48,.10,board);
    WW.pane(shops,mull,16.7,18.1,.05,3.4,.03);WW.bar(shops,steel,17.38,17.42,.05,3.4,.03,.05);
    WS.pane(shops,blackStone,0,WS.L,0,CEIL);WS.bar(shops,hoard,1.2,4.7,.05,3.55,0,.07);plate(shops,WS,1.22,4.68,.07,3.53,.10,flowers);
    wall([-35.5,8.7],[-35.5,GZ]).pane(shops,blackStone,0,6.8,0,CEIL);for(let t=1;t<18;t+=2.4)rod(shops,lampM,[-41.6,CEIL-.01,z(t)],[-41.6,CEIL-.03,z(t)],.07,.07,10);}

  // ---- roof: seams of the deck, a trunk of pipes, posts under the cradle's rails
  for(let x=-38;x<40;x+=4.8)block(groups.roof,M.cope,x-.02,x+.02,TOP-.55,TOP-.535,-6,6);for(let x=-38;x<39;x+=2.883){for(const z of [5.8,-5.35]){if(z<0&&((x>10.4&&x<23.8)||(x<-22.4&&x>-30.4)))continue;rod(groups.roof,M.cope,[x,TOP-.55,z],[x,TOP+.14,z],.045);}}
};
// Stains as on 01.jpg to 03.jpg: thin upright runs on the stone ends, darker at the foot; glass has its own in the mirror shader.
window.KowloonHotelAge=(root,hk,M)=>{
  const aged=window.HK_PROPS.weather({hk}),soft={patch:0,grain:.05,foot:0};
  aged(M.stone,"stone",{...soft,runs:.30,broad:.07});aged(M.core,"stone",{...soft,runs:.38,broad:.14});aged(M.skirt,"stone",{...soft,runs:.12,broad:.08});aged(M.base,"stone",{runs:.4,foot:.3,broad:.12});
  for(const m of [M.frame,M.grey,M.rim,M.white,M.cope])if(!m.map)aged(m,"paint",{broad:0,patch:0,grain:0,foot:0,runs:.22,top:.3});
  for(const m of [M.blackStone])aged(m,"shade");
  aged(M.deck,"tile",{top:.55});aged(M.roofing,"tile",{top:.5});aged(M.paving,"shade");
  aged.finish(root);
};
