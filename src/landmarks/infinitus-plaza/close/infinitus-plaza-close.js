// Infinitus Plaza, near: transoms, clamps, louvre blades, doors, the lobby, shop rooms, station exits, footbridge landing, roof plant.
// Lettering is what dated photographs show (entrance March 2026, corner April 2024, station exits 2019 and 2020); other signs stay blank.
window.InfinitusPlazaClose=k=>{
  const {T,hk,K,M,root,std,face,block,wall,flat,over,rgb,clad,sides,A,inner,core,holes,tower,podium,roof,ground:g,N,Q1,Q2,Q3,W,SW,DI,BAY,RE,S,E,IN,IS,at,near,say,poster,clearText,hei,song,arial,fit,SLOT,PANE,TOP0,NO,WE,SO,SB,ledge,cut,emblem,OUT,WIN,ROOM,WING}=k;
  const lit=(color,glow=.4,rough=.75,more={})=>std(color,rough,0,{emissive:color,emissiveIntensity:glow,...more});
  const see=std("#1d2523",.06,.1,{transparent:true,opacity:.08,depthWrite:false});
  clad.glass(see,{sky:"#aeb8b6",up:"#8b9694",town:"#4e4a43",mirror:.05,pane:[1.5,3.4],joint:0,tilt:.1,bow:.12,across:26,roofs:40,uv:true});
  const THIN='"Helvetica Neue",Arial,sans-serif',tealGlass=std("#7fa296",.08,.1,{transparent:true,opacity:.11,depthWrite:false}),seat=lit("#b3b8b1",.06,.6),bulb=new T.MeshBasicMaterial({color:"#ffd08a"});clad.glass(tealGlass,{sky:"#b4c9c2",up:"#94aaa3",town:"#5f7269",mirror:.13,pane:[1.95,2.4],joint:0,tilt:.12,bow:.12,across:26,roofs:40,uv:true});
  const rooms=window.HK_PROPS.rooms({hk,seed:"infinitus-plaza"});
  const shopGlass=std("#20282a",.1,.1),darkShop=std("#20282a",.1,.1);
  rooms(shopGlass,"shop",{cell:[4.6,3.2],lit:.8,shelves:.7,depth:5,fill:.6,mirror:.03,wall:[.48,.42,.34],floor:[.46,.40,.32]});
  rooms(darkShop,"shop",{cell:[4.2,2.6],lit:.4,shelves:.35,depth:5,fill:.5,mirror:.03,wall:[.20,.17,.14],floor:[.16,.14,.12]});
  for(const m of [shopGlass,darkShop])clad.glass(m,{sky:"#8d9896",up:"#6f7a77",town:"#4b4943",mirror:.26,pane:[1.53,3.2],joint:0,tilt:.12,bow:.12,across:26,roofs:40,uv:true});
  // pavement slabs of Des Voeux Road and Rumsey Street (02, 04, 07.jpg): grey-brown, one in seven darker, sooty joints
  const walk=window.HK_PROPS.roadside({hk,group:g,seed:"infinitus-plaza-walk"}),PAVE={size:[.9,.45],mix:[[.160,.149,.137,.52],[.140,.131,.121,.34],[.110,.103,.096,.14]],joint:{color:[.058,.054,.050],width:.007},patch:0};
  const stone=clad.tile(lit("#cbab7e",.42,.55),{color:"#c9ad84",grout:"#8e7252",size:[1500,750],joint:5,bond:.5,vary:.07,gloss:.12,uv:true}),floor=clad.tile(lit("#bb8a4c",.34,.3),{color:"#bb8a4c",grout:"#8b7150",size:[900,900],joint:4,vary:.05,gloss:.35,uv:true}),
    paving=walk.bricks(PAVE),tile=clad.tile(lit("#75716a",.05,.4),{color:"#75716a",grout:"#57544f",size:[600,300],joint:4,bond:0,vary:.03,gloss:.2,uv:true}),
    ceil=lit("#d9bd8c",.5),pit=std("#2b2826",.9),lamp=new T.MeshBasicMaterial({color:"#fff0d2"}),cool=new T.MeshBasicMaterial({color:"#eef4f2"}),steel=lit("#aba8a4",.12,.35),brush=clad.metal(std("#a39d9b",.35,.5),{sky:"#e2e3e4",town:"#a3a6a8",finish:"brushed-up",panel:[4,4],matte:.12,vary:.03,across:20,roofs:20,uv:true}),
    gold=lit("#c79a4e",.35,.35),black=std("#1b1a1b",.5),wood=lit("#a87a4c",.3),white=std("#e8e8e2",.6),chair=lit("#dfe6e1",.18,.5),green=lit("#a9dccb",.55,.3),fin=std("#6f9c8e",.1,.1,{transparent:true,opacity:.42,depthWrite:false}),rubber=std("#252526",.7),mat=lit("#726a5d",.34,.95),step=lit("#6b6965",.2,.5),riser=std("#3a3937",.6),rock=lit("#ddcfbd",.42,.8),night=[];
  // the lobby's stone: long sheets with fine open joints, washed with warm light from the coves above
  const washed=hk.canvas(1024,512,(c,w,h)=>{const r=hk.rng(5),v=c.createLinearGradient(0,0,0,h);v.addColorStop(0,"#f1dcae");v.addColorStop(.22,"#dcbd8c");v.addColorStop(.6,"#bd9a74");v.addColorStop(1,"#a88869");c.fillStyle=v;c.fillRect(0,0,w,h);
    for(let i=0;i<260;i++){c.fillStyle=r()<.5?"#fff":"#6a4526";c.globalAlpha=.03+r()*.05;c.fillRect(r()*w,r()*h,120+r()*400,1+r()*3);}c.globalAlpha=.7;c.fillStyle="#54391f";for(let j=1;j<8;j++)c.fillRect(0,j*h/8+(j%2?13:-13),w,1.8);c.globalAlpha=.28;for(let i=0;i<7;i++)c.fillRect((i*157+40)%w,(i%8)*h/8,1.6,h/8);}),
    wash=std("#ffffff",.6,0,{map:washed,emissive:"#ffffff",emissiveMap:washed,emissiveIntensity:.55});
  // what brushed steel does with a street: a dark band of buildings, light above and below it, drawn out along the grain
  over(brush,"street",`float a=.5+.5*sin(hkPos.y*1.55-.6),b=.5+.5*sin(hkPos.x*1.9+hkPos.z*1.3+1.);float grain=fract(sin(dot(floor(hkPos.xz*420.),vec2(12.99,78.23)))*43758.5);
      outgoingLight*=(.64+.50*smoothstep(.12,.9,a)+.22*smoothstep(.35,1.,b))*(.955+.09*grain);`);
  // the main door's frame mirrors the street: sky over roofs, facades, a dark band of traffic and shop fronts, pale paving;
  // the grain runs up the posts and along the lintel, and draws the picture out along itself. The reveals see only the dark bay.
  const frame=clad.metal(std("#b4b2b1",.3,.6),{sky:"#d8dadd",town:"#8d8e92",finish:"brushed-up",panel:[4,4],matte:.1,vary:0,across:20,roofs:20,uv:true});
  over(frame,"mirror",`vec3 gn=inverseTransformDirection(normal,viewMatrix),ge=cAtlas?cEye:cameraPosition,gv=isOrthographic?-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):normalize(hkWorld-ge);gn=normalize((hkLocal*vec4(gn,0.)).xyz);gv=normalize((hkLocal*vec4(gv,0.)).xyz);vec3 r=reflect(gv,gn);float along=step(2.86,hkPos.y),px=fwidth(along>.5?hkPos.y:hkPos.x+hkPos.z),line_=along>.5?hkPos.y:hkPos.x+hkPos.z,run=along>.5?hkPos.x:hkPos.y;
      float g1=cHash(vec2(floor(line_*260.),floor(run*1.3))),g2=cHash(vec2(floor(line_*90.),7.)),fine=1.-smoothstep(.002,.012,px);
      float t=r.y/max(.05,length(r.xz))+(g2-.5)*.035*fine,s=r.x/max(.15,abs(r.z));
      vec3 c=mix(${rgb("#b0adab")},${rgb("#5b5654")},smoothstep(-.42,-.08,t));c=mix(c,mix(${rgb("#93949a")},${rgb("#bcb8b5")},.5+.5*sin(s*5.+1.)),smoothstep(.02,.30,t));c=mix(c,${rgb("#e9edf2")},smoothstep(.55,1.05,t+.12*sin(s*3.)));
      float front=smoothstep(.5,.9,abs(gn.z)),under=smoothstep(.5,.9,-gn.y),reveal=(1.-front)*(1.-under);
      float depth=clamp((hkPos.z-20.1)/.8,0.,1.);c=mix(c,mix(${rgb("#262322")},${rgb("#6f675f")},exp(-pow((depth-.62)/.22,2.)))*(.75+.35*smoothstep(0.,2.8,hkPos.y)),reveal*step(hkPos.y,2.87)*step(-4.02,hkPos.x)*step(hkPos.x,1.41));
      c=mix(c,mix(${rgb("#5a4632")},${rgb("#8b6f4f")},depth),under);
      // the face is bright and cool; its outer edge is rounded and catches the sky as a white line
      float side_=min(min(abs(hkPos.x+4.03),abs(hkPos.x-1.42)),abs(3.18-hkPos.y)),inner_=min(min(abs(hkPos.x+3.69),abs(hkPos.x-1.08)),abs(hkPos.y-2.86)),pw=max(px,.002);
      c=mix(c,c*vec3(1.20,1.24,1.32)+.03,front);c=mix(c,${rgb("#f4f7fb")},front*.5*(1.-smoothstep(.012,.022+pw,side_)));c*=1.-front*.45*(1.-smoothstep(.006,.014+pw,inner_));
      c*=1.+((g1-.5)*.12+(g2-.5)*.06)*fine;outgoingLight=c*max(cDay,.16)+outgoingLight*.12;`);
  const ceilHall=lit("#e4cb9f",.50),skirt=clad.metal(lit("#4b4543",.06,.4),{sky:"#7f7873",town:"#35302e",finish:"brushed",panel:[2.4,2],matte:.35,vary:.04,across:20,roofs:20}),shaft=lit("#cdb498",.24,.35),dim=std("#a78f7c",.6,0,{map:washed,emissive:"#8a7464",emissiveMap:washed,emissiveIntensity:.10}),hallFloor=clad.tile(lit("#b98a5b",.25,.25),{color:"#b98a5b",grout:"#84694f",size:[900,900],joint:4,vary:.05,gloss:.1,uv:true}),
    ribs=clad.metal(lit("#8d8e8c",.16,.4),{sky:"#c4c6c4",town:"#77756f",ribs:{pitch:42,width:22,depth:9,run:"up",behind:.35},matte:.4,vary:0,across:26,roofs:60}),
    railGlass=std("#dcebe6",.05,.1,{transparent:true,opacity:.17,depthWrite:false,side:T.DoubleSide}),
    glassy=std("#a9c0b8",.05,.1,{transparent:true,opacity:.24,depthWrite:false,side:T.DoubleSide}),tinted=std("#0b100f",.05,.2,{transparent:true,opacity:.42,depthWrite:false});
  // the polished floor shows the two light coves and the bright street
  over(hallFloor,"shine",`vec3 v=normalize((hkLocal*vec4(hkWorld-cameraPosition,0.)).xyz);vec3 r=vec3(v.x,max(-v.y,.02),v.z);vec3 q=hkPos+r*(6.9-hkPos.y)/r.y;float f=.10+.75*pow(1.-r.y,3.);
      float cove=exp(-pow((q.x+6.9-(q.z-8.)*.083)*.75,2.))+exp(-pow((q.x-1.2-(q.z-8.)*.083)*.75,2.));outgoingLight+=vec3(1.,.90,.72)*cove*f*.42*step(q.z,20.4)+vec3(.55,.60,.62)*f*.2*smoothstep(20.2,20.6,q.z);`);
  // A room seen from inside. `open` names the sides left out: s, n, e, w, t(op), b(ottom).
  const room=(x0,x1,y0,y1,z0,z1,m,fl,ce,open="")=>{
    const f=(c,mm,q,uv)=>open.includes(c)||face(g,mm,q,uv);
    f("n",m,[[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0]]);f("s",m,[[x1,y0,z1],[x0,y0,z1],[x0,y1,z1],[x1,y1,z1]]);
    f("w",m,[[x0,y0,z1],[x0,y0,z0],[x0,y1,z0],[x0,y1,z1]]);f("e",m,[[x1,y0,z0],[x1,y0,z1],[x1,y1,z1],[x1,y1,z0]]);
    f("b",fl,[[x0,y0,z1],[x1,y0,z1],[x1,y0,z0],[x0,y0,z0]],[[x0,z1],[x1,z1],[x1,z0],[x0,z0]]);f("t",ce,[[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]]);
  };
  const cyl=(g_,m,x,z,r,y0,y1,n=10)=>{for(let i=0;i<n;i++){const p=a=>[x+r*Math.sin(a),z+r*Math.cos(a)],[ax,az]=p(i/n*6.28319),[bx,bz]=p((i+1)/n*6.28319);face(g_,m,[[ax,y0,az],[bx,y0,bz],[bx,y1,bz],[ax,y1,az]]);face(g_,m,[[x,y1,z],[ax,y1,az],[bx,y1,bz]]);}};
  const beam=(g_,m,a,b,w)=>{const P=new T.Vector3(...a),d=new T.Vector3(...b).sub(P),x=new T.Vector3().crossVectors(d,Math.abs(d.y)>.9*d.length()?new T.Vector3(1,0,0):new T.Vector3(0,1,0)).setLength(w/2),y=new T.Vector3().crossVectors(d,x).setLength(w/2),c=[[1,1],[-1,1],[-1,-1],[1,-1]].map(([i,j])=>P.clone().addScaledVector(x,i).addScaledVector(y,j));
    for(let i=0;i<4;i++){const p=c[i],q=c[(i+1)%4];face(g_,m,[p,q,q.clone().add(d),p.clone().add(d)].map(v=>v.toArray()));}};
  const spots=(x0,x1,z0,z1,y,nx,nz,r=.09)=>{for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const x=x0+(i+.5)*(x1-x0)/nx,z=z0+(j+.5)*(z1-z0)/nz;face(g,lamp,[[x-r,y-.01,z-r],[x+r,y-.01,z-r],[x+r,y-.01,z+r],[x-r,y-.01,z+r]]);}};
  // frameless glass doors in a wall: leaves with patch fittings and long tube handles on both faces
  const doors=(w,t0,t1,n,h,d,ajar=-1)=>{
    const b=(t1-t0)/n;for(let i=0;i<n;i++){const a=t0+i*b;if(i!==ajar){w.pane(g,see,a+.01,a+b-.01,.04,h,d);w.bar(g,steel,a+.01,a+b-.01,.0,.1,d-.025,d+.025);w.bar(g,steel,a+.01,a+b-.01,h-.07,h,d-.025,d+.025);}
      else{const p=w.at(a,0,d),q=w.at(a+.15,0,d-b+.05),v=wall([p[0],p[2]],[q[0],q[2]]);v.pane(g,see,0,v.L,.04,h,0);v.bar(g,steel,0,v.L,0,.1,-.025,.025);v.bar(g,steel,0,v.L,h-.07,h,-.025,.025);}
      const s=i%2?a+.13:a+b-.13;for(const e of [d+.09,d-.09]){if(i===ajar)continue;w.bar(g,steel,s-.02,s+.02,.55,2.05,e-.02,e+.02);for(const y of [.75,1.85])w.bar(g,steel,s-.012,s+.012,y-.012,y+.012,Math.min(d,e),Math.max(d,e),false);}}
  };
  // ribbed steps between glass panels with a rounded rubber rail; the comb plate lies in front
  const escalator=(p,x,z0,z1,y1,w,B)=>{
    const n=Math.round(y1/.2),dz=(z1-z0)/n,h=y1/n,up=(m,q)=>face(p,m,q.map(v=>[v[0],v[1]+B,v[2]]));
    for(let i=0;i<n;i++){const z=z0+i*dz;up(ribs,[[x,i*h,z],[x+w,i*h,z],[x+w,(i+1)*h-.02,z],[x,(i+1)*h-.02,z]]);up(black,[[x,(i+1)*h-.02,z],[x+w,(i+1)*h-.02,z],[x+w,(i+1)*h,z],[x,(i+1)*h,z]]);up(ribs,[[x,(i+1)*h,z],[x+w,(i+1)*h,z],[x+w,(i+1)*h,z+dz],[x,(i+1)*h,z+dz]]);}
    block(p,steel,x-.04,x+w+.04,B,B+.02,z0,z0+1.05,"u");
    for(const e of [x-.17,x+w+.01]){
      const nose=[[0,z0+.95],[.13,z0+.95],[.185,z0+.93],[.225,z0+.885],[.24,z0+.83],[.24,z0]];
      for(const s of [0,1]){const X=e+s*.16,q=[...nose.map(([y,z])=>[X,y,z]),[X,y1+.24,z1],[X,y1-.3,z1],[X,0,z0-.4]];up(skirt,s?q.reverse():q);}
      nose.slice(1).forEach(([yb,zb],i)=>{const [ya,za]=nose[i];up(i<4?brush:skirt,[[e,ya,za],[e+.16,ya,za],[e+.16,yb,zb],[e,yb,zb]]);});up(skirt,[[e,.24,z0],[e+.16,.24,z0],[e+.16,y1+.24,z1],[e,y1+.24,z1]]);
      // the handrail leaves the end, rounds the glass in one curve and climbs with it
      const c=e+.08,k_=y1/(z0-z1),V=(y,z)=>new T.Vector3(c,y+B,z),line=new T.CatmullRomCurve3([V(.26,z0+.56),V(.27,z0+.74),V(.38,z0+.92),V(.60,z0+1.0),V(.80,z0+.90),V(.92,z0+.66),V(.955,z0+.36),V(.97,z0-.05),V(.96+k_*.6,z0-.6)],false,"centripetal"),turn=line.getPoints(30),top=V(y1+.96,z1);
      face(p,railGlass,[...turn.map(v=>[c,v.y,v.z]),[c,top.y,top.z],[c,y1+.24+B,z1],[c,.24+B,z0]]);
      {const w=.10,a=.02,b=.37,q=.06,shape=new T.Shape();shape.moveTo(-w+q,a);shape.lineTo(w-q,a);shape.quadraticCurveTo(w,a,w,a+q);shape.lineTo(w,b-q);shape.quadraticCurveTo(w,b,w-q,b);shape.lineTo(-w+q,b);shape.quadraticCurveTo(-w,b,-w,b-q);shape.lineTo(-w,a+q);shape.quadraticCurveTo(-w,a,-w+q,a);
        const o=new T.Mesh(new T.ExtrudeGeometry(shape,{depth:.34,bevelEnabled:false,curveSegments:5}),brush);o.position.set(c,B,z0+.42);o.name="infinitus_newel";p.add(o);block(p,black,c-.06,c+.06,B+.15,B+.33,z0+.75,z0+.77);}
      const add=(curve,n)=>{const o=new T.Mesh(new T.TubeGeometry(curve,n,.036,8),rubber);o.name="infinitus_handrail";p.add(o);};add(line,34);add(new T.LineCurve3(turn[30],top),1);
    }
  };
  const INSCRIPTION="125,6 155,8 158,11 164,12 174,21 174,23 176,23 184,36 190,57 191,91 189,108 186,117 182,122 180,132 164,157 160,158 160,160 154,160 143,164 138,168 132,168 132,170 118,174 118,176 114,177 97,190 92,199 92,203 108,204 119,209 125,209 148,200 156,199 160,196 179,194 191,196 196,199 202,206 205,216 204,225 200,235 194,240 194,242 183,248 174,248 168,243 169,219 166,214 150,210 145,212 139,221 134,227 130,238 123,244 108,244 100,238 96,232 96,228 94,228 92,224 80,223 70,228 50,252 39,261 30,262 23,260 18,257 12,249 12,242 20,230 26,226 26,224 28,224 28,222 30,222 30,220 32,220 32,218 40,212 40,210 42,210 42,208 44,208 44,206 48,204 62,188 60,182 42,172 40,167 33,160 28,141 24,118 23,98 25,76 32,49 47,32 59,32 67,36 76,37 88,28 99,16 116,8 122,8|140,41 137,42 135,51 148,78 148,91 144,96 137,100 129,114 129,123 134,127 140,124 148,114 148,110 152,106 152,99 157,88 156,68 152,52 147,44|623,40 629,40 634,48 634,63 645,59 663,48 679,46 684,48 687,52 688,70 683,86 670,108 664,113 662,118 660,118 660,122 676,134 679,149 678,166 689,172 702,185 710,202 712,221 708,228 703,232 696,234 678,233 674,229 674,223 682,212 683,200 673,190 667,186 659,188 648,198 644,205 639,210 632,213 627,220 624,220 619,224 613,224 609,227 594,226 593,224 582,222 582,220 579,220 578,218 573,218 551,233 543,232 540,228 539,219 550,187 554,182 558,169 566,158 570,144 578,131 578,127 582,122 586,110 594,99 594,95 606,80 606,77 612,68 614,68 618,62 620,47|434,44 440,44 446,50 452,64 452,76 450,92 446,99 444,116 441,202 438,223 434,230 434,238 432,242 430,246 424,246 421,230 422,225 424,224 426,210 426,84 424,78 424,60 426,54|352,46 363,48 371,55 373,60 370,70 363,76 360,76 354,84 350,86 350,93 358,101 362,110 362,123 358,133 363,138 362,154 354,169 353,184 350,192 336,206 327,204 321,194 308,194 304,192 304,190 300,188 300,185 306,176 308,176 317,160 320,156 320,146 309,146 307,148 297,149 279,148 274,143 271,132 273,128 278,126 290,124 315,124 324,120 326,113 328,112 328,100 314,100 308,98 306,102 296,106 290,106 290,100 302,95 304,92 308,91 309,88 314,86 314,84 319,82|923,48 928,48 932,53 932,72 920,95 904,113 904,121 912,131 920,136 920,138 932,147 936,153 950,160 962,170 969,172 981,180 994,184 994,186 998,188 1020,194 1020,205 1012,211 1000,216 978,216 967,212 954,204 944,196 944,194 936,190 928,179 920,173 910,161 897,148 895,148 895,146 886,142 880,147 874,156 872,156 866,166 864,166 863,170 861,170 832,207 825,212 816,215 809,215 804,211 802,206 802,192 814,177 821,172 840,151 842,151 852,137 864,126 864,124 866,124 870,116 883,102 900,76 902,76 907,70 908,66 910,66 912,61|103,52 100,53 85,70 80,86 81,91 85,92 94,89 104,78 108,70 108,52|651,76 636,88 634,93 632,93 632,95 624,102 622,108 620,108 620,110 618,110 618,112 616,112 616,114 614,114 614,116 612,116 607,122 598,139 592,146 587,159 587,166 590,168 633,164 649,164 654,155 654,143 649,142 642,146 628,148 616,141 615,136 620,129 634,120 642,107 642,104 650,95 654,83 654,76|383,113 388,113 397,122 404,122 406,124 404,140 401,146 397,148 392,151 386,151 382,150 382,148 376,144 379,117|99,121 87,126 82,131 82,139 87,144 94,145 100,142 104,128 103,122|617,184 606,186 606,188 598,190 588,199 587,204 590,208 602,212 608,211 618,206 618,204 621,204 632,191 632,186";
  const text2=(p,w,t0,t1,y0,y1,d,W_,H_,paint)=>poster(p,w,t0,t1,y0,y1,d,W_,H_,paint,clearText);
  const text=(w,t0,t1,y0,y1,d,W_,H_,paint,glow=0)=>{const m=poster(g,w,t0,t1,y0,y1,d,W_,H_,paint,glow?{...clearText,emissive:"#ffffff",emissiveIntensity:glow}:clearText);if(glow)m.material.emissiveMap=m.material.map;return m;};
  const board=(w,t0,t1,y0,y1,d,W_,H_,paint,glow=.5)=>{w.bar(g,black,t0-.03,t1+.03,y0-.03,y1+.03,d-.1,d-.04);const m=poster(g,w,t0,t1,y0,y1,d,W_,H_,paint,{emissive:"#ffffff",emissiveIntensity:glow});m.material.emissiveMap=m.material.map;return m;};

  // ---- tower: a double line at every storey and one thin transom above the tall pane
  for(const w of sides){
    const long=w.k==="L",parts=long?[[0,SLOT[0]*w.bay],[SLOT[1]*w.bay,w.L]]:[[0,w.L]];
    for(const [a,b] of parts){for(let n=0;n<=K.storeys;n++){const y=K.base+n*K.storey;if(n)for(const e of [-.1,.1])w.bar(tower,M.slim,a,b,y+e-.016,y+e+.016,0,.03,false);if(n<K.storeys)w.bar(tower,M.slim,a,b,y+2.08,y+2.12,0,.03,false);}}
    for(const y of [105.8,108.6])w.bar(tower,M.slim,0,w.L,y-.02,y+.02,0,.035,false);
    if(long){const x0=SLOT[0]*w.bay;for(let n=1;n<K.storeys;n++){const y=K.base+n*K.storey;w.bar(tower,M.black,x0,x0+2.45,y-.16,y+.16,-1.6,-1.54,false);w.bar(tower,M.slim,x0,x0+2.45,y+2.08,y+2.13,-1.6,-1.56,false);}for(const t of [0,.82,1.63,2.42])w.bar(tower,M.slim,x0+t,x0+t+.05,K.pod,TOP0,-1.6,-1.5,true,false);}
  }
  for(const [w,ts] of holes)for(const t of ts)for(let i=0;i<K.storeys+3;i++){const y=K.base+1.05+i*K.storey;if(y+1<K.core-1){for(const [a,b,c,d] of [[-.07,0,-.07,1.02],[.9,.97,-.07,1.02],[0,.9,-.07,0],[0,.9,.95,1.02]])w.bar(tower,M.black,t+a,t+b,y+c,y+d,0,.1);w.bar(tower,M.slim,t+.43,t+.47,y,y+.95,0,.085,false,false);}}

  // ---- podium screen: ledges between the rows, two metal clamps to a pane above and below each one
  const clamp=[],strip=clad.metal(std("#757b80",.5,.3),{sky:"#949ba0",town:"#4d5256",matte:.6,vary:.02,panel:[3,3]});
  over(strip,"lamps",`vec3 gn=normalize((hkLocal*vec4(inverseTransformDirection(normal,viewMatrix),0.)).xyz);outgoingLight*=1.+.75*smoothstep(.5,.9,-gn.x)+.35*smoothstep(.5,.9,-gn.z);outgoingLight+=vec3(.70,.95,.78)*1.1*max(0.,1.-cDay);`);
  const rows=(w,a,b,y0,y1,{W=2.97,from=0,Y=K.pod}={},d=.12)=>{
    for(let j=Math.ceil((y0-Y)/K.row+.02);;j++){const y=Y+j*K.row;if(y>y1-.05)break;w.bar(podium,strip,a,b,y-.022,y+.022,d,d+.07,false);
      for(let i=Math.floor((a-from)/W);i<=(b-from)/W;i++)for(const q of [.21,.79]){const t=from+(i+q)*W;if(t>a+.1&&t<b-.1)clamp.push([...w.at(t,y,d+.075),w.turn]);}}
  };
  rows(N,at(15.6),at(-16.4),3.07,17.99,NO);rows(N,at(-16.4),N.L,8.8,17.99,NO);rows(N,0,at(15.6),3.3,6.2,{W:1.92,Y:6.2});rows(Q2,0,Q2.L,7.6,17.99,{W:2.63});rows(Q3,0,Q3.L,3.4,17.99,{W:2.67});
  rows(W,0,W.L,ledge,17.99,WE);rows(W,0,near(OUT),3.45,ledge,WE);rows(SW,0,SW.L,ledge,17.99,SO);rows(DI,0,DI.L,7.2,17.99,{W:DI.L});rows(BAY,0,BAY.L,7.2,17.99,{W:BAY.L/4});rows(RE,0,RE.L,7.2,K.south-.05,{W:RE.L});
  rows(S,0,14.35,4.2,7.15,SB,.1);rows(S,11.4,14.35,7.2,K.south-.05,{W:2.9,from:11.4,Y:7.2},.1);
  {const m=new T.InstancedMesh(new T.BoxGeometry(.11,.13,.09),std("#c9cbc9",.35,.5),clamp.length),o=new T.Object3D();clamp.forEach((c,i)=>{o.position.set(c[0],c[1],c[2]);o.rotation.y=c[3];o.updateMatrix();m.setMatrixAt(i,o.matrix);});m.name="infinitus_clamps";podium.add(m);}
  // plant louvres: three columns, seven rows, blades with dark behind
  {const x0=6.65,x1=11.3,y0=7.3,y1=K.south-.45,cw=(x1-x0)/3,ch=(y1-y0)/7,dim=std("#2f2c2d",.8);S.pane(podium,dim,x0,x1,y0,y1,.085);
    for(let c=0;c<3;c++)for(let r=0;r<7;r++)for(let i=0;i<16;i++){const a=x0+c*cw,y=y0+r*ch+.04+i*(ch-.07)/16;face(podium,M.louvre,[S.at(a+.03,y,.2),S.at(a+cw-.03,y,.2),S.at(a+cw-.03,y+.085,.11),S.at(a+.03,y+.085,.11)]);}
    for(let c=0;c<=3;c++)S.bar(podium,M.louvre,x0+c*cw-.03,x0+c*cw+.03,y0,y1,.05,.23);for(let r=0;r<=7;r++)S.bar(podium,M.louvre,x0,x1,y0+r*ch-.025,y0+r*ch+.025,.05,.22);}
  {const t0=.25,t1=at(15.6),n=5,h=(K.pod-6.2)/n;for(let i=0;i<=n;i++)N.bar(podium,M.pale,t0,t1,6.2+i*h-.05,6.2+i*h+.05,.12,.24);for(const t of [t0+.05,(t0+t1)/2,t1-.05])N.bar(podium,M.pale,t-.05,t+.05,6.2,K.pod,.12,.24);}
  // lamps on arms: on the south canopy and along the podium's edge
  for(const t of [1,2.05,3.4,10.3,11.6,13.1]){beam(podium,steel,S.at(t,4.15,.55),S.at(t+.35,5.25,1.35),.06);}
  for(const t of [2.2,11.9])S.bar(podium,black,t,t+.75,4.3,4.5,.9,1.2);
  // grey boxes on the parapet and one frame of poles at the corner, where 04.jpg and 07.jpg show them; none is seen on the north side
  for(const [w,list] of [[SW,[1.9,7.1]],[W,[near(5.2),near(16.5)]]])for(const t of list){w.bar(podium,M.canopy,t-.5,t+.5,K.pod+.09,K.pod+.62,-.55,.1);w.bar(podium,M.slim,t-.44,t+.44,K.pod+.16,K.pod+.55,.1,.12);}
  {const a=SW.at(.25,K.pod,-.3),b=[a[0],K.pod+2.3,a[2]],c=SW.at(1.3,K.pod,-.3),d=[c[0],K.pod+1.6,c[2]];beam(podium,M.slim,a,b,.07);beam(podium,M.slim,c,d,.07);beam(podium,M.slim,[a[0],K.pod+1.5,a[2]],d,.06);beam(podium,M.slim,b,[c[0],K.pod+1.55,c[2]],.05);}

  // ---- the ground everything stands on, inside the building's outline
  flat(g,paving,[[-19.38,20.28],[-9.76,20.3],[-8.18,22.86],[4.02,22.85],[4.5,24.59],[19.43,24.59],[19.43,20],[4.02,20.3],[-9.76,18.2],[-18.85,18.2],[-27.6,-10.7],[W.at(near(33.2),0)[0],W.at(near(33.2),0)[2]]],.03);
  for(let i=0;i<7;i++){const x=-7.4+(i*5%7)*1.6,z=20.9+(i*3%5)*.42;face(g,rubber,[[x,.036,z+.09],[x+.62,.036,z+.09],[x+.62,.036,z-.06],[x,.036,z-.06]]);}

  // ---- the main lobby (photographs of October 2022 and March 2026)
  // Its plan is read from the door (03.jpg, 11.jpg): behind the glass it widens to the east; a gallery with white slats upper
  // left, a round column, and escalators turned some 20 degrees to the right with the boulder's wall beyond them.
  {const plan=[[-8.18,20.4],[4.02,20.4],[9.9,15.4],[9.9,1],[-8.18,1]];flat(g,hallFloor,plan,.04);
    flat(g,ceilHall,[[-8.18,20.4],[4.02,20.4],[2.35,12.3],[-2.5,12.3]],6.9,false);flat(g,ceilHall,[[4.02,20.4],[9.9,15.4],[9.9,11.9],[5.3,10.2],[5.6,9.47],[2.87,8.48],[2.0,8.6],[2.35,12.3]],4.42,false);
    for(const [p,q,top] of [[[-8.18,20.4],[-2.5,12.3],6.9],[[9.9,8],[9.9,15.4],4.42],[[9.9,15.4],[4.02,20.4],4.42]]){const w=wall(p,q);w.pane(g,wash,0,w.L,.04,top,0,(t,y)=>[t/13,y/6.9]);}
    // over the opening on the right the wall comes down to 4.4 m, its lower edge lit
    {const w=wall([2.35,12.3],[4.02,20.4]);w.pane(g,wash,0,w.L,4.42,6.9,0,(t,y)=>[t/13+.2,y/6.9]);w.bar(g,lamp,0,w.L,4.40,4.50,0,.05);}
    wall([-2.5,12.3],[-2.5,9.9]).pane(g,wash,0,2.4,.04,3.9,0,(t,y)=>[t/13+.6,y/6.9]);wall([-2.5,9.9],[2.62,9.9]).pane(g,wash,0,5.12,.04,3.9,0,(t,y)=>[t/13+.3,y/6.9]);}
  const F=wall([-8.18,20.4],[4.02,20.4]),P0=4.15,P1=9.6;
  // the glass wall shows, faintly, the pale floors of the block across the road (03.jpg)
  const front_=std("#1d2523",.06,.1,{transparent:true,opacity:.08,depthWrite:false});clad.glass(front_,{sky:"#aeb8b6",up:"#8b9694",town:"#4e4a43",mirror:.05,pane:[1.5,3.4],joint:0,tilt:.1,bow:.12,across:26,roofs:40,uv:true});
  over(front_,"street",`vec3 se=cAtlas?cEye:cameraPosition,sv=normalize((hkLocal*vec4(normalize(hkWorld-se),0.)).xyz);if(sv.z<-.02){vec2 q=(hkPos+vec3(sv.xy,-sv.z)*(27./-sv.z)).xy;float w=max(fwidth(q.y),.05)*2.,band=cRule(q.y+.5*cWave(q*.21),3.4,1.5,w),v=cWave(q*vec2(.10,.06)+3.1),b=smoothstep(3.,11.,q.y)*(1.-smoothstep(20.,36.,q.y)),a=cDay*b*(.02+.26*smoothstep(.30,.75,v)*(.35+.65*band));
      outgoingLight=mix(outgoingLight,${rgb("#dfe3e2")},a/max(.05,diffuseColor.a+a));diffuseColor.a=min(1.,diffuseColor.a+a);}`);
  F.pane(g,front_,0,F.L,3.18,6.9,0);for(const [a,b] of [[0,P0],[P1,F.L]])F.pane(g,front_,a,b,.05,3.18,0);
  for(const t of [.05,2.1,P0+.05,(P0+P1)/2,P1-.05,F.L-.05]){F.bar(g,fin,t-.012,t+.012,t>P0&&t<P1?3.18:.05,6.9,-.14,.02);}F.bar(g,steel,0,F.L,0,.06,-.06,.08);F.bar(g,steel,0,F.L,6.84,6.93,-.06,.08);
  F.bar(g,frame,P0,P0+.34,0,2.86,-.3,.5,true,false);F.bar(g,frame,P1-.34,P1,0,2.86,-.3,.5,true,false);F.bar(g,frame,P0,P1,2.86,3.18,-.3,.5);
  {const a=P0+.34,b=P1-.34;F.pane(g,see,a,a+.45,.04,2.86);F.pane(g,see,b-.3,b,.04,2.86);doors(F,a+.45,b-.3,4,2.84,0,3);}
  for(const d of [.40,.42,.44,.46])text(F,P0+.35,P1-.45,3.2,3.66,d,1536,142,(c,w,h)=>{const m=d>.45?"#3a383b":"#1f1e21";c.letterSpacing="16px";fit(c,"INFINITUS PLAZA",4,w*.61,h*.56,h*.92,m,THIN,400);c.letterSpacing="10px";fit(c,"無限極廣場",w*.65,w-4,h*.53,h*.80,m,hei,300);c.letterSpacing="0px";});
  text(F,.1,F.L-.1,.92,1.16,.03,2048,41,(c,w,h)=>{c.fillStyle="#f4f4ef";for(let i=0;i<13;i++)for(let j=-3;j<=3;j++){c.save();c.translate((i+.5)*w/13,h*.98);c.rotate(j*.42);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-4,-h*.5,0,-h*(.95-.07*Math.abs(j)));c.quadraticCurveTo(4,-h*.5,0,0);c.fill();c.restore();}});
  face(g,mat,[[-3.4,.05,20],[.9,.05,20],[.9,.05,17.4],[-3.4,.05,17.4]]);
  for(const q of [[[-8.02,20.2],[-2.42,12.4]],[[2.27,12.4],[3.92,20.2]]]){const [p,e]=q,s=p[0]<0?.13:-.09;face(g,lamp,p[0]<0?[[p[0],6.88,p[1]],[e[0],6.88,e[1]],[e[0]+s,6.88,e[1]],[p[0]+s,6.88,p[1]]]:[[p[0]+s,6.88,p[1]],[p[0],6.88,p[1]],[e[0],6.88,e[1]],[e[0]+s,6.88,e[1]]]);}
  // a rectangular light well in the ceiling with white blades hanging beside it
  face(g,cool,[[-2.5,6.885,16.1],[-.55,6.885,16.1],[-.55,6.885,19.5],[-2.5,6.885,19.5]]);for(const x of [-2.5,-1.52,-.55])block(g,ceilHall,x-.02,x+.02,6.84,6.89,16.1,19.5);for(const x of [-2.0,-.75,1.35])block(g,lit("#e9e2d2",.42),x-.035,x+.035,6.42,6.88,16.3,19.5,"u");
  const down=(x,y,z,r_=.11)=>face(g,lamp,Array.from({length:12},(_,i)=>[x+r_*Math.cos(i*.5236),y,z+r_*Math.sin(i*.5236)]));
  for(const [x,z] of [[-4.2,18.0],[.5,18.2],[-2.9,15.4],[1.0,15.5],[-1.6,13.3],[1.2,13.2]])down(x,6.875,z);for(const [x,z] of [[6,16.6],[4.6,14.2],[7.6,14.6],[6.2,12.8],[3.8,11.2]])down(x,4.40,z,.07);
  // gallery on the first floor: white slats hanging behind glass, cream soffit, the round column under it
  {const y0=3.9,y1=6.35,G=wall([-2.5,12.3],[2.35,12.3]);G.pane(g,lit("#cfc8ba",.42),0,G.L,y0+.1,y1,-1.2);for(let i=0;i<44;i++){const t=.06+i*.109,h=hk.rng(i+40)();G.bar(g,i%5===2?steel:chair,t,t+.045,y0+.12+h*.25,y1,-.22-h*.1,-.16-h*.1,true,false);}
    G.pane(g,glassy,0,G.L,y0,y1);for(let i=0;i<=3;i++)G.bar(g,steel,i*G.L/3-.02,i*G.L/3+.02,y0,y1,-.02,.03,true,false);G.bar(g,stone,0,G.L,y0-.12,y0+.06,-.3,.06);G.bar(g,stone,0,G.L,y1,6.9,-.3,.06);
    face(g,ceilHall,[[-2.5,y0-.1,9.9],[3.6,y0-.1,9.9],[2.35,y0-.1,12.3],[-2.5,y0-.1,12.3]]);wall([2.35,12.3],[2.0,8.6]).pane(g,stone,0,3.72,y0-.12,4.42);
    // the round column stands right under the gallery's east half: plain and pale, 1.3 m across
    cyl(g,shaft,1.0,11.6,.62,.04,y0,40);for(const x of [-1.6,-.3])down(x,y0-.12,11.4,.07);}
  // four steps to the escalators' floor, a low stone ledge with plants left of them
  for(let i=0;i<4;i++){block(g,hallFloor,-1.6,9.9,.04+i*.14,.04+(i+1)*.14,1.2,15.2-i*.32,"bu");block(g,rubber,-1.6,9.9,.045+(i+1)*.14,.05+(i+1)*.14,15.14-i*.32,15.19-i*.32,"bu");}
  // the raised floor's top, and the planter that runs along the left wall up to the steps
  flat(g,hallFloor,[[-1.6,14.24],[9.9,14.24],[9.9,1.2],[-1.6,1.2]],.602);
  {const q=[[-5.48,16.55],[-4.68,17.1],[-1.6,13.05],[-1.6,11.02]];for(let i=0;i<2;i++){const w=wall(q[i],q[i+1]);w.pane(g,stone,0,w.L,.04,.80);}flat(g,stone,q,.80);}
  // eight leaves on one sheet, cut out by their alpha: fern, striped, dappled, red, broad, ivy, strap, pale (10.jpg)
  const leaves=hk.canvas(1024,512,(g,W_,H_)=>{const r=hk.rng(9);g.clearRect(0,0,W_,H_);[["#46591f","#728044",.20],["#364a20","#a3a878",.34],["#8d9560","#4c5c2a",.40],["#5a2c20","#96553a",.22],["#2b3d1b","#5c6c38",.42],["#465a2c","#8a9462",.46],["#536428","#838f4d",.12],["#7a8553","#b9bd8d",.30]].forEach(([dark,light,wide],k)=>{const x=(k%4)*256+128,y=Math.floor(k/4)*256;
      if(k===0){g.strokeStyle=light;g.lineWidth=4;g.beginPath();g.moveTo(x,y+252);g.lineTo(x,y+10);g.stroke();for(let i=0;i<17;i++){const Y=y+236-i*13.5,l=70*Math.sin((i+2)/19*3.05)+8;for(const s of [-1,1]){g.fillStyle=i%2?dark:"#56692b";g.beginPath();g.moveTo(x,Y);g.quadraticCurveTo(x+s*l*.5,Y-16,x+s*l,Y-20);g.quadraticCurveTo(x+s*l*.5,Y+3,x,Y+6);g.fill();}}return;}
      g.save();g.beginPath();g.moveTo(x,y+250);if(k===5){for(const s of [-1,1]){g.moveTo(x,y+250);g.bezierCurveTo(x+s*30,y+230,x+s*125,y+210,x+s*105,y+150);g.bezierCurveTo(x+s*120,y+120,x+s*70,y+100,x+s*55,y+85);g.quadraticCurveTo(x+s*30,y+30,x,y+8);}}else for(const s of [-1,1]){g.moveTo(x,y+250);g.bezierCurveTo(x+s*256*wide,y+195,x+s*256*wide,y+95,x,y+6);}
      g.clip();g.fillStyle=dark;g.fillRect(x-128,y,256,256);const v=g.createLinearGradient(x-90,y,x+90,y);v.addColorStop(0,dark);v.addColorStop(.5,light);v.addColorStop(.52,dark);v.addColorStop(1,light);g.globalAlpha=.45;g.fillStyle=v;g.fillRect(x-128,y,256,256);
      g.globalAlpha=k===1?.75:.35;g.strokeStyle=light;g.lineWidth=k===1?7:2.5;for(let i=0;i<9;i++)for(const s of [-1,1]){g.beginPath();g.moveTo(x,y+240-i*25);g.quadraticCurveTo(x+s*60,y+215-i*25,x+s*120,y+165-i*25);g.stroke();}
      if(k===2){g.globalAlpha=.8;for(let i=0;i<240;i++){g.fillStyle=r()<.6?"#cdd0a4":"#46552a";g.beginPath();g.arc(x+(r()-.5)*200,y+r()*250,1.5+r()*4,0,7);g.fill();}}
      g.globalAlpha=.9;g.lineWidth=3;g.strokeStyle=light;g.beginPath();g.moveTo(x,y+250);g.lineTo(x,y+12);g.stroke();g.restore();});});
  const foliage=std("#c9c2b4",.75,0,{map:leaves,alphaTest:.5,side:T.DoubleSide,emissive:"#ffffff",emissiveMap:leaves,emissiveIntensity:.12}),stem=std("#5b4334",.9),soil=std("#54483a",.95,0,{side:T.DoubleSide,emissive:"#54483a",emissiveIntensity:.12});
  // cell, length, width, leaves in a plant, how upright
  const PLANT=[[0,.34,.17,9,.75],[1,.27,.15,8,.65],[2,.23,.15,9,.7],[3,.30,.12,9,.9],[4,.25,.18,7,.5],[5,.13,.13,9,.35],[6,.36,.10,10,1],[7,.20,.11,9,.6]];
  const sprig=(p,r,x,y,z,kind)=>{const [cell,l,w,n,rise]=PLANT[kind],u0=(cell%4)/4,v1=1-Math.floor(cell/4)/2,uv=[0,1,2].map(i=>[[u0+.004,v1-.5+i*.25],[u0+.246,v1-.5+i*.25]]),turn=r()*6.28;
    for(let i=0;i<n;i++){const t=turn+i*2.4+r()*.5,q=l*(.7+r()*.5),up=rise*(.55+r()*.6)*(1-.35*i/n),dx=Math.cos(t),dz=Math.sin(t),hw=w*(.8+r()*.3)/2,at=(s,h)=>[-1,1].map(e=>[x+dx*q*s-dz*hw*e,y+h,z+dz*q*s+dx*hw*e]),R=[at(0,0),at(.45,q*up*.62),at(.95,q*up*.70)];
      for(const j of [0,1])face(p,foliage,[R[j][0],R[j][1],R[j+1][1],R[j+1][0]],[uv[j][0],uv[j][1],uv[j+1][1],uv[j+1][0]]);}};
  {const r=hk.rng(71);for(let i=0;i<46;i++){const u=r(),v=.25+r()*.5;sprig(g,r,-5.1+3.4*u+v*.5,.80,16.75-4.4*u+v*.45,[0,3,2][i%3]);}}
  // escalators and boulder wall in their own turned frame: x along the wall, z towards whoever stands before it (10.jpg, October 2022)
  {const h=k.group("lobby"),B=.6,r=hk.rng(23),pale=lit("#b89f87",.26,.7),shades=[pale,lit("#c3ab93",.28,.7),lit("#ae967e",.24,.7),pale],gap=lit("#7d6a54",.16,.8);h.position.set(4.1,0,10.2);h.rotation.y=-.349;
    escalator(h,-1.52,0,-8.6,4.4,1,B);escalator(h,-.06,0,-8.6,4.4,1,B);
    for(const [p,q] of [[[-1.74,.35],[-1.74,-9.2]],[[1.16,-9.2],[1.16,-.35]],[[-1.74,-9.2],[1.16,-9.2]]]){const w=wall(p,q);w.pane(h,dim,0,w.L,B,6.9,0,(t,y)=>[t/13,y/6.9]);}
    block(h,ceilHall,-1.74,1.16,4.35,6.9,-1.5,-1.2,"b");
    const L=wall([1.16,-.35],[6.7,-.35]);L.pane(h,pale,0,L.L,B,6.9);
    for(let t=.02;t<L.L-.08;t+=.088)for(let y=B-r()*.8;y<6.85;){const l=.6+r()*2.2,d=.012+r()*r()*.085;const a=Math.max(B,y),b=Math.min(6.88,y+l);L.bar(h,shades[Math.floor(r()*4)],t+.012,t+.086,a,b,0,d+.012);L.pane(h,gap,t,t+.012,a,b,.006);if(d>.03)L.pane(h,gap,t+.012,t+.086,a-.022,a,.05);y+=l;}
    emblem(h,L,2.98,3.98,.52,.16,.09);
    const line=(t0,t1,y0,y1,words,font,colour="#33302e")=>{for(const d of [.12,.14,.16])text2(h,L,t0,t1,y0,y1,d,1024,Math.round(1024*(y1-y0)/(t1-t0)),(c,w,H)=>fit(c,words,4,w-4,H*.52,H*.9,colour,font));};
    line(2.32,3.64,3.46,3.74,"無限極廣場",hei);line(2.32,3.64,3.24,3.41,"INFINITUS PLAZA",arial);line(2.36,3.60,3.02,3.13,"李錦記健康產品集團成員",hei);line(2.36,3.60,2.91,2.99,"Member of LKK Health Products Group",arial);
    // The boulder on its low dark stone, traced from 10.jpg: the face is cut smooth, the edge left as it was broken, wide on the left and below.
    const grain=hk.canvas(512,512,(c,W_,H_)=>{const q=hk.rng(3);c.fillStyle="#dfcab4";c.fillRect(0,0,W_,H_);for(let i=0;i<9000;i++){c.fillStyle=["#c9b9a6","#efe6da","#b8a690","#e6dacb"][i%4];c.globalAlpha=.25+q()*.4;c.fillRect(q()*W_,q()*H_,1+q()*2,1+q()*1.6);}c.strokeStyle="#c08f78";for(let i=0;i<7;i++){c.globalAlpha=.10+q()*.10;c.lineWidth=1+q()*2;c.beginPath();let X=q()*W_,Y=q()*H_;c.moveTo(X,Y);for(let j=0;j<6;j++){X+=(q()-.4)*60;Y+=q()*46;c.lineTo(X,Y);}c.stroke();}});grain.wrapS=grain.wrapT=T.RepeatWrapping;
    const boulder=std("#ffffff",.85,0,{map:grain,emissive:"#ffffff",emissiveMap:grain,emissiveIntensity:.30});
    {const ring=new T.CatmullRomCurve3([[0,.54],[.065,.82],[.156,.94],[.364,1],[.623,1],[.727,.945],[.83,.817],[.92,.633],[1,.42],[.97,.27],[.883,.105],[.727,0],[.416,.028],[.208,.105],[.078,.22],[.015,.36]].map(([a,b])=>new T.Vector3(a,b,0)),true,"centripetal").getSpacedPoints(88).slice(0,-1),n=ring.length,q=hk.rng(47),J=5,
      broken=ring.map(p=>.05+.21*Math.max(0,.55-p.x)+.17*Math.max(0,.45-p.y)+(p.x>.85?.05:0)),grid=Array.from({length:J+2},(_,j)=>ring.map((p,i)=>{if(!j)return [p.x,p.y,.30];const s=(j-1)/J,rough=j>J?0:broken[i]/.12,k=1-broken[i]*s*2.1;return [.5+(p.x-.5)*k+(q()-.5)*rough*.018,.5+(p.y-.5)*k+(q()-.5)*rough*.03,.52+.34*Math.pow(s,.6)+(q()-.5)*rough*.055];})),
      put=t=>face(h,boulder,t.map(v=>L.at(1.72+2.5*v[0],B+.26+1.40*v[1],v[2])),t.map(v=>[v[0]*2.5+v[2]*.7,v[1]*1.4+v[2]*.4]));
      for(let j=0;j<=J;j++)for(let i=0;i<n;i++){const k=(i+1)%n,a=grid[j][i],b=grid[j][k],d=grid[j+1][k],f=grid[j+1][i];put([b,a,f]);put([b,f,d]);}for(let i=0;i<n;i++)put([[.5,.5,.86],grid[J+1][(i+1)%n],grid[J+1][i]]);}
    L.bar(h,lit("#6f6b67",.16,.85),2.0,3.75,B,B+.34,.26,.92);
    // the inscription's four characters, their outline traced from the same photograph
    text2(h,L,2.26,3.66,B+.98,B+1.375,.875,1020,288,c=>{const q=new Path2D();for(const l of INSCRIPTION.split("|")){l.split(" ").forEach((v,i)=>{const [x,y]=v.split(",").map(Number);i?q.lineTo(x,y):q.moveTo(x,y);});q.closePath();}c.fillStyle="#a97c35";c.fill(q,"evenodd");c.lineWidth=5;c.lineJoin="round";c.strokeStyle="#5f4119";c.stroke(q);});
    // the line below them reads 李錦記集團主席 李文達 題; the year under it stands half behind a leaf on the photograph and is left out
    text2(h,L,2.50,3.20,B+.745,B+.86,.875,768,126,(c,W_,H_)=>fit(c,"李錦記集團主席",4,W_-4,H_*.52,H_*.86,"#9c7133",song));text2(h,L,3.29,3.81,B+.725,B+.875,.875,640,185,(c,W_,H_)=>{const run='"Xingkai TC","Xingkai SC","STXingkai","Kaiti TC","BiauKai","DFKai-SB",serif';fit(c,"李文達",4,W_*.70,H_*.52,H_*.74,"#9c7133",run);fit(c,"題",W_*.79,W_-4,H_*.52,H_*.62,"#9c7133",run);});
    face(h,lit("#4a453f",.22,.95),[[-1.5,B+.012,3.6],[1.2,B+.012,3.6],[1.2,B+.012,1.85],[-1.5,B+.012,1.85]]);
    for(let i=0;i<40;i++){const p=(a,k)=>[-.35+.85*k*Math.cos(a),B+.016,2.72+.52*k*Math.sin(a)],a=i/40*6.28319,b=(i+1)/40*6.28319;face(h,lit("#6fa6c4",.2,.9),[p(b,1),p(a,1),p(a,.93),p(b,.93)]);}
    // planting before it, five kinds, edged with white pebbles; the bed swings out to the right
    const bed=(u,v)=>[1.55+3.5*u,.95+1.15*u*u+(v-.5)*(.75+.35*Math.sin(u*3.1))];
    for(let i=0;i<14;i++){const ring_=(u,k)=>{const [x,z]=bed(u,.5),w=(.75+.35*Math.sin(u*3.1))*.5;return [[x,B+.015,z-w],[x,B+.24,z-w*.3],[x,B+.24,z+w*.3],[x,B+.015,z+w]][k];};for(let k=0;k<3;k++)face(h,soil,[ring_(i/14,k+1),ring_((i+1)/14,k+1),ring_((i+1)/14,k),ring_(i/14,k)]);}
    for(let i=0;i<380;i++){const u=r(),v=r(),[x,z]=bed(u,v),hill=Math.max(0,1-Math.pow((v-.5)*2.1,2));sprig(h,r,x,B+.03+(.25+.75*r())*.52*hill,z,v>.8?[5,1,7,0][i%4]:u<.3?[0,6,2,4][i%4]:u<.65?[3,1,2,3,0][i%5]:[1,4,5,7,0][i%5]);}
    for(let i=0;i<150;i++){const [x,z]=bed((i%75)/75+r()*.008,1.02+r()*.13+(i>74?.09:0)),w=.032+r()*.03,e=.7+r()*.3,ph=r()*3.1,H=w*(.9+r()*.5),R=(q,a,y)=>[x+w*q*Math.cos(a)*Math.cos(ph)-w*q*e*Math.sin(a)*Math.sin(ph),B+y,z+w*q*Math.cos(a)*Math.sin(ph)+w*q*e*Math.sin(a)*Math.cos(ph)];
      for(let j=0;j<7;j++){const a=j/7*6.28319,b=(j+1)/7*6.28319;[[.8,0,1,.45],[1,.45,.62,.86]].forEach(([q0,y0,q1,y1])=>face(h,rock,[R(q0,b,y0*H),R(q0,a,y0*H),R(q1,a,y1*H),R(q1,b,y1*H)]));face(h,rock,[R(.62,b,.86*H),R(.62,a,.86*H),R(0,0,H)]);}}
    {const vine=[[4.55,.05,2.35],[4.75,.35,2.3],[4.72,.75,2.2],[4.45,.98,2.15],[4.2,.9,2.15]];for(let i=0;i<4;i++){beam(h,stem,vine[i].map((v,j)=>v+(j===1?B:0)),vine[i+1].map((v,j)=>v+(j===1?B:0)),.05);sprig(h,r,vine[i+1][0],vine[i+1][1]+B,vine[i+1][2],4);}}
  }

  // ---- south block, street level: grey sheets with four openings (photograph of January 2020)
  const cuts=[[4.32,5.76,3],[5.99,8.56,2.83],[12.11,14.33,2.73]];let a0=0;
  for(const [a,b,y] of cuts){S.pane(g,M.grey,a0,a,0,3.88,.02);S.pane(g,M.grey,a,b,y,3.88,.02);a0=b;S.bar(g,M.grey,a-.07,a,0,y,-.6,.02);S.bar(g,M.grey,b,b+.07,0,y,-.6,.02);face(g,M.soffit,[S.at(a,y,-.5),S.at(b,y,-.5),S.at(b,y,.02),S.at(a,y,.02)]);}
  S.pane(g,M.grey,a0,S.L,0,3.88,.02);for(const t of [1.17,2.5,3.83,9.09,10.54,11.98])S.bar(g,black,t-.012,t+.012,0,3.88,.02,.028,false,false);S.bar(g,black,0,S.L,0,.1,.02,.03,false);
  const X=t=>4.5+t,stairs=(x0,x1,z,dir,n,w=.3,h=.15)=>{for(let i=0;i<n;i++){const z0=z+dir*i*w,m=i%2?M.grey:M.pale;const q=[[x0,i*h,z0],[x1,i*h,z0],[x1,(i+1)*h,z0],[x0,(i+1)*h,z0]];face(g,M.pale,dir<0?q:q.reverse());const f=[[x0,(i+1)*h,z0],[x1,(i+1)*h,z0],[x1,(i+1)*h,z0+dir*w],[x0,(i+1)*h,z0+dir*w]];face(g,M.pale,dir<0?f:f.reverse());const e=[[x0,(i+1)*h+.002,z0],[x1,(i+1)*h+.002,z0],[x1,(i+1)*h+.002,z0+dir*.05],[x0,(i+1)*h+.002,z0+dir*.05]];face(g,black,dir<0?e:e.reverse());}};
  // station exit: three steps, a tiled passage with lamps, a map board without the operator's mark
  stairs(X(5.99),X(8.56),24.2,-1,3);room(X(5.99),X(8.56),.45,2.83,13.5,23.3,tile,paving,M.soffit,"s");for(const x of [X(5.99),X(8.56)])face(g,tile,(q=>x===X(5.99)?q:q.reverse())([[x,0,24.1],[x,0,23.3],[x,2.83,23.3],[x,2.83,24.1]]));face(g,M.soffit,[[X(5.99),2.83,23.3],[X(8.56),2.83,23.3],[X(8.56),2.83,24.1],[X(5.99),2.83,24.1]]);
  for(let i=0;i<4;i++)block(g,cool,X(7.0),X(7.55),2.77,2.82,14.5+i*2.4,15.7+i*2.4,"t");
  const sign=(w,t0,t1,y0,y1,d)=>board(w,t0,t1,y0,y1,d,1024,Math.round(1024*(y1-y0)/(t1-t0)),(c,W_,H_)=>{c.fillStyle="#17181c";c.fillRect(0,0,W_,H_);fit(c,"上環站",W_*.2,W_*.2+H_*1.75,H_*.5,H_*.6,"#f2f2ee",hei);fit(c,"Sheung Wan Station",W_*.2+H_*2,W_*.2+H_*2+Math.min(H_*3.4,W_*.76-H_*2),H_*.55,H_*.38,"#f2f2ee",arial);},.55);
  sign(S,6.02,8.5,2.87,3.23,.12);poster(g,wall([X(5.99),13.6],[X(8.56),13.6]),.35,2.2,1,2.2,.02,512,332,(c,w,h)=>{c.fillStyle="#e9e7dd";c.fillRect(0,0,w,h);c.strokeStyle="#8fa6a0";c.lineWidth=5;for(let i=0;i<9;i++){c.beginPath();c.moveTo(0,i*42+8);c.lineTo(w,i*36+30);c.stroke();c.beginPath();c.moveTo(i*64+10,0);c.lineTo(i*60+26,h);c.stroke();}c.fillStyle="#c9b98d";for(let i=0;i<20;i++)c.fillRect((i*97)%w,(i*61)%h,38,22);},{emissive:"#8d8b84",emissiveIntensity:.4});
  // the opening beside it: a dim lift lobby with a steel door; the passage at the east end, lit, with a service door
  room(X(4.32),X(5.76),.04,3,21,24.1,tile,paving,M.soffit,"s");{const w=wall([X(4.32),21.05],[X(5.76),21.05]);w.bar(g,brush,.15,1.3,.04,2.25,0,.05);w.bar(g,black,.715,.735,.04,2.25,.05,.055,false,false);}block(g,cool,X(4.8),X(5.3),2.95,2.99,22,23.2,"t");
  room(X(12.11),X(14.33),.04,2.73,12.5,24.1,lit("#6b6052",.1),paving,M.soffit,"s");for(let i=0;i<5;i++)block(g,lamp,X(12.4),X(12.55),2.66,2.71,13.4+i*2.1,14.9+i*2.1,"t");{const w=wall([X(13.3),23.4],[X(14.33),23.4]);w.bar(g,M.grey,0,w.L,.04,2.7,-.06,0);w.pane(g,M.louvre,.3,.75,.45,1,.012);w.bar(g,steel,.08,.12,1,1.3,0,.06);}

  // ---- south-west corner: a gold-framed glass front into the mall, then a shop window (April 2022 and April 2024)
  room(-18.8,-13.1,.04,3.35,-6,18.15,lit("#80694e",.12),lit("#826a50",.14,.3),lit("#b39a70",.30),"s");for(const x of [-17.6,-14.6])face(g,lamp,[[x,3.33,-5],[x+.22,3.33,-5],[x+.5,3.33,17],[x+.28,3.33,17]]);
  for(const [w,a,b] of [[wall([-13.15,-6],[-13.15,18]),1,23.5],[wall([-18.75,18],[-18.75,-6]),2,23]])for(let t=a;t<b-3;t+=4.7){w.pane(g,shopGlass,t,t+4.3,.1,2.65,0);w.bar(g,wood,t-.2,t+4.5,2.65,2.95,0,.12);}
  IS.pane(g,see,.15,5.55,.05,2.95);IS.bar(g,black,.0,.2,0,3.06,-.1,.13);IS.bar(g,black,5.5,5.65,0,3.06,-.1,.13);IS.bar(g,black,.05,5.65,2.95,3.06,-.1,.13);
  const thread=new T.MeshBasicMaterial({color:"#f0bf5e"}),bronze=clad.metal(lit("#6e5736",.10,.45),{sky:"#a08659",town:"#5a4629",ribs:{pitch:60,width:40,depth:12,run:"up",behind:.5},matte:.5,vary:.03,across:26,roofs:40,uv:true});
  IS.bar(g,thread,.20,.222,0,2.95,.13,.15);IS.bar(g,thread,5.478,5.50,0,2.95,.13,.15);IS.bar(g,thread,.20,5.50,3.0,3.024,.13,.15);IS.bar(g,bronze,0,5.7,3.06,3.5,-.05,.1);
  for(const d of [.13,.15,.17])text(IS,.6,5.1,3.12,3.42,d,1536,102,(c,w,h)=>{const ink=d>.16?"#1a1613":"#0f0d0b";c.letterSpacing="14px";fit(c,"INFINITUS PLAZA",4,w*.58,h*.55,h*.74,ink,THIN,500);c.letterSpacing="12px";fit(c,"無限極廣場",w*.66,w-4,h*.52,h*.68,ink,hei,500);c.letterSpacing="0px";});
  for(let i=0;i<5;i++)IS.bar(g,steel,.95+i*.95-.012,.95+i*.95+.012,.05,2.95,-.01,.012);for(const t of [1.75,2.0,3.65,3.9])for(const d of [.09,-.09])IS.bar(g,rubber,t-.02,t+.02,.7,2.1,d-.02,d+.02);
  IS.bar(g,M.grey,5.65,6.2,0,3.5,-.1,.12);IS.bar(g,M.grey,6.2,IS.L,0,.28,-.05,.08);IS.bar(g,M.grey,6.2,IS.L,3.2,3.5,-.05,.08);for(const t of [6.22,7.62,9.04])IS.bar(g,steel,t-.025,t+.025,.28,3.2,-.02,.05);
  // The shop in this window as photographed in April 2022: cards with little drawings over shelves of slippers on the left, the
  // lit shop behind the right half, a poster (our own picture) and the red tag with the name in two lines.
  {const x0=-12.6,x1=-9.82,r=hk.rng(88),goods=["#1d6f86","#c4242f","#e6b62f","#f0eee6","#e79ab0","#2c2f36","#5aa7a0","#d9572f"].map(c=>lit(c,.28,.7)),shelf=lit("#f1ece0",.45),warm=lit("#e8c990",.5);
    room(x0,x1,.28,3.2,14.2,18.12,warm,floor,ceilHall,"s");IS.pane(g,see,6.25,9.05,.28,3.2);
    const Z=wall([x0,17.6],[x0+1.65,17.6]);Z.pane(g,shelf,0,1.65,.28,3.2);poster(g,Z,.03,1.62,2.05,3.12,.05,768,512,(c,w,h)=>{c.fillStyle="#cfdcd2";c.fillRect(0,0,w,h);for(let i=0;i<8;i++)for(let j=0;j<4;j++){const X=i*w/8,Y=j*h/4;c.fillStyle="#e4ece4";c.fillRect(X+4,Y+4,w/8-8,h/4-8);c.fillStyle="#35403c";const k=(i*3+j*5)%5;c.beginPath();if(k===0)c.ellipse(X+48,Y+66,24,10,.4,0,7);else if(k===1)c.rect(X+34,Y+44,28,34);else if(k===2){c.moveTo(X+48,Y+36);c.lineTo(X+72,Y+84);c.lineTo(X+24,Y+84);}else if(k===3)c.arc(X+48,Y+62,20,0,7);else c.rect(X+22,Y+58,52,10);c.fill();}},{emissive:"#ffffff",emissiveIntensity:.35});
    for(let j=0;j<6;j++){const y=.36+j*.28;Z.bar(g,shelf,0,1.65,y-.03,y,0,.3);for(let i=0;i<13;i++){const t=.03+i*.124,m=goods[i<4?(j%2?0:6):i<8?(j%2?1:2):(j%3===0?3:j%3===1?4:1)],m2=goods[i<4?5:i<8?2:3];Z.bar(g,m,t,t+.05,y,y+.14+r()*.06,.05,.12+r()*.1);Z.bar(g,m2,t+.055,t+.105,y,y+.13+r()*.06,.05,.1+r()*.1);}}
    const K_=wall([x0,14.25],[x1,14.25]);for(let j=0;j<6;j++){const y=.45+j*.42;K_.bar(g,shelf,0,2.78,y-.03,y,0,.35);for(let i=0;i<20;i++){const t=.04+i*.137;K_.bar(g,goods[Math.floor(r()*8)],t,t+.1,y,y+.16+r()*.16,.05,.25);}}
    for(const [a,b,z] of [[-10.9,-10.0,16.2],[-12,-11.2,15.4]]){block(g,shelf,a,b,.28,1.05,z-.4,z+.4);for(let i=0;i<9;i++)block(g,goods[i%8],a+.05+i*.09,a+.12+i*.09,1.05,1.15+r()*.2,z-.3,z+.3);}
    for(let i=0;i<5;i++)cyl(g,lamp,-10.9+i*.24,17.4-i%2*.7,.05,3.12,3.18,8);
    poster(g,wall([-10.75,17.95],[-10.05,17.95]),0,.7,1.35,2.45,0,256,400,(c,w,h)=>{c.fillStyle="#dfe9f0";c.fillRect(0,0,w,h);c.fillStyle="#e7b9c0";c.beginPath();c.ellipse(w*.38,h*.46,w*.2,h*.3,.2,0,7);c.fill();c.fillStyle="#9fc3cf";c.beginPath();c.ellipse(w*.62,h*.6,w*.22,h*.3,-.2,0,7);c.fill();c.fillStyle="#f3d7a8";c.beginPath();c.arc(w*.46,h*.24,w*.14,0,7);c.fill();},{emissive:"#ffffff",emissiveIntensity:.4});
    board(IS,8.0,8.5,2.55,3.12,.1,256,292,(c,w,h)=>{c.fillStyle="#c4232c";c.fillRect(0,0,w,h);say(c,"MINI",w/2,h*.36,96,"#fff",arial,700);say(c,"SO",w*.36,h*.68,96,"#fff",arial,700);});}
  const shelfD=lit("#8d8576",.12);
  // Rumsey Street arcade (04.jpg, April 2024): tall dark glass with upright lights behind, the bay at the corner shut by a roller
  // shutter (02.jpg). What the bays further north hold has no photograph, so they are plain and differ from each other; no names.
  {const wallD=lit("#57483a",.16),floorD=lit("#4a4038",.12),shut=clad.metal(std("#54433f",.6,.25),{sky:"#8a7a74",town:"#4a3f3c",ribs:{pitch:95,width:70,depth:16,run:"across",behind:.45},matte:.6,vary:.02,across:26,roofs:40,uv:true});
    const bay=(a,b,dep)=>{const P=(t,y,d)=>IN.at(t,y,-d);face(g,wallD,[P(a,0,dep),P(b,0,dep),P(b,3.4,dep),P(a,3.4,dep)]);face(g,wallD,[P(a,0,0),P(a,0,dep),P(a,3.4,dep),P(a,3.4,0)]);face(g,wallD,[P(b,0,dep),P(b,0,0),P(b,3.4,0),P(b,3.4,dep)]);face(g,floorD,[P(a,.05,0),P(b,.05,0),P(b,.05,dep),P(a,.05,dep)]);face(g,M.soffit,[P(a,3.4,dep),P(b,3.4,dep),P(b,3.4,0),P(a,3.4,0)]);};
    const tube=(t,d,y0=.3,y1=3.1)=>IN.bar(g,lamp,t,t+.05,y0,y1,-d,-d+.05,true,false),kinds=["panel","blind","door","glass","glass2","shutter"];
    for(let t=.3,i=0;t+4.2<IN.L;t+=5.05,i++){const a=t,b=t+4.2,K_=kinds[i];
      IN.bar(g,M.grey,b,Math.min(IN.L,t+5.05),0,3.5,-.25,.12);IN.bar(g,black,a,b,3.25,3.5,-.25,.06);
      if(K_==="shutter"){IN.pane(g,shut,a,b-.55,0,3.25,-.08);IN.bar(g,black,b-.55,b-.45,0,3.25,-.1,.04);IN.pane(g,black,b-.45,b,0,3.25,-.05);IN.bar(g,lamp,b-.09,b-.04,0,3.25,-.02,.05);continue;}
      if(K_==="panel"){for(let j=0;j<3;j++)IN.bar(g,M.grey,a+j*1.4+.01,a+(j+1)*1.4-.01,0,3.25,-.1,0);IN.pane(g,black,a,b,0,3.25,-.08);IN.bar(g,brush,a+2.2,a+2.24,.9,1.2,0,.06);continue;}
      bay(a,b,K_==="glass2"?1.5:2.6);IN.pane(g,tinted,a,b,.08,3.25,-.03);IN.bar(g,black,a,b,0,.08,-.1,.05);
      for(const s of K_==="door"?[0,1.15,2.1,3.05,4.2]:[0,1.4,2.8,4.2])IN.bar(g,black,a+Math.min(s,4.17)-.0,a+Math.min(s,4.17)+.03,.08,3.25,-.06,.03);
      if(K_==="glass2"){for(const s of [.5,1.0,1.9,3.3,3.7])tube(a+s,1.42);IN.bar(g,wood,a+2.2,a+3.1,.05,1.05,-1.3,-.9);}
      if(K_==="glass"){for(const s of [.8,2.9])tube(a+s,2.5);IN.bar(g,lamp,a+.3,b-.3,3.3,3.34,-1.4,-1.3);for(const s of [.6,1.9,3.1]){IN.bar(g,black,a+s,a+s+.6,.05,.5,-1.7,-1.1);IN.bar(g,wood,a+s,a+s+.6,.5,.95,-1.7,-1.6);}}
      if(K_==="door"){for(const s of [2.02,2.18])IN.bar(g,steel,a+s-.015,a+s+.015,.8,2,.04,.08);tube(a+3.6,2.5);IN.bar(g,steel,a+1.15,a+3.05,2.5,2.55,-.06,.03);}
      if(K_==="blind")for(let j=0;j<22;j++)IN.bar(g,shelfD,a+.05,b-.05,.9+j*.105,.9+j*.105+.05,-.2,-.16,false,false);
    }}
  IN.bar(g,M.grey,0,.3,0,3.5,-.03,.12);
  // ---- first floor behind the long window: noodle restaurant, white chairs along the glass, lamps on tracks
  {const y=4.62,top=7.02,w0=W.at(near(ROOM),0),fl=[[-19.3,20.2],[-9.8,20.2],[-9.8,14],[-14,14],[-14,w0[2]],[w0[0]+.1,w0[2]]];
    flat(g,floor,fl,y);flat(g,lit("#4b4038",.10),fl,top,false);const warm=lit("#6a5a47",.12);
    for(const [p,q] of [[[-14,14],[-9.8,14]],[[-14,w0[2]],[-14,14]],[[w0[0],w0[2]],[-14,w0[2]]],[[-9.8,14],[-9.8,20.2]]])wall(p,q).pane(g,warm,0,Math.hypot(q[0]-p[0],q[1]-p[1]),y,top);
    for(const [w,a,b] of [[SW,.05,SW.L-.05],[W,near(ROOM),W.L-.05]]){w.pane(g,tealGlass,a,b,4.65,7,-.02);const n=Math.round((b-a)/1.95);for(let i=0;i<=n;i++){const t=a+i*(b-a)/n;w.bar(g,fin,t-.01,t+.01,4.65,7,-.14,.0,true,false);}w.bar(g,M.canopy,a,b,4.6,4.68,-.1,.16);
      for(const y0 of [6.96])w.bar(g,M.canopy,a-.1,b+.05,y0,7.14,-.35,.17);w.bar(g,M.canopy,w===SW?b-.02:a-.04,w===SW?b+.1:a+.02,4.6,7,-.4,w===SW?.17:-.03);const m=Math.round((b-a)/.72);for(let i=0;i<m;i++){const t=a+(i+.5)*(b-a)/m;w.bar(g,seat,t-.21,t+.21,y+.44,y+.49,-1.15,-.74);{const o=[[-.19,.48],[.19,.48],[.215,.72],[.20,.86],[.13,.94],[0,.965],[-.13,.94],[-.20,.86],[-.215,.72]].map(([a,b])=>w.at(t+a,y+b,-.73));face(g,seat,o);face(g,seat,[...o].reverse());}for(const s of [-.18,.18])for(const d of [-1.1,-.76])w.bar(g,steel,t+s-.012,t+s+.012,y,y+.44,d-.012,d+.012,true,false);}
      w.bar(g,wood,a+.3,b-.3,y+.72,y+.77,-1.85,-1.35);for(let i=0;i<m;i++){const t=a+.3+(i*.618%1)*(b-a-.6),d=-1.4-(i*.382%1)*2.6;w.bar(g,bulb,t-.028,t+.028,top-.43,top-.374,d-.056,d);w.bar(g,black,t-.004,t+.004,top-.376,top,d-.026,d-.018,true,false);}for(let i=0;i<m;i+=2){const t=a+(i+.5)*(b-a)/m;w.bar(g,lamp,t-.05,t+.05,top-.3,top-.18,-2.2,-2.1);w.bar(g,black,t-.012,t+.012,top-.18,top,-2.16,-2.14,true,false);}
      w.bar(g,lamp,a+1,b-1,top-.05,top-.02,-3.4,-3.33);}
    for(const x of [-17,-15.2,-12.6,-11])for(const z of [16.4,18.1]){if(x<-14&&z<14.5)continue;block(g,wood,x-.35,x+.35,y+.7,y+.75,z-.35,z+.35);cyl(g,black,x,z,.04,y,y+.7,6);for(const s of [-1,1])block(g,seat,x+s*.6-.2,x+s*.6+.2,y+.42,y+.48,z-.2,z+.2);}
    text(SW,2.1,3.3,6.0,6.62,-.0,512,264,(c,w,h)=>{say(c,"米線陣",w/2,h*.4,150,"#ffffff",hei,900);say(c,"mixian sense",w/2,h*.85,54,"#ffffff",arial,700);},.9);}
  // the ribbon beyond the restaurant: a dark room up the street, Wing On mirrored in the middle; four blinds are let down a little
  {const [a,b,y0,y1]=WIN,ribbon=std("#20282a",.1,.1);rooms(ribbon,"shop",{cell:[4.2,2.6],lit:.4,shelves:.2,depth:6,fill:.4,mirror:.03,wall:[.13,.12,.11],floor:[.12,.11,.10]});clad.glass(ribbon,{sky:"#8d9896",up:"#6f7a77",town:"#4b4943",mirror:.12,pane:[1.95,3.2],joint:0,tilt:.12,bow:.12,across:26,roofs:40,uv:true});
    over(ribbon,"wing",`vec3 gn=normalize((hkLocal*vec4(inverseTransformDirection(normal,viewMatrix),0.)).xyz),ge=cAtlas?cEye:cameraPosition,gv=normalize((hkLocal*vec4(normalize(hkWorld-ge),0.)).xyz);gn.y+=.004*sin(hkPos.z*1.7);vec3 r=reflect(gv,normalize(gn));${WING}outgoingLight=mix(outgoingLight,vec3(.016,.018,.020)*cDay,.8*(1.-wing)*step(gn.x,-.5));outgoingLight=mix(outgoingLight,wingC,wing*.72);`);
    W.pane(g,ribbon,near(b),near(a),y0,y1,-.06);for(let i=1;i<9;i++){const t=a+i*(b-a)/9;W.bar(g,black,near(t)-.012,near(t)+.012,y0,y1,-.1,-.05,true,false);}
    for(const [t0,t1,h] of [[23.83,25.4,.76],[17.7,18.8,.7],[15.1,16,.5],[11.4,12.25,.52]]){W.bar(g,std("#83766a",.8),near(t1),near(t0),y1-h,y1,-.055,.02);W.bar(g,chair,near(t1),near(t0),y1-h-.04,y1-h,-.055,.03);}}

  // ---- Connaught Road, street level (photograph of July 2019), east to west
  const n=(m,x0,x1,y0,y1,d=.05)=>N.pane(g,m,at(x0),at(x1),y0,y1,d),jamb=(x,y0,y1,d0,d1,m)=>N.bar(g,m,at(x)-.02,at(x)+.02,y0,y1,d0,d1);
  N.bar(g,M.grey,.3,1.05,0,2.1,-.05,.06);N.bar(g,black,.3,.33,0,2.1,.06,.065,false,false);n(M.pale,19.45,15.6,2.1,3.3);n(M.pale,18.4,15.6,0,2.1);
  room(12,15.6,.04,2.8,-22.07,-15,M.pale,pit,M.soffit,"n");{const x0=12,x1=15.6;const w=wall([x1,-15.02],[x0,-15.02]);w.bar(g,brush,.5,1.6,.04,2.2,0,.06);w.bar(g,brush,1.65,2.75,.04,2.2,0,.06);block(g,cool,x0+.4,x1-.4,2.72,2.77,-19.4,-19.2);}
  n(M.pale,12,9.2,0,2.8);n(M.grey,11.9,9.4,.0,.9,.09);board(N,at(11.6),at(9.9),2.05,2.42,.09,512,112,(c,w,h)=>{c.fillStyle="#a32a2c";c.fillRect(0,0,w,h);},.15);
  // a room behind the north shop fronts; `s` is its street side
  const shopRoom=(x0,x1,y0,y1,z1,m,fl,ce)=>room(x0,x1,y0,y1,-21.9,z1,m,fl,ce,"n");
  shopRoom(3.4,9.2,.42,2.8,-17,green,floor,ceil);shopRoom(-6.5,3.2,.42,2.8,-16.5,lit("#c9bfae",.4),floor,ceil);spots(-6,8.8,-21,-17.4,2.79,12,3);
  n(M.grey,9.2,-6.5,0,.42,.08);N.bar(g,M.grey,at(9.2),at(3.3),0,.3,.05,.9);N.bar(g,M.grey,at(9.2),at(3.3),0,.15,.9,1.2);jamb(3.3,0,2.8,-.3,.12,M.pale);jamb(9.2,0,2.8,-.3,.12,M.pale);
  n(see,9.2,3.3,.42,2.8,0);n(see,3.3,-6.5,.42,2.8,.04);for(let i=0;i<=6;i++)N.bar(g,fin,at(3.2-i*1.6)-.01,at(3.2-i*1.6)+.01,.42,2.8,-.1,.05,true,false);for(let i=1;i<4;i++)N.bar(g,fin,at(9.2-i*1.47)-.01,at(9.2-i*1.47)+.01,.42,2.8,-.1,.02,true,false);for(const t of [6.1,6.4])N.bar(g,steel,at(t)-.02,at(t)+.02,.8,2.0,.05,.09);
  // garments on gold rails, as photographed in 2019
  {const r=hk.rng(31),cloth=["#d8d5c6","#c6d3cb","#8fb3a4","#e6e2d8","#b7c4b5","#a88f7a"].map(c=>lit(c,.3,.9));for(let j=0;j<4;j++){const x0=2.7-j*2.4;N.bar(g,gold,at(x0),at(x0-2.1),2.02,2.05,-1.0,-.97);for(const x of [x0,x0-2.1])N.bar(g,gold,at(x)-.015,at(x)+.015,.42,2.05,-1.0,-.97);
    for(let i=0;i<17;i++){const x=x0-.12-i*.115,h=.75+r()*.5,m=cloth[Math.floor(r()*6)],w=.16+r()*.05;face(g,m,[[x,1.95,-20.92],[x-.02,2.0-h,-20.92+w],[x-.02,2.0-h,-20.92-w],[x,1.95,-20.95]]);face(g,m,[[x,1.95,-20.92],[x-.02,2.0-h,-20.92+w],[x-.02,2.0-h,-20.92-w],[x,1.95,-20.95]].reverse());N.bar(g,m,at(x)-.035,at(x)+.035,2-h,1.94,-1.02,-.86);}}
    for(const x of [7.6,5])block(g,wood,x-.7,x+.7,.42,1.3,-19.6,-18.9);}
  // exit on Connaught Road: four granite steps between pale jambs, dark band with the station's name
  N.bar(g,M.pale,at(-6.5),at(-6.94),0,3.07,-.4,.16);N.bar(g,M.pale,at(-10.56),at(-11),0,3.07,-.4,.16);
  {const x0=-10.6,x1=-6.9,y=.6;for(let i=0;i<4;i++){const z=-21.95+i*.32,h=.15;face(g,M.pale,[[x1,i*h,z],[x0,i*h,z],[x0,(i+1)*h,z],[x1,(i+1)*h,z]]);face(g,M.pale,[[x1,(i+1)*h,z],[x0,(i+1)*h,z],[x0,(i+1)*h,z+.32],[x1,(i+1)*h,z+.32]]);face(g,black,[[x1,(i+1)*h+.002,z],[x0,(i+1)*h+.002,z],[x0,(i+1)*h+.002,z+.05],[x1,(i+1)*h+.002,z+.05]]);}
    const z0=-20.67,z1=-11;room(x0,x1,y,2.8,z0,z1,tile,floor,M.soffit,"n");room(x0,x1,0,2.8,-21.95,z0,tile,tile,M.soffit,"nsb");for(let i=0;i<4;i++)block(g,cool,-9.1,-8.4,2.74,2.79,-19.5+i*2.2,-18.4+i*2.2,"t");for(const x of [x0+.12,x1-.12]){beam(g,steel,[x,.95,-21.9],[x,1.55,-20.6],.045);beam(g,steel,[x,1.55,-20.6],[x,1.55,-19.6],.045);for(const [yy,z,b] of [[.95,-21.9,0],[1.55,-20.6,.6],[1.55,-19.6,.6]])beam(g,steel,[x,b,z],[x,yy,z],.04);}
    const w=wall([x1,z1-.02],[x0,z1-.02]);for(const t of [.5,1.6])board(w,t,t+.8,1.2,2.3,.1,128,176,(c,W_,H_)=>{const v=c.createLinearGradient(0,0,0,H_);v.addColorStop(0,"#dcd2ba");v.addColorStop(1,"#8fa9a4");c.fillStyle=v;c.fillRect(0,0,W_,H_);});}
  sign(N,at(-6.95),at(-10.55),2.45,2.82,.1);
  n(M.pale,-11,-16.4,0,2.8);n(std("#2b2a2b",.6,.2),-11.05,-12,0,2.12,.11);N.bar(g,M.canopy,at(-11.0),at(-12.05),2.10,2.17,.05,.17);N.bar(g,steel,at(-11.2),at(-11.8),1.02,1.06,.13,.19);jamb(-11.03,0,2.12,.05,.17,M.canopy);jamb(-12.02,0,2.12,.05,.17,M.canopy);N.bar(g,M.pale,at(-12.2),at(-14.9),.12,.86,.05,.2);for(const x of [-13.1,-14])N.bar(g,black,at(x)-.008,at(x)+.008,.12,.86,.2,.206,false,false);
  for(const x of [-12.05,-13.1,-14.15,-15.05,-16])N.bar(g,black,at(x)-.01,at(x)+.01,0,2.8,.05,.056,false,false);

  // the exit's plate on the wall by the public stair, words and number as on 14.jpg (September 2022); the operator's mark is left out
  board(N,at(-15.15),at(-15.75),1.42,2.2,.1,360,468,(c,w,h)=>{c.fillStyle="#1d2430";c.fillRect(0,0,w,h);say(c,"上環站",w/2,h*.08,46,"#eef0ee",hei);say(c,"Sheung Wan Station",w/2,h*.165,27,"#eef0ee",arial);c.fillStyle="#e9eae4";c.fillRect(w*.05,h*.22,w*.9,h*.66);c.fillStyle="#2b6a80";c.fillRect(w*.23,h*.33,w*.54,h*.42);say(c,"E",w*.43,h*.545,150,"#fff",arial);say(c,"4",w*.62,h*.6,84,"#fff",arial);},.35);

  // ---- footbridge landing: opening in the wall's west end, floor at the bridge's deck, glass doors into the first floor;
  //      under it the public stair from the pavement
  {const X0=-23.9,X1=-18.9,Zf=-22.07,Zb=-18,y=6.1,wl=M.pale;flat(g,M.soffit,[[X1,-19.75],[X1,Zb],[-16.9,Zb],[-16.9,-19.75]],5.75,false);
    flat(g,paving,[[X0,Zf],[X0,Zb],[-21.6,Zb],[-21.6,-19.75],[X1,-19.75],[X1,Zf]],y);flat(g,M.soffit,[[X0,Zf],[X0,Zb],[-21.6,Zb],[-21.6,-19.75],[-16.9,-19.75],[-16.9,Zf]],5.75,false);flat(g,ceil,[[X0,Zf],[X0,Zb],[X1,Zb],[X1,Zf]],8.8,false);
    N.bar(g,wl,at(X1),at(X0),5.6,y,-.02,.16);face(g,wl,[[X0,0,Zb],[X0,0,Zf],[X0,8.8,Zf],[X0,8.8,Zb]]);face(g,wl,[[X1,5.75,Zf],[X1,5.75,Zb],[X1,8.8,Zb],[X1,8.8,Zf]]);face(g,wl,[[-16.9,0,Zf],[-16.9,0,Zb],[-16.9,5.75,Zb],[-16.9,5.75,Zf]]);
    const B=wall([-16.9,Zb],[X0,Zb]);B.pane(g,wl,0,B.L,0,5.75);B.pane(g,wl,0,4.7,5.75,8.8);B.pane(g,wl,4.7,B.L,8.45,8.8);
    // doors: 2.1 m of glass, then the mall's first floor with a sign-less shop
    B.pane(g,see,4.72,B.L-.02,y+.05,8.45,-.04);for(const t of [4.7,5.86,B.L-.03])B.bar(g,brush,t-.03,t+.04,y,8.45,-.05,.06);B.bar(g,brush,4.7,B.L,8.38,8.46,-.05,.06);for(const t of [5.72,6.0])B.bar(g,steel,t-.02,t+.02,y+.7,y+2,.07,.11);
    room(-23.8,-17,y,8.8,-6,Zb+.1,lit("#cdbb9d",.36),floor,ceil,"n");face(g,wood,[[-17.05,y,-6.1],[-23.7,y,-6.1],[-23.7,8.8,-6.1],[-17.05,8.8,-6.1]]);{const w=wall([-17.05,-17],[-17.05,-7]);w.pane(g,shopGlass,.5,4.8,y+.1,8.5,-.02);w.pane(g,shopGlass,5.3,9.6,y+.1,8.5,-.02);}for(const x of [-22.6,-20])face(g,lamp,[[x,8.78,-17],[x+.2,8.78,-17],[x+.2,8.78,-7],[x,8.78,-7]]);block(g,lamp,-22,-19.4,8.73,8.78,-20.1,-19.95,"t");
    // stair: up eastwards, a landing, back westwards
    const run=(x0,dx,n_,y0,h,za,zb)=>{for(let i=0;i<n_;i++){const x=x0+dx*i,Y=y0+h*i,q=[[x,Y,za],[x,Y,zb],[x,Y+h,zb],[x,Y+h,za]],s=dx>0;face(g,M.pale,s?q:q.reverse());const f=[[x,Y+h,zb],[x+dx,Y+h,zb],[x+dx,Y+h,za],[x,Y+h,za]];face(g,paving,s?f:f.reverse());}
      // the flight's sloping underside and its two cheeks: from below no step floats
      const x1=x0+dx*n_,y1=y0+h*n_,s=dx>0,u=[[x0,y0-.10,za],[x1,y1-.10,za],[x1,y1-.10,zb],[x0,y0-.10,zb]];face(g,M.soffit,s?u:u.reverse());
      for(const z of [za,zb]){const k_=z===Math.min(za,zb),q=[[x0,y0-.10,z],[x1,y1-.10,z],[x1,y1+.12,z],[x0,y0+.12+h,z]];face(g,M.pale,k_===s?[...q].reverse():q);}};
    run(-23.3,.29,20,0,.16,-21.85,-20.05);flat(g,paving,[[-17.5,-21.85],[-17.5,Zb],[-16.9,Zb],[-16.9,-21.85]],3.2);run(-17.5,-.28,15,3.2,2.9/15,-19.75,Zb);
    for(const z of [-21.8,-20.1]){beam(g,steel,[-23.3,1.0,z],[-17.5,4.2,z],.05);for(let i=0;i<=5;i++){const x=-23.3+i*1.16,b=.16+i*.64;beam(g,steel,[x,b,z],[x,1+i*.64,z],.04);}}
    beam(g,steel,[-21.6,7.1,-19.75],[X1,7.1,-19.75],.05);for(let i=0;i<=6;i++)beam(g,steel,[-21.6+i*.45,y,-19.75],[-21.6+i*.45,7.1,-19.75],.03);
    N.bar(g,M.pale,at(-16.4),at(-17),0,5.6,-.2,.12);for(const x of [-22,-19])block(g,cool,x-.5,x+.5,5.69,5.74,-21,-20.8,"t");}

  // ---- roof: plant boxes along the long side, chillers, cleaning gondola, parapet rail; numbers are an estimate from satellite pictures
  {const y=K.crest-2.6,u=[-.369,.929],v=[.929,.369],P=(a,b)=>[1.5+u[0]*a+v[0]*b,.5+u[1]*a+v[1]*b],bx=(a0,a1,b0,b1,y0,y1,m,grille)=>{const q=[P(a0,b0),P(a0,b1),P(a1,b1),P(a1,b0)];for(let i=0;i<4;i++){const w=wall(q[(i+1)%4],q[i]);w.pane(roof,m,0,w.L,y0,y1);if(grille)w.pane(roof,M.louvre,.15,w.L-.15,y0+.2,y1-.3,.05);}face(roof,m,q.map(p=>[p[0],y1,p[1]]).reverse());};
    bx(-3,9,-2.5,2,y,y+2.5,M.plant);bx(-13,-5,-2.6,2.2,y,y+2.1,M.plant,true);for(let i=0;i<6;i++){bx(-12+i*3.6,-9.4+i*3.6,-5.1,-3.6,y+.25,y+1.75,M.plant,true);cyl(roof,black,...P(-10.7+i*3.6,-4.35),.5,y+1.75,y+1.82,12);}
    for(let i=0;i<4;i++)bx(-6+i*3.4,-3.8+i*3.4,2.9,4.2,y+.2,y+1.6,M.plant,true);
    const m=P(12,0);bx(10.8,13,-1,1,y,y+1.7,M.slim);beam(roof,M.slim,[m[0],y+1.7,m[1]],[m[0],y+3.6,m[1]],.3);beam(roof,M.slim,[m[0],y+3.5,m[1]],[P(17,-2)[0],y+3.9,P(17,-2)[1]],.22);
    for(let i=0;i<inner.length;i++){const p=inner[i],q=inner[(i+1)%6];beam(roof,steel,[p[0],K.crest+.45,p[1]],[q[0],K.crest+.45,q[1]],.05);const L=Math.hypot(q[0]-p[0],q[1]-p[1]),n_=Math.round(L/2);for(let j=0;j<n_;j++)beam(roof,steel,[p[0]+(q[0]-p[0])*j/n_,K.crest,p[1]+(q[1]-p[1])*j/n_],[p[0]+(q[0]-p[0])*j/n_,K.crest+.45,p[1]+(q[1]-p[1])*j/n_],.04);}
    for(const w of core){const p=w.at(0,0,-.3),q=w.at(w.L,0,-.3),z=wall([q[0],q[2]],[p[0],p[2]]);z.pane(roof,M.plant,0,z.L,K.core-.9,K.core);w.bar(roof,M.slim,0,w.L,K.core,K.core+.06,-.3,.06);}
    block(roof,M.plant,12.5,17.5,K.core-.9,K.core+1.4,-3,5);block(roof,M.plant,13,16,K.core-.9,K.core+.6,7,11);
    // podium roof: chillers and pipes between the tower and the parapet
    for(let i=0;i<5;i++){const x=-26+i*1.9,z=-14+i*4.4;block(podium,M.plant,x,x+1.8,K.pod-.75,K.pod+.6,z,z+2.6);}}
  // ---- the viewer has no district round it: the streets the photographs show, dissolving 12 to 18 m out. Tram tracks and road
  //      centres are the map's (OpenStreetMap); lane marks, the box junction and kerbs were read off 04, 07, 42 and 43.jpg.
  if(k.studio){
    const e=k.group("ground"),y=-.02,X1=19.4,granite=clad.tile(std("#8d867c",.92),{color:"#8d867c",grout:"#57514a",size:[1000,600],joint:9,vary:.06,gloss:0,uv:true}),
      kerb=[[33,28],[-19.6,28],[-23.4,21.4],[-35,-17],[-35.4,-23],[-32,-27.3],[33,-27.3]];
    const r=window.HK_PROPS.roadside({hk,group:e,seed:"infinitus-plaza"}),slab=r.bricks(PAVE),sand=r.bricks({patch:0,size:[.6,.3],mix:[[.315,.292,.262,.5],[.285,.264,.236,.35],[.245,.228,.204,.15]],joint:{color:[.12,.11,.10],width:.006}}); // Connaught Road is paved paler (42.jpg)
    flat(e,slab,[[X1,28],[-19.6,28],[-23.4,21.4],[-35,-17],[-35.4,-23],[-32,-27.3],[-24.1,-27.3],[-24.1,-21.9],[X1,-21.9]],y);flat(e,sand,[[X1,-21.9],[-24.1,-21.9],[-24.1,-27.3],[X1,-27.3]],y);r.fade([[X1,28],[X1,-22.8]],{surface:slab,width:6,out:4.6,ends:0,side:1,y:y+.001});
    const road={surface:"concrete",from:[.215,.200,.184],to:[.265,.248,.230],patch:.03,slab:[7,3.5]};
    r.fade([[2,28],[42,28]],{surface:slab,width:3.6,out:.6,ends:13,side:-1,y:y+.003});r.fade([[2,-27.3],[42,-27.3]],{surface:sand,width:5.5,out:.6,ends:13,side:1,y:y+.003});
    const rumsey=r.fade([[-13,38],[-19.6,28],[-23.4,21.4],[-35,-17],[-35.4,-23],[-30,-34]],{...road,width:9.5,out:3.5,ends:2,side:-1,y:-.128});
    r.fade([[-66,42.6],[-45,35.4],[-33,31.2],[-26,28.7],[-19.6,28],[27,28],[56,28]],{...road,width:18,out:5,ends:20,side:1,y:-.12});
    r.fade([[56,-27.6],[27,-27.3],[-30,-27.3],[-46,-22.8],[-66,-17.8]],{...road,width:14,out:5,ends:20,side:1,y:-.12});
    for(let i=0;i<kerb.length-1;i++){const w=wall(kerb[i+1],kerb[i]);w.bar(e,granite,-.02,w.L+.02,-.16,y+.006,-.14,.08);}
    // a strip along a line of [x,z], `off` metres to its south, thinning out over its last metres
    const strip_=(P,off,width,h,m,ends=14)=>{const q=[];P.slice(1).forEach((b,i)=>{const a=P[i],n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/2);for(let j=i?1:0;j<=n;j++)q.push([a[0]+(b[0]-a[0])*j/n,a[1]+(b[1]-a[1])*j/n]);});
      let s=0;const d=q.map((p,i)=>s+=i?Math.hypot(p[0]-q[i-1][0],p[1]-q[i-1][1]):0),pos=[],col=[],ix=[];q.forEach((p,i)=>{const a=q[Math.max(0,i-1)],b=q[Math.min(q.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nx=-(b[1]-a[1])/l,nz=(b[0]-a[0])/l,f=Math.min(1,d[i]/ends,(s-d[i])/ends);
        for(const o of [off-width/2,off+width/2]){pos.push(p[0]+nx*o,h,p[1]+nz*o);col.push(1,1,1,f*f*(3-2*f));}if(i)ix.push(2*i-2,2*i-1,2*i+1,2*i-2,2*i+1,2*i);});
      const G=new T.BufferGeometry();G.setAttribute("position",new T.Float32BufferAttribute(pos,3));G.setAttribute("color",new T.Float32BufferAttribute(col,4));G.setAttribute("normal",new T.Float32BufferAttribute(pos.map((_,i)=>i%3===1?1:0),3));G.setIndex(ix);
      const o=new T.Mesh(G,m);o.receiveShadow=true;o.name="infinitus_rails";e.add(o);return o;};
    const flush=(color,rough,metal,order)=>Object.assign(std(color,rough,metal),{transparent:true,vertexColors:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-order,polygonOffsetUnits:-order}),groove=flush("#3b3734",.8,.1,2),head=flush("#8f8a85",.35,.6,3),
      tracks=[[[-58,45],[-46,41.3],[-41.5,40.2],[-33.5,38.2],[-29,37.3],[-24.7,36.6],[-14.7,35.6],[50,35.75]],[[-58,47.9],[-42.5,43.2],[-32.9,40.7],[-28.8,39.7],[-23.9,38.9],[-19.9,38.5],[-14.7,38.4],[50,38.55]]];
    for(const P of tracks)for(const s of [-1,1]){strip_(P,s*.545,.16,-.108,groove).renderOrder=1;strip_(P,s*.57,.06,-.102,head).renderOrder=2;}
    const paint={y:-.118,wear:.7},mark=(points,more={})=>r.line(points,{...paint,...more});
    mark([[-10,32.3],[34,32.3]],{width:.12,dash:1.1,gap:1.5});mark([[-9,37],[34,37.1]],{width:.13,dash:4,gap:2.6});
    // the box junction at Rumsey Street
    {const Q=[[-28.6,31],[-17.4,31.2],[-12.8,42.4],[-25,42.4]],at_=(u,v)=>[0,1].map(i=>(Q[0][i]*(1-u)+Q[1][i]*u)*(1-v)+(Q[3][i]*(1-u)+Q[2][i]*u)*v),yellow=(a,b,w)=>mark([at_(...a),at_(...b)],{color:"yellow",width:w});
      for(const [a,b] of [[[0,0],[1,0]],[[1,0],[1,1]],[[1,1],[0,1]],[[0,1],[0,0]]])yellow(a,b,.24);for(const s of [1/3,2/3]){yellow([s,0],[0,s],.15);yellow([1-s,0],[1,s],.15);yellow([1,1-s],[1-s,1],.15);yellow([0,1-s],[s,1],.15);}yellow([1,0],[0,1],.15);yellow([0,0],[1,1],.15);}
    // yellow bars where Rumsey Street is crossed
    for(let i=0;i<6;i++){const a=-32.2+i*1.42;mark([[a,24.2],[a+1.25,27.4]],{y:-.125,color:"yellow",width:.42});}
    // Connaught Road: lane line, double yellow lines, and the two hatched crossings over the pavement at the loading bays (July 2019)
    mark([[34,-30.7],[-28,-30.7]],{dash:2,gap:4,width:.11});for(const o of [.28,.5])mark([[30,-27.3-o],[-29,-27.3-o]],{color:"yellow",width:.08});
    for(const [a,b,c_,d] of [[9.6,17.8,12.8,18.8]])for(let i=0;i<=17;i++){const t=i/17;mark([[a+(b-a)*t,-27.0],[Math.min(18.9,c_+(d-c_)*t+.6),-22.6]],{y:y-.012,color:"yellow",width:.16,wear:1});}
    // covers and gullies seen in 07.jpg and 42.jpg
    for(const [x,z] of [[-11.5,34.4],[-8.6,33.3],[4.5,30.3]])r.cover(x,z,{y:-.115,size:.5});for(const [x,z] of [[-4,-25.4],[-8.6,-24.6],[2,-26.2],[-13,-25.9]])r.cover(x,z,{y:y+.004,size:.4});for(const [x,z] of [[-13.6,28.35],[-12.8,28.35]])r.grate(x,z,{y:-.115});
    // street furniture of 02, 04 and 07.jpg: teal lamp posts, grey pole, lights, no-entry sign, the granite-faced cabinet
    for(const [x,z,a] of [[-10.5,26.9,0],[-22.1,22.5,-1.86]]){
      // a post with a grey foot and a collar, a hook with two scrolls inside it, and a bell hanging from its end (04 and 07.jpg)
      const p=new T.Group(),teal=std("#2a7d87",.42,.25),bell=std("#b9b4ae",.45,.2,{side:T.DoubleSide}),glow=std("#d8d2c4",.4),put=(G,m,X=0,Y=0,Z=0)=>{const o=new T.Mesh(G,m);o.position.set(X,Y,Z);o.castShadow=true;p.add(o);},R=.46,top=10.45,V=(Z,Y)=>new T.Vector3(0,Y,Z),tube=(pts,w,n=28)=>put(new T.TubeGeometry(new T.CatmullRomCurve3(pts),n,w,7),teal);
      put(new T.CylinderGeometry(.085,.105,2.3,14),M.slim,0,1.15);put(new T.CylinderGeometry(.13,.13,.16,14),teal,0,2.36);put(new T.CylinderGeometry(.062,.082,top-2.4,12),teal,0,(top+2.4)/2);
      tube([V(.09,top-.75),V(.09,top),...Array.from({length:9},(_,i)=>{const q=Math.PI*(1-(i+1)/10);return V(.09+R+R*Math.cos(q),top+.62*Math.sin(q));}),V(.09+2*R,top),V(.09+2*R,top-.1)],.03);
      for(const s of [-1,1])tube(Array.from({length:14},(_,i)=>{const q=i*.62,w=.17*(1-i/16);return V(.09+R+s*(.19-w*Math.cos(q)*.95),top+.23+w*Math.sin(q));}),.011,40);
      put(new T.LatheGeometry([[.30,-.27],[.335,-.27],[.32,-.22],[.25,-.12],[.13,-.03],[.05,.02],[.035,.10]].map(([a,b])=>new T.Vector2(a,b)),20),bell,0,top-.12,.09+2*R);put(new T.SphereGeometry(.28,18,6,0,6.2832,Math.PI/2,Math.PI/2).scale(1,.55,1),glow,0,top-.385,.09+2*R);
      p.position.set(x,y,z);p.rotation.y=a;p.name="infinitus_lamp";e.add(p);
    }
    cyl(e,M.slim,-17.4,26.9,.13,y,9.4,14);r.signal(-16.6,27.2,-1.57,{y,show:"red"});r.signal(-23.28,20,-1.3,{y,show:"red",pedestrian:{turn:1.6,scale:1.3,up:2.62}});r.bin(-24.05,17.3,.2,{y,color:"#e0562a"});
    cyl(e,M.slim,-19,26.7,.035,y,2.6,8);{const w=wall([-19.4,26.76],[-18.6,26.76]);poster(e,w,.05,.75,2.05,2.75,0,128,128,(c,W_,H_)=>{c.fillStyle="#c3272f";c.beginPath();c.arc(64,64,62,0,7);c.fill();c.fillStyle="#f3f1ec";c.fillRect(18,53,92,22);},clearText);}
    block(e,granite,-15.2,-14.1,y,1.28,26.75,27.3,"b");
    r.finish("street");rumsey.renderOrder=-3;
    // black railings, every other panel with a ring (07.jpg, November 2022)
    const rail=(a,b,plain)=>{const w=wall(a,b),n=Math.round(w.L/1.9),l=w.L/n,pipe=lit("#a9a9a6",.04,.35);for(let i=0;i<=n;i++)beam(e,black,w.at(i*l,y,0),w.at(i*l,1.08,0),.04);beam(e,pipe,w.at(-.04,1.1,0),w.at(w.L+.04,1.1,0),.048);for(const h of plain?[.88,.52,.16]:[.90,.14])beam(e,black,w.at(0,h,0),w.at(w.L,h,0),.022);
      for(let i=0;i<n&&!plain;i++){const c=(i+.5)*l,R=.35;if(i%2){for(let j=0;j<18;j++){const p=v=>w.at(c+R*Math.cos(v),.52+R*Math.sin(v),0);beam(e,black,p(j/18*6.2832),p((j+1)/18*6.2832),.02);}for(const s of [-1,1])beam(e,black,w.at(c+s*R,.52,0),w.at(c+s*l/2,.52,0),.018);}else for(let j=1;j<3;j++)beam(e,black,w.at(i*l+j*l/3,.14,0),w.at(i*l+j*l/3,.90,0),.016);}};
    rail([-18.8,27.6],[-15.4,27.6],true);rail([-13.9,27.6],[2.5,27.6]);
    // stone troughs with tall green leaves behind the railing, in front of the corner's shop window (02.jpg, 07.jpg)
    const grow=window.HK_PROPS.grove({group:e,seed:"infinitus-plaza"});for(const [x0,x1] of [[-13.4,-10.9],[-10.5,-8]]){block(e,M.canopy,x0,x1,y,.52,26.55,27.15,"u");block(e,black,x0+.06,x1-.06,.52,.53,26.61,27.09,"u");grow.shrubs([[x0+.25,.5,26.85],[x1-.25,.5,26.85]],{height:.95,width:.6,kind:"light",seed:Math.round(x0*7)});}grow.plant("troughs");
  }
  root.userData.afterFinish=()=>{
    rooms.finish(root);const aged=window.HK_PROPS.weather({hk});
    aged(M.deck,"concrete",{runs:0,broad:.14,patch:.1,foot:0});aged(M.plant,"plaster",{runs:.4,broad:.08,patch:.03});aged(M.pale,"paint",{runs:.25,foot:.25,broad:.06,patch:0});aged(M.grey,"paint",{runs:.28,foot:.5,broad:.06,patch:0});
    aged(M.canopy,"paint",{runs:.35,broad:.08});aged(M.core,"stone",{runs:.3,foot:0,broad:.05,patch:0,salt:0});aged(M.drum,"paint",{runs:.05,foot:.2,broad:.03});aged(M.crown,"paint",{runs:.35,broad:.06});
    aged.finish(root);
  };
};
