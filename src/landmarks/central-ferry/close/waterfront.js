// Quay, promenade, garden and street side, and the harbour itself. The planting, the seat-high granite blocks and
// the bent flat brackets of the hand rail follow photographs of 2010, 2014, 2020, 2021 and 2026.
window.centralFerryWaterfront=k=>{
  const{T,S,F,m,v,PI,TAU,put,span,box,post,beam,face,solid,alongX,rail,rod,cube,land:p,sea,night,hk,onMap,atlas,mat}=k,d=S.deck,{g0,g1,edges}=S.garden;
  const steel=m.steel,orange=new T.MeshStandardMaterial({color:"#c9602c",roughness:.7});
  mat.shade(orange,"buoy","outgoingLight*=.88+.2*hsValue(q*6.);");
  // ---- Sea wall blocks: canted, rounded on top, 1.5 m long with open joints; one fat steel rail on curved flats.
  const block=[[-22.06,0],[-21.98,.30],[-21.78,.52],[-21.60,.58],[-20.86,.58],[-20.74,.50],[-20.70,.05],[-20.70,-.5],[-22.06,-.02]],B=1.5;
  for(const[a,b]of S.quay){
    const n=Math.round((b-a)/B),w=(b-a)/n;
    for(let i=0;i<n;i++)alongX(p,m.granite,block.map(([z,y])=>[z,d+y]),a+w*i+.026,a+w*(i+1)-.026);
    // Curved flat brackets, one piece from the back of the block up and over to the rail.
    const arc=t=>[-21.02+.16*t*(1-t)-.30*t*t*t,.48+.72*t],edge=(t,w)=>{const[z,y]=arc(t),[z2,y2]=arc(t+.01),l=Math.hypot(z2-z,y2-y);return[z+(y2-y)/l*w,d+y-(z2-z)/l*w];};
    for(let x=a+.75;x<b;x+=w)for(let i=0;i<7;i++)alongX(p,m.greySteel,[edge(i/7,.062),edge((i+1)/7,.062),edge((i+1)/7,-.062),edge(i/7,-.062)],x-.013,x+.013);
    beam(p,steel,v(a,d+1.21,-21.36),v(b,d+1.21,-21.36),.062,.062,k.cyl);
    for(let x=a+3;x<b;x+=6)beam(p,m.greySteel,v(x-.05,d+1.21,-21.36),v(x+.05,d+1.21,-21.36),.066,.066,k.cyl);
    for(let x=a+7;x<b;x+=17.5){put(p,new T.TorusGeometry(.34,.075,8,24),orange,x,d+.52,-22.10,1,1,1,new T.Quaternion().setFromAxisAngle(v(1,0,0),-.32));put(p,cube,m.greySteel,x+2.2,d+.16,-22.03,.30,.18,.02,new T.Quaternion().setFromAxisAngle(v(1,0,0),.26));}
  }
  // The old rubble face of the wall under the stairs, and the quay's shadow line.
  span(p,m.stone,-70.5,71.5,-1.2,d-.52,-20.74,-20.66);

  // ---- Street furniture from the shared kits
  const r=window.HK_PROPS.roadside({hk,group:p,seed:"central-ferry"});
  for(const[a,b]of[[36.5,41],[57,62],[-41,-36.5],[-62,-57]])for(let x=a;x<b;x+=.62)r.grate(x,-22.9,{y:d,turn:0});
  for(const c of[S.px,-S.px]){for(let x=-6.6;x<6.7;x+=.62)r.grate(c+x,-22.2,{y:d});
    r.tactile(c-1.2,-23,{y:d,count:7});r.tactile(c,-29.4,{y:d,count:4,turn:PI/2});for(let z=-28.4;z<-23.6;z+=1.6)r.tactile(c+1.6,z,{y:d,count:4,turn:PI/2});r.tactile(c-1.2,-30.2,{y:d,count:7});r.tactile(c-1.2,-35.7,{y:F,count:7});}
  for(const[x,z]of[[-24,-25],[-6,-26.4],[17,-24.6],[30.5,-26]])r.cover(x,z,{y:d});
  r.bin(28,-27.3,0,{y:d,color:0xc58f1e});r.bin(-29,-27.3,0,{y:d,color:0xc58f1e});r.bin(37,-34.8,0,{y:F,color:0x8a5a2a});
  for(let x=-60;x<61;x+=8)r.cover(x+(x*7%3),-61.4,{y:F});
  // Railings with gaps at the crossings, on the street side of the pavement.
  for(const[a,b]of[[-62,-44],[-38,-21],[21,38],[44,62]])r.rail([[a,-63.15],[b,-63.15]],{y:F});
  r.line([[-64,-62.7],[64,-62.7]],{y:F-.018,color:"yellow",width:.12});
  if(!onMap){
    // Man Kwong Street with its lay-by, only where there is no map around the model.
    span(p,m.concrete,-64.6,64.6,-1.2,F-.2,-79,-64);
    const road=new T.Mesh(new T.PlaneGeometry(129.2,15.6).rotateX(-PI/2),r.asphalt({along:"x"}));road.position.set(0,F-.15,-71.2);p.add(road);
    for(const z of[-66.9,-67.1])r.line([[-52,z],[52,z]],{y:F-.15,dash:z<-67?0:1.2,gap:z<-67?0:1.2});
    r.line([[-64,-71]  ,[64,-71]],{y:F-.15,dash:4,gap:5});r.line([[-64,-63.75],[-20,-63.75]],{y:F-.15,color:"yellow"});r.line([[20,-63.75],[64,-63.75]],{y:F-.15,color:"yellow"});
    r.line([[-64,-63.95],[-20,-63.95]],{y:F-.15,color:"yellow"});r.line([[20,-63.95],[64,-63.95]],{y:F-.15,color:"yellow"});
    for(let x=-51.5;x<52;x+=12.9)r.line([[x,-64.1],[x,-66.9]],{y:F-.15});
    span(p,m.granite,-64.6,64.6,F-.3,F,-79,-78.6);
  }
  span(p,m.granite,-64.6,64.6,F-.3,F,-64.02,-63.4);
  // Tall grey lamps with a dish head by the promenade, twin tall columns on the street.
  const lamp=(x,z,y,h,reach,dir)=>{
    post(p,m.greySteel,x,z,y,y+h,.075);post(p,m.greySteel,x,z,y,y+.9,.11);
    beam(p,m.greySteel,v(x,y+h-.5,z),v(x,y+h+.05,z+dir*reach),.05,.05,rod);
    put(p,new T.SphereGeometry(1,14,8),m.greySteel,x,y+h+.06,z+dir*(reach+.25),.34,.14,.48);box(p,m.lamp,x,y+h-.05,z+dir*(reach+.28),.34,.05,.5);
  };
  for(const x of[-34,-16.5,16.5,34])lamp(x,-28.6,d+.3,5.2,.9,1);
  for(const x of[-56,-28,28,56])lamp(x,-63.0,F,9.6,1.6,-1);
  // Benches: dark slats on cast frames beside the garden wall.
  for(const x of[-38,-20.5,-5,6.5,20.5,38]){for(const e of[-.8,0,.8])box(p,m.iron,x+e,d+.22,-27.4,.06,.44,.42);for(const e of[-.16,-.04,.08])box(p,m.timber,x,d+.45,-27.4+e,1.9,.035,.10);for(const h of[.62,.74,.86])box(p,m.timber,x,d+h,-27.64-h*.06,1.9,.085,.03);}

  // ---- Garden: ragged dark junipers, clipped yellow-green and purple hedges, big-leaved ground cover, royal palms.
  const G=window.HK_PROPS.garden({group:p,seed:"central-ferry"}),rnd=G.near("beds");
  const yAt=z=>d+.38+(F-.55-d-.38)*Math.min(1,Math.max(0,(g0-.3-z)/(g0-.3-g1)));
  // One juniper, set out many times: upright tufts on an uneven cone, open at the edge and black inside.
  const conifer=[];
  for(let q=0;q<3;q++){
    const kit=new T.Group(),J=window.HK_PROPS.garden({group:kit,seed:"juniper-"+q}),t=J.near("t"),n=atlas?130:200,lean=(t()-.5)*.2;
    J.limb([v(0,-.1,0),v(lean*.5,1,0),v(lean,1.8,0)],.07,.02,5,[.35,.3,.25]);
    // Several leaders of different height, each a ragged spire; clipped now and then, never smooth.
    const lead=[[0,0,1.02,.27]];for(let j=0;j<5;j++){const a=j*1.257+t(),r=.17+.17*t();lead.push([Math.cos(a)*r,Math.sin(a)*r,.48+.42*t(),.20+.07*t()]);}
    for(let i=0;i<n;i++){
      const[lx,lz,top,wide]=lead[i%3?1+(i*7)%5:0],u=t(),h=.08+(top-.06)*Math.pow(u,.8),a=i*2.4+t(),r0=wide*Math.pow(1.06-u,.7)*(.45+.85*t()),o=v(Math.cos(a)+lx*2,.30,Math.sin(a)+lz*2).normalize(),y=h*1.95;
      const up=v(o.x*.5,1,o.z*.5).normalize(),f=v(Math.cos(a+1.4*(t()-.5)),0,Math.sin(a+1.4*(t()-.5)));f.addScaledVector(up,-f.dot(up)).normalize();
      const s=.22+.26*t(),x0=lx*(.5+.5*u)+lean*h,zz=lz*(.5+.5*u),out=Math.min(1,Math.hypot(x0+Math.cos(a)*r0,zz+Math.sin(a)*r0)/.42),z=(.34+.72*out)*(.75+.4*h)*(.85+.3*t());
      J.card(v(x0+Math.cos(a)*r0,y,zz+Math.sin(a)*r0),f,up,s*.8,s*1.7,"tuft",o,[z*.72,z*.80,z*.46],t);
    }
    J.plant("juniper");conifer.push(kit);
  }
  const instances=conifer.map(()=>[]),spot=new T.Object3D();
  function juniper(x,z,h){spot.position.set(x,yAt(z)-.05,z);spot.rotation.set(0,rnd()*TAU,0);spot.scale.set(h/2*(.85+rnd()*.35),h/2,h/2*(.85+rnd()*.35));spot.updateMatrix();instances[Math.floor(rnd()*3)].push(spot.matrix.clone());}
  // A clipped block of leaves following the slope: loose cards over a dark core.
  function hedge(x0,x1,z0,z1,h,tint,fresh){
    const y=z=>yAt(z),step=atlas?.26:.165;
    solid(p,m.leafDark,[v(x0+.05,y(z0)-.05,z0+.05),v(x1-.05,y(z0)-.05,z0+.05),v(x1-.05,y(z1)-.05,z1-.05),v(x0+.05,y(z1)-.05,z1-.05)],[v(x0+.08,y(z0)+h-.13,z0+.08),v(x1-.08,y(z0)+h-.13,z0+.08),v(x1-.08,y(z1)+h-.13,z1-.08),v(x0+.08,y(z1)+h-.13,z1-.08)]);
    const put1=(x,yy,z,n,s)=>{const f=v((rnd()-.5),(rnd()-.5),(rnd()-.5)).multiplyScalar(.9).add(n).normalize(),up=v(rnd()-.5,rnd()-.5,rnd()-.5).cross(f).normalize(),q=s*(.75+.5*rnd());
      G.card(v(x,yy,z),f,up,.27,.27,"box",n.clone().add(v(0,.25,0)).normalize(),[tint[0]*q,tint[1]*q,tint[2]*q],rnd);};
    for(let x=x0+.08;x<x1;x+=step)for(let z=z0+.08;z<z1;z+=step)put1(x+(rnd()-.5)*step,y(z)+h+(rnd()-.5)*.09,z+(rnd()-.5)*step,v(0,1,0),fresh);
    for(let x=x0+.05;x<x1;x+=step)for(let hh=.1;hh<h;hh+=step)for(const[z,n]of[[z0,-1],[z1,1]])put1(x+(rnd()-.5)*.1,y(z)+hh,z,v(0,.1,n),.55+.35*hh/h);
    for(let z=z0;z<z1;z+=step)for(let hh=.1;hh<h;hh+=step)for(const[x,n]of[[x0,-1],[x1,1]])put1(x,y(z)+hh,z+(rnd()-.5)*.1,v(n,.1,0),.55+.35*hh/h);
  }
  const lime=[3.3,2.7,.75],plum=[2.7,.62,1.6],green=[1.2,1.3,.7];
  for(let i=0;i<edges.length;i+=2){
    const a=edges[i],b=edges[i+1];if(b-a<2)continue;
    // Low rows by the promenade, junipers behind them, broad leaves up to the terrace wall.
    for(let x=a+.5;x<b-1.6;){const w=Math.min(b-.5-x,1.7+rnd()*1.9),kind=rnd();hedge(x,x+w,-29.7,-28.75,.42+.14*rnd(),kind<.52?lime:kind<.74?plum:green,1);x+=w+.12;}
    for(let x=a+1.2;x<b-1.8;){const w=Math.min(b-1-x,1.3+rnd()*1.5);if(rnd()<.9)hedge(x,x+w,-32.1,-31.2,.40,rnd()<.4?plum:lime,.95);x+=w+.55;}
    for(let x=a+.8;x<b-.6;x+=1.5+rnd()*1.1)juniper(x,-30.5+(rnd()-.5)*.7,1.7+rnd()*1.3);
    for(let x=a+1.4;x<b-.8;x+=2.1+rnd()*1.7)juniper(x,-32.7+(rnd()-.5)*.6,1.5+rnd()*1.5);
    for(let x=a+.4;x<b-.3;x+=atlas?.62:.46)for(const z of[-30.9,-32.5,-33.2]){if(rnd()<.1)continue;G.card(v(x+(rnd()-.5)*.3,yAt(z)+.20,z+(rnd()-.5)*.4),v(rnd()-.5,.75,rnd()-.5).normalize(),v(rnd()-.5,.45,rnd()-.5).normalize(),.55,.55,"big",v(0,1,0),[1.0+.5*rnd(),1.1+.4*rnd(),.6],rnd);}
  }
  G.plant("beds");
  conifer.forEach((kit,i)=>{for(const o of[...kit.children]){const q=new T.InstancedMesh(o.geometry,o.material,instances[i].length);instances[i].forEach((x,j)=>q.setMatrixAt(j,x));q.computeBoundingBox();q.computeBoundingSphere();if(o.customDepthMaterial)q.customDepthMaterial=o.customDepthMaterial;q.name="central_ferry_junipers";p.add(q);}});
  // Royal palms: a grey ringed trunk that swells below a smooth green crownshaft, and long arching leaves.
  function frond(){
    const pos=[],col=[],idx=[],L=3.0,n=atlas?34:54,mid=t=>v(0,L*(.52*t-.98*t*t),L*(.93*t-.13*t*t));
    const push=(q,c)=>{pos.push(q.x,q.y,q.z);col.push(...c);return pos.length/3-1;};
    for(let i=0;i<n;i++){const t=.10+.89*i/n,c=mid(t),w=.56*Math.sin(PI*(.10+.86*t))+.08,e=mid(Math.min(1,t+.03)).sub(c).normalize();
      for(const s of[-1,1]){const jig=((i*37+s*11)%17)/17,out=v(s*(.80+.12*jig),-.28-.42*t-.2*jig,.0).addScaledVector(e,.55).normalize(),tip=c.clone().addScaledVector(out,w),half=e.clone().multiplyScalar(.019),g=.62+.45*jig;
        const a=push(c.clone().sub(half),[g*.8,g*.86,g*.7]),b=push(c.clone().add(half),[g*.8,g*.86,g*.7]),q=c.clone().lerp(tip,.62).add(v(0,.05,0)),x=push(q.clone().add(half),[g,g,g]),y=push(q.clone().sub(half),[g,g,g]),z=push(tip.add(v(0,-.10,0)),[g*1.1,g*1.05,g*.8]);idx.push(a,b,x,a,x,y,y,x,z);}}
    for(let i=0;i<9;i++){const a=mid(i/9),b=mid((i+1)/9),w=.045*(1-i/10);const q=[a.clone().add(v(-w,0,0)),a.clone().add(v(w,0,0)),b.clone().add(v(w,0,0)),b.clone().add(v(-w,0,0))].map(o=>push(o,[1.1,1.15,.75]));idx.push(q[0],q[1],q[2],q[0],q[2],q[3]);}
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setAttribute("color",new T.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();return g;
  }
  const leaf=frond(),bole=new T.LatheGeometry([[.27,0],[.20,.03],[.165,.12],[.175,.4],[.205,.62],[.17,.86],[.135,1]].map(([a,b])=>new T.Vector2(a,b)),12),shaft=new T.LatheGeometry([[.135,0],[.16,.10],[.145,.55],[.08,1]].map(([a,b])=>new T.Vector2(a,b)),10);
  const skin=new T.MeshStandardMaterial({color:"#a39b8c",roughness:.95}),sheath=new T.MeshStandardMaterial({color:"#6b7f4c",roughness:.6});
  mat.shade(skin,"palm","float ringed=hsValue(vec2(hkPos.y*7.,floor(hkPos.x)));outgoingLight*=.80+.26*ringed+.14*(hsValue(vec2(q.x*30.,hkPos.y*3.))-.5);outgoingLight*=1.-.25*near*smoothstep(.42,.5,abs(fract(hkPos.y/.13)-.5));");
  const palms=[];for(const s of[-1,1])for(const[x,z,h]of[[16.6,-34.6,6.6],[21.2,-34.9,7.2],[27.9,-34.7,6.3],[31.7,-35.0,7.0],[37.4,-34.8,6.5],[60.4,-34.9,6.9]])palms.push([s*x,z,h+1.35]);
  palms.forEach(([x,z,h],i)=>{
    const y=F-.1,turn=i*1.7;put(p,bole,skin,x,y,z,1,h,1,turn);put(p,shaft,sheath,x,y+h,z,1,1.15,1,turn);
    for(let j=0;j<11;j++){const a=j*2.4+turn,up=.55-1.25*(j/13)+.12*Math.sin(j*5+i);const q=new T.Quaternion().setFromEuler(new T.Euler(-up,a,0,"YXZ")),s=.82+.3*((j*7+i*3)%5)/5;put(p,leaf,m.frond,x,y+h+1.0,z,s,s,s,q);}
    put(p,k.cyl,m.soil,x,F+.01,z,.6,.03,.6);
  });
  r.finish("street");

  // ---- Harbour, in the single model only; the atlas has its own.
  let water=null;
  if(!onMap){
    const shape=new T.PlaneGeometry(420,250,1,1).rotateX(-PI/2);
    water=window.taiOReflectiveWater(T,sea,0,420,250,{surfaceGeometry:shape,center:[0,84],shoreline:true,bodyTint:"#62b096",reflectionStrength:.56,rippleStrength:1.35,resolution:[900,560]});
    water.surface.name="central_ferry_harbour";
    // Three keeps the mirror's clipping plane after a render inside a render, and would cut every transparent thing
    // drawn after the water. An empty render puts the state right.
    const mirror=water.surface.onBeforeRender,nothing=new T.Scene();
    water.surface.onBeforeRender=(renderer,scene,camera)=>{
      // Seen from far off, waves smaller than a pixel would tear the reflection.
      const from=camera.getWorldPosition(new T.Vector3()).length();
      water.surface.material.uniforms.rippleScale.value=1.35*Math.min(1,70/Math.max(from,1));
      mirror(renderer,scene,camera);
      if(scene===nothing)return;
      const clear=renderer.autoClear,shadow=renderer.shadowMap.autoUpdate;
      renderer.autoClear=renderer.shadowMap.autoUpdate=false;renderer.render(nothing,camera);
      renderer.autoClear=clear;renderer.shadowMap.autoUpdate=shadow;
    };
    // Deep green under the reflecting sheet, so that its soft outer edge never shows the background.
    const deep=new T.Mesh(new T.PlaneGeometry(400,240).rotateX(-PI/2),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{dark:{value:0}},
      vertexShader:"varying vec3 q;void main(){vec4 a=modelMatrix*vec4(position,1.);q=a.xyz;gl_Position=projectionMatrix*viewMatrix*a;}",
      fragmentShader:"uniform float dark;varying vec3 q;void main(){vec2 e=smoothstep(vec2(200.,120.),vec2(120.,60.),abs(q.xz-vec2(0.,94.)));gl_FragColor=vec4(mix(vec3(.030,.095,.085),vec3(.006,.014,.018),dark),e.x*mix(1.,e.y,step(94.,q.z)));\n#include <tonemapping_fragment>\n#include <colorspace_fragment>\n}"}));
    // Short wind waves over the mirror: each tilts towards the sky or towards the dark water. Every size of wave
    // fades out before it is smaller than a pixel, so the far water stays calm instead of glittering.
    const chop=new T.Mesh(new T.PlaneGeometry(400,240).rotateX(-PI/2),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{dark:deep.material.uniforms.dark},
      vertexShader:"varying vec3 q;void main(){vec4 a=modelMatrix*vec4(position,1.);q=a.xyz;gl_Position=projectionMatrix*viewMatrix*a;}",
      fragmentShader:`uniform float dark;varying vec3 q;
        float h1(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
        float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+1.),f.x),f.y);}
        float ridge(vec2 p){return 1.-abs(2.*vn(p)-1.);}
        void main(){
          vec2 p=q.xz,w=vec2(vn(p*.21),vn(p*.21+9.))*1.6;float px=length(fwidth(p)),s=0.;
          vec2 a=mat2(.94,-.34,.34,.94)*p+w,b=mat2(.80,.60,-.60,.80)*p-w;
          s+=(ridge(a*vec2(.60,1.9))-.5)*.55*(1.-smoothstep(.16,.60,px));
          s+=(ridge(b*vec2(1.5,4.1))-.5)*.75*(1.-smoothstep(.07,.27,px));
          s+=(ridge(a*vec2(3.6,9.3)+3.)-.5)*.65*(1.-smoothstep(.03,.12,px));
          s*=.55+.9*vn(p*.045+4.);
          vec3 eye=normalize(cameraPosition-q);float low=pow(1.-max(eye.y,0.),2.);
          float up=smoothstep(.22,.85,s),down=smoothstep(.10,-.65,s);
          vec3 sky=mix(vec3(.40,.52,.55),vec3(.05,.07,.10),dark),deepc=mix(vec3(.018,.060,.055),vec3(.003,.007,.010),dark);
          vec2 e=smoothstep(vec2(200.,120.),vec2(120.,60.),abs(q.xz-vec2(0.,94.)));
          gl_FragColor=vec4(mix(deepc,sky,step(.16,s)),(up*(.07+.42*low)+down*(.34+.12*low))*e.x*mix(1.,e.y,step(94.,q.z)));
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`}));
    chop.position.set(0,.012,94);chop.renderOrder=-.5;chop.name="central_ferry_chop";sea.add(chop);
    deep.position.set(0,-.05,94);deep.renderOrder=-2;sea.add(deep);water.deep=deep;
  }
  // Lamps after dark: soft pools on brick, tiles and slate.
  const pool=hk.canvas(128,128,(c,w)=>{const g=c.createRadialGradient(w/2,w/2,0,w/2,w/2,w/2);g.addColorStop(0,"rgba(255,226,172,.85)");g.addColorStop(.45,"rgba(255,206,140,.28)");g.addColorStop(1,"rgba(255,200,130,0)");c.fillStyle=g;c.fillRect(0,0,w,w);});
  const glow=new T.MeshBasicMaterial({map:pool,transparent:true,depthWrite:false,blending:T.AdditiveBlending,toneMapped:false,opacity:.5}),flat=new T.PlaneGeometry(1,1).rotateX(-PI/2);
  if(!onMap)for(const[x,y,z,s]of[[-34,d,-26.5,11],[-16.5,d,-26.5,11],[16.5,d,-26.5,11],[34,d,-26.5,11],[-49,d,-25,17],[49,d,-25,17],[0,F,-35,15],[-10,F,-60.6,13],[10,F,-60.6,13],[-28,F,-62,12],[28,F,-62,12]]){const o=new T.Mesh(flat,glow);o.scale.set(s,1,s*.7);o.position.set(x,y+.05,z);night.add(o);}
  return{setNight(on){if(water){water.setLevel(0,on);water.deep.material.uniforms.dark.value=on?1:0;}}};
};
