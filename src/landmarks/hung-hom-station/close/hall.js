// What stands in the concourse, and what one sees only from near: near models only.
// Places marked P were read off three photographs of the hall whose cameras were solved on the ribs and columns
// (2022-05-20 from the north landing, 2023-11-11 from door C1, 2026-03 from the south landing), to about 0.3 m.
// The rest follows the station plan of 2026-02 and single photographs; studio/landmarks/hung-hom-station.md says which is which.
window.buildHungHomHall=K=>{
  const {T,hk,clad,root,detail,hall,roof,walls,fronts,mat,box,mesh,ruled,steps,troughs,L,S,N,WALL,BACK,DECK,BOX,OVAL,INNER,RIBS,skyTop,soffit,rim,FILM,SHOPS,red_,rimLight,boxFace,boxDisc,shade,M}=K;
  const P=window.HK_PROPS,rnd=hk.rng(2214),dummy=new T.Object3D();
  const many=(geometry,material,list,parent=hall)=>{const o=new T.InstancedMesh(geometry,material,list.length);list.forEach(([x,y,z,ry=0,sx=1,sy=1,sz=1],i)=>{dummy.position.set(x,y,z);dummy.rotation.set(0,ry,0);dummy.scale.set(sx,sy,sz);dummy.updateMatrix();o.setMatrixAt(i,dummy.matrix);});parent.add(o);return o;};
  // Soft shade on the floor under things that stand on it.
  const shades=[],shaded=(x,z,w,d,a=1)=>shades.push([x,.0605+.00001*shades.length,z,0,w,1,d]);
  const tube=(r,h,seg=20,open=true)=>new T.CylinderGeometry(r,r,h,seg,1,open);
  const SKYLIGHT={value:1};
  const glow=(color,i)=>mat(color,.5,0,{emissive:color,emissiveIntensity:i});

  // ---- Surfaces ------------------------------------------------------------------------------------------------
  const steel=mat("#b9b8b3",.35,.3),navy=mat("#1d2430",.5),black=mat("#151617",.6),studs=mat("#3a3733",.75),seat=mat("#232427",.5),clad_=mat("#e4e3de",.4,.02),red=mat("#8e1f2b",.5),purple=mat("#6a3a8c",.5),
    mosaic=mat("#5a2a2e",.5),pit=mat("#3c3d3c",.55,.1),veil=mat("#2f7a66",.15,0,{transparent:true,opacity:.26,side:T.DoubleSide,depthWrite:false}),menu=mat("#ffffff",.5),frost=mat("#8dbba9",.3,0,{transparent:true,opacity:.62,side:T.DoubleSide,depthWrite:false}),liftGlass=mat("#1f4a40",.15,0,{transparent:true,opacity:.72,side:T.DoubleSide}),
    white=glow("#fff8ea",.9),warm=glow("#ffd9a0",.8),strip=glow("#f4f1ff",.9),screen=glow("#3f6f9a",.5),exitGreen=glow("#1f9a55",.5),table=mat("#d8d2c6",.5),wood=mat("#6b4f38",.6),unit=mat("#c7ccc8",.5,.05);
  // Menu boards: dark, with pale lines of no particular text.
  {const t=hk.canvas(512,128,(c,w,h)=>{c.fillStyle="#1d2226";c.fillRect(0,0,w,h);const q=hk.rng(9);for(let i=0;i<4;i++){const x=12+i*126;c.fillStyle=["#b78a52","#8d9a86","#a3593f","#c9b68a"][i];c.fillRect(x,16,38,38);c.fillStyle="#cfcabb";for(let k=0;k<7;k++)c.fillRect(x+(k<3?46:0),18+k*14,(k<3?30:60)+q()*30,4);}});menu.map=menu.emissiveMap=t;menu.emissive.set("#ffffff");}
  const street=P.street({hk,detail});
  street.steel(steel,{tint:[.72,.72,.7],blur:.12,key:"hhs-a"});street.steel(M.steelDoor,{tint:[.8,.79,.77],blur:.05,key:"hhs-b"});street.steel(M.band,{tint:[.66,.64,.6],blur:.14,key:"hhs-c"});
  clad.tile(M.maroon,{color:"#6d1b25",grout:"#3f1016",size:[1600,1180],joint:10,gloss:.25});
  // ---- The light of the hall ---------------------------------------------------------------------------------------------
  // The viewer's sun does not reach in here as it does in the photographs, so the surfaces carry the light themselves: day falls in
  // through the road side and the glass strips, and it gets dim and warm under the upper floor. Tones are given as they look on the
  // screen, read off three photographs (2022-05, 2023-11, 2026-03).
  const DAY={value:1},tone=hex=>({value:clad.light(hex)}),RIM={value:Array.from({length:18},(_,i)=>rim(-74.5+8.12*i))},{eye,onMap}=hk.view;
  const ROOM={hhDay:DAY,hhRim:RIM,hhEye:{value:eye},hhAtlas:onMap,hhSkyC:tone("#eef4f3"),hhTown:tone("#b4cccd"),hhCeil:tone("#bbb3a3"),hhRibC:tone("#6d7377"),hhRed:tone("#6e1c26"),hhPale:tone("#d6d9d8"),hhWarm:tone("#dbb183"),hhLow:tone("#8d8474"),hhBlack:tone("#25272a"),hhNight:tone("#2b3338")};
  const ROOM_=`float hkNoise(vec2);uniform float hhDay;uniform float hhRim[18];uniform vec3 hhEye,hhSkyC,hhTown,hhCeil,hhRibC,hhRed,hhPale,hhWarm,hhLow,hhBlack,hhNight;uniform bool hhAtlas;
    float hhEdge(float x){float q=clamp((x+74.5)/8.12,0.,16.99);int i=int(q);return mix(hhRim[i],hhRim[i+1],fract(q));}
    float hhUnder(vec3 p){return p.y<3.9?smoothstep(1.2,-3.6,p.z-hhEdge(p.x)):0.;}
    #define hhEyeIs (hhAtlas?hhEye:cameraPosition)
    #define hhRay() normalize((hkLocal*vec4(isOrthographic?-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):hkWorld-hhEyeIs,0.)).xyz)
    #define hhFace() normalize((hkLocal*vec4(inverseTransformDirection(normal,viewMatrix),0.)).xyz)
    float hhIn(float x,float a,float b,float w){return smoothstep(a-w,a+w,x)*(1.-smoothstep(b-w,b+w,x));}
    // Line of half width h once every P, seen through a blur w.
    float hhLine(float x,float P,float h,float w){float d=abs(fract(x/P+.5)-.5)*P;return (1.-smoothstep(max(0.,h-w),h+w,d))*min(1.,h*2./(h+w));}
    // What stands across the road, seen from inside: bright sky over pale fronts with rows of windows.
    vec3 hhOut(vec3 r){float u=atan(r.x,abs(r.z)+.001)*9.,v=r.y*13.,c=floor(u),h=1.1+2.2*hkNoise(vec2(c,3.));vec2 g=vec2(u*3.,v*2.6);
      vec3 wall=hhTown*(.72+.5*hkNoise(vec2(c,8.)))*mix(1.,.68+.3*hkNoise(floor(g)),step(.3,fract(g.y))*step(.2,fract(g.x)));
      return mix(hhNight,mix(wall,hhSkyC,smoothstep(h-.12,h+.12,v)),hhDay);}
    // What a ray r from p meets in the hall: roof with its strips of glass and lamps, road side, red boxes, columns, shops, upper floor.
    vec3 hhSee(vec3 p,vec3 r,float rough){
      r.y=max(r.y,.015);float night=mix(1.1,1.,hhDay),t=(11.9-p.y)/r.y,best=t,w=rough*t*1.5+.15;vec3 q=p+r*t;float s=mod(q.x-74.2,16.456);
      vec3 sky=mix(hhNight,hhSkyC,hhDay),c=mix(hhCeil*mix(.78,1.1,s/12.),sky*.95,hhIn(s,13.,15.05,w)*min(1.,2./(.6+w)));
      c=mix(c,hhRibC,.8*hhLine(q.z-28.65,3.06,.11,w));c+=hhWarm*1.6*hhIn(s,15.15,15.5,w)*hhLine(q.z-27.1,3.06,.2,w);c*=night;
      t=(2.93-p.y)/r.y;q=p+r*t;
      if(p.y<2.9&&t<best&&q.z<hhEdge(q.x)){best=t;w=rough*t+.04;c=hhLow*(.55+.25*smoothstep(-6.,1.,q.z));
        c+=hhPale*2.2*hhLine(q.x+72.,4.1,.75,w)*(hhLine(q.z+2.2,4.2,.08,w))*step(-16.,q.z);c=mix(c,hhPale*.9,smoothstep(1.,.2,hhEdge(q.x)-q.z));}
      if(r.z>.001){bool box_=p.z<17.5;t=(17.6-p.z)/r.z;q=p+r*t;w=rough*t+.05;
        if(box_&&q.y<3.95&&t<best&&((q.x>11.5&&q.x<54.3)||(q.x>-61.1&&q.x<-14.9))){best=t;c=hhRed*(.95+.3*smoothstep(1.,3.9,q.y))*night;}
        else{t=(24.-p.z)/r.z;if(t<best){q=p+r*t;w=rough*t+.05;best=t;c=mix(mix(hhTown,hhSkyC,smoothstep(1.5,6.,q.y))*1.05,sky,step(8.97,q.y));c=mix(hhNight,c,hhDay);
          c=mix(c,hhBlack,.85*hhLine(q.x-74.17,3.29,.2,w));c=mix(c,hhBlack,.6*hhLine(q.y-.27,1.243,.05,w)*step(q.y,9.2));c=mix(c,hhBlack,1.-smoothstep(.2,.5,q.y));}}}
      if(r.z<-.001){t=(-4.5-p.z)/r.z;if(p.z>-4.5&&t<best){q=p+r*t;best=t;w=rough*t;float u=q.x/3.9,k=mix(hkNoise(vec2(floor(u),2.)),hkNoise(vec2(floor(u)+1.,2.)),smoothstep(.5-.1-w*.2,.6+w*.2,fract(u)));
          c=hhWarm*(.28+1.05*k)*hhIn(q.y,.3,2.4,.1+w)+hhPale*.45*smoothstep(2.3,2.6,q.y);}}
      for(int i=0;i<3;i++){float z=i==0?11.9:i==1?.3:-3.3,P=i==1?8.228:16.456;t=(z-p.z)/r.z;if(t>.05&&t<best){q=p+r*t;w=rough*t*.5+.02;float h=q.y<3.?.34:.24,a=1.-smoothstep(h-w,h+w,abs(fract((q.x-74.23)/P+.5)-.5)*P);
          if(i>0&&q.y>2.95)a=0.;c=mix(c,(q.y<.25?hhBlack:q.y<3.?hhPale*(i==0?.95:.6):hhRibC*1.25)*night,a*.9);}}
      return c;}`;
  // Laid over what the material has already, as the shared parts do it.
  const over=(m,key,body,uniforms,decl)=>{const has=Object.hasOwn(m,"onBeforeCompile");if(!has){hk.shader(m,key,body,uniforms,"uniform mat4 hkLocal;"+decl);return;}
    const under=m.customProgramCacheKey(),base=m.onBeforeCompile,look=window.HK_LOOK.of(m);m.customProgramCacheKey=()=>key+"|"+under;
    m.onBeforeCompile=(q,renderer)=>{base.call(m,q,renderer);Object.assign(q.uniforms,uniforms);q.fragmentShader=(/uniform\s+mat4\s+hkLocal/.test(q.fragmentShader)?"":"uniform mat4 hkLocal;\n")+decl+q.fragmentShader.replace("#include <opaque_fragment>",body+"\n#include <opaque_fragment>");};
    window.HK_LOOK.set(m,{},uniforms,look);};
  // Polished stone: fine grey grain in tiles of 0.9 m, a dark joint every 8.2 m, and over it the mirror of the hall, soft far away.
  over(M.floor,"hung-hom-floor",`{vec3 v=hhRay(),p=hkPos;float face=abs(v.y);vec2 f=fwidth(p.xz);float w=max(f.x,f.y);
      float under=hhUnder(p),upper=step(3.,p.y);
      float light=mix(.86,1.1,smoothstep(0.,15.,p.z))*(1.-.2*smoothstep(16.,17.6,p.z));
      // Under each strip of glass the floor lies brighter, and a low sun throws broken patches through it.
      float s=mod(p.x-74.2-2.5,16.456);light*=.94+.12*hhIn(s,10.,16.,2.);
      float sun=hhIn(p.z+.35*(s-9.),5.2,7.4,.3)*hhIn(s,7.4,11.2,.25)*(1.-hhLine(p.z*.0+p.x,3.05,.14,.05))*step(.45,hkNoise(vec2(floor((p.x-76.7)/16.456),4.)))*hhDay*(1.-upper);
      vec3 stone=mix(mix(hhPale*.47,hhWarm*.20+hhLow*.16,.85*under),hhLow*.9,upper)*light;
      vec2 tile=floor(p.xz/.9);stone*=1.+.05*(hkNoise(tile)-.5)*(1.-smoothstep(.2,.6,w))+.16*(hkNoise(floor(p.xz/.012))-.5)*(1.-smoothstep(.005,.02,w))+.07*(hkNoise(floor(p.xz/.06)+7.)-.5)*(1.-smoothstep(.02,.08,w));
      stone*=1.-.2*max(hhLine(p.x,.9,.004,w*.7),hhLine(p.z,.9,.004,w*.7))-.5*max(hhLine(p.x-2.,8.228,.012,w*.7),hhLine(p.z-1.1,5.4,.012,w*.7));
      // Shade at the feet of the columns and along the red boxes.
      float foot=1.;for(int i=0;i<3;i++){float z=i==0?11.9:i==1?.3:-3.3,P=i==1?8.228:16.456;vec2 q=vec2((fract((p.x-74.23)/P+.5)-.5)*P,p.z-z);foot*=mix(.5,1.,smoothstep(.3,1.15,length(q)));}
      if(upper<.5)stone*=foot;stone*=mix(1.05,1.,hhDay);stone+=hhSkyC*.16*sun;
      vec3 r=vec3(v.x,-v.y,v.z);r.xz+=.006*(vec2(hkNoise(tile+3.),hkNoise(tile+9.))-.5);r=normalize(r);
      float k=.06+.56*pow(1.-face,2.8);if(upper>.5)k*=.5;
      vec3 back=.55*hhSee(p,r,.05)+.45*hhSee(p,normalize(r+vec3(0.,.08,0.)),.16);
      outgoingLight=mix(stone,back*mix(1.,foot,.6),k);}`,ROOM,ROOM_);
  // Paint shared with the outside takes the light of the hall only within the glass.
  const within=(m,key,hex,body="",strength=.8)=>over(m,"hung-hom-in-"+key,`if(hkPos.z<24.&&hkPos.x>${S.toFixed(1)}&&hkPos.x<${N.toFixed(1)}&&hkPos.y<14.&&(hkPos.y<9.||(hkPos.x>-73.4&&hkPos.x<73.66))){vec3 n=hhFace();float u=hhUnder(hkPos);vec3 c=hhTone*(.86+.2*n.z-.1*n.y)*mix(1.,.55,u)*mix(1.15,1.,hhDay);${body}outgoingLight=mix(outgoingLight,c,${strength.toFixed(2)});}`,{...ROOM,hhTone:tone(hex)},ROOM_+"uniform vec3 hhTone;");
  within(M.rib,"rib","#707474","c*=mix(.8,1.1,smoothstep(9.,13.,hkPos.y));");within(M.post,"post","#888c8d");within(M.bar,"bar","#3d4143");within(M.dark,"dark","#202224");within(M.slab,"slab","#8c8c87");within(M.edge,"edge","#cfcabd");
  const PANEL_=`float w=fwidth(hkPos.x)+fwidth(hkPos.y)+fwidth(hkPos.z),flat_=step(.995,max(abs(n.x),abs(n.z)))*step(.06,abs(hkPos.z-.3)+step(3.,abs(hkPos.x)));c*=(1.-.5*hhLine(hkPos.y-.05,.605,.005,w*.4))*(1.-.5*flat_*hhLine(abs(n.x)>.5?hkPos.z:hkPos.x,1.06,.005,w*.4));`;
  within(clad_,"clad","#d3d6d6",PANEL_+"c=mix(c,c*vec3(1.1,.96,.78),u);",.9);
  within(M.fascia,"fascia","#c9cccc","if(hkPos.y<3.6&&n.y<-.1)c*=mix(1.,.62,smoothstep(-.2,-.9,n.y));if(n.y<-.9){c=mix(hhLow*.62,c,smoothstep(1.4,.2,hhEdge(hkPos.x)-hkPos.z));}",.9);
  within(studs,"studs","#4b4843","c*=mix(1.,.5,hhLine(hkPos.x,.06,.012,fwidth(hkPos.x)+fwidth(hkPos.z))*.5);");within(mosaic,"kerb","#642b31");within(pit,"pit","#6a6d6d","c*=mix(.12,1.,smoothstep(-3.4,.1,hkPos.y));",1);
  // White ceiling boards 0.55 m wide, their joints open and dark; darker where the slope turns away from the glass, and beside each rib.
  over(M.ceiling,"hung-hom-boards",`{float q=hkPos.x/.55,w=fwidth(q),d=abs(fract(q)-.5),s=mod(hkPos.x-74.2,16.456),z=abs(fract((hkPos.z-28.65)/3.06+.5)-.5)*3.06;
      vec3 c=hhCeil*mix(.84,1.14,smoothstep(0.,11.,s))*mix(1.,.8,smoothstep(12.3,15.9,s))*(.9+.14*smoothstep(-10.,22.,hkPos.z))*mix(.72,1.,smoothstep(.1,.8,z));
      c*=1.-.42*(1.-smoothstep(.012,.02+w,d))*min(1.,.05/(w+.02))-.06*(hkNoise(vec2(floor(q+.5),floor(hkPos.z/3.06)))-.5);if(hkPos.x>73.66||hkPos.x<-73.4)c*=mix(.8,.3,hhDay);else c*=mix(1.15,1.,hhDay);outgoingLight=mix(outgoingLight,c,.92);}`,ROOM,ROOM_);
  // From outside, the panes high up mirror the folded sheet and the ribs of the overhang before they mirror any sky.
  const EAVE=`else if(hhDay>.5){bool ends=!side;float out_=ends?7.3:6.9,run=max(.05,abs(ends?r.x:r.z)),up=r.y/run,y=hkPos.y+up*out_,room=10.9+(ends?.9:0.),t=(room-hkPos.y)/max(up,.02);vec3 q=hkPos+vec3(ends?sign(hkPos.x)*t:r.x/run*t,0.,ends?r.z/run*t:t);
      float w=fwidth(hkPos.x)+fwidth(hkPos.y)+fwidth(hkPos.z)+.02,cover=smoothstep(room-.15-w,room+.15+w,y)*smoothstep(0.,.05,up),fade=1.-smoothstep(4.,8.,length(vec2(w*40.,0.)));
      vec3 soft=hhCeil*.34*mix(1.,.72+.4*step(.45,fract(q.x/.3)),(1.-smoothstep(.02,.09,w)));soft=mix(soft,hhRibC*.34,hhLine(q.z-28.65,3.06,.12,w*2.));
      float edge=pow(1.-run,4.);outgoingLight=mix(outgoingLight,soft,cover*(.55+.4*edge));}else{float edge=pow(1.-abs(side?r.z:r.x),4.);outgoingLight=mix(vec3(.10,.19,.17),hhNight*.3,edge*.6);diffuseColor.a=mix(.2,.75,edge);}`;
  // Brushed steel leaves: uprights of light and dark drawn out by the brushing, warm in the middle.
  over(M.panel,"hung-hom-leaves",`{float u=abs(hkPos.x)>75.?hkPos.z:hkPos.x,leaf=floor((u+1.66)/1.5225),a=hkNoise(vec2(leaf,5.)),v=hkPos.y/2.7,g=0.;for(int i=0;i<3;i++){float f=i==0?1.7:i==1?5.3:17.,x=u*f+a*9.,c=floor(x),k=x-c;k=k*k*(3.-2.*k);g+=mix(hkNoise(vec2(c,f)),hkNoise(vec2(c+1.,f)),k)*(i==0?.5:i==1?.32:.18);}
      outgoingLight*=(.62+.75*g+.12*(a-.5))*mix(vec3(.82,.79,.78),vec3(1.16,1.09,1.03),smoothstep(0.,.35,v)*(1.-.6*smoothstep(.55,1.,v)));}`,ROOM,ROOM_);
  // Seen from inside, the glass lets the day in: bright, hardly green.
  for(const [m,key,a] of [[M.green,"in-green",.9],[M.clear,"in-clear",.85],[shade,"in-shade",.9]])over(m,"hung-hom-"+key,`{vec3 r=hhRay();bool side=hkPos.z>23.99||abs(hkPos.x)<73.4;if(side?r.z*hkPos.z>0.:r.x*hkPos.x>0.){outgoingLight=hhOut(r)*(1.-.8*hhLine(hkPos.y-.27,1.243,.03,fwidth(hkPos.y))*step(hkPos.y,9.1))*${key==="in-shade"?".8":"vec3(.93,1.,.985)"};diffuseColor.a=mix(.25,hhAtlas?.5:${a},hhDay);}${key==="in-green"?EAVE:""}}`,ROOM,ROOM_);

  // Sky behind the glass strips, with the pale bars between the panes.
  hk.shader(M.daylight,"hung-hom-daylight",`float q=hkPos.z/1.03,w=fwidth(q)+.01,b=1.-smoothstep(.03,.03+w,abs(fract(q)-.5));outgoingLight=mix(mix(vec3(.16,.46,.74),vec3(.42,.68,.84),hkNoise(vec2(floor(q+.5),floor(hkPos.x/8.)))*.5+.2),vec3(.62,.58,.44),b)*hhSky;`,{hhSky:SKYLIGHT},"uniform float hhSky;");

  // ---- Ceiling lights: two square lamps to a bay under every glass strip, one warm downlight in every second bay -----
  {const lamps=[],down=[],holes=[],eye=s=>s-.0;
    for(const t of troughs.slice(1))for(const z of RIBS){if(z>WALL||z-3.06<BACK)continue;for(const d of [.95,2.1])if(z-d<22)lamps.push([t+PANE(1)+.12,skyTop(PANE(1))-.12,z-d]);
      const k=Math.round((28.65-z)/3.06),x=t+15.75;if(k%2)down.push([x,soffit(x)-.03,z-1.5]);else holes.push([x,soffit(x)-.03,z-1.5]);holes.push([x-.1,soffit(x-.1)-.02,z-.6]);}
    function PANE(i){return K.PANE[i];}
    many(new T.BoxGeometry(.14,.1,.26),white,lamps);const disc=new T.CircleGeometry(.15,14).rotateX(Math.PI/2);many(disc,warm,down);many(disc,black,holes);}

  // ---- Columns ------------------------------------------------------------------------------------------------
  {const low=[],high=[],base=[],lampPole=[],lampBody=[],lampLight=[],ring=[];
    for(const t of troughs)for(const z of INNER){low.push([t+.03,1.5,z]);base.push([t+.03,.1,z]);if(z<0&&t<63)high.push([t+.03,DECK+1.12,z]);}
    many(tube(.34,3),clad_,low.filter(p=>p[2]>0));many(tube(.34,2.95),clad_,low.filter(p=>p[2]<0));many(tube(.34,2.25),clad_,high);
    const small=[];for(const t of troughs)for(const x of [t,t+L/2])if(x<62&&x>-74)small.push([x,1.47,.3]);                     // P: under the edge of the upper floor, 8.2 m apart
    many(tube(.34,2.95),clad_,small);for(const p of small)base.push([p[0],.1,p[2]]);
    many(tube(.35,.14),black,base.map(([x,,z])=>[x,.12,z]));
    // Light standards: steel, with two lit strips in a dark head. One over every second of those columns, more on the floor.
    const stand=(x,y,z,h)=>{lampPole.push([x,y+h/2,z,0,1,h,1]);ring.push([x,y+h,z]);lampBody.push([x,y+h+.85,z]);for(const a of [0,1.05,2.09,3.14,4.19,5.24])lampLight.push([x+Math.sin(a)*.2,y+h+.85,z+Math.cos(a)*.2,a]);};
    for(const t of troughs)if(t<50&&t>-73)stand(t,DECK,.75,3.2);                                                              // P
    many(tube(.2,1),steel,lampPole);many(tube(.19,1.7,14),black,lampBody);many(new T.BoxGeometry(.13,1.5,.03),strip,lampLight);many(tube(.25,.12,20,false),steel,ring);}

  // ---- Upper floor: edge, glass, opening, tables, counters ------------------------------------------------------------
  const railing=P.railing({hk,seed:"hung-hom-station"},detail),xs=steps(-74.3,63.3,1.6);
  {const rail=(path,o={})=>railing({path,height:1.12,infill:"glass",posts:0,fixings:"channel",panel:"#34705d",colour:"#a9aaa6",top:.055,topFinish:"steel",pane:1.6,...o});
    rail(xs.map(x=>[x,DECK,rim(x)-.06]));
    ruled(hall,veil,xs.map(x=>[x,DECK+.06,rim(x)-.06]),xs.map(x=>[x,DECK+1.07,rim(x)-.06]));
    const ring=Array.from({length:44},(_,i)=>{const a=i/44*Math.PI*2;return [OVAL.x+Math.cos(a)*(OVAL.a+.06),DECK,OVAL.z+Math.sin(a)*(OVAL.b+.06)];});rail(ring,{closed:true});
    const oval=(y,d)=>Array.from({length:61},(_,i)=>{const a=i/60*Math.PI*2;return [OVAL.x+Math.cos(a)*(OVAL.a+d),y,OVAL.z+Math.sin(a)*(OVAL.b+d)];});ruled(hall,M.fascia,oval(DECK,0),oval(3.5,0));ruled(hall,M.fascia,oval(3.5,0),oval(2.9,1.1));
    // Grey channel along the edge and a row of ringed lamps in the white slope below it.
    ruled(hall,steel,xs.map(x=>[x,DECK-.02,rim(x)+.03]),xs.map(x=>[x,DECK-.3,rim(x)+.03]));
    const rings=[],hearts=[];for(let x=-73;x<63;x+=1.3){rings.push([x,3.06,rim(x)-.13]);hearts.push([x,3.055,rim(x)-.115]);}
    const tilt=r=>new T.CylinderGeometry(r,r,.05,18).rotateX(Math.PI/2+.42);many(tilt(.13),steel,rings);many(tilt(.085),black,hearts);
    // Ceiling under it: metal strips with dark joints and long lamps.
    const slots=[],tubes=[];for(let z=-22;z<-.5;z+=2.1){slots.push([-5.5,2.91,z,0,136,.02,.1]);}for(let x=-72;x<62;x+=4.1)for(const z of [-2.2,-6.4,-10.6,-14.8])if(((x-OVAL.x)/(OVAL.a+2.2))**2+((z-OVAL.z)/(OVAL.b+1.6))**2>1)tubes.push([x,2.9,z,0,1.5,.05,.16]);
    const cube=new T.BoxGeometry(1,1,1);many(cube,black,slots.flatMap(([x,y,z])=>z<-3.5&&z>-15.6?[[-41,y,z,0,64,.02,.1],[36,y,z,0,54,.02,.1]]:[[x,y,z,0,136,.02,.1]]));many(cube,white,tubes);
    // Food counters along the west: a white front, a dark band above, warm lamps between.
    for(const [a,b] of [[-70,-11],[11,61]]){box(hall,M.inside??clad_,a,b,DECK,7.3,BACK+.2,-20.6);box(hall,black,a,b,6.35,7.4,-20.6,-19.6);box(hall,warm,a+.3,b-.3,6.24,6.34,-20.4,-19.8);box(hall,clad_,a,b,DECK,DECK+1.05,-19.9,-19.3);box(hall,wood,a,b,DECK+1.05,DECK+1.1,-20,-19.2);
      for(let x=a+.4,i=0;x<b-2.5;x+=3.1,i++){box(hall,menu,x,x+2.3,5.5,6.2,-20.58,-20.52);box(hall,black,x+2.6,x+2.75,DECK+1.1,6.3,-20.5,-20.3);}}
    // P: the coffee bar at the north end: a dark hood over a long counter, lit boards and shelves behind it.
    {const [a,b,c,d]=[38,57.2,-12.2,-5.6];box(hall,black,a,b,6.25,7.15,c,d);box(hall,warm,a+.3,b-.3,6.2,6.26,d-.35,d-.15);box(hall,wood,a,b,DECK,6.25,c,c+.25);box(hall,wood,a,a+.2,DECK,6.25,c,d-2);
      box(hall,table,a+1.5,b-1.2,DECK,DECK+1,d-.75,d);box(hall,black,a+1.5,b-1.2,DECK+1,DECK+1.06,d-.8,d+.05);for(let i=0;i<5;i++)box(hall,menu,a+2.4+i*3.1,a+4.9+i*3.1,5.3,6.1,d-2.05,d-2);box(hall,black,a+1.5,b-1.2,5.22,6.2,d-2.15,d-2.06);
      for(let i=0;i<5;i++){const x=a+2.2+i*3.2;box(hall,frost,x,x+1.9,DECK+1.06,DECK+1.5,d-.6,d-.1);box(hall,steel,x+2.1,x+2.9,DECK+1.06,DECK+1.55,d-.65,d-.2);}for(const x of [a+.1,b-.1])box(hall,black,x-.1,x+.1,DECK,6.25,d-.3,d-.1);}
    // White lining over the counters and on the inner face of the two end fields.
    box(hall,clad_,S+.5,N-.5,7.3,9.1,BACK+.12,BACK+.24);for(const [e,b] of [[S+.28,13.3],[N-.36,10.5]])box(hall,clad_,e,e+.08,.05,8.9,-1.6,b);
    const tops=[],legs=[],stools=[],tints=[mat("#3d8a4a",.5),mat("#3a3c3e",.5)],chairs=[[],[]];
    for(let x=-68;x<61;x+=3.05)for(const z of [-5.9,-8.7,-13.6,-16.4]){if(((x-OVAL.x)/(OVAL.a+1.7))**2+((z-OVAL.z)/(OVAL.b+1.5))**2<1||Math.abs(x)<9&&z>-15||x>36&&x<59&&z>-13||rnd()<.12)continue;
      tops.push([x,DECK+.74,z,0,1.25,.04,.72]);legs.push([x,DECK+.37,z]);const c=chairs[rnd()<.35?0:1];for(const [dx,dz] of [[-.33,.58],[.33,.58],[-.33,-.58],[.33,-.58]])c.push([x+dx,DECK,z+dz,dz>0?0:Math.PI]);}
    for(let x=-66;x<60;x+=1.05)if(Math.abs(x)>12&&rnd()<.55)stools.push([x,DECK+.72,rim(x)-1]);
    many(cube,table,tops);many(tube(.04,.74,8),black,legs);many(tube(.15,.05,12,false),tints[1],stools);many(tube(.025,.7,6),steel,stools.map(([x,,z])=>[x,DECK+.35,z]));many(tube(.17,.02,12,false),steel,stools.map(([x,,z])=>[x,DECK+.02,z]));
    box(hall,table,-66,-12,DECK+1,DECK+1.05,.35,.72);box(hall,table,12,57,DECK+1,DECK+1.05,.3,.62);
    const chair=()=>{const p=[];const add=(x0,x1,y0,y1,z0,z1)=>{const g=new T.BoxGeometry(x1-x0,y1-y0,z1-z0).toNonIndexed();g.translate((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);p.push(...g.attributes.position.array);};
      add(-.2,.2,.43,.47,-.2,.2);add(-.2,.2,.66,.84,.17,.2);for(const [x,z,h] of [[-.18,-.18,.43],[.18,-.18,.43],[-.18,.18,.8],[.18,.18,.8]])add(x-.015,x+.015,0,h,z-.015,z+.015);
      const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.computeVertexNormals();return g;};
    const one=chair();chairs.forEach((list,i)=>{if(list.length)many(one,tints[i],list);});
  }

  // ---- Under it: a row of shops 4.7 m behind the edge columns (P), passages to the older station between them ------------
  // No two alike, as the photographs of 2026-07 show: narrow food counters, a shop of daily goods, clothes, cakes, and some with the
  // roller grille down and the light on behind it. Names are not written; the sign of each is a plain lit field.
  const shop=P.shopfront({hk,seed:"hung-hom-station"},detail);
  {const Z=-4.5,grille=[],uprights=[],glows=new Map(),lit_=(hex,i=.75)=>glows.get(hex)??glows.set(hex,glow(hex,i)).get(hex);
    const food=["#e0a445","#c65a35","#f0d7a0","#8c9a4a","#b8402f"],daily=["#d23f3a","#e8b73c","#3f8fc2","#58a35a","#efe9dc","#e77f2e"],cloth=["#e9dfd0","#b8c4cf","#c79f85","#8a6f5c","#dcd3c2"],cake=["#f3e2c4","#e8b9a8","#c98c52","#fbf3e2"],oak="#8a5f3b";
    const KIND={
      rice:{bays:["glass",["open",1.5]],sells:"food",tones:food,wall:"#c99a62",back:"#b98a52",light:"warm",lamps:"spots",flooring:"tile",fittings:oak,sign:["#e2487c",1.1],fascia:"#aeb7b8"},
      daily:{bays:[["open",2.4],"glass"],sells:"drinks",tones:daily,wall:"#f1eee6",back:"#e9e4d8",light:"neutral",lamps:"tubes",stock:1,fittings:"#dcdcd8",sign:["#efe9da",2.1],fascia:"#3c403e"},
      cloth:{bays:["glass",["open",1.9],"glass"],sells:"clothes",tones:cloth,wall:"#e7d9c4",back:"#d9c6a8",light:"warm",lamps:"spots",flooring:"wood",figures:2,window:"figures",fittings:"#b99a72",sign:["#fbf7ee",1.6],fascia:"#a9b5b6"},
      cake:{bays:["glass",["open",2.2]],sells:"food",tones:cake,wall:"#a9805a",back:"#7d5a3c",light:"warm",lamps:"spots",flooring:"wood",fittings:"#6b4a30",sign:["#fff3dc",1.9],fascia:"#4a4d49"},
      toys:{bays:[["open",2.4],"glass"],sells:"bags",tones:["#f2c53d","#e9573f","#59b6d6","#f4ede0","#7cc35f"],wall:"#f6f1e6",back:"#f1d9a5",light:"neutral",lamps:"panels",sign:["#f0a04b",1.5],fascia:"#e4e3dc"},
      shut:{bays:["open"],sells:"food",tones:["#8d6f52","#a98a63","#6a5340"],wall:"#a8784a",back:"#8d6238",light:"warm",lamps:"spots",stock:.5,fittings:"#5b4330",sign:null,fascia:"#a6acab",grille:true},
      dark:{bays:["open"],sells:"nothing",wall:"#5c5a55",back:"#4a4844",light:"cool",lamps:"off",sign:null,fascia:"#9aa09f",grille:true}};
    const ROWS=[[13,[["shut",5.6],["rice",4.9],["dark",5.2],["daily",8.2],["cake",5.4],["cloth",7],["rice",4.3],["toys",6.4]]],[-60,[["daily",7.4],["cloth",6.2],["shut",5.2],["cake",7.1],["toys",6],["dark",4.7],["rice",4.6],["cloth",5.8]]]];
    for(const [from,list] of ROWS){let x=from;
      for(const [kind,wide] of list){const {sign,fascia,grille:down,...k}=KIND[kind],w=wide-.7,m=x+wide/2;
        shop({at:[m,.05,Z],turn:0,width:w,head:2.35,depth:3.6,frame:"#3b3a37",lit:false,fascia:{height:.48,out:.08,colour:fascia,under:"none"},...k});
        if(sign){const W=Math.min(w-.6,sign[1]),o=(x*7)%1-.5;box(hall,lit_(sign[0]),m+o*(w-W-.5)-W/2,m+o*(w-W-.5)+W/2,2.5,2.74,Z+.1,Z+.135);}
        if(down){for(let y=.16;y<2.36;y+=.1)grille.push([m,y,Z-.06,0,w,.034,.02]);for(let q=m-w/2+.02;q<=m+w/2;q+=(w-.04)/Math.round(w/.42))uprights.push([q,1.22,Z-.06,0,.022,2.3,.03]);}
        // Between two shops a white pier, with a small lit sign standing out at some of them.
        for(const q of [x,x+wide])box(hall,clad_,q-.35,q+.35,0,2.91,Z-.3+(q===x?0:.002),Z+.02+(q===x?0:.001));
        if(sign&&(x*3|0)%2)many(new T.CylinderGeometry(.2,.2,.12,20).rotateX(Math.PI/2).rotateY(Math.PI/2),lit_(sign[0]),[[x+.2,2.1,Z+.35]]);
        x+=wide;}
      box(hall,clad_,from,x,2.84,2.91,Z-.2,Z);box(hall,clad_,from,x,0,2.91,Z-4.2,Z-4);}
    const cube=new T.BoxGeometry(1,1,1);many(cube,steel,grille);many(cube,steel,uprights);
    // End of the passages: white panels, a green planted field beside the way through (2022-11).
    box(hall,clad_,-74,-59.4,0,2.91,-8.72,-8.52);box(hall,clad_,59.4,S*-1-1,0,2.91,-8.72,-8.52);box(hall,clad_,-13,13,0,2.91,-17.3,-17.1);box(hall,M.board,-12,-8.5,.3,2.5,-17.1,-17.05);box(hall,M.board,8.5,12,.3,2.5,-17.1,-17.05);}

  // ---- Floor: bands of dark studded tiles (P), the wells of stairs and escalators (P, depth not verified) ----------------
  const band=(x0,x1,z0,z1)=>box(hall,studs,x0,x1,.05,.056,z0,z1);
  band(-72,71,2.15,2.6);band(-72,-57.8,13,13.45);band(34.5,71,13.75,14.2);band(-72,71,-2.45,-2);band(51.4,51.85,-2,22);band(-56.2,-55.8,-3,2.2);band(-13.2,-12.75,-2,22);band(6.8,7.25,-2,22);band(-71.9,-71.4,-3,22);
  for(const [x,z] of [[51.6,13.97],[51.6,2.37],[-13,2.37],[7,2.37],[-71.6,13.2],[-71.6,2.37]])band(x-.6,x+.6,z-.6,z+.6);
  // [from x, to x, z from, z to, kind, which way the stairs go down]
  const WELLS=[[-49.4,-25,4.1,8.6,"escalators",-1],[8,32.1,4.1,8.6,"escalators",1],[-48.3,-30,14.6,17.3,"stairs",-1],[15,33.3,14.6,17.3,"stairs",1]],sunk=!detail,DEEP=3.4;
  if(sunk){const o=new T.Shape([[S,-WALL],[N,-WALL],[N,-BACK],[S,-BACK]].map(p=>new T.Vector2(...p)));for(const [a,b,c,d] of WELLS){const h=new T.Path([[a+.1,-c-.1],[a+.1,-d+.1],[b-.1,-d+.1],[b-.1,-c-.1]].map(p=>new T.Vector2(...p)));o.holes.push(h);}
    const f=new T.Mesh(new T.ShapeGeometry(o).rotateX(-Math.PI/2),M.floor);f.position.y=.05;hall.add(f);}
  for(const [a,b,c,d,kind,way] of WELLS){const open=way<0?b:a,shut=way<0?a:b;                                   // one walks in at the open end, towards the middle of the hall
    railing({path:[[open,.05,c],[shut,.05,c],[shut,.05,d],...(kind==="stairs"?[]:[[open,.05,d]])],height:1.1,infill:"glass",posts:1.55,fixings:"none",gap:.06,panel:"#4fa88e",colour:"#b9b8b3",finish:"steel",topFinish:"steel"});
    for(const [x0,z0,x1,z1] of [[open,c,shut,c],[shut,c,shut,d],...(kind==="stairs"?[]:[[open,d,shut,d]])])ruled(hall,veil,[[x0,.12,z0],[x1,.12,z1]],[[x0,1.08,z0],[x1,1.08,z1]]);
    if(kind==="escalators"){box(hall,mosaic,a,b,.05,1.05,d-.45,d-.1);box(hall,M.slab,a,b,1.05,1.1,d-.5,d-.05);}
    if(!sunk){box(hall,black,a+.1,b-.1,.05,.06,c+.1,d-(kind==="stairs"?.05:.5));continue;}
    for(const [x0,x1,z0,z1] of [[a,b,c,c+.1],[a,b,d-.1,d],[a,a+.1,c,d],[b-.1,b,c,d]])box(hall,pit,x0,x1,-DEEP,.04,z0,z1);box(hall,black,a,b,-DEEP-.1,-DEEP,c,d);
    for(const [x0,x1,z0,z1] of [[a,b,c+.02,c+.13],[a,b,d-.13,d-.02]])box(hall,steel,x0,x1,-.06,.06,z0,z1);
    if(kind==="stairs"){const n=20,t=.29;for(let i=0;i<n;i++){const x=open+way*(.1+t*i);box(hall,M.slab,Math.min(x,x+way*t),Math.max(x,x+way*t),-DEEP,-.165*(i+1)+.05,c+.1,d-.1);}}
    else{const plan=P.escalator.plan({rise:DEEP,flights:2,gap:.15}),e=P.escalator({hk,rise:DEEP,flights:2,gap:.15,directions:["up","down"],balustrade:"glass",border:false});
      e.position.set(open+way*(plan.end+.1),-DEEP+.05,(c+d)/2-.1);if(way>0)e.rotation.y=Math.PI;hall.add(e);}}

  // ---- Gates, glass screens, seats ------------------------------------------------------------------------------------
  {const shell=()=>{const o=new T.Shape([[-.85,0],[.85,0],[.85,.72],[.55,1.02],[-.55,1.02],[-.85,.72]].map(p=>new T.Vector2(...p))),g=new T.ExtrudeGeometry(o,{depth:.24,bevelEnabled:false});g.translate(0,0,-.12);return g;};
    const g=shell(),list=[],tops=[],wings=[],ends=[],arrows=[];
    const row=(along,fixed,from,to,n)=>{for(let i=0;i<n;i++){const v=from+(to-from)*i/(n-1),x=along==="z"?fixed:v,z=along==="z"?v:fixed,ry=along==="z"?0:Math.PI/2;list.push([x,.05,z,ry]);tops.push([x,1.075,z,ry]);
        for(const s of [-1,1]){const px=along==="z"?x+s*.865:x,pz=along==="z"?z:z+s*.865;(i%2?ends:arrows).push([px,.55,pz,ry]);}
        if(i<n-1){const m=(to-from)/(n-1);for(const s of [.22,.78])wings.push(along==="z"?[x,.72,z+m*s,0]:[x+m*s,.72,z,Math.PI/2]);}}};
    row("z",33,11.6,14.1,4);row("z",-58.3,12.5,17,6);row("x",1.6,-8.5,8.5,13);row("x",19.6,-10.4,-6.4,4);                       // P: the first two
    many(g,steel,list);many(new T.BoxGeometry(1.1,.03,.25),black,tops);many(new T.BoxGeometry(.03,.62,.2),purple,ends);many(new T.BoxGeometry(.03,.62,.2),black,arrows);many(new T.BoxGeometry(.04,.55,.28),red,wings);
    // Steel portals with black signs over them.
    for(const [x,z0,z1] of [[33.9,10.9,14.8],[-57.5,11.8,17.4]]){for(const z of [z0,z1])box(hall,steel,x-.09,x+.09,0,3.3,z-.09,z+.09);box(hall,steel,x-.09,x+.09,3.15,3.35,z0,z1);for(const z of [z0+.9,z1-.9]){box(hall,black,x-.08,x+.08,2.65,3.12,z-.65,z+.65);for(const s of [-.082,.082])box(hall,strip,x+s-.002,x+s+.002,2.8,2.98,z-.1,z+.1);}}
    const fence=path=>{ruled(hall,veil,path.map(([x,,z])=>[x,.18,z]),path.map(([x,,z])=>[x,1.06,z]));railing({path,height:1.1,infill:"glass",posts:1.6,fixings:"plates",gap:.1,panel:"#86b8a5",colour:"#b9b8b3",finish:"steel",topFinish:"steel"});};
    fence([[33.2,.05,11.2],[33.2,.05,8.8]]);fence([[-58.3,.05,12],[-58.3,.05,8.4],[-50,.05,8.4]]);fence([[-50,.05,3.9],[-12.5,.05,3.9],[-9.2,.05,1.6]]);fence([[9.2,.05,1.6],[12,.05,3.9],[33,.05,3.9]]);fence([[-10.9,.05,19.6],[-10.9,.05,17.2]]);fence([[-6,.05,19.6],[-6,.05,15],[11,.05,15]]);
    // Black seats in rows of five, back to back, on a steel beam with bent legs and steel arms (2026-07).
    const bench=[],arms=[],beams=[];for(const [x0,n] of [[-58.4,4],[38.2,2]])for(let r=0;r<n;r++){const x=x0+r*1.25,back=r%2?Math.PI:0,z0=3.7+(x0>0?1:0);for(let i=0;i<5;i++)bench.push([x,.05,z0+i*.62,back]);
      for(let i=0;i<=5;i++)arms.push([x,.05,z0+(i-.5)*.62,back]);beams.push([x,.36,z0+1.24,back]);shaded(x,z0+1.24,1.1,3.7);}
    const swept=(pts,w,t)=>{const o=new T.Shape();pts.forEach(([a,b],i)=>i?o.lineTo(a,b):o.moveTo(a,b));for(const [a,b,c,d] of [...pts].reverse())o.lineTo(a+(c??0),b-(d??t));o.closePath();const g=new T.ExtrudeGeometry(o,{depth:w,bevelEnabled:false});g.translate(0,0,-w/2);return g;};
    const sg=swept([[-.27,.43],[-.2,.455],[.12,.415],[.19,.45],[.23,.56],[.3,.94]].map(([a,b],i)=>i>3?[a,b,-.05,0]:[a,b,0,.05]),.56,.05);
    const arm=new T.TorusGeometry(.13,.019,8,14,Math.PI).scale(1.45,.8,1).translate(.02,.56,0),leg=new T.TorusGeometry(.3,.022,8,16,Math.PI).scale(1,1.05,1).translate(.02,.015,0);
    many(arm,steel,arms);many(leg,steel,arms.filter((_,i)=>i%6===1||i%6===4));many(new T.BoxGeometry(.07,.05,3.1),steel,beams);
    for(const [x,,z] of list)shaded(x,z,along_(x)?1.0:2.3,along_(x)?2.3:1.0);function along_(x){return x!==33&&x!==-58.3;}
    many(sg,seat,bench);}

  // ---- The dark red boxes: round air outlets, ticket machines, maps, painted wedges, plant on the roof --------------------
  const face=17.6;
  const poly=(material,pts,z)=>{const g=new T.ShapeGeometry(new T.Shape(pts.map(p=>new T.Vector2(...p)))).rotateY(Math.PI);g.translate(0,0,0);const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setX(i,-p.getX(i));g.computeVertexNormals();g.index&&g.setIndex([...g.index.array].reverse());g.computeVertexNormals();const o=new T.Mesh(g,material);o.position.z=z;hall.add(o);};
  const sheetWhite=mat("#d8d3cb",.5,0,{side:T.DoubleSide}),pink=mat("#b9596c",.5,0,{side:T.DoubleSide});
  {const rings=[],hearts=[];for(const [a,b] of BOX)for(let x=a+.7;x<b-.3;x+=1.15){rings.push([x,3.47,face-.03]);hearts.push([x,3.47,face-.05]);}
    many(new T.TorusGeometry(.15,.035,8,20),steel,rings);many(new T.CircleGeometry(.14,16).rotateY(Math.PI),black,hearts.map(([x,y,z])=>[x,y,z+.03]));
    for(const [a,b] of BOX){box(hall,steel,a,b,3.9,4.1,face-.1,face);box(hall,black,a,b,0,.12,face-.02,face);}
    for(const [d,x] of [[-1,31],[1,-46]]){const X=v=>x+d*v;poly(sheetWhite,[[X(0),2.9],[X(14),2.9],[X(14),1.1],[X(3),2.2]],face-.012);poly(pink,[[X(0),1.95],[X(14),.65],[X(14),.2],[X(0),1.3]],face-.016);}
    // Seven machines stand in a white recess near door C1 (2022-05, 2026-07).
    box(hall,clad_,44.6,53.2,.1,2.75,face-.05,face-.01);for(let i=0;i<7;i++){const x=45.5+i*1.16;box(hall,black,x-.36,x+.36,.1,1.95,face-.42,face-.04);box(hall,screen,x-.24,x+.2,1.1,1.5,face-.435,face-.42);box(hall,unit,x-.3,x+.3,1.62,1.85,face-.435,face-.42);}
    const plate=(x0,x1,y0,y1,paint)=>{const t=hk.canvas(512,Math.round(512*(y1-y0)/(x1-x0)),paint),o=new T.Mesh(new T.PlaneGeometry(x1-x0,y1-y0).rotateY(Math.PI),mat("#ffffff",.5,0,{map:t,emissive:"#ffffff",emissiveMap:t,emissiveIntensity:.35}));o.position.set((x0+x1)/2,(y0+y1)/2,face-.07);hall.add(o);box(hall,black,x0-.06,x1+.06,y0-.06,y1+.06,face-.06,face);};
    // Neutral drawings of our own in place of maps and posters.
    const map=(c,w,h)=>{c.fillStyle="#dfe3dc";c.fillRect(0,0,w,h);const r=hk.rng(5);c.strokeStyle="#9fb3bd";for(let i=0;i<26;i++){c.lineWidth=1+r()*5;c.beginPath();c.moveTo(r()*w,r()*h);c.lineTo(r()*w,r()*h);c.stroke();}c.fillStyle="#25324a";c.fillRect(0,0,w,h*.1);};
    const calm=(p,q)=>(c,w,h)=>{const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,p);g.addColorStop(1,q);c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle="#ffffff55";for(let i=0;i<5;i++){c.beginPath();c.arc(w*(.15+.18*i),h*(.5+.16*Math.sin(i*2)),h*.16,0,7);c.fill();}};
    plate(40.2,42,1,2.5,map);plate(37.2,39.6,1,2.6,calm("#58a7b6","#d9efe9"));plate(-57,-54.4,.9,2.5,map);plate(-20.6,-18,.9,2.5,map);plate(-52,-49,1,2.6,calm("#d9a24a","#f6e6b8"));
    for(const [a,b] of BOX){const m=(a+b)/2;for(const x of [m-9,m+8]){box(hall,unit,x-1.1,x+1.1,4.1,6,19.6,21.3);box(hall,M.bar,x-.9,x+.9,4.5,5.7,19.57,19.6);}box(hall,steel,a+3,b-3,4.1,4.5,21.6,22.3);for(let x=a+4;x<b-3;x+=6.5)box(hall,steel,x,x+1.2,4.1,4.45,18.6,19.4);}}

  // ---- Glass lift beside door C2, and the stairs to the upper floor -----------------------------------------------------
  {const [a,b,c,d]=[-14.5,-11.6,11.7,14.6];for(const [x0,z0,x1,z1] of [[a,c,b,c],[b,c,b,d],[b,d,a,d],[a,d,a,c]])mesh(hall,liftGlass,[x0,.05,z0, x1,.05,z1, x1,5.3,z1, x0,.05,z0, x1,5.3,z1, x0,5.3,z0]);
    for(const x of [a,b])for(const z of [c,d])box(hall,M.bar,x-.06,x+.06,0,5.35,z-.06,z+.06);for(const y of [2.6,5.3]){box(hall,M.bar,a,b,y-.05,y+.05,c-.03,c+.03);box(hall,M.bar,a,b,y-.05,y+.05,d-.03,d+.03);box(hall,M.bar,a-.03,a+.03,y-.05,y+.05,c,d);box(hall,M.bar,b-.03,b+.03,y-.05,y+.05,c,d);}
    box(hall,steel,a+.25,a+1.45,.05,2.25,c-.05,c-.01);box(hall,black,a+.84,a+.86,.05,2.2,c-.055,c-.05);box(hall,red,b-1.2,b-.1,.05,2.5,c-.06,c-.02);box(hall,unit,b-1.05,b-.3,1.2,2,c-.07,c-.06);}
  // North flight up to the landing from which the 2022-05 photograph was taken; the south one turns along the end wall.
  {const n=24,r=(DECK-.05)/n,t=.285,step=(x0,x1,y,z0,z1)=>box(hall,M.slab,x0,x1,y-.16,y,z0,z1);
    for(let i=0;i<n;i++)step(70.4-t*(i+1),70.4-t*i+.03,.05+r*(i+1),2.2,5);box(hall,M.slab,59.8,70.4-t*n,DECK-.3,DECK,rim(61)-.1,5);
    for(const z of [2.2,5])railing({path:[[70.4+t,.05,z],[70.4-t*(n-1),DECK,z],[59.8,DECK,z]].slice(0,z<3?2:3),risers:z<3?[n]:[n,0],height:1.05,infill:"glass",posts:1.5,fixings:"none",gap:.08,panel:"#86b8a5",colour:"#b9b8b3",finish:"steel",topFinish:"steel"});
    for(let i=0;i<n;i++)box(hall,M.slab,-75.1,-73.35,.05+r*(i+1)-.16,.05+r*(i+1),12.6-t*(i+1),12.6-t*i+.03);box(hall,M.slab,-75.1,-73.35,DECK-.3,DECK,rim(-74)-.1,12.6-t*n);
    railing({path:[[-73.35,.05,12.6+t],[-73.35,DECK,12.6-t*(n-1)],[-73.35,DECK,rim(-72)+.1]],risers:[n,0],height:1.05,infill:"glass",posts:1.5,fixings:"none",gap:.08,panel:"#86b8a5",colour:"#b9b8b3",finish:"steel",topFinish:"steel"});}
  railing.finish(hall);

  // ---- Signs: wording and pictures as photographed (2022-11, 2023-11, 2025-07), without the railway's own mark -----------------
  const serif="'Noto Serif TC','Songti TC',serif",sans="'Noto Sans TC','Helvetica Neue',sans-serif",CREAM="#f3e6c6";
  // One sign of a board, h high with its left edge at x and its middle at y; gives back its width.
  const glyph=(c,what,x,y,h,ink=CREAM)=>{c.save();c.translate(x,y);c.scale(h,h);c.fillStyle=c.strokeStyle=ink;c.lineCap="butt";c.lineJoin="miter";let w=1;
    const block=(...q)=>{c.beginPath();c.roundRect(...q);c.fill();};
    if(/^(left|right|up)$/.test(what)){w=.82;c.translate(.41,0);c.rotate(what==="left"?0:what==="right"?Math.PI:Math.PI/2);c.lineWidth=.12;c.beginPath();c.moveTo(-.34,0);c.lineTo(.4,0);c.moveTo(-.04,-.33);c.lineTo(-.35,0);c.lineTo(-.04,.33);c.stroke();}
    else if(what==="train"){w=.86;c.lineWidth=.07;c.beginPath();c.roundRect(.1,-.44,.66,.72,.16);c.stroke();block(.2,-.26,.2,.22,.03);block(.46,-.26,.2,.22,.03);block(.2,.06,.1,.08,.03);block(.56,.06,.1,.08,.03);c.beginPath();c.moveTo(.26,.3);c.lineTo(.14,.47);c.moveTo(.6,.3);c.lineTo(.72,.47);c.stroke();}
    else if(what==="lift"){w=.92;c.fillStyle="#e9c62f";c.fillRect(0,-.46,.92,.92);c.fillStyle=c.strokeStyle="#22252c";c.lineWidth=.05;c.strokeRect(.12,-.14,.68,.5);for(const q of [.3,.44]){c.beginPath();c.arc(q-.06,-.03,.05,0,7);c.fill();c.fillRect(q-.1,.03,.08,.28);}c.beginPath();c.arc(.64,.18,.1,-.6,3.6);c.stroke();c.fillRect(.58,-.04,.05,.2);for(const [q,d] of [[.36,-1],[.56,1]]){c.beginPath();c.moveTo(q-.07,-.27-d*.05);c.lineTo(q+.07,-.27-d*.05);c.lineTo(q,-.27+d*.08);c.fill();}}
    else if(what==="chair"){w=.8;c.beginPath();c.arc(.34,-.4,.07,0,7);c.fill();c.lineWidth=.08;c.beginPath();c.moveTo(.34,-.3);c.lineTo(.37,.06);c.lineTo(.6,.06);c.lineTo(.7,.34);c.moveTo(.36,-.12);c.lineTo(.56,-.12);c.stroke();c.lineWidth=.06;c.beginPath();c.arc(.37,.19,.25,-2.1,1.35,true);c.stroke();}
    else if(what==="man"||what==="woman"){w=.38;c.beginPath();c.arc(.18,-.38,.08,0,7);c.fill();if(what==="man"){block(.06,-.27,.24,.4,.04);c.fillRect(.09,.1,.08,.34);c.fillRect(.19,.1,.08,.34);}else{c.beginPath();c.moveTo(.12,-.27);c.lineTo(.24,-.27);c.lineTo(.36,.16);c.lineTo(0,.16);c.fill();c.fillRect(.1,.15,.06,.29);c.fillRect(.2,.15,.06,.29);}}
    else if(what==="exit"){w=.98;c.fillStyle="#2c8c3c";c.fillRect(0,-.49,.98,.98);c.fillStyle=ink;c.textAlign="center";c.textBaseline="middle";c.font=`800 .58px ${sans}`;c.scale(.01,.01);c.font=`800 56px ${sans}`;c.fillText("出",49,-12);c.font=`700 21px ${sans}`;c.fillText("EXIT",49,35);}
    else{w=.84;c.fillStyle="#b9b3a0";c.fillRect(0,-.42,.84,.84);c.fillStyle=ink;c.textAlign="center";c.textBaseline="middle";c.scale(.01,.01);if(what.length>1){c.font=`600 58px ${sans}`;c.fillText(what[0],34,3);c.font=`600 32px ${sans}`;c.fillText(what[1],65,18);}else{c.font=`600 62px ${sans}`;c.fillText(what,42,4);}}
    c.restore();return w*h;};
  const words=(c,[zh,en,tint],x,y,h,ink=CREAM)=>{c.textBaseline="middle";c.textAlign="left";c.font=`700 ${h*.52}px ${serif}`;const a=c.measureText(zh).width;c.font=`500 ${h*.25}px ${sans}`;const wide=Math.max(a,c.measureText(en).width),pad=tint?h*.1:0;if(tint){c.fillStyle=tint;c.fillRect(x,y-h*.5,wide+2*pad,h);}
    c.fillStyle=ink;c.font=`700 ${h*.52}px ${serif}`;c.fillText(zh,x+pad,y-h*.16);c.font=`500 ${h*.25}px ${sans}`;c.fillText(en,x+pad,y+h*.31);return wide+2*pad;};
  const line_=(c,W,y,h,parts,ink)=>{const run=dry=>{let x=dry;for(const q of parts)x+=(typeof q==="string"?glyph(c,q,x,y,h*.72,ink):words(c,q,x,y,h*.66,ink))+h*.2;return x-h*.2-dry;};
    // Lay it out once to know its width, then again in its place: to the left, or to the right when the arrow stands there.
    c.save();c.globalAlpha=0;const wide=run(0);c.restore();const k=Math.min(1,W*.95/wide);c.save();c.translate(parts.at(-1)==="right"?W*.975-wide*k:W*.025,y*(1-k));c.scale(k,k);run(0);c.restore();};
  {const turned=q=>q==="left"?"right":q==="right"?"left":q,sign=(x,y,z,ry,w,rowH,lines,both=true)=>{const g=new T.Group(),H=rowH*lines.length+.05*(lines.length-1);
      lines.forEach((parts,i)=>{const Y=H/2-rowH/2-i*(rowH+.05),body=new T.Mesh(new T.BoxGeometry(w+.04,rowH,.12),navy);body.position.y=Y;g.add(body);
        for(const s of both?[0,1]:[0]){let p=s?parts.map(turned):parts;if(s&&p[0]==="right")p=[...p.slice(1),"right"];else if(s&&p.at(-1)==="left")p=["left",...p.slice(0,-1)];
          const t=hk.canvas(1024,Math.round(1024*(rowH-.03)/w),(c,W,h)=>{c.fillStyle="#232936";c.fillRect(0,0,W,h);line_(c,W,h*.5,h*.94,p);}),o=new T.Mesh(new T.PlaneGeometry(w,rowH-.03),mat("#ffffff",.5,0,{map:t,emissive:"#ffffff",emissiveMap:t,emissiveIntensity:.55}));
          o.position.set(0,Y,s?-.09:.09);o.rotation.y=s*Math.PI;g.add(o);}});
      g.position.set(x,y,z);g.rotation.y=ry;hall.add(g);};
    const tml=["屯馬綫","Tuen Ma Line","#9c2f2b"],erl=["東鐵綫","East Rail Line","#4c9fcf"],toilets=["洗手間","Toilets"],csc=["客務中心","Customer Service Centre"],north=["屯門/烏溪沙","Tuen Mun / Wu Kai Sha"];
    const Q=Math.PI/2,pole=(x,z)=>{box(hall,steel,x-.08,x+.08,.05,3.72,z-.13,z+.13);shaded(x,z,.8,.9);};
    // Standing board between two thin posts, its lines too small to read: pale bars only.
    const list=(x,z)=>{for(const d of [-.36,.36])box(hall,steel,x-.03,x+.03,.05,2.3,z+d-.03,z+d+.03);box(hall,steel,x-.02,x+.02,.5,.55,z-.36,z+.36);box(hall,black,x-.05,x+.05,.95,2.3,z-.33,z+.33);shaded(x,z,.6,1);
      const t=hk.canvas(256,512,(c,w,h)=>{c.fillStyle="#eef0ef";c.fillRect(0,0,w,h);for(const y of [0,.46]){c.fillStyle="#232936";c.fillRect(0,h*y,w,h*.1);glyph(c,y?"up":"left",w*.06,h*(y+.05),h*.07,"#ffffff");glyph(c,"exit",w*.3,h*(y+.05),h*.08,"#ffffff");c.fillStyle="#98a0a6";for(let i=0;i<5;i++){c.fillRect(w*.26,h*(y+.135+i*.062),w*(.34+.3*((i*7)%5)/5),h*.02);c.fillRect(w*.26,h*(y+.162+i*.062),w*(.3+.2*((i*3)%4)/4),h*.009);}c.fillStyle="#7fa6c9";c.fillRect(w*.07,h*(y+.13),w*.12,h*.045);}}),m=mat("#ffffff",.5,0,{map:t,emissive:"#ffffff",emissiveMap:t,emissiveIntensity:.5});
      for(const s of [-1,1]){const o=new T.Mesh(new T.PlaneGeometry(.6,1.26),m);o.position.set(x+s*.08,1.63,z);o.rotation.y=s*Q;hall.add(o);}};
    pole(-16.5,9.2);pole(-16.5,8.1);sign(-16.5,3.05,10.55,Q,2.3,.62,[["up","train",tml,north],["left","exit","C2",["置富都會","Fortune Metropolis"]]]);sign(-16.5,3.05,6.95,Q,1.9,.62,[[toilets,"chair","man","woman","right"],["A","D","exit","right"]]);list(-16.5,9.85);list(-16.5,7.45);
    pole(58.5,13.2);sign(58.5,3.05,14.6,Q,2.4,.5,[["left","train",tml,north],["left","train",erl]]);list(58.5,13.9);
    sign(43.9,2.75,16.6,Q,1.9,.5,[[["車票","Tickets"]]]);box(hall,steel,43.8,44,.05,3.05,15.5,15.65);
    for(const x of [24,-36])sign(x,2.62,-1.2,0,1.9,.42,[["left",csc]],false);for(const x of [27,-33])sign(x,2.62,-1.2,0,1.75,.42,[["left","man","woman","chair",toilets]],false);for(const x of [24,-36,27,-33])box(hall,M.bar,x-.03,x+.03,2.8,2.96,-1.23,-1.17);
    // Large brush letters over the edge of the upper floor, warm white and lit from within, and the shop's pictures on the glass (2026-07).
    const letters=P.lettering({hk,seed:"hung-hom-station"},detail),z=rim(46)+.05,brush="'Kaiti TC','BiauKai','DFKai-SB','STKaiti','KaiTi','Noto Serif TC',serif";
    letters({text:"遇見小麵",font:brush,weight:900,round:.1,at:[46,DECK+1.98,z],height:1.15,depth:.1,off:.04,colour:"#fff0e0",side:"#f1dcc4",light:"face",lightColour:"#ffe9d2"});
    letters({text:"XIAO NOODLES",font:"'Gill Sans','Noto Sans TC',Arial,sans-serif",weight:700,round:.02,at:[46,DECK+1.1,z],height:.34,depth:.06,off:.04,colour:"#fff0e0",side:"#f1dcc4",light:"face",lightColour:"#ffe9d2"});letters.finish(hall);
    const film=(x0,x1,w,paint,glowing=.35)=>{const n=Math.ceil((x1-x0)/.8),t=hk.canvas(w,128,paint),g=new T.BufferGeometry(),p=[],uv=[],ix=[];for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n;for(const k of [0,1]){p.push(x,DECK+(k?1.05:.08),rim(x)-.02);uv.push(i/n,k);}if(i<n)ix.push(2*i,2*i+2,2*i+1,2*i+2,2*i+3,2*i+1);}
      g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.setIndex(ix);g.computeVertexNormals();hall.add(new T.Mesh(g,mat("#ffffff",.3,0,{map:t,side:T.DoubleSide,emissive:"#ffffff",emissiveMap:t,emissiveIntensity:glowing})));};
    film(29.5,42.6,1600,(c,w,h)=>{const g=c.createLinearGradient(0,0,w,0);for(const [k,q] of [[0,"#9bcfc0"],[.3,"#bfe0cf"],[.55,"#8ecabb"],[.8,"#e3d8ae"],[1,"#9ad0c4"]])g.addColorStop(k,q);c.fillStyle=g;c.fillRect(0,0,w,h);const q=hk.rng(41);
      // Our own bowls and leaves where the photograph has pictures of food.
      for(const X of [.16,.5,.86]){const x=w*X;c.fillStyle="#7c4a2c";c.beginPath();c.ellipse(x,h*.66,h*.5,h*.3,0,0,7);c.fill();c.fillStyle="#d98a3a";c.beginPath();c.ellipse(x,h*.58,h*.43,h*.22,0,0,7);c.fill();c.lineWidth=3;for(let i=0;i<26;i++){c.strokeStyle=["#f2d58e","#e6b765","#c9552f"][i%3];c.beginPath();c.arc(x+(q()-.5)*h*.5,h*(.5+q()*.14),h*(.06+.1*q()),q()*6,q()*6+2.4);c.stroke();}c.fillStyle="#4d8a46";for(let i=0;i<9;i++){c.beginPath();c.ellipse(x+(q()-.5)*h*.6,h*(.42+q()*.2),9,4,q()*3,0,7);c.fill();}}
      c.fillStyle="#2c3330";c.textAlign="center";c.textBaseline="middle";for(const X of [.33,.69]){c.font=`900 ${h*.42}px ${brush}`;c.fillText("遇見小麵",w*X,h*.42);c.font=`700 ${h*.15}px ${sans}`;c.fillText("XIAO NOODLES",w*X,h*.76);}});
    film(-69,-58.5,1280,(c,w,h)=>{c.fillStyle="#1e2422";c.fillRect(0,0,w,h);c.strokeStyle="#b9a26a";c.lineWidth=3;c.strokeRect(16,14,w-32,h-28);const q=hk.rng(8);for(let i=0;i<13;i++){const x=w*(.06+i*.073);c.fillStyle=["#3d5b4c","#6a4a34","#8c7a4e"][i%3];c.beginPath();c.arc(x,h*(.4+.2*q()),h*(.1+.1*q()),0,7);c.fill();}},.25);}

  // ---- Outside, close by ------------------------------------------------------------------------------------------------
  {// White flowering stem on the green film, drawn anew in the manner of the one photographed in 2022-11.
    const t=hk.canvas(2048,320,(c,w,h)=>{c.clearRect(0,0,w,h);const q=hk.rng(77);c.strokeStyle=c.fillStyle="#f0f4de";c.lineCap="round";const mid=x=>h*(.56+.1*Math.sin(x*.011)+.05*Math.sin(x*.027)),end=w*.86;
      c.lineWidth=4;c.beginPath();c.moveTo(20,mid(20));for(let x=20;x<end;x+=12)c.lineTo(x,mid(x));c.stroke();
      for(let i=0;i<120;i++){const x=24+(end-60)*(i+q())/120,s=i%2?-1:1,R=12+q()*26,y=mid(x);c.lineWidth=3;c.beginPath();c.arc(x+R*.3,y+s*R,R,s>0?-1.7:1.7,s>0?.9+q():-.9-q(),s<0);c.stroke();const X=x+R*(.3+Math.cos(.9)),Y=y+s*R*(1+Math.sin(.9));c.beginPath();c.arc(X,Y,3+q()*5,0,7);c.fill();if(q()<.5)for(let k=0;k<5;k++){c.beginPath();c.arc(X+9*Math.cos(k*1.26),Y+9*Math.sin(k*1.26),4,0,7);c.fill();}}
      // The tree: a ring of small leaves on a thin trunk.
      const X=w*.915,Y=h*.38;c.lineWidth=4;c.beginPath();c.moveTo(end-12,mid(end));c.quadraticCurveTo(X-40,h*.7,X,Y+78);c.moveTo(X,Y+20);c.lineTo(X+4,h*.97);c.stroke();for(let i=0;i<46;i++){const a=i*.1366,R=84+8*Math.sin(i*2.1);c.beginPath();c.arc(X+R*Math.cos(a),Y+R*Math.sin(a),7,0,7);c.fill();}c.lineWidth=3;for(let i=0;i<7;i++){c.beginPath();c.moveTo(X,Y+26);c.lineTo(X+56*Math.cos(3.5+i*.43),Y+56*Math.sin(3.5+i*.43));c.stroke();}});
    const m=mat("#ffffff",.6,0,{map:t,transparent:true,depthWrite:false});for(const [a,b] of FILM){const w=(b-a)*.68;if(b-a<5)continue;const o=new T.Mesh(new T.PlaneGeometry(w,w/6.4),m);o.position.set(a+(b-a)*.55,1.85,WALL+.445);fronts.add(o);}
    // Lit shop windows between the boards (2021-02, 2021-03, 2022-11).
    for(const [a,b] of SHOPS){const w=b-a,k=w/13.4;shop({at:[(a+b)/2,.05,WALL+.5],turn:0,width:w,head:3.25,setback:.05,depth:.5,bays:[["glass",3.1*k],["glass",2.9*k],["door",1.5],["glass",w-9.1*k-1.5],["glass",3.1*k]],sells:"drinks",tones:["#c98d4a","#7c4a2c","#e6c48a","#a5432e"],fittings:"#5b3d27",frame:"#35332f",wall:"#9a7448",back:"#7d5634",light:"warm",lamps:"spots",stock:.8,
        own:[{what:"panel",on:"glass",at:[-5.2*k,1.6],size:[.34,2.3],colour:"#efb35a",lit:true},{what:"panel",on:"glass",at:[-5.9*k,1.6],size:[.7,2.5],colour:"#5d3522"},{what:"panel",on:"glass",at:[3.4*k,2.1],size:[1.5,.5],colour:"#f0b058",lit:true},{what:"panel",on:"glass",at:[-1.6*k,2.7],size:[1.6,.34],colour:"#f3e7cc",lit:true}]});}
    shop.finish(hall);
    // Round sign lamps on the band, one at each pier (2016-04, 2022-11); their faces stay blank.
    const discs=[];for(const [a,b] of BOX){const n=Math.round((b-a)/8.2);for(let i=0;i<=n;i++)discs.push([Math.min(b-.3,Math.max(a+.3,a+(b-a)/n*i)),3.62,WALL+.72]);}
    many(new T.CylinderGeometry(.24,.24,.12,20).rotateZ(Math.PI/2),M.whiteBand,discs,fronts);box(fronts,M.bar,0,0,0,0,0,0);
    for(const x of K.DOOR){const z=WALL-.35;const o=new T.Mesh(new T.CircleGeometry(1.43,32).rotateX(-Math.PI/2),mat("#6e7071",.7,.1));o.position.set(x,.062,z);fronts.add(o);
      for(const s of [-.55,.55]){const l=new T.Mesh(new T.CircleGeometry(.09,14).rotateX(Math.PI/2),white);l.position.set(x+s,3.05,z+.5);fronts.add(l);}
      box(fronts,black,x-.75,x+.75,2.35,2.72,z-.05,z+.05);box(fronts,unit,x-.45,x+.45,2.42,2.65,z+.05,z+.055);for(const s of [-.7,.7])box(fronts,steel,x+s-.03,x+s+.03,2.3,3.05,z-.04,z+.04);
      for(const y of [1.2,1.28,1.36])for(const [p,q] of [[1,1.5],[1.65,2.15]])for(const s of [1,-1]){const o=new T.Mesh(new T.CylinderGeometry(1.445,1.445,.03,8,1,true,s>0?p:-q,q-p),red);o.position.set(x,y,z);fronts.add(o);}}
    // Posts with the exit number, a list of shops beside door C1 (2026-07, 2026-10; drawn without any names) and the
    // direction board between the post and the door (2023-11, 2026-07).
    const face_=(x0,x1,y0,y1,z,paint,light=.12)=>{const t=hk.canvas(512,Math.round(512*(y1-y0)/(x1-x0)),paint),o=new T.Mesh(new T.PlaneGeometry(x1-x0,y1-y0),mat("#ffffff",.5,0,{map:t,emissive:"#ffffff",emissiveMap:t,emissiveIntensity:light}));o.position.set((x0+x1)/2,(y0+y1)/2,z);fronts.add(o);};
    for(const [x,no] of [[56.5,"C1"],[K.DOOR[1]+3.1,"C2"]]){box(fronts,steel,x-.3,x+.3,.05,2.25,WALL+.5,WALL+.66);
      face_(x-.25,x+.25,1.3,2.2,WALL+.69,(c,w,h)=>{c.fillStyle="#edeeec";c.fillRect(0,0,w,h);c.fillStyle="#26303c";c.fillRect(0,0,w,h*.24);c.fillStyle="#f4f4f0";c.textAlign="center";c.font=`700 ${h*.11}px ${serif}`;c.fillText("紅磡站",w/2,h*.13);c.font=`500 ${h*.055}px ${sans}`;c.fillText("Hung Hom Station",w/2,h*.2);c.fillStyle="#7fa6c9";c.fillRect(w*.18,h*.34,w*.64,h*.44);c.fillStyle="#ffffff";c.font=`600 ${h*.3}px ${sans}`;c.fillText(no,w/2,h*.67);});
      face_(x-.25,x+.25,.35,1.25,WALL+.69,(c,w,h)=>{c.fillStyle="#26303c";c.fillRect(0,0,w,h);c.fillStyle="#f4f4f0";c.textAlign="center";c.font=`700 ${h*.09}px ${serif}`;c.fillText("服務時間",w/2,h*.12);c.font=`500 ${h*.045}px ${sans}`;c.fillText("Service hours",w/2,h*.18);c.fillRect(w*.08,h*.24,w*.84,h*.66);c.fillStyle="#9aa3ad";for(let k=0;k<11;k++)c.fillRect(w*.14,h*(.3+k*.053),w*(k%4?.72:.4),h*.018);});}
    const bx=K.DOOR[0];face_(bx+1.78,bx+3.2,1.4,2.45,WALL+.1,(c,w,h)=>{c.fillStyle="#f4f3ee";c.fillRect(0,0,w,h);const q=hk.rng(31);for(let row=0;row<4;row++)for(let k=0;k<7;k++){c.fillStyle=["#b9c0c4","#c7a99a","#a8b9a4","#d0c49a"][Math.floor(q()*4)];c.fillRect(w*(.2+k*.105),h*(.22+row*.15),w*.075,h*.055);}
      c.strokeStyle="#b5272d";c.lineWidth=w*.014;for(const [x,y,up] of [[.11,.27,1],[.11,.55,0]]){c.beginPath();if(up){c.moveTo(w*x,h*(y+.06));c.lineTo(w*x,h*(y-.05));c.moveTo(w*(x-.03),h*(y-.01));c.lineTo(w*x,h*(y-.05));c.lineTo(w*(x+.03),h*(y-.01));}else{c.moveTo(w*(x+.04),h*y);c.lineTo(w*(x-.04),h*y);c.moveTo(w*(x-.01),h*(y-.05));c.lineTo(w*(x-.04),h*y);c.lineTo(w*(x-.01),h*(y+.05));}c.stroke();}
      c.strokeStyle="#9dbd3a";for(const [x,rr] of [[.2,.16],[.93,.13]]){c.beginPath();c.arc(w*x,h*1.02,w*rr,Math.PI,0);c.stroke();}c.strokeStyle="#c33a4a";c.beginPath();c.arc(w*.04,h*1.02,w*.14,Math.PI*1.1,0);c.stroke();});
    // Direction board: fills half a bay, its upper edge under the bar (2026-07, 2026-10).
    const lines=arrow=>(c,w,h)=>{c.fillStyle="#2b3350";c.fillRect(0,0,w,h);line_(c,w,h*.5,h*1.06,[arrow,"train","lift",["屯馬綫","Tuen Ma Line","#b8464a"],["東鐵綫","East Rail Line","#7db6e0"]],"#f4f4f2");};
    face_(57.8,59.3,2.36,2.715,WALL+.115,lines("left"),.2);
    // The same board on the north face: exactly the first pane from the corner (2026-10).
    const Z1=22.76,Z2=WALL-.05;face_(0,Z2-Z1,2.36,2.715,0,lines("up"),.2);{const o=fronts.children.at(-1);o.rotation.y=Math.PI/2;o.position.x=N+.15;o.position.z=(Z1+Z2)/2;}
    // Leaves of brushed steel under the louvres: pull, lock plate, small blank notices.
    for(const [x,d,a,w] of [[N,1,-1.66,12.18/8],[S,-1,1.3,9/6]])for(let i=0,n=d>0?8:6;i<n;i++){const z=a+w*i,h=z+(i%2?.13:w-.13),q=(z0,z1,y0,y1,m,t)=>box(walls,m,Math.min(x+d*.08,x+d*(.08+t)),Math.max(x+d*.08,x+d*(.08+t)),y0,y1,z0,z1);q(h-.035,h+.035,.98,1.22,steel,.035);q(h-.02,h+.02,1.3,1.36,black,.03);if(i%3!==1)q(z+w*.5-.1,z+w*.5+.1,1.62,1.76,M.whiteBand,.028);if(i%2)q(z-.02,z+.02,.1,2.7,black,.026);for(const y of [.35,2.35])q(z+(i%2?w-.09:.03),z+(i%2?w-.03:.09),y,y+.16,steel,.03);}}

  {const t=hk.canvas(64,64,(c,w,h)=>{const q=c.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const e=v=>Math.min(1,Math.max(0,(1-Math.abs(v/31.5-1))/.42)),k=v=>v*v*(3-2*v);q.data[(y*w+x)*4+3]=150*k(e(x))*k(e(y));}c.putImageData(q,0,0);});
    const o=many(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),new T.MeshBasicMaterial({map:t,color:"#0b0a09",transparent:true,depthWrite:false}),shades);o.renderOrder=1;}

  // ---- Age: water marks under the white edge, black spots under the sheet of the overhang, dust on paint ------------------
  const aged=P.weather({hk});
  aged(M.edge,"paint",{runs:.55,foot:0,broad:.08,top:.35});aged(M.lining,"paint",{runs:.05,foot:0,broad:.14,mould:.38});                       // not the steel: the shared part darkens everything under cover, and the hall is lit
  aged(M.board,"paint",{runs:.12,foot:.2});
  // The west wall is known from the official model only: plain render above the older station, with our own faint joints and rain marks.
  hk.masonry(M.inside,3.29,2.7);aged(M.inside,"plaster",{runs:.45,foot:.1,broad:.16});
  aged.finish(root);

  // ---- Night: the hall is the lamp ------------------------------------------------------------------------------------
  // [material, its light, by day, by night]
  const lit=[[M.maroon,"#6d1b25",.25,.9],[sheetWhite,"#d8d3cb",.25,.7],[pink,"#b9596c",.2,.6],[steel,"#8f8d88",.06,.25],[table,"#d8d2c6",.2,.5],[wood,"#6b4f38",.1,.6],[menu,"#ffffff",.5,1.1],[veil,"#3f9379",.05,.25],[M.louvre,"#8f8982",0,.10],[M.panel,"#b8aaa0",0,.10],[unit,"#c7ccc8",.15,.4],[frost,"#8dbba9",.1,.3],
    [M.board,"#7c9c22",0,.16],[M.band,"#8c8880",0,.14],[M.lining,"#8f8a80",.04,.2],[M.whiteBand,"#efe8da",0,.4],[red_,"#e01822",.42,.75],[rimLight,"#fff6e8",.5,1.6],[boxFace,"#ffeec2",.06,1.2],[boxDisc,"#e8452a",.06,1.3],[white,"#fff8ea",.9,2.2],[warm,"#ffd9a0",.8,2],[strip,"#f4f1ff",.9,2.2],[screen,"#3f6f9a",.5,1],[M.green,"#a9dccb",0,.34],[M.clear,"#fff0d6",0,.5],[shade,"#fff0d6",0,.45]].map(([m,c,d,n])=>{m.emissive.set(c);m.emissiveIntensity=d;return [m,d,n];});
  const panes=[M.green,M.clear,shade].map(m=>[m,m.opacity]);
  root.userData.setPreviewView=view=>{const dark=view==="night";hk.strength.value=dark?.1:1;DAY.value=dark?0:1;SKYLIGHT.value=dark?.06:1;for(const [m,d,n] of lit)m.emissiveIntensity=dark?n:d;panes.forEach(([m,o],i)=>{m.opacity=dark?[.14,.3,.25][i]:o;});};
  // In the viewer the red brick in front of the hall runs out softly instead of ending at a cut edge.
  const apron=root.getObjectByName("studio_only_road_extension");
  if(apron){const road=P.roadside({hk,group:apron,seed:"hung-hom-station"}),brick={patch:0,from:[.105,.066,.060],to:[.168,.108,.098],size:[.3,.15],joint:{color:[.07,.06,.055],width:.012}};apron.children[0].material=road.bricks(brick);
    road.fade([[-82.9,-26.9],[88.9,-26.9],[88.9,34.9],[-82.9,34.9]],{surface:"bricks",...brick,width:9,out:7,closed:true,side:-1,y:-.02});
    // North side (2026-10): a field of grooved grey stone by the corner, a dark curved band across it and a yellow guide path along the wall.
    const stone=mat("#8d8376",.95),dull=mat("#55585b",.9);hk.shader(stone,"hung-hom-grooves",`float w=fwidth(hkPos.x)+fwidth(hkPos.z),g=abs(fract(hkPos.x/.05)-.5);outgoingLight*=(.9+.2*hkNoise(floor(hkPos.xz/vec2(.6,.3))))*mix(.86,mix(.62,1.05,smoothstep(.12,.3,g)),1.-smoothstep(.015,.05,w))*(1.-.35*step(.485,abs(fract(hkPos.z/.6)-.5)));`);
    const flat=(shape,m,y)=>{const o=new T.Mesh(new T.ShapeGeometry(shape,40).rotateX(-Math.PI/2),m);o.position.y=y;o.receiveShadow=true;apron.add(o);};
    const f=new T.Shape();f.moveTo(75.95,-23.9);f.lineTo(75.95,-15.2);f.lineTo(77.3,-15.2);f.quadraticCurveTo(79.6,-18.6,79.2,-23.9);f.closePath();flat(f,stone,.004);
    const arc=(x,z,R,a,b)=>{const o=new T.Shape();o.absarc(x,-z,R,a,b,false);o.absarc(x,-z,R-.22,b,a,true);o.closePath();flat(o,dull,.03);};arc(81.2,16.6,5.1,1.75+1.1,3.55+.45);arc(74.6,26.2,4.6,.35,1.15);
    for(let z=-20;z<24;z+=3.2)road.tactile(80.6,z,{count:8,turn:Math.PI/2,y:.0});
    road.finish("street");}
};
