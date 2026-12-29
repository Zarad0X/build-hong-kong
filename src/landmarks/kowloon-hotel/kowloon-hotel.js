// The Kowloon Hotel · 19-21 Nathan Road, Tsim Sha Tsui
//
// Metres; y = 0 is the pavement (4.0 m above datum). +X is Nathan Road, -X Hankow Road, +Z Middle Road (the Peninsula stands
// there), -Z the neighbours towards Peking Road. Outline and tops: building records 3571817422 and 3576817437. Folds, storeys,
// light boxes and roof gear were measured on five photographs whose cameras were solved: studio/landmarks/kowloon-hotel.md.
// The folded glass mirrors its own next fold and the real neighbours, so it has a shader of its own (`mirror` below).
window.buildKowloonHotel=detail=>{
  const T=window.THREE,far=detail==="map",root=new T.Group(),hk=window.makeHKFinishes(root,detail);
  const group=name=>{const g=new T.Group();g.name="kowloon-hotel_"+name;root.add(g);return g;};
  const tower=group("tower"),podium=group("podium"),shops=group("shops"),roof=group("roof"),court=group("court"),ground=group("ground");
  const std=(color,roughness=.8,metalness=0,more={})=>new T.MeshStandardMaterial({color,roughness,metalness,...more});

  // ---- one mesh per material: polygons are gathered here and built at the end
  const sheets=new Map();
  function face(parent,material,points,uv){
    const key=parent.name+material.uuid;
    if(!sheets.has(key))sheets.set(key,{parent,material,p:[],uv:[]});
    const s=sheets.get(key),[a,b]=points,d=[b[0]-a[0],b[2]-a[2]],l=Math.hypot(...d)||1;
    for(let i=1;i<points.length-1;i++)for(const n of [0,i,i+1]){const q=points[n];s.p.push(...q);s.uv.push(...(uv?uv[n]:[((q[0]-a[0])*d[0]+(q[2]-a[2])*d[1])/l,q[1]]));}
  }
  function block(parent,m,x0,x1,y0,y1,z0,z1,skip=""){
    const f=(k,...q)=>skip.includes(k)||face(parent,m,q);
    f("f",[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]);f("b",[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0]);
    f("w",[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0]);f("e",[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1]);
    f("t",[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]);f("u",[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]);
  }
  // A wall from p to q, left to right as seen from outside: at(t,y,d) is t metres from the left, d metres out.
  function wall(p,q){
    const L=Math.hypot(q[0]-p[0],q[1]-p[1]),u=[(q[0]-p[0])/L,(q[1]-p[1])/L],n=[-u[1],u[0]];
    const at=(t,y,d=0)=>[p[0]+u[0]*t+n[0]*d,y,p[1]+u[1]*t+n[1]*d];
    return {L,u,n,at,turn:Math.atan2(n[0],n[1]),
      pane(g,m,a,b,y0,y1,d=0,uv){face(g,m,[at(a,y0,d),at(b,y0,d),at(b,y1,d),at(a,y1,d)],uv&&[uv(a,y0),uv(b,y0),uv(b,y1),uv(a,y1)]);},
      bar(g,m,a,b,y0,y1,d0,d1,ends=true,lids=true){
        this.pane(g,m,a,b,y0,y1,d1);
        if(ends){face(g,m,[at(a,y0,d0),at(a,y0,d1),at(a,y1,d1),at(a,y1,d0)]);face(g,m,[at(b,y0,d1),at(b,y0,d0),at(b,y1,d0),at(b,y1,d1)]);}
        if(lids){face(g,m,[at(a,y1,d1),at(b,y1,d1),at(b,y1,d0),at(a,y1,d0)]);face(g,m,[at(a,y0,d0),at(b,y0,d0),at(b,y0,d1),at(a,y0,d1)]);}
      }};
  }
  const flat=(g,m,pts,y,up=true)=>{for(const t of T.ShapeUtils.triangulateShape(pts.map(p=>new T.Vector2(p[0],-p[1])),[])){const q=t.map(i=>[pts[i][0],y,pts[i][1]]),v=(q[1][0]-q[0][0])*(q[2][2]-q[0][2])-(q[1][2]-q[0][2])*(q[2][0]-q[0][0]);face(g,m,(v<0)===up?q:q.reverse());}};
  function rod(g,m,a,b,r0,r1=r0,n=4){
    const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A),x=new T.Vector3().crossVectors(d,Math.abs(d.y)>.9*d.length()?new T.Vector3(1,0,0):new T.Vector3(0,1,0)).normalize(),y=new T.Vector3().crossVectors(d,x).normalize();
    const c=(P,r)=>Array.from({length:n},(_,i)=>{const e=(i+.5)/n*Math.PI*2;return P.clone().addScaledVector(x,r*Math.cos(e)).addScaledVector(y,r*Math.sin(e)).toArray();}),p=c(A,r0),q=c(B,r1);
    for(let i=0;i<n;i++){const j=(i+1)%n;face(g,m,[p[i],p[j],q[j],q[i]]);}
  }
  const upStone=(t,y)=>[y,t];                       // slabs stand upright: the pattern's courses run up the wall

  // ---- measures
  const P=2.883,PK=38.92,HF=P/2,ZS=8.35,ZN=-8.2,TOP=56.5,Y0=6.9,END=40.85,SIDE=1.34,ROW=2.579,SILL=53.14,SPAN=.46,LAST=13.2;
  const CORE=[[11.5,22.73,-12.48],[-29.37,-23.45,-12.26]],NOTCH={z0:-1.2,z1:1,deep:1.1,strip:.4};
  const DROP=z=>5.31-.37*(ZS-z),EAVE=5;             // the slanting underside that cuts the stone skirt, and where it ends

  const clad=window.HK_PROPS.cladding({hk,across:40,roofs:45,seed:"kowloon-hotel"}),rooms=far?null:window.HK_PROPS.rooms({hk,seed:"kowloon-hotel"}),light=clad.light;

  // ---- ★ the mirror. A ray from the eye is turned back by the pane, by the next fold if it meets that (the two stand at right
  // angles), then goes on to the houses that really stand there, set out by their records, or to the sky.
  // [x0,z0,x1,z1,height,colour,bay,storey,share of window]; colours as they look in the glass on 04.jpg, 01.jpg and 02.jpg.
  const TOWN=[
    [-40.6,27.6,43.3,94.8,40.3,"#5d6266",3.4,3.5,.42],[-28,28.9,30,50.6,116,"#666b70",2.9,3.2,.5],[-98.6,30.9,-58.2,100.4,56.7,"#656a6d",3.1,3.1,.45],
    [-94.9,-62.4,-61,11.2,55.5,"#50504f",2.6,2.9,.55],[72.7,-30.1,102.6,-1.7,109.4,"#4a535a",1.6,4,.8],[72,-30.1,102.6,9.1,25,"#a8802f",40,40,0],
    [75.4,28.6,172,98.2,56.6,"#63686b",3.2,3.1,.5],[75.1,28.6,100,50,31,far?"#595040":"#80692f",2.2,3.1,.45],[72.7,-55.5,93.3,-30.6,56.2,"#565a5d",2.6,3,.5],
    [-38.1,-37.1,-15.8,-16.9,55.4,"#7b8083",3.6,3.1,.18],[-3.7,-42.3,41.3,-19.5,40.6,"#54585b",2.8,3.1,.5],[16.8,-70.3,41.3,-40.6,55.8,"#4b4f52",2.6,3,.5],[1.3,-127,42,-93,74.7,"#4f595d",4,4,.7],
    [CORE[0][0],CORE[0][2],CORE[0][1],-7,56.5,"#7b5a45",40,40,0],[CORE[1][0],CORE[1][2],CORE[1][1],-7,56.5,"#7b5a45",40,40,0]];
  const N=TOWN.length;
  const MIRROR=`
    uniform vec3 kEye,kSky,kUp,kLine,kRoad;uniform bool kAtlas;uniform float kDay,kKeep;uniform vec4 kBox[${N}],kWin[${N}];uniform vec3 kCol[${N}];
    float kHash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float kWave(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(kHash(i),kHash(i+vec2(1.,0.)),f.x),mix(kHash(i+vec2(0.,1.)),kHash(i+1.),f.x),f.y);}
    float kBar(float x,float c,float w,float px){px=max(px*1.3,1e-4);return clamp(min(x+.5*px,c+w)-max(x-.5*px,c),0.,px)/px;}
    // Dark cross bars of a storey at height y: above and below the narrow pane.
    float kRails(float y,float px){float f=mod(${SILL.toFixed(3)}-y,${ROW}),on=step(${(LAST+.6).toFixed(2)},y)*step(y,${(SILL+.2).toFixed(2)});
      float near_=max(kBar(f,-.012,.024,px)+kBar(f,${(ROW-.012).toFixed(4)},.024,px),kBar(f,${(SPAN-.011).toFixed(3)},.022,px));
      return max(mix(near_,.019,smoothstep(.5,1.3,px/${ROW}*2.)) *on,max(kBar(y,${LAST},.07,px),kBar(y,55.3,.07,px)));}
    vec3 kTown(vec3 p,vec3 r,float rough){
      float best=1e5,axis=0.;int hit=-1;vec3 g=vec3(abs(r.x)<1e-4?1e-4:r.x,r.y,abs(r.z)<1e-4?1e-4:r.z);
      for(int i=0;i<${N};i++){vec2 a=(kBox[i].xy-p.xz)/g.xz,b=(kBox[i].zw-p.xz)/g.xz,lo=min(a,b),hi=max(a,b);float n=max(lo.x,lo.y),f=min(hi.x,hi.y);
        if(n>.02&&n<f&&n<best&&p.y+r.y*n<kWin[i].x){best=n;hit=i;axis=step(lo.y,lo.x);}}
      float air=clamp(r.y,0.,1.);vec2 q=r.xz/(max(r.y,0.)+.4);
      float cloud=smoothstep(.40,.72,kWave(q*1.4+3.)*.5+kWave(q*3.7+5.)*.32+kWave(q*9.)*.18);
      vec3 c=mix(kSky,kUp,clamp(air*1.25,0.,1.)*(1.-.75*cloud));
      if(r.y<-.02){float t=-p.y/r.y;if(t<best){hit=-1;return kRoad*mix(.8,1.15,kWave((p.xz+r.xz*t)*.3))*kDay+vec3(1.,.7,.4)*.03*(1.-kDay);}}
      if(hit>=0){
        vec3 h=p+r*best;vec4 w=kWin[hit];float s=axis>.5?h.z:h.x,blur=best*rough+.02;vec2 cell=vec2(s/w.y,h.y/w.z),id=floor(cell),e=abs(cell-id-.5),b=blur/w.yz+.006,
          a=vec2(.17+.27*w.w,.22+.18*w.w);float has=step(.01,w.w),fine=1.-smoothstep(.12,.45,blur/w.z),n=kHash(id+float(hit)*7.);
        vec2 i2=smoothstep(a+b,a-b,e),o2=smoothstep(a+.055+b,a+.055-b,e);float in_=i2.x*i2.y*has,rim=o2.x*o2.y*has,bar=smoothstep(.018+b.x,.018-b.x,e.x)*in_,course=smoothstep(.055+b.y,.055-b.y,.5-e.y)*has;
        vec3 base=kCol[hit];if(p.z<-6.5&&(hit>12||hit==7||hit==5))base=vec3(.045,.05,.065);   // the north side gives back neither stone nor gold (09.jpg)
        // North faces lie in the shade of the building itself.
        vec3 wall=base*(axis>.5?1.:(r.z>0.?.66:(r.y<0.?.30:.9)))*(.90+.2*kWave(h.xz*.12+h.y*.09)),c1=wall*(1.-.26*course);
        c1=mix(c1,wall*1.42,rim*.85);c1=mix(c1,wall*(n<.45?.30:n<.78?.62:1.12)*mix(.8,1.15,cell.y-id.y),in_);c1=mix(c1,wall*1.05,bar*.8);
        c=mix(wall*(1.-.34*w.w),c1,fine)*kDay+vec3(1.,.68,.36)*.34*(1.-kDay)*mix(.05,in_*step(.72,kHash(id+17.)),fine);
        if(h.y<4.5)c*=.55;
      } else c*=kDay;
      return c;
    }`;
  const LOOK=`
    vec3 cn=inverseTransformDirection(normal,viewMatrix),ce=kAtlas?kEye:cameraPosition;
    vec3 sn=normalize((hkLocal*vec4(cn,0.)).xyz),sv=normalize((hkLocal*vec4(isOrthographic?-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):hkWorld-ce,0.)).xyz);
    float side=sign(sn.z),going=sign(sn.x),py=max(fwidth(hkPos.y),2e-4),ph=max(max(fwidth(hkPos.x),fwidth(hkPos.z))*1.414,2e-4);
    bool fold=abs(hkPos.z)>5.;
    float half_=floor((${PK}-hkPos.x)/${HF}),u=fract((${PK}-hkPos.x)/${HF});if(!fold){half_=90.+sign(sn.z);u=clamp((abs(hkPos.x)-39.75)/.75,0.,1.);}
    float r0=(${SILL.toFixed(3)}-hkPos.y)/${ROW},row=floor(r0),f=fract(r0)*${ROW};bool narrow=f<${SPAN}&&hkPos.y>${LAST};
    vec2 id=vec2(half_+side*200.,row*2.+(narrow?1.:0.));if(hkPos.y<${LAST})id.y=99.;
    vec4 h=vec4(kHash(id+.5),kHash(id+9.7),kHash(id+23.1),kHash(id+41.9));
    float v=narrow?f/${SPAN}:(f-${SPAN})/${(ROW-SPAN).toFixed(3)},still=1.-smoothstep(.25,1.1,py);
    vec3 tt=normalize(vec3(sn.z,0.,-sn.x)+1e-6),tu=vec3(0.,1.,0.);vec2 at=vec2(u-.5,.5-v);
    // Each pane leans and bulges a little of its own, so straight lines in it wander.
    vec2 lean=((h.xy-.5)*.034+at*(h.zw*1.4-.3)*.020+(vec2(kWave(vec2(u*2.2+h.x*40.,hkPos.y*1.1)),kWave(vec2(u*1.7,hkPos.y*1.6+h.y*30.)))-.5)*.013)*mix(.35,1.,still);
    vec3 m=normalize(sn+tt*lean.x+tu*lean.y),ray=reflect(sv,m),from=hkPos+sn*.01,back;float rough=.0035+(1.-still)*.018;
    float xv=${(PK-HF).toFixed(4)}-${P}*(going>0.?floor((${(PK-HF).toFixed(4)}-hkPos.x)/${P}):ceil((${(PK-HF).toFixed(4)}-hkPos.x)/${P})),zv=side>0.?${(ZS-HF).toFixed(4)}:${(ZN+HF).toFixed(4)};
    bool open_=!fold||abs(xv)>38.||(side<0.&&((xv>${CORE[0][0]}&&xv<${CORE[0][1]})||(xv>${CORE[1][0]}&&xv<${CORE[1][1]})));
    vec3 n2=vec3(-sn.x,0.,sn.z);float to=dot(ray,n2),t=open_||to>-.001?-1.:dot(vec3(xv-from.x,0.,zv-from.z),n2)/to;vec3 q=from+ray*t;
    if(t>0.&&(q.z-zv)*side>0.&&(q.z-zv)*side<${HF}&&q.y>${Y0}&&q.y<${TOP}){
      vec2 i2=vec2(floor((${PK}-q.x)/${HF})+side*200.,floor((${SILL.toFixed(3)}-q.y)/${ROW}));
      vec3 b2=reflect(ray,normalize(n2+vec3(0.,1.,0.)*(kHash(i2)-.5)*.014+vec3(n2.z,0.,-n2.x)*(kHash(i2+7.)-.5)*.014));
      back=mix(kTown(q+n2*.01,b2,rough*1.6)*kKeep,kLine*kDay*.7,kRails(q.y,py*1.3+t*rough));
      back=mix(back,kLine*kDay*.5,smoothstep(.10,.02,(q.z-zv)*side));
    } else back=kTown(from,ray,rough);
    float facing=min(1.,abs(dot(sn,sv)));back*=mix(1.12,1.,smoothstep(.05,.5,facing))*(narrow?.97:.90+.18*h.z);
    // Net curtains behind and old rain marks: pale upright streaks in the middle of the big panes (03.jpg, 01.jpg).
    if(!narrow&&row>-2.&&hkPos.y>${LAST}){
      float w=smoothstep(.06,.16,u)*smoothstep(.95,.84,u)*smoothstep(.12,.3,v+.12*kWave(vec2(u*9.,id.y+id.x)))*smoothstep(.97,.86,v+.16*kWave(vec2(u*6.+7.,id.y)));
      // drawn from one side or the other, more or less closed
      float shut=smoothstep(.0,.06,(h.z>.5?u:1.-u)-(h.y>.55?0.:.75*h.y))*(.25+.95*h.w);
      float fold1=kWave(vec2(u*15.+h.x*31.,id.x)),fold2=.5+.5*sin(u*64.+h.x*9.+5.*fold1),pleat=mix(fold1,fold2,.55*(1.-smoothstep(.012,.05,ph)));pleat=mix(.5,pleat,1.-smoothstep(.10,.30,ph));
      float lum=dot(back,vec3(.33));back*=1.-w*shut*(.16+.40*smoothstep(.62,.30,pleat))*smoothstep(.10,.45,lum);back+=kSky*.17*w*shut*smoothstep(.45,.85,pleat)*kDay;}
    back+=vec3(.55,.52,.47)*.05*smoothstep(.62,1.,v)*kWave(vec2(u*26.,id.x+hkPos.y*.4))*kDay*(narrow?0.:1.);`;
  const FINISH=close=>`
    if(side<0.&&fold)back*=vec3(.60,.61,.76);
    float rails=kRails(hkPos.y,py),seam=max(kBar(u,-.018,.036,ph/${HF}),kBar(u,.982,.036,ph/${HF}));
    float k=mix(.55,.90,kDay);${close?"":"back+=vec3(1.,.66,.34)*.42*(1.-kDay)*step(.86,h.y)*(narrow?0.:1.)*mix(.55,1.,kWave(vec2(u*5.,v*4.)+h.xy*20.));k=1.;"}
    if(h.x>.988&&!narrow&&hkPos.y>${LAST}){back*=.22;k=.6;}
    outgoingLight=mix(outgoingLight,back,k);
    outgoingLight=mix(outgoingLight,kLine*max(kDay,.12),max(rails,seam*.85));`;
  function mirror(material,sky,up,keep=.34){
    const has=Object.hasOwn(material,"onBeforeCompile"),under=has?material.customProgramCacheKey():"";if(!has)hk.shader(material,"","");
    const base=material.onBeforeCompile,look=window.HK_LOOK.of(material),{eye,onMap}=hk.view,v4=a=>new T.Vector4(...a);
    const own={kSky:{value:light(sky)},kUp:{value:light(up)},kLine:{value:light("#4b5258")},kRoad:{value:light("#33373b")},kKeep:{value:keep},kBox:{value:TOWN.map(b=>v4(b.slice(0,4)))},kWin:{value:TOWN.map(b=>v4([b[4],b[6],b[7],b[8]]))},kCol:{value:TOWN.map(b=>light(b[5]))}},live={kEye:{value:eye},kAtlas:onMap,kDay:hk.strength};
    material.customProgramCacheKey=()=>`kowloon-hotel-mirror-${far||detail==="mapExterior"?1:0}|${under}`;material.userData.mergeable=true;
    material.onBeforeCompile=(s,renderer)=>{base.call(material,s,renderer);Object.assign(s.uniforms,live,own);
      s.fragmentShader=(/uniform\s+mat4\s+hkLocal/.test(s.fragmentShader)?"":"uniform mat4 hkLocal;\n")+MIRROR+s.fragmentShader.replace("#include <opaque_fragment>",`{${LOOK}${FINISH(has)}}\n#include <opaque_fragment>`);};
    window.HK_LOOK.set(material,own,live,look);return material;
  }
  const pane=()=>{const m=std("#252b30",.15,.1);rooms?.(m,"hotel",{cell:[2.04,ROW],lit:.10,mirror:.1});return m;};

  // ---- materials: stone read off 02.jpg and 03.jpg, metal and boxes off 02.jpg
  const granite=(color,second,more={})=>clad.tile(std(color,.75),{color,second,share:.35,grout:"#4d3b31",size:[1030,610],joint:7,bond:.5,vary:.09,gloss:.03,uv:true,...more});
  const metal=(color,sky,town,panel=[1.2,3],more={})=>clad.metal(std(color,.5,.25),{sky,town,panel,joint:10,line:"#5a5b5b",matte:.6,vary:.05,...more});
  const M={
    glass:mirror(pane(),"#b9c4cd","#7f9ab2"),
    stone:granite("#988270","#9c8775",{share:.16,vary:.022,grout:"#4a3c31",joint:11}),core:granite("#927058","#98765e",{size:[1290,1000],share:.3,vary:.03,grout:"#4a372b",joint:10}),skirt:clad.tile(std("#8b7260",.7),{color:"#8b7260",second:"#967e6c",share:.3,grout:"#4a3930",size:[680,1500],joint:7,bond:0,vary:.06,gloss:.05}),
    base:clad.tile(std("#7d6656",.85),{color:"#7d6656",grout:"#4d3f36",size:[1200,600],joint:8,bond:0,vary:.06,gloss:.02}),
    cope:std("#62666a",.45,.45),dark:std("#2b2e31",.55,.3),line:std("#454b51",.5,.3),deck:std("#6d5f54",.95),roofing:std("#8b8984",.95),white:std("#d5d7d6",.55,.1),
    frame:metal("#a8a6a1","#c3c2be","#8f8c86",[3,2.9]),grey:metal("#9a9995","#b9b9b6","#7d7b77",[1.6,1.4]),black:clad.glass(std("#111315",.12,.2),{sky:"#6b7378",up:"#4a5258",town:"#1c1e20",mirror:.5,pane:[1.2,3],joint:far?0:14,line:"#050606",tilt:.1,bow:.1}),
    screen:clad.metal(std("#b7b4a4",.6,.15),{sky:"#c9c6b6",town:"#9d9a8b",ribs:{pitch:210,width:120,depth:50,run:"across",behind:.55},matte:.7,vary:.05}),
    louvre:clad.metal(std("#8a8786",.6,.2),{sky:"#aeabaa",town:"#7a7776",ribs:{pitch:150,width:80,depth:80,run:"across",behind:.3},matte:.6,vary:.05}),
    hall:clad.glass(std("#4b3a26",.12,.1,{emissive:"#a97a40",emissiveIntensity:.5}),{sky:"#8d9a9d",up:"#6d7b80",town:"#3e3a33",mirror:.28,pane:[1.5,4],joint:far?40:0,line:"#2a2826",tilt:.1,bow:.1}),
    paving:clad.tile(std("#8f7a6d",.9),{color:"#8f7a6d",grout:"#5f5148",size:[100,100],joint:8,bond:0,vary:.10,gloss:.03}),dish:std("#e3e4e2",.6),mesh:std("#4b4d4e",.7,.3),planter:clad.tile(std("#6b4b3d",.3),{color:"#6b4b3d",grout:"#3b2a22",size:[1000,800],joint:5,bond:0,vary:.06,gloss:.14}),leaf:std("#5c6c2c",.95),
    rim:std("#bdbcae",.7),
    lit:std("#e8c58e",.6,0,{emissive:"#ffd9a0",emissiveIntensity:.7})
  };
  M.soffit=far?M.skirt:std("#6e5748",.3);
  if(!far){
    const cells=(w,h,x0,y0,L,H,paint)=>{const map=hk.canvas(w,h,paint);map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(1/L,1/H);map.offset.set(-x0/L,-y0/H);return std("#ffffff",.75,0,{map});};
    const dirt=(c,r,w,h,n)=>{for(let i=0;i<n;i++){const x=r()*w,y=r()*h,l=h*(.08+.34*r()),g=c.createLinearGradient(0,y,0,y+l);g.addColorStop(0,`rgba(46,42,32,${.10+.32*r()})`);g.addColorStop(1,"rgba(46,42,32,0)");c.fillStyle=g;c.fillRect(x,y,1+r()*r()*26,l);}};
    M.screen=cells(1024,1024,0,4.92,4.38,4.3,(c,w,h)=>{const r=hk.rng(1701);c.fillStyle="#a7a798";c.fillRect(0,0,w,h);const X=w/8,Y=h/6;
      for(let i=0;i<8;i++)for(let j=0;j<6;j++){const x=i*X,y=j*Y,v=(r()-.5)*34;c.fillStyle=`rgb(${143+v},${142+v},${124+v})`;c.fillRect(x+7,y+7,X-14,Y-14);c.fillStyle="#6f6f62";c.fillRect(x+7,y+7,X-14,9);c.fillStyle="#bdbba9";c.fillRect(x+7,y+Y*.62,X-14,12);c.fillStyle="#7d7c6e";c.fillRect(x+7,y+Y*.62+12,X-14,8);c.fillStyle="#b9b7a6";c.fillRect(x,y,7,Y);c.fillRect(x,y,X,6);c.fillStyle="#6a695d";c.fillRect(x+7,y+6,5,Y-6);}dirt(c,r,w,h,170);});
    M.louvre=cells(2048,640,0,5.3,12.06,3.65,(c,w,h)=>{const r=hk.rng(1702);c.fillStyle="#6c6967";c.fillRect(0,0,w,h);for(let i=0;i<24;i++)for(let j=0;j<3;j++){const x=i*w/24,y=j*h/3,v=(r()-.5)*36;c.fillStyle=`rgb(${140+v},${122+v},${116+v})`;c.fillRect(x+3,y+3,w/24-6,h/3-6);}
      for(let y=0;y<h;y+=13){c.fillStyle="#352c2a";c.fillRect(0,y,w,5);c.fillStyle="#bdaea866";c.fillRect(0,y+5,w,2);}for(let i=0;i<24;i++){c.fillStyle="#988c86";c.fillRect(i*w/24,0,5,h);}dirt(c,r,w,h,260);});
  }
  // ---- ★ advertising panels and the interlaced band, drawn on one sheet. Our own pictures after 01.jpg, 02.jpg; no telephone numbers.
  const hei='"PingFang TC","Noto Sans TC","Microsoft JhengHei",sans-serif',kai='"Kaiti TC","STKaiti","DFKai-SB","Noto Serif TC",serif',serif='"Didot","Bodoni 72","Playfair Display","Times New Roman",serif',script='"Snell Roundhand","Apple Chancery","Segoe Script","URW Chancery L",cursive',latin='"Helvetica Neue","Avenir Next",Arial,sans-serif';
  const C=far?256:512,ART={};
  const art=hk.canvas(C*4,C*3,(c,W,H)=>{
    const r=hk.rng(1217);let n=0;
    const cell=(name,paint)=>{const x=n%4,y=Math.floor(n/4);n++;ART[name]=[x/4+.002,1-(y+1)/3+.002,(x+1)/4-.002,1-y/3-.002];c.save();c.translate(x*C,y*C);c.beginPath();c.rect(0,0,C,C);c.clip();c.scale(C/512,C/512);paint();c.restore();};
    const wash=(...k)=>{const g=c.createLinearGradient(0,0,350,512);k.forEach((q,i)=>g.addColorStop(i/(k.length-1),q));c.fillStyle=g;c.fillRect(0,0,512,512);};
    const glow=(x,y,R,col,a=1)=>{const g=c.createRadialGradient(x-R*.15,y-R*.2,R*.1,x,y,R);g.addColorStop(0,col);g.addColorStop(.82,col+"b0");g.addColorStop(1,col+"00");c.globalAlpha=a;c.fillStyle=g;c.beginPath();c.arc(x,y,R,0,7);c.fill();c.globalAlpha=1;};
    const word=(t,x,y,size,col,font,weight=400,align="center",sx=1)=>{c.save();c.translate(x,y);c.scale(sx,1);c.fillStyle=col;c.textAlign=align;c.textBaseline="middle";c.font=`${weight} ${size}px ${font}`;c.fillText(t,0,0);c.restore();};
    const bokeh=(a,b,col,k)=>{wash(a,b,a);for(let i=0;i<k;i++)glow(r()*512,r()*430,60+r()*120,col[i%col.length],.35+r()*.5);};
    const swash=(L,rest,x,y,s,col)=>{word(L,x+s*.62,y-s*.05,s*2.0,col,script,400,"right");word(rest,x+s*.80,y+s*.22,s*.92,col,serif,400,"left");};
    const bowl=(x,y,R,rim,food)=>{c.fillStyle="#0002";c.beginPath();c.ellipse(x+8,y+12,R,R,0,0,7);c.fill();c.fillStyle=rim;c.beginPath();c.arc(x,y,R,0,7);c.fill();const g=c.createRadialGradient(x,y,2,x,y,R*.8);g.addColorStop(0,food[0]);g.addColorStop(1,food[1]);c.fillStyle=g;c.beginPath();c.arc(x,y,R*.8,0,7);c.fill();for(let i=0;i<R*.9;i++){const a=r()*7,d=Math.sqrt(r())*R*.7;c.fillStyle=food[2+i%(food.length-2)];c.beginPath();c.ellipse(x+Math.cos(a)*d,y+Math.sin(a)*d,3+r()*9,2+r()*4,r()*3,0,7);c.fill();}};
    cell("elegance",()=>{bokeh("#2a2208","#8a7418",["#d9bf2f","#b89a1c","#f0dc6a"],7);swash("E","legance",120,300,84,"#f4efdd");});
    cell("modern",()=>{bokeh("#241c0c","#6d5a18",["#e6cf3a","#c7a82a","#f7e88a"],8);swash("M","odern",190,400,84,"#f6f0dc");});
    cell("stylish",()=>{bokeh("#2c2718","#7d7552",["#d9d3b0","#b7ad82","#efe9cc"],8);swash("S","tylish",170,190,84,"#f8f4e6");});
    cell("inspire",()=>{bokeh("#4a3a08","#b9971f",["#f0d64a","#d8b52a"],6);});
    cell("senryo",()=>{wash("#5d1739","#4a1030","#5a1636");for(let i=0;i<60;i++){c.fillStyle=`rgba(255,220,230,${r()*.05})`;c.fillRect(r()*512,0,2+r()*8,512);}word("千両",256,215,220,"#f3ece6",kai,700);word("sen-ryo",256,412,54,"#f3ece6",latin,400);});
    cell("leasing",()=>{wash("#f2a01c","#e8731a","#d9480f");glow(110,420,260,"#ffc63a",.6);word("Leasing Hotline",256,170,62,"#fff8ea",latin,600);word("租務熱線",256,290,86,"#fff8ea",hei,600);});
    cell("bowls",()=>{wash("#d9e2e2","#eef1ee","#c9d3d3");bowl(150,120,92,"#e9e2d2",["#d9a35a","#a86a2c","#c8412c","#e8d9a0"]);bowl(390,150,70,"#8c2f22",["#e8c27a","#c78a3a","#f1e6c0"]);bowl(370,380,112,"#b5492c",["#e2572f","#a82f1c","#f0a04a","#f6e2b0"]);bowl(130,370,80,"#f1ede2",["#b7cf7a","#6f8f3a","#e2e8b8"]);c.fillStyle="#6d4a30";c.save();c.translate(250,30);c.rotate(.35);c.fillRect(0,0,9,230);c.fillRect(20,0,9,230);c.restore();});
    cell("chilli",()=>{wash("#3c1512","#7a1c16","#2c120e");for(let i=0;i<90;i++){const x=r()*512,y=r()*512,a=r()*7,l=26+r()*46;c.strokeStyle=["#c4261c","#e03a26","#9a1812","#e8dccb","#4d7a2a"][i%11>8?4:i%7>5?3:i%3];c.lineWidth=9+r()*9;c.lineCap="round";c.beginPath();c.moveTo(x,y);c.quadraticCurveTo(x+Math.cos(a)*l*.5+9,y+Math.sin(a)*l*.5,x+Math.cos(a)*l,y+Math.sin(a)*l);c.stroke();}});
    cell("tea",()=>{wash("#5d8f3a","#9cc06a","#47702c");for(let k=0;k<3;k++){const y=130+k*130,w=110+k*34;c.fillStyle="#f4f2ea";c.beginPath();c.ellipse(256,y,w,20,0,0,7);c.fill();for(let i=0;i<6+k*2;i++){const x=256-w*.75+i*w*1.5/(5+k*2);c.fillStyle=["#d8894a","#f0dcae","#b5452f","#f2c9cf","#7a4a2a"][(i+k)%5];c.beginPath();c.ellipse(x,y-20,17,20,0,0,7);c.fill();}}c.strokeStyle="#d9b85a";c.lineWidth=6;c.beginPath();c.moveTo(256,40);c.lineTo(256,400);c.stroke();});
    cell("cafe",()=>{wash("#17120f","#2c211a","#120e0c");word("百份百",256,95,104,"#e8742c",hei,800);c.fillStyle="#f4f1ea";c.beginPath();c.moveTo(130,260);c.lineTo(382,260);c.quadraticCurveTo(370,440,256,440);c.quadraticCurveTo(142,440,130,260);c.fill();c.fillStyle="#c98a4c";c.beginPath();c.ellipse(256,262,122,30,0,0,7);c.fill();c.fillStyle="#fff";c.beginPath();c.ellipse(250,250,84,24,0,0,7);c.fill();c.strokeStyle="#f4f1ea";c.lineWidth=18;c.beginPath();c.arc(392,330,40,-1.4,1.6);c.stroke();});
    cell("kpm",()=>{wash("#eaf3f6","#cfe3ea","#a9cddb");word("KPM",300,120,104,"#27485a",latin,700);c.fillStyle="#3f87a6";c.fillRect(40,250,200,190);c.fillStyle="#f6fafb";c.beginPath();c.arc(140,345,72,0,7);c.fill();c.fillStyle="#9dbfcb";c.beginPath();c.arc(140,345,40,0,7);c.fill();c.fillStyle="#fff";c.fillRect(140,360,300,30);c.fillStyle="#6f9fb2";for(let i=0;i<4;i++)c.fillRect(300,250+i*24,160-i*22,9);});
    // grey-brown stone with coarse dark lines, straight or nearly so, that cross to uneven lozenges (03.jpg, 01.jpg); drawn in metres
    cell("band",()=>{wash("#947b6a","#9b8371","#8d7564");c.save();c.scale(160,400);const q=hk.rng(77),L=[];for(let i=0;i<9;i++)for(const e of [1,-1])L.push([i*.42-(e>0?.75:-.02)+q()*.20,e*(.55+q()*.55),(q()-.5)*.10]);for(let i=0;i<2;i++)L.push([-1.6+q()*.5,5+q()*1.5,0]);
      for(const [d,col,w] of [[.016,"#b8a08c",.058],[0,"#4a3c32",.052]]){c.strokeStyle=col;c.lineWidth=w;for(const [x,k,b] of L){c.beginPath();c.moveTo(x+d,-.05+d);c.quadraticCurveTo(x+k/2+b+d,.64+d,x+k+d,1.33+d);c.stroke();}}c.restore();});
  });
  art.wrapS=T.ClampToEdgeWrapping;art.anisotropy=8;
  M.art=std("#ffffff",.5,0,{map:art,emissive:"#ffffff",emissiveMap:art,emissiveIntensity:.30});M.band=std("#ffffff",.8,0,{map:art,emissive:"#ffd9a8",emissiveMap:art,emissiveIntensity:.10});
  const poster=(g,w,name,a,b,y0,y1,d,mat=M.art,turn=0)=>{let [u0,v0,u1,v1]=ART[name];if(turn&1)[u0,u1]=[u1,u0];if(turn&2)[v0,v1]=[v1,v0];w.pane(g,mat,a,b,y0,y1,d,(t,y)=>[t===a?u0:u1,y===y0?v0:v1]);};

  // ---- ★ tower: the folds
  const south=[[-PK-SIDE,ZS-SIDE]],north=[];
  for(let i=27;i>=0;i--){south.push([PK-P*i,ZS]);if(i)south.push([PK-P*i+HF,ZS-HF]);}south.push([PK+SIDE,ZS-SIDE]);
  // north, from the east (left as seen from there) to the west; the two stone cores stand out between
  const run=(i0,i1,a,b)=>{const l=[];if(a)l.push(a);for(let i=i0;i<=i1;i++){l.push([PK-P*i,ZN]);if(i<i1)l.push([PK-P*i-HF,ZN+HF]);}if(b)l.push(b);return l;};
  const nz=x=>{const k=Math.abs(((PK-x)/P)%1);return ZN+Math.min(k,1-k)*P;};
  north.push(run(0,5,[PK+SIDE,ZN+SIDE],[CORE[0][1],nz(CORE[0][1])]),run(10,21,[CORE[0][0],nz(CORE[0][0])],[CORE[1][1],nz(CORE[1][1])]),run(24,27,[CORE[1][0],nz(CORE[1][0])],[-PK-SIDE,ZN+SIDE]));
  const facets=[];
  const strip=(pts,y0)=>{for(let i=0;i+1<pts.length;i++){const w=wall(pts[i],pts[i+1]);if(w.L<.05)continue;w.y0=y0;facets.push(w);w.pane(tower,M.glass,0,w.L,y0,TOP-.06);
    w.bar(tower,M.cope,-.02,w.L+.02,TOP-.12,TOP,-.34,.05,false);}};
  strip(south,Y0);north.forEach((l,i)=>strip(l,i===1?13.1:8));   // at both ends the glass runs down to the lower roofs
  // ★ the skirt of stone under the folds, cut by a plane that slants down and inwards
  for(let i=0;i+1<south.length;i++){const [a,b]=[south[i],south[i+1]],w=wall(a,b),A=DROP(a[1]),B=DROP(b[1]);
    face(podium,M.skirt,[w.at(0,A),w.at(w.L,B),w.at(w.L,Y0),w.at(0,Y0)]);
    if(a[0]<36.6&&b[0]>-35.5)face(podium,M.soffit,[[a[0],DROP(EAVE),EAVE],[b[0],DROP(EAVE),EAVE],[b[0],B,b[1]],[a[0],A,a[1]]],[[a[0],EAVE],[b[0],EAVE],[b[0],b[1]],[a[0],a[1]]]);
    w.bar(tower,M.line,0,w.L,Y0-.05,Y0+.05,-.05,.05,false);}
  // ★ stone ends with the V of glass in the middle
  for(const s of [1,-1]){
    const X=s*END,S=s*(PK+SIDE),go=(p,q)=>s>0?wall(p,q):wall(q,p),m=NOTCH,zc=(m.z0+m.z1)/2,st=(p,q,y0=5)=>{const w=go(p,q);w.pane(tower,M.stone,0,w.L,y0,TOP,0,upStone);w.bar(tower,M.cope,0,w.L,TOP-.02,TOP+.05,-.34,.04,false);return w;};
    st([S,ZS-SIDE],[X,ZS-SIDE-.59]);st([X,ZS-SIDE-.59],[X,m.z1]);st([X,m.z1],[X-s*m.strip,m.z1-m.strip]);
    for(const [p,q] of [[[X-s*m.strip,m.z1-m.strip],[X-s*m.deep,zc]],[[X-s*m.deep,zc],[X-s*m.strip,m.z0+m.strip]]]){const w=go(p,q);w.y0=8;w.notch=true;facets.push(w);w.pane(tower,M.glass,0,w.L,8,TOP-.06);w.bar(tower,M.cope,0,w.L,TOP-.12,TOP,-.3,.04,false);}
    st([X-s*m.strip,m.z0+m.strip],[X,m.z0]);st([X,m.z0],[X,ZN+SIDE+.59]);st([X,ZN+SIDE+.59],[S,ZN+SIDE]);
  }
  // the two blank cores to the north; the eastern one has a deep groove and two slots near the top (09.jpg, 2020)
  CORE.forEach(([x0,x1,z],k)=>{
    const F=wall([x1,z],[x0,z]),E=wall([x1,-6.6],[x1,z]),W=wall([x0,z],[x0,-6.6]);
    for(const w of [E,W]){w.pane(tower,M.core,0,w.L,10,TOP,0,upStone);w.bar(tower,M.cope,0,w.L,TOP,TOP+.08,-.3,.04,false);}
    if(k)F.pane(tower,M.core,0,F.L,10,TOP,0,upStone);
    else{const a=x1-17.55,b=x1-17,q=[[x1-19.6,x1-17.75],[x1-14,x1-12.2]];
      F.pane(tower,M.core,0,q[0][0],10,TOP,0,upStone);F.pane(tower,M.core,q[0][1],a,10,TOP,0,upStone);F.pane(tower,M.core,b,q[1][0],10,TOP,0,upStone);F.pane(tower,M.core,q[1][1],F.L,10,TOP,0,upStone);
      for(const [l,m] of q){F.pane(tower,M.core,l,m,10,54.1,0,upStone);F.pane(tower,M.core,l,m,55.1,TOP,0,upStone);F.pane(tower,M.dark,l,m,54.1,55.1,-.3);}
      F.pane(tower,M.core,a,b,10,TOP,-.5,upStone);for(const [t,e] of [[a,1],[b,-1]]){const l=[F.at(t,10,0),F.at(t,10,-.5),F.at(t,TOP,-.5),F.at(t,TOP,0)];face(tower,M.dark,e>0?l:l.reverse());}}
    F.bar(tower,M.cope,0,F.L,TOP,TOP+.08,-.3,.04,false);});
  // the deck inside the zigzag
  const ring=[...south,[END,ZS-SIDE-.59],[END,ZN+SIDE+.59]];CORE.forEach(([x0,x1,z],k)=>{ring.push(...north[k],[x1,z],[x0,z]);});ring.push(...north[2],[-END,ZN+SIDE+.59],[-END,ZS-SIDE-.59]);
  flat(roof,M.deck,ring,TOP-.55);

  // ---- podium: record outline, stone to 13.1 m at the back
  const back=[[41.27,-17.86],[31.35,-17.07],[31.3,-18.27],[23.6,-18.05],[13.38,-17.31],[-23.99,-14.38],[-23.96,-12.2]];
  for(let i=1;i<back.length-1;i++){const w=wall(back[i],back[i+1]);w.pane(podium,M.base,0,w.L,0,13.1);w.bar(podium,M.cope,0,w.L,13.1,13.2,-.25,.04,false);}
  {const w=wall([34,-7.4],[34,-17.3]);w.pane(podium,M.base,0,w.L,8.9,13.1);w.bar(podium,M.cope,0,w.L,13.1,13.2,-.25,.04,false);wall([34,-17.28],[31.35,-17.07]).pane(podium,M.base,0,2.66,8.9,13.1);wall([41.27,-17.86],[31.35,-17.07]).pane(podium,M.base,0,9.95,0,8.9);}
  flat(podium,M.roofing,[[34,-17.28],[31.35,-17.07],[31.3,-18.27],[23.6,-18.05],[13.38,-17.31],[-23.99,-14.38],[-23.96,-6.8],[34,-6.8]],13.1);
  for(const l of [[[-29.36,-12.24],[-29.36,-8.43],[-31.7,-8.44],[-31.71,-12.23],[-36.02,-11.82],[-35.99,-7]]])for(let i=0;i+1<l.length;i++){const w=wall(l[i],l[i+1]);if(w.L>.1)w.pane(podium,M.base,0,w.L,0,i?13.1:10);}
  flat(podium,M.roofing,[[-36.02,-11.82],[-31.71,-12.23],[-31.7,-6.8],[-35.99,-6.8]],13.1);wall([-23.45,-12.26],[-29.37,-12.26]).pane(podium,M.base,0,5.92,0,10);
  // glass wall under the folds on the north ends at the podium roof
  // ---- ★ light boxes round both ends
  const BOX=[6.4,9.22],BAND=[5.02,6.3];
  function lightbox(w,list,edge=.12){
    w.pane(podium,M.frame,0,w.L,BAND[0]-.1,BOX[1]+.1,0);w.bar(podium,M.frame,0,w.L,BOX[1],BOX[1]+.16,-.3,.13,false);w.bar(podium,M.frame,0,w.L,BAND[1]-.02,BOX[0]+.02,0,.12,false);w.bar(podium,M.frame,0,w.L,BAND[0]-.14,BAND[0],-.2,.12,false);
    let t=0;for(const [name,b] of list){poster(podium,w,name,t+edge*.6,b-edge*.6,BOX[0]+.1,BOX[1]-.08,.05);w.bar(podium,M.frame,b-edge*.6,b+edge*.6,BOX[0],BOX[1],0,.12,false,false);t=b;}
    w.bar(podium,M.frame,0,edge*.6,BOX[0],BOX[1],0,.12,false,false);
    const n=Math.max(1,Math.round(w.L/3.2));for(let i=0;i<n;i++)poster(podium,w,"band",i*w.L/n,(i+1)*w.L/n,BAND[0],BAND[1],.04,M.band,i%4);
  }
  const NR=wall([41.9,9.1],[41.9,-5.8]),NS=wall([36.6,9.15],[41.9,9.1]),HR=wall([-41.8,-9.5],[-41.8,9.15]),HS=wall([-41.8,9.15],[-35.5,9.15]);
  lightbox(NR,[["leasing",3],["modern",6],["stylish",9],["senryo",11.9],["kpm",14.9]]);lightbox(NS,[["bowls",2.7],["senryo",5.3]]);
  lightbox(HS,[["modern",2.85],["leasing",6.3]]);
  // Hankow Road: a slatted screen, then five pictures
  lightbox(wall([-41.8,-5.12],[-41.8,9.15]),[["elegance",2.7],["cafe",5.55],["tea",8.45],["inspire",11.2],["chilli",14.27]]);
  {const o=4.38;
    HR.pane(podium,M.screen,0,o,BAND[0]-.1,BOX[1]);for(const x of [0,2.19,o])HR.bar(podium,M.rim,Math.max(0,x-.05),x+.05,BAND[0]-.1,BOX[1]+.1,0,.16);for(const y of [BAND[0]-.1,6.35,7.8,BOX[1]])HR.bar(podium,M.rim,0,o,y,y+.1,0,.13,false);}
  for(const [x0,x1,z0,z1] of [[36.6,41.9,-5.8,9.12],[-41.8,-35.5,-9.5,9.15]]){flat(podium,M.roofing,[[x0,z0],[x1,z0],[x1,z1],[x0,z1]],BOX[1]+.06);flat(podium,M.grey,[[x0,z0],[x1,z0],[x1,z1],[x0,z1]],BAND[0]-.1,false);}
  wall([-35.5,9.15],[-35.5,EAVE]).pane(podium,M.frame,0,4.15,BAND[0]-.12,BOX[1]+.1);wall([36.6,EAVE],[36.6,9.15]).pane(podium,M.frame,0,4.15,BAND[0]-.12,BOX[1]+.1);wall([-36,-9.5],[-41.8,-9.5]).pane(podium,M.base,0,5.8,0,BOX[1]);
  // Nathan Road, north part: grey-green louvres in a pale frame (03.jpg, 2021)
  const NL=wall([41.4,-5.8],[41.4,-17.86]);NL.pane(podium,M.louvre,0,NL.L,5.3,8.95);NL.pane(podium,M.grey,0,NL.L,4.3,5.3,.02);for(let t=0;t<=NL.L+.01;t+=1.507)NL.bar(podium,M.grey,Math.max(0,t-.04),Math.min(NL.L,t+.04),5.3,9,0,.08,true,false);for(const y of [5.25,6.5,7.75,8.95])NL.bar(podium,M.grey,0,NL.L,y,y+.1,0,.1,false);
  flat(podium,M.roofing,[[34,-5.8],[41.4,-5.8],[41.4,-17.86],[34,-17.28]],8.9);wall([41.9,-5.8],[41.4,-5.8]).pane(podium,M.frame,0,.5,4.9,BOX[1]);wall([41.4,-17.86],[41.27,-17.86]).pane(podium,M.base,0,.13,0,9);
  for(const t of [-6.2,-9.5,-13,-17.1])block(podium,M.white,36.4,41.2,8.95,9.15,t-.12,t+.12,"u");block(podium,M.white,36.3,36.55,8.95,9.15,-17.2,-6,"u");

  // ---- ★ forecourt on Middle Road: ceiling of prism lamps, mirror columns, the glass of the lobby
  const CX=[-30.2,-21.6,-12.9,-4.3,4.4,13,21.7,30.3],CY=DROP(EAVE),GZ=1.9,CR=.75,CZ=3.35;
  // eight mirror lobes to a column (06.jpg at full size); what they give back is worked out in the near file
  const colG=(()=>{const n=far?20:120,p=[],ix=[],q=a=>CR-.05+.05*Math.abs(Math.sin(4*a));for(let i=0;i<=n;i++){const a=i/n*Math.PI*2,r=q(a);p.push(r*Math.sin(a),-CY/2,r*Math.cos(a),r*Math.sin(a),CY/2,r*Math.cos(a));if(i<n){const k=i*2;ix.push(k,k+2,k+3,k,k+3,k+1);}}
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("uv",new T.Float32BufferAttribute(new Float32Array(p.length/3*2),2));g.setIndex(ix);g.computeVertexNormals();return g;})();
  M.column=std("#8d9599",.2,.6);
  const colM=new T.InstancedMesh(colG,M.column,CX.length),o=new T.Object3D();CX.forEach((x,i)=>{o.position.set(x,CY/2,CZ);o.updateMatrix();colM.setMatrixAt(i,o.matrix);});colM.name="kowloon-hotel_columns";colM.castShadow=colM.receiveShadow=true;court.add(colM);
  if(!detail)yard();
  flat(ground,M.paving,[[-35.4,GZ],[36.5,GZ],[36.5,8.3],[-35.4,8.3]],.04);
  if(far){flat(court,M.lit,[[-35.5,GZ],[36.6,GZ],[36.6,EAVE],[-35.5,EAVE]],CY,false);wall([-35.5,GZ],[36.6,GZ]).pane(court,M.hall,0,72.1,0,CY);}
  // planter of dark polished stone at the west end (01.jpg)
  block(court,M.planter,-34,-29.2,0,1.45,6.6,7.9,"u");block(court,M.leaf,-33.8,-29.4,1.45,1.8,6.75,7.75,"u");

  // Pavements and the edge of the roads round the plot, for the single view only (on the map the street area draws them): red
  // brick on Middle Road (11.jpg), grey slabs on Nathan Road (16.jpg), fading out past the kerb.
  function yard(){
    const X=[-56,56],Z=[-30,24],W=2048,H=Math.round(W*(Z[1]-Z[0])/(X[1]-X[0])),k=W/(X[1]-X[0]),r=hk.rng(1921);
    const map=hk.canvas(W,H,c=>{const at=(x0,x1,z0,z1)=>[(x0-X[0])*k,(z0-Z[0])*k,(x1-x0)*k,(z1-z0)*k],box=(col,...q)=>{c.fillStyle=col;c.fillRect(...at(...q));};
      box("#55575a",X[0],X[1],Z[0],Z[1]);for(let i=0;i<5000;i++){c.fillStyle=r()>.5?"#ffffff07":"#00000010";c.fillRect(r()*W,r()*H,2+r()*26,1+r()*4);}
      box("#77736d",-41.2,41.2,-30,-9);
      const slabs=(x0,x1,z0,z1,a,b,tones)=>{for(let z=z0,j=0;z<z1;z+=b,j++)for(let x=x0-(j%2)*a/2;x<x1;x+=a){c.fillStyle=tones[Math.floor(r()*tones.length)];const p=Math.max(x,x0),q=Math.min(x+a,x1);if(q>p)c.fillRect(...at(p,q-.02,z,Math.min(z+b,z1)-.02));}};
      box("#6f5a51",-47,47.6,8.2,12);slabs(-46.8,41.6,8.2,11.8,.4,.2,["#9a7265","#8f695d","#a47c6d","#94705f"]);slabs(-46.8,-41.2,-30,8.2,.4,.2,["#9a7265","#8f695d","#a47c6d","#94705f"]);
      box("#5f6061",41.2,47.6,-30,12);slabs(41.2,47.4,-30,11.8,.6,.3,["#8d8f8f","#7d8081","#9a9b99","#868888"]);
      box("#b5b3ac",-47,-46.8,-30,12);box("#b5b3ac",47.4,47.6,-30,12);box("#b5b3ac",-47,47.6,11.8,12);
      for(const [a,b,z] of [[-47,47,12.35],[-47,47,12.65]])box("#c9a637",a,b,z,z+.1);for(const x of [47.95,48.25])box("#c9a637",x,x+.1,-30,12);
      c.globalCompositeOperation="destination-in";c.filter="blur(34px)";c.fillStyle="#000";c.fillRect(64,64,W-128,H-128);c.filter="none";c.globalCompositeOperation="source-over";});
    map.wrapS=T.ClampToEdgeWrapping;map.anisotropy=8;M.yard=std("#ffffff",.93,0,{map,transparent:true});
    face(ground,M.yard,[[X[0],0,Z[1]],[X[1],0,Z[1]],[X[1],0,Z[0]],[X[0],0,Z[0]]],[[0,0],[1,0],[1,1],[0,1]]);
  }

  // ---- the ground floor of both ends, flat on the map
  const EW=wall([39.6,9],[39.6,-5.8]),EN=wall([41.1,-5.8],[41.1,-17.86]),WW=wall([-41.3,-9.5],[-41.3,8.7]),WS=wall([-41.3,8.7],[-35.5,8.7]),CEIL=4.92;
  if(far){
    EW.pane(shops,M.black,0,EW.L,0,CEIL);EW.pane(shops,M.lit,4.6,10.8,.05,3.1,.03);EN.pane(shops,M.lit,.3,EN.L-.3,.3,3,.02);EN.pane(shops,M.black,0,EN.L,0,4.3);
    WW.pane(shops,M.black,0,WW.L,0,CEIL);WS.pane(shops,M.black,0,WS.L,0,CEIL);WW.pane(shops,M.white,13.9,16.5,.05,3.5,.03);WS.pane(shops,M.white,1.2,4.7,.05,3.5,.03);
    wall([36.6,GZ],[36.6,9]).pane(shops,M.black,0,7.1,0,CEIL);wall([-35.5,8.7],[-35.5,GZ]).pane(shops,M.black,0,6.8,0,CEIL);wall([36.6,9],[39.6,9]).pane(shops,M.black,0,3,0,CEIL);
  }
  for(const [x,z] of [[41.45,8.65],[41.45,4.3]])block(podium,M.grey,x-.2,x+.2,0,CEIL,z-.2,z+.2,"tu");
  // black fascia of the clothes shop, folded round the corner of the entrance (16.jpg, 2023-02)
  EN.bar(shops,M.dark,-.02,EN.L,3.15,4.28,-.1,.85,true);

  // ---- roof gear, set out on 09.jpg (2020) and the orthophoto
  for(const z of [6.05,5.55]){block(roof,M.white,-39.6,39.6,TOP+.12,TOP+.2,z-.05,z+.05);}
  for(const z of [-5.6,-5.1])for(const [a,b] of [[-39.6,-30.4],[-22.4,10.4],[23.8,39.6]])block(roof,M.white,a,b,TOP+.12,TOP+.2,z-.05,z+.05);
  const capG=new T.SphereGeometry(.42,far?6:14,far?3:7,0,Math.PI*2,0,Math.PI/2),caps=[...[37.9,32,26.1,20.2,14.2,8.2,2.2,-3.7,-9.6,-15.4,-21.2,-27.1,-33].map(x=>[x,3.1]),[26.5,-3.2],[-34.3,-3.4],[-36.9,-3.4]],capM=new T.InstancedMesh(capG,M.white,caps.length);
  caps.forEach(([x,z],i)=>{o.position.set(x,TOP+.12,z);o.updateMatrix();capM.setMatrixAt(i,o.matrix);rod(roof,M.cope,[x,TOP-.55,z],[x,TOP+.14,z],.2,.2,6);});capM.name="kowloon-hotel_caps";capM.castShadow=true;roof.add(capM);
  rod(roof,M.white,[2,TOP+.05,-3.1],[-18,TOP+.05,-3.1],.42,.42,far?5:10);block(roof,M.white,-20.2,-17.8,TOP-.5,TOP+.5,-3.7,-2.5,"u");           // long pale duct
  for(const x of [2,-3,-8,-13,-18,-19.8])rod(roof,M.white,[x,TOP-.5,.2],[x,TOP+.6,.2],.03);for(const y of [.1,.6])rod(roof,M.white,[2,TOP+y,.2],[-19.8,TOP+y,.2],.03);
  // glass lantern with eight sides, the white tripod, cradle and plant in the north-east corner
  {const l=[];for(let i=0;i<8;i++){const a=(i+.5)*Math.PI/4;l.push([14.8+2.4*Math.cos(a),-1.6+1.9*Math.sin(a)]);}for(let i=0;i<8;i++){const p=l[i],q=l[(i+1)%8];rod(roof,M.white,[p[0],TOP+.35,p[1]],[q[0],TOP+.35,q[1]],.05);rod(roof,M.white,[p[0],TOP-.5,p[1]],[p[0],TOP+.35,p[1]],.04);rod(roof,M.white,[p[0],TOP+.35,p[1]],[14.8,TOP+.8,-1.6],.035);}}
  for(const [dx,dz] of [[1,.8],[-1,.8],[0,-1]])rod(roof,M.white,[8.4+dx,TOP-.5,-.5+dz],[8.4,TOP+2.6,-.5],.07);rod(roof,M.white,[8.4,TOP+2,-.5],[8.4,TOP+4.4,-.5],.09,.07);block(roof,M.white,7,9.8,TOP-.55,TOP-.35,-1.8,.8,"u");
  block(roof,M.white,29.6,33,TOP-.5,TOP+.75,-5,-3.3,"u");block(roof,M.white,33.6,35.4,TOP-.5,TOP+1.1,-5.2,-3.6,"u");for(const [a,b] of [[[40.2,5.5],[35.6,5.2]],[[40.2,5.5],[40.2,-5.4]],[[40.2,-5.4],[34.2,-5.6]],[[38.6,4.6],[38.6,-5]],[[35.6,5.2],[34.4,-3.4]],[[36.4,5.2],[35.2,-3.4]]]){for(const y of [.55,1.15])rod(roof,M.white,[a[0],TOP+y,a[1]],[b[0],TOP+y,b[1]],.07);for(const p of [a,b])rod(roof,M.white,[p[0],TOP-.5,p[1]],[p[0],TOP+1.15,p[1]],.06);}
  // dishes in the western third, on a grid of beams
  for(const [a,b] of [[[-20.5,1.5],[-40,1.5]],[[-20.5,-3],[-40,-3]],[[-22,6],[-40,6]]])rod(roof,M.cope,[a[0],TOP-.16,a[1]],[b[0],TOP-.16,b[1]],.12);for(let x=-22;x>-40;x-=4.4)rod(roof,M.cope,[x,TOP-.16,-3],[x,TOP-.16,6],.1);
  const bowl=(x,y,z,R,m,yaw,tip)=>{const g=new T.Group();const p=[];for(let i=0;i<=6;i++)p.push(new T.Vector2(R*i/6,.26*R*(i/6)**2));const s=new T.Mesh(new T.LatheGeometry(p,far?12:28),m);s.castShadow=true;g.add(s);g.position.set(x,y,z);g.rotation.set(tip,yaw,0,"YXZ");g.name="kowloon-hotel_dish";roof.add(g);rod(roof,M.cope,[x,TOP-.5,z],[x,y,z],.14);for(const e of [-1,1])rod(roof,M.cope,[x+e,TOP-.5,z-.8],[x,y,z],.06);};
  M.dish.side=M.mesh.side=T.DoubleSide;M.dish.color.set("#b4b6b3");bowl(-26.4,TOP+1.7,.1,1.9,M.dish,1.21,1.15);bowl(-33,TOP+1.2,2.9,1.8,M.dish,2.8,.35);bowl(-37,TOP+1.5,4.4,1.5,M.mesh,2.4,.95);
  // the western cradle frame (orthophoto)
  for(const x of [-39.9,-38.4])for(const y of [.55,1.15])rod(roof,M.white,[x,TOP+y,-5],[x,TOP+y,6],.06);for(let z=-5;z<=6;z+=2.2)rod(roof,M.white,[-39.9,TOP+1.15,z],[-38.4,TOP+1.15,z],.05);for(const x of [-39.9,-38.4])for(const z of [-5,.5,6])rod(roof,M.white,[x,TOP-.5,z],[x,TOP+1.15,z],.06);
  // light frames along the north edge between the cores
  for(let i=0;i<8;i++){const x=1.6-i*2.883;for(const [a,b] of [[[x,-6.2],[x,-3.7]],[[x-1.6,-6.2],[x-1.6,-3.7]],[[x,-3.7],[x-1.6,-3.7]]])rod(roof,M.cope,[a[0],TOP+.25,a[1]],[b[0],TOP+.25,b[1]],.05);}

  if(!far&&window.KowloonHotelClose)window.KowloonHotelClose({T,hk,clad,M,std,face,block,wall,flat,rod,root,rooms,facets,poster,upStone,groups:{tower,podium,shops,roof,court,ground},fonts:{hei,kai,serif,latin},W:{EW,EN,WW,WS,NR,NS,HR,HS},K:{TOP,Y0,ROW,SILL,SPAN,LAST,CY,GZ,CR,CZ,CX,EAVE,CEIL,PK,P,DROP}});

  // ---- build the gathered polygons
  for(const {parent,material,p,uv} of sheets.values()){
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
    const m=new T.Mesh(g,material);m.castShadow=m.receiveShadow=true;m.name=parent.name+"_"+(Object.keys(M).find(k=>M[k]===material)??"part");parent.add(m);
  }
  root.userData.detailViews={
    corner:{target:[36,26,2],theta:.95,phi:1.75,distance:62,fieldOfView:70},
    folds:{target:[24,30,8],theta:.62,phi:1.72,distance:26,fieldOfView:62},
    hankow:{target:[-37,14,4],theta:-.85,phi:1.72,distance:48,fieldOfView:66},
    forecourt:{target:[4,2.6,3.6],theta:.85,phi:1.6,distance:13,fieldOfView:72},
    lobby:{target:[2,2,-2.6],theta:.75,phi:1.56,distance:7,fieldOfView:78},
    arcade:{target:[38.6,2.6,1.2],theta:1.45,phi:1.6,distance:9,fieldOfView:70},
    north:{target:[4,44,-8],theta:2.75,phi:1.02,distance:105,fieldOfView:46},
    roof:{target:[4,56,0],theta:.5,phi:.72,distance:80,fieldOfView:50},
    night:{target:[38,14,4],theta:.95,phi:1.66,distance:44,fieldOfView:72,exposure:1.05,lightScale:[.14,.10,.16]}
  };
  // At night the glass gives back less and the rooms behind it show (04.jpg).
  if(!detail)root.userData.setPreviewView=id=>{hk.strength.value=id==="night"?.16:1;if(rooms)rooms.night.value=id==="night"?.12:0;};
  rooms?.finish(root);hk.finish();
  if(!far&&window.KowloonHotelAge)window.KowloonHotelAge(root,hk,M);
  return root;
};
