// Behind the glass: foyers, galleries, columns, escalators and lamps, and the steel that holds the panes. Close only.
// Spacing of bars (1.875 m), floors (7.5 m) and columns: photographs of 2020 to 2026, inside and out.
((window.HKCEC_WING=window.HKCEC_WING||{}).close=window.HKCEC_WING.close||{}).halls=K=>{
  const{T,hk,mat,pi=Math.PI,m,body,box,beam,tube,wall,flat,strip,walk,out,under,plan:p,lights}=K,rev=a=>[...a].reverse(),rng=hk.rng(1997); // one sequence for the whole file: a draw added above the night storeys recolours them
  const glow=(color,day,night)=>{const k=mat(color,.6,0,{emissive:color,emissiveIntensity:day});lights.push([k,day,night]);return k;};
  const lit=(color,day,night,warm="#c98f4a")=>{const k=mat(color,.85,0,{emissive:warm,emissiveIntensity:day});lights.push([k,day,night]);return k;};
  const lamp=glow("#ffe2b0",1.6,5),cove=glow("#ffd699",1.3,5),lantern=glow("#f4f6f2",.45,1.6);
  const warm=lit("#8d8270",.05,1),cream=lit("#a9a598",.07,1),pale=lit("#d9d4c8",.22,1),dusk=lit("#22282b",.02,1.5),timber=lit("#705c4c",.10,1);
  const rail=mat("#bccfd1",.45,.2),rods=mat("#93a4a8",.4,.3),rod=rods,collar=mat("#8d9a9e",.55,.1),glassRail=m.clear,concrete=mat("#a8a298",.75,.02);
  // Columns of the hall, seen through the pane: close to its own colour, so the cross bars lead.
  const shaft=mat("#93b2b7",.6,.03,{emissive:"#587579",emissiveIntensity:.3}),girth=mat("#7f9ca1",.6,.05,{emissive:"#4c666a",emissiveIntensity:.25});
  // Pale lattice ceilings; polished brown marble with light strips (photographs of September 2025).
  const ceiling=K.clad.tile(lit("#cfcbc0",.30,.9),{color:"#cfcbc0",grout:"#8d897f",size:[600,600],joint:55,vary:.03,uv:true});
  const marble=K.clad.tile(mat("#3d2219",.18,.0,{emissive:"#2c160e",emissiveIntensity:.3}),{color:"#3d2219",grout:"#2e1b15",size:[1200,600],joint:4,vary:.34,gloss:.16,uv:true}),strip2=mat("#9d9284",.22,.03);

  // ---- curtain wall: strong rails across, thin rods behind. What the panes mirror is one picture over the whole front.
  const curtain=(pts,y0,lid,{fine=1.55,truss=1,step=1.875,k:rod=rods,bar=rail})=>{
    for(let y=y0;y<66;y+=step)strip(bar,pts,y,.13,-.06,.16,{lid,step:1.2});
    for(let y=y0,n=0;y<66;y+=step,n++){const o=walk(pts,fine,-.12),i=walk(pts,fine,-truss,fine/2);
      for(let k=1;k<i.length;k++){const[a,b]=[i[k-1],i[k]];if(lid(b[0],b[1])<y+.3||lid(a[0],a[1])<y+.3)continue;if(n%2===0){beam(body,rod,[a[0],y,a[1]],[b[0],y,b[1]],.05);const q=o[k];if(q){beam(body,rod,[a[0],y,a[1]],[q[0],y,q[1]],.03);beam(body,rod,[q[0],y,q[1]],[b[0],y,b[1]],.03);}}}}
    for(const q of walk(pts,fine*2,-.1)){const h=lid(q[0],q[1])-.1;if(h>y0+1)beam(body,rod,[q[0],y0-1.2,q[1]],[q[0],h,q[1]],.025);}};
  const cloud=(c,w,h,n,a,y0=0)=>{for(let i=0;i<n;i++){const x=rng()*w,y=y0+rng()*(h-y0),r=h*(.10+rng()*.22),g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(232,241,242,${a})`);g.addColorStop(1,"rgba(232,241,242,0)");c.fillStyle=g;c.fillRect(0,0,w,h);}};
  const column=(x,z,r,y0,y1,rings=1.875)=>{tube(body,shaft,x,(y0+y1)/2,z,r,y1-y0);for(let y=y0+rings;y<y1-.3;y+=rings)tube(body,collar,x,y,z,r+.045,.09);};
  const spots=(poly,y,step,size=.26)=>{const xs=poly.map(q=>q[0]),zs=poly.map(q=>q[1]);for(let x=Math.min(...xs)+step/2;x<Math.max(...xs);x+=step)for(let z=Math.min(...zs)+step/2;z<Math.max(...zs);z+=step)if(K.inside(poly,x,z))box(body,lamp,x,y,z,size,.05,size);};
  // A storey's back wall: one pale surface with a light trough under the ceiling and a dark skirting.
  const storey=(pts,y0,y1,k)=>{wall(k,pts,y0,y1);for(let i=1;i<pts.length;i++){const q=[pts[i-1],pts[i]];strip(cove,q,y1-.75,.18,.02,.24);strip(collar,q,y0,.22,-.08,.09);}};

  // ---- the hall under the arch: two foyers, then one tall room up to the roof.
  const{bow,inner,inset}=p,core=[[-42,96.6],...p.core.slice(1,-1),[44.8,90]],foyer=[...inset,...rev(core)];
  curtain(bow,13.08,under.bow,{});
  // January 2023: bright cloud stands in the lower panes, the dark underside of the arch in the upper ones.
  K.screen(bow,11.4,62,under.bow,1024,1024,(c,w,h,L)=>{const Y=y=>h-(y-11.4)/50.6*h;c.clearRect(0,0,w,h);
    // One bright cloud with a stepped edge, above the long terrace and left of the middle; the rest stays clear.
    const n=Math.round(L/1.55),P=walk(bow,L/n-1e-4),edge=x=>x<-26?0:x<-14?31+(x+26)*.5:x<3?37:x<17?41.5-(x-3)*.75:0;c.beginPath();c.moveTo(0,Y(26.2));for(let i=0;i<n;i++){const e=edge((P[i]??P.at(-1))[0]),y=e?Y(13.08+Math.round((e-13.08)/1.875)*1.875):Y(26.2);c.lineTo(i/n*w,y);c.lineTo((i+1)/n*w,y);}c.lineTo(w,Y(26.2));c.closePath();c.clip();const g=c.createLinearGradient(0,Y(26),0,Y(42));g.addColorStop(0,"rgba(214,229,232,.34)");g.addColorStop(1,"rgba(190,212,218,.22)");c.fillStyle=g;c.fillRect(0,0,w,h);cloud(c,w,h*.72,7,.12,h*.4);},{off:-.05,night:0});
  storey(core,11.3,18.1,warm);storey(core,18.6,25.6,cream);flat(marble,foyer,11.32);flat(marble,foyer,26.15);flat(marble,foyer,18.65);
  for(const y of[18.1,25.6]){flat(ceiling,foyer,y,{down:true});spots(foyer,y-.05,4.2,.2);strip(pale,inset,y-.1,.62,-.12,.02);}
  // Long pale curtains hang behind the two lowest rows of glass.
  {const pleats=K.hk.canvas(256,8,c=>{for(let x=0;x<256;x+=8){const v=Math.round(150+Math.sin(x*.19)*10+(x/8%2?16:-16));c.fillStyle=`rgb(${v-6},${v+6},${v+4})`;c.fillRect(x,0,8,8);}}),k=new T.MeshStandardMaterial({map:pleats,roughness:.95,side:T.DoubleSide,emissive:"#8a7a55",emissiveIntensity:0});lights.push([k,0,.8]);pleats.wrapS=pleats.wrapT=T.RepeatWrapping;pleats.repeat.set(1/5,1);
    const hang=out(bow,-.9),q=walk(hang,1);for(const[y0,y1]of[[11.35,15.95],[18.65,23.5]])for(let i=1;i<q.length;i++){if(Math.sin(i*.55+y0)+.35*Math.sin(i*1.7)<-.25)continue;wall(k,[q[i-1],q[i]].map(a=>[a[0],a[1]]),y0,y1);}}
  // The tall room behind: a plain wall, lighter at the foot; after dark its floors show as darker lines.
  wall(lit("#2c3d43",.02,1.7,"#dcae58"),core,26.1,inner);for(const y of[33.3,40.8,48.3])strip(lit("#5d6f72",.03,.5),core,y,.7,.02,.3,{lid:inner,step:3});strip(cove,core,26.9,.2,.02,.3);
  // Columns in pairs, set back from the glass: a thick one and a thin one, plates between them.
  for(const[x,z,r]of p.posts){const l=Math.hypot(x+6,z-88),ux=(-6-x)/l,uz=(88-z)/l,X=x+ux*.9,Z=z+uz*.9,h=under.bow(X,Z);tube(body,shaft,X,(h+10)/2,Z,r,h-10);for(let y=13.08;y<h-.3;y+=3.75)tube(body,girth,X,y,Z,r+.03,.08);
    const dx=ux*3.2,dz=uz*3.2,t=under.bow(x+dx,z+dz);tube(body,shaft,x+dx,(10+t)/2,z+dz,.42,t-10);for(let y=14.9;y<Math.min(h,t)-1;y+=3.75)beam(body,girth,[X,y,Z],[x+dx,y,z+dz],.26);}
  // Level girders from column to column, one to a storey, so that the frame reads as one grid.
  {const c=p.posts.map(([x,z])=>{const l=Math.hypot(x+6,z-88);return[x-(x+6)/l*.9,z-(z-88)/l*.9];}).sort((a,b)=>a[0]-b[0]);for(let i=1;i<c.length;i++)for(const y of[18.5,26,33.5,41,48.5]){const[a,b]=[c[i-1],c[i]];if(y<Math.min(under.bow(...a),under.bow(...b))-1)box(body,girth,(a[0]+b[0])/2,y,(a[1]+b[1])/2,Math.hypot(a[0]-b[0],a[1]-b[1]),.5,.3,Math.atan2(-(b[1]-a[1]),b[0]-a[0]));}}
  // The middle bay has seven fine uprights, and tall cloth panels some metres behind it.
  const mid=[[-11.9,123.3],[-7.1,123.7],[-1.9,123.95]];for(const q of walk(mid,1.43,-.16)){const h=under.bow(q[0],q[1]);box(body,rod,q[0],(27+h)/2,q[1],.05,h-27,.2);}
  ["#6a7274","#62696b","#6f7677","#666d6e"].forEach((c,i)=>{const x=-12+i*3,z=116.5;box(body,lit(c,.02,.9,"#d2a350"),x,(27+52)/2,z,2.9,25,.08);});
  for(let i=0;i<6;i++)beam(body,rod,[-12.4,34+i*3.6,118.5],[-1.2,29+i*3.1,119.5],.03);
  // Drum lanterns on posts along the edge of the upper foyer.
  for(const q of walk(inset,4.1,-.7,2)){tube(body,rail,q[0],26.95,q[1],.045,1.7);tube(body,lantern,q[0],28.1,q[1],.24,.55);tube(body,rail,q[0],28.42,q[1],.29,.06);}
  strip(rail,inset,27.15,.06,-.1,-.04);wall(glassRail,out(inset,-.07),26.15,27.1);strip(rail,inset,19.65,.06,-.1,-.04);wall(glassRail,out(inset,-.07),18.65,19.6);
  // Escalators between the foyers, side by side, on both sides of the middle.
  const moving=(x,y,z,rise,turn)=>{const e=window.HK_PROPS.escalator({hk,rise,flights:2,gap:.3,directions:["up","down"],balustrade:"glass",light:"skirt"});e.position.set(x,y,z);e.rotation.y=turn;body.add(e);};
  moving(-19,11.32,109,7.28,0);moving(13,18.62,106,7.48,Math.PI);
  for(const[y,z]of[[11.32,104],[18.62,103.5],[26.12,104]])for(const x of[-22,-8,6,18]){box(body,timber,x,y+.55,z,3.2,1.1,.8);box(body,lamp,x,y+1.14,z,3.1,.05,.7);}

  // ---- blue glass: floors, columns and a dark hall wall some metres behind the panes.
  const wing=(pts,y0,lid,{floors,d=4.5,step=5.2,r=.42,back=m.inside,hall=dusk})=>{const b=out(pts,-d);wall(hall,b,y0,lid);
    for(const y of floors){const f=[...out(pts,-.35),...rev(b)];if(Math.min(...pts.map(q=>lid(q[0],q[1])))>y+.5||floors.indexOf(y)<2){flat(m.floor,f,y);flat(ceiling,f,y-.5,{down:true});strip(cream,pts,y-.5,.43,-.4,-.3,{lid,step:2});strip(cove,b,y-.9,.14,.02,.2,{lid,step:2});}}
    for(const q of walk(pts,step,-1.3,step*.35)){const h=lid(q[0],q[1]);if(h>y0+2){tube(body,m.glowcol,q[0],(y0+h)/2,q[1],r,h-y0);}}};
  const{blueE,blueW}=p,tier=[18.6,26.1,33.6,41.1],lidE=under.east,lidW=under.west;
  m.glowcol=lit("#3d88a8",.12,.5,"#3f9dc4");const frame=mat("#b4bcbd",.45,.2),inside=mat("#626b6e",.5,.3);
  wing(blueE,10.4,lidE,{floors:tier});wing(blueW.slice(0,5),10.4,lidW,{floors:tier});wing(blueW.slice(4),10.4,()=>33.4,{floors:tier.slice(0,2),d:3});wing([[-72.2,74.2],[-54.8,84.8]],10.4,()=>33,{floors:tier.slice(0,2),d:4});
  const upper=[[45.6,91.1],[51.5,76.8],[56.1,61.5],[61.7,36.2]],beyond=[[61.7,36.2],[70.5,22],[76.6,10.1]];
  {const b=out([...upper,...beyond.slice(1)],-7);wall(dusk,b,33.8,lidW);flat(m.floor,[...out([...upper,...beyond.slice(1)],-.3),...rev(b)],33.9);for(const[x,z]of[[49,78.4],[53,65.6],[57.1,48.9],[62.6,32.2],[65.8,26.8],[73.2,13.6]]){const h=lidW(x,z);tube(body,z<36?concrete:m.glowcol,x,(33.8+h)/2,z,.6,h-33.8);}
    for(let y=35.3;y<50;y+=1.72)strip(m.fin3??=mat("#4b6573",.4,.2),upper,y,.05,-.02,.12,{lid:lidW,step:2});}
  curtain(beyond,35.58,lidW,{fine:2.1,truss:1.2,k:frame});
  // Under the west wing the upper panes are nearly black, with bright blue uprights (December 2026).
  K.veil(upper,lidW,15);K.veil(beyond,lidW,9);K.veil(blueW.slice(0,5),lidW,11);K.veil(blueE,lidE,9);K.veil(p.lobby,lidW,7);K.veil([[20.6,105.8],[32,102.4]],under.bow,26);K.veil([[-41.5,98.4],[-32.2,103]],under.bow,26);
  {const blue=lit("#2b7a9c",.14,.5,"#3f9dc4");for(const q of walk(upper,9.5,-.25,5)){const h=lidW(q[0],q[1]);if(h>36)box(body,blue,q[0],(33.9+h)/2,q[1],.8,h-34.2,.1,Math.atan2(q[2],q[3]));}}
  // The bay below the louvres: tall panes with two rails, columns behind, a lit back wall.
  {const q=[[69.4,53.4],[70.6,54],[74,40.5],[77.1,25.5],[79.4,10.6],[80.1,4.4]].slice(1);for(const a of walk(q,2.8,.05))box(body,m.fin2??=mat("#56707c",.4,.3),a[0],14.1,a[1],.07,6.4,.16,Math.atan2(a[2],a[3]));for(const y of[12.9,15])strip(rail,q,y,.07,-.03,.12);wall(dusk,out(q,-3),10.9,17.3);flat(ceiling,[...out(q,-.1),...rev(out(q,-3))],17.25,{down:true});flat(m.floor,[...out(q,-.1),...rev(out(q,-3))],10.95);for(const a of walk(q,5.6,-1.2,2))tube(body,m.glowcol,a[0],14,a[1],.3,6.4);for(const a of walk(q,2.8,-1.6,1.4))box(body,lamp,a[0],17.2,a[1],.3,.05,.3);}
  // Uprights and ledges of the banded glass.
  for(const[pts,lid,foot]of[[blueE,lidE,10.4],[blueW.slice(0,5),lidW,10.4],[[[-72.2,74.2],[-54.8,84.8]],()=>33.8,10.4],[blueW.slice(4),()=>33.4,10.4]]){
    for(let y=10.3+1.3;y<50;y+=1.875)strip(m.paleEdge??=mat("#6f9fae",.4,.08),pts,y,.575,-.02,.1,{lid,step:1.5});
    for(const q of walk(pts,1.5,.03)){const h=lid(q[0],q[1]);if(h>foot+1)box(body,m.fin??=mat("#2f6b85",.4,.2),q[0],(foot+h)/2,q[1],.045,h-foot,.07,Math.atan2(-q[3],q[2]));}
}
  // A few panes of the striped glass stand lighter or darker, in long level runs.
  for(const[pts,lid]of[[blueE,lidE],[blueW.slice(0,5),lidW]])K.screen(pts,11.6,45,lid,512,512,(c,w,h)=>{c.clearRect(0,0,w,h);for(let i=0;i<34;i++){const y=Math.floor(rng()*18)*h/18,x=rng()*w;c.fillStyle=rng()<.5?"rgba(128,184,204,.16)":"rgba(6,34,54,.30)";c.fillRect(x,y,w*(.08+rng()*.3),h/18*.68);}cloud(c,w,h,5,.12);},{off:.06});

  // After dark every storey of the blue glass has its own light: warm white, green, blue-green, some bays dark.
  {const tint=["255,214,150","150,205,160","120,196,196","255,232,196","210,190,130"],shop=(pts,y0,y1,lid,rows)=>K.screen(pts,y0,y1,lid,1024,256,(c,w,h,L)=>{c.clearRect(0,0,w,h);const n=Math.round(L/2.9);for(let r=0;r<rows;r++){const t=tint[Math.floor(rng()*5)],base=.10+rng()*.34,b=h/rows,y=r*b;for(let i=0;i<n;i++){const v=base*(.35+rng()*1.1);c.fillStyle=`rgba(${t},${Math.min(.8,v).toFixed(2)})`;c.fillRect(i/n*w+1,y+b*.12,w/n-2,b*.66);}c.fillStyle=`rgba(255,226,170,${(base+.25).toFixed(2)})`;c.fillRect(0,y+b*.12,w,b*.07);}},{off:.1,step:3,opacity:0,night:1,glow:true});
    shop(blueE,11.4,48.9,lidE,5);shop(blueW.slice(0,5),11.4,48.9,lidW,5);shop(blueW.slice(4),11.4,33,()=>33,3);shop(upper,33.9,48.9,lidW,3);shop([[-72.2,74.2],[-54.8,84.8]],11.4,33,()=>33,3);}

  // ---- the corner lobby: one hall as high as the glass, about 12 m deep. Twin columns stand 3 m inside the panes along the
  // glass, tied by plates at every bar; the galleries keep behind them. Places: rays from photographs of October 2020 and
  // September 2025, both of which see the columns; heights of the galleries good to about a metre.
  const{lobby,wallIn,ledge,behind,lidH,pairs}=p,lobbyIn=out(lobby,-.14);
  m.lobby.side=T.FrontSide;{const inner=mat("#c9d8db",.2,.1,{transparent:true,opacity:.1,side:T.BackSide,depthWrite:false});wall(inner,lobbyIn,3.7,lidW);}
  curtain(lobby,5.58,lidW,{fine:2.1,truss:1.35,k:inside,bar:mat("#8f9b9f",.45,.3)});
  // January 2019: one bank of cloud stands in the panes, lower left; above it the glass is clear and deep.
  K.screen(lobby,3.7,44,lidW,512,512,(c,w,h)=>{c.clearRect(0,0,w,h);for(let i=0;i<9;i++){const x=w*(.25+rng()*.6),y=h*(.5+rng()*.3),r=h*(.07+rng()*.13),g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,"rgba(176,196,206,.13)");g.addColorStop(1,"rgba(176,196,206,0)");c.fillStyle=g;c.fillRect(0,0,w,h);}},{off:-.05,step:2.1,night:0});
  // Clear things inside the hall are drawn before the glass in front of them, or they would lie on top of it.
  const clear=new T.Group();clear.name="hkcec_clear";clear.renderOrder=-1;body.add(clear);
  const G=[8.4,16.6,24.1,31.6],deep=[...ledge,...rev(behind)],slot=glow("#a8906a",.12,4.5),plaster=lit("#a3998a",.03,.10),edge=lit("#c6c0b3",.17,1.7),wood=lit("#5d4838",.04,.12),pier=lit("#67645f",.02,.16,"#a09a90"),single=lit("#9b958a",.03,.3,"#a89c88");
  wall(wood,wallIn,.12,7.4);strip(cove,wallIn,6.7,.18,.02,.24);
  flat(marble,[...lobby,...rev(wallIn).slice(0,-1)],.14);
  // Pale strips of stone run straight into the building, so aslant to the glass.
  for(let z=5;z>-83;z-=2.72){const x1=K.line([[-84.6,73.9],[-56.1,78.5],[-35.4,85.2],[-16.1,88.2],[10.1,76.6]],z,0,1)-.7;K.quad(strip2,[62,.185,z+.13],[x1,.185,z+.13],[x1,.185,z-.13],[62,.185,z-.13]);}
  // What the polished floor mirrors, worked out per pixel: the look is turned up at the floor and followed to the first thing
  // it meets: the panes with their bars, the edges of the galleries, a column or the hanging lamp. Light veins lie in the stone.
  {const v2=a=>a.map(q=>new T.Vector2(q[0],q[1])),cols=pairs.flatMap(([x,z,a,b])=>[-1,1].map(s=>new T.Vector3(x+a*s,z+b*s,.45))),uN={value:0},k=new T.MeshBasicMaterial({transparent:true,depthWrite:false});K.nights.push(n=>{uN.value=n?1:0;});
    k.customProgramCacheKey=()=>"hkcec-floor";k.onBeforeCompile=s=>{Object.assign(s.uniforms,{uN,uG:{value:v2(lobby)},uL:{value:v2(ledge)},uC:{value:cols}});
      s.vertexShader="varying vec3 vP,vC;\n"+s.vertexShader.replace("#include <project_vertex>","#include <project_vertex>\nvP=position;vC=(inverse(modelMatrix)*vec4(cameraPosition,1.)).xyz;");
      s.fragmentShader=`varying vec3 vP,vC;uniform float uN;uniform vec2 uG[${lobby.length}],uL[${ledge.length}];uniform vec3 uC[${cols.length}];
        float bar(float x,float p,float h,float w){x=abs(fract(x/p+.5)-.5)*p;return (1.-smoothstep(h,h+w,x))*min(1.,h*3./w);}
        float ha(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*4375.5);}
        float no(vec2 p){vec2 i=floor(p),f=fract(p);f*=f*(3.-2.*f);return mix(mix(ha(i),ha(i+vec2(1,0)),f.x),mix(ha(i+vec2(0,1)),ha(i+vec2(1,1)),f.x),f.y);}
        vec3 pane(float u,float y,float t){float w=.03+.014*t;vec3 c=mix(vec3(.50,.58,.60),vec3(.80,.90,.97),smoothstep(6.,26.,y));
          if(y<5.5){c=mix(vec3(.07,.10,.08),vec3(.62,.70,.72),smoothstep(1.,2.6,y));c*=1.-.85*bar(u,1.3,.06,w);c=mix(c,vec3(.03),smoothstep(3.7,3.9,y));}else c*=(1.-.8*bar(u,4.2,.07,w))*(1.-.75*bar(y-5.58,1.875,.13,w));
          c*=1.-.9*smoothstep(33.,40.,y);return mix(c,vec3(.012,.016,.022),uN);}
        vec3 tier(float y){vec3 c=mix(vec3(.10,.095,.085),vec3(.20,.14,.07),uN);if(y<6.7)return c*.5;float e=min(min(abs(y-7.7),abs(y-15.9)),min(abs(y-23.4),abs(y-30.9)));return mix(mix(vec3(.42,.40,.35),vec3(.95,.72,.40),uN),c,smoothstep(.75,1.1,e));}
        `+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
        {vec3 D=normalize(vP-vC);float dn=max(-D.y,.001);D.y=dn;float best=900.,u=0.;vec3 c=mix(vec3(.05,.055,.06),vec3(.16,.12,.07),uN);
        for(int i=0;i<${lobby.length-1};i++){vec2 a=uG[i],e=uG[i+1]-a,n=vec2(-e.y,e.x);float L=length(e),t=dot(a-vP.xz,n)/dot(D.xz,n),q=dot(vP.xz+D.xz*t-a,e)/(L*L);if(t>0.&&t<best&&q>=0.&&q<=1.){best=t;c=pane(u+q*L,vP.y+D.y*t,t);}u+=L;}
        for(int i=0;i<${ledge.length-1};i++){vec2 a=uL[i],e=uL[i+1]-a,n=vec2(-e.y,e.x);float t=dot(a-vP.xz,n)/dot(D.xz,n),q=dot(vP.xz+D.xz*t-a,e)/dot(e,e);if(t>0.&&t<best&&q>=0.&&q<=1.){float y=vP.y+D.y*t;if(y>6.7){best=t;c=tier(y);}}}
        float A=dot(D.xz,D.xz);for(int i=0;i<${cols.length};i++){vec2 q=vP.xz-uC[i].xy;float b=dot(q,D.xz),d=b*b-A*(dot(q,q)-uC[i].z*uC[i].z);if(d>0.){float t=(-b-sqrt(d))/A;if(t>0.&&t<best){best=t;c=mix(vec3(.055,.06,.063),vec3(.10,.085,.065),uN)*(1.+.8*(1.-sqrt(d/A)/uC[i].z));}}}
        {vec2 q=vP.xz-vec2(80.,-18.5);float b=dot(q,D.xz),d=b*b-A*(dot(q,q)-1.96);if(d>0.){float t=(-b-sqrt(d))/A,y=vP.y+D.y*t,m=sqrt(d/A)/1.4;if(t>0.&&t<best&&y>5.2&&y<26.2)c=mix(mix(vec3(.50,.60,.54),vec3(.42,.34,.2),uN),vec3(1.,.66,.26),smoothstep(.985,1.,m));}}
        vec2 g=vP.xz*.8;float o=no(g)*.5+no(g*2.1)*.3+no(g*4.7)*.2,v=pow(1.-abs(sin(dot(g,vec2(2.3,1.1))+o*13.)),9.)*.3*no(g*1.3)+smoothstep(.45,.85,o)*.4;v*=.5*(1.-smoothstep(9.,30.,distance(vP,vC)));
        float F=.05+.75*pow(1.-dn,3.6),a=F+v*(1.-F);diffuseColor=vec4((F*c+(1.-F)*v*mix(vec3(.30,.21,.18),vec3(.10,.065,.045),uN))/a,a);}`);};
    flat(k,[...lobby,...rev(wallIn).slice(0,-1)],.215,{g:clear});}
  G.forEach((y,i)=>{const top=i<3?G[i+1]-1:lidH;wall(plaster,wallIn.slice(1),y,top);strip(edge,ledge,y-1.5,1.62,-.3,.06);strip(slot,ledge,y-1.66,.15,-.3,-.06);strip(collar,ledge,y-1.52,.05,-.02,.1);flat(marble,deep,y+.02);flat(ceiling,deep,y-.95,{down:true});
    wall(glassRail,out(ledge,-.1),y+.12,y+1.1);strip(rail,ledge,y+1.1,.07,-.14,-.06);spots(deep,y-1,3.4,.16);if(i<3)strip(cove,wallIn.slice(1),G[i+1]-1.8,.22,.05,.3);});
  wall(plaster,wallIn.slice(0,2),7.4,lidH);
  // After dark each storey is brightest under its ceiling and falls off to the floor; bays and doors break the wall.
  [.15,...G].forEach((y,i)=>K.screen(wallIn.slice(1),y+.05,i<4?G[i]-1:lidH(66,-30)-.6,lidH,1024,128,(c,w,h)=>{c.clearRect(0,0,w,h);const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,"rgba(255,222,164,.9)");g.addColorStop(.16,"rgba(246,196,126,.55)");g.addColorStop(.6,"rgba(190,132,72,.16)");g.addColorStop(1,"rgba(120,84,50,.03)");c.fillStyle=g;c.fillRect(0,0,w,h);
    for(let x=rng()*30;x<w;x+=46+rng()*50){const v=rng();c.fillStyle=v<.5?"rgba(20,14,9,.5)":v<.72?"rgba(255,232,188,.45)":"rgba(40,30,20,.28)";c.fillRect(x,h*(.3+rng()*.12),12+rng()*24,h);}},{off:.1,step:4,opacity:0,night:1,glow:true}));
  // The underside of the roof over the hall is grey and in shade.
  {const k=lit("#5f686a",.02,.12),q=walk(lobby,3.3,0,.6),at=(a,d)=>{const x=a[0]-a[2]*d,z=a[1]-a[3]*d;return[x,lidH(x,z)-.32,z];};for(let i=1;i<q.length;i++)for(const[d,e]of[[.5,6],[6,12.5]])K.quad(k,at(q[i-1],d),at(q[i],d),at(q[i],e),at(q[i-1],e));k.side=T.DoubleSide;}
  for(const[x,z,a,b]of pairs){const turn=Math.atan2(-b,a),h=lidW(x,z);for(const s of[-1,1]){const X=x+a*s,Z=z+b*s,t=lidW(X,Z);tube(body,pier,X,t/2,Z,.45,t);for(let y=5.6;y<t;y+=5.625)tube(body,girth,X,y,Z,.462,.04);}for(let y=3.2;y<h-1;y+=1.875)box(body,pier,x,y,z,1.1,.72,.3,turn);}
  // Single round columns along the front of the galleries.
  for(const q of walk(ledge,13.5,-.9,9)){const h=lidH(q[0],q[1]);if(q[1]>-60)tube(body,single,q[0],h/2,q[1],.65,h);}
  // By the doors (September 2025): the information stand with its counter, a screen, and a belt on posts.
  {const white=mat("#dfe3e2",.35,.03),black=mat("#22262a",.4,.1),teal=mat("#2f8f96",.5,.05),belt=mat("#a8242c",.7,0),post=mat("#55585a",.3,.6),a0=1.0;
    const f=-2.22,nx=Math.sin(f),nz=Math.cos(f),L=window.HK_PROPS.lettering({hk,seed:"hkcec-hall"},K.detail),o=new T.Group();
    box(body,white,78.3,1.3,-41.9,1,2.3,.5,f);box(body,white,77.1,.68,-41,1.25,1.05,.7,f);box(body,black,77.1,1.23,-41,1.35,.06,.8,f);box(body,teal,77.1+nx*.36,.68,-41+nz*.36,.5,.95,.02,f);box(body,black,78,1.05,-44.1,.62,1.8,.42,f);box(body,lit("#cfe3e8",.5,1.2),78+nx*.22,1.3,-44.1+nz*.22,.5,1,.02,f);
    box(body,teal,78.3+nz*.18+nx*.255,.95,-41.9-nx*.18+nz*.255,.16,1.6,.02,f);o.position.set(78.3-nz*.3+nx*.255,1.35,-41.9+nx*.3+nz*.255);o.rotation.set(0,f,-pi/2);body.add(o);L({text:"INFORMATION",font:"'Helvetica Neue',Arial,sans-serif",weight:500,spacing:.45,at:[0,0,0],height:.13,width:1.85,depth:.01,off:0,colour:"#3a3f42",turn:0});L.finish(o);
    let a;for(const[x,z]of[[70.9,-43],[71.7,-41.3],[71.6,-39],[72.2,-36.5],[72.7,-33.8],[73.2,-31]]){tube(body,post,x,.62,z,.032,.98);tube(body,post,x,.17,z,.17,.04);if(a)box(body,belt,(x+a[0])/2,1.02,(z+a[1])/2,Math.hypot(x-a[0],z-a[1]),.06,.02,Math.atan2(-(z-a[1]),x-a[0]));a=[x,z];}}
  // Further in, the long dark counter.
  {const dark=mat("#1c2022",.3,.1),t=Math.atan2(.36,.93);box(body,dark,77.3,.68,-26.6,6.4,1.08,.8,t);box(body,mat("#4d5355",.25,.2),77.3,1.24,-26.6,6.6,.05,.95,t);}
  // The hanging lamp: a tall drum of pale clear glass in a net of thin dark bars, with one warm line of light down the middle.
  {const k=mat("#cfe2d8",.2,.05,{transparent:true,opacity:.7,side:T.DoubleSide,depthWrite:false,emissive:"#c4d8cc",emissiveIntensity:.22}),X=80,Z=-18.5,y0=5.2,hh=21,R=1.4,N=16,M=17;K.nights.push(n=>{k.emissive.set(n?"#e0a860":"#c4d8cc");k.emissiveIntensity=n?.55:.22;});
    const P=(a,j)=>{const t=a/N*2*pi,y=Math.min(M,Math.max(0,j));return[X+Math.cos(t)*R,y0+hh*y/M,Z+Math.sin(t)*R];},net=mat("#4a5552",.4,.3);
    for(let j=-1;j<M;j++)for(let i=0;i<N;i++){const a=i+(j&1)/2,b=P(a,j),r=P(a-.5,j+1),t=P(a,j+2),l=P(a+.5,j+1);K.quad(k,b,r,t,l,undefined,clear);if(j>=0){beam(body,net,b,r,.012);beam(body,net,b,l,.012);beam(body,net,r,l,.012);}}
    for(const[q,o,w]of[["#ffd078",1,.08],["#ffa838",.4,.24]])tube(clear,new T.MeshBasicMaterial({color:q,transparent:o<1,opacity:o,depthWrite:o===1}),X,y0+hh/2,Z,w,hh-1.4);
    for(const y of[y0,y0+hh])tube(body,collar,X,y,Z,R+.03,.06);beam(body,net,[X,y0+hh,Z],[X,lidW(X,Z),Z],.05);}
  moving(72.5,.14,-49.2,8.28,Math.PI/2);
  // Under the roof a pale space frame, open to view.
  {const frame=mat("#8f999c",.45,.2);const ds=[.9,4.4,7.9,11.2],q=walk(lobby,3.3,0,.6),at=(a,d,dy)=>{const x=a[0]-a[2]*d,z=a[1]-a[3]*d;return[x,lidH(x,z)-dy,z];};for(let i=0;i<q.length;i++)for(let j=0;j<4;j++){const A=at(q[i],ds[j],.55),B=at(q[i],ds[j]-1.7,2.5);if(j<3){beam(body,frame,A,at(q[i],ds[j+1],.55),.13);if(j)beam(body,frame,B,at(q[i],ds[j+1]-1.7,2.5),.13);beam(body,frame,A,at(q[i],ds[j+1]-1.7,2.5),.08);}if(j)beam(body,frame,A,B,.08);if(i){beam(body,frame,at(q[i-1],ds[j],.55),A,.13);if(j){beam(body,frame,at(q[i-1],ds[j]-1.7,2.5),B,.13);beam(body,frame,at(q[i-1],ds[j],.55),B,.08);}}}}

  // ---- the louvred box: dark halls behind its glass.
  {const b=out(p.west,-5);wall(dusk,b,11.3,33.6);for(const y of[11.35,18.9,26.4]){flat(m.floor,[...out(p.west,-.5),...rev(b)],y);strip(cream,p.west,y-.5,.43,-.62,-.5);}for(const y of[18.4,25.9,33.3]){flat(ceiling,[...out(p.west,-.5),...rev(b)],y,{down:true});strip(cove,b,y-.5,.14,.02,.2);}
    for(const q of walk(p.west,6,-1.6,2.5))tube(body,m.glowcol,q[0],22.4,q[1],.5,22);}

  for(const[k,o]of[[m.blue,.36],[m.west,.34],[m.green,.3],[m.lobby,.16]]){const day=k.opacity;K.nights.push(n=>{k.opacity=n?o:day;});}
  // ---- after dark: the undersides of the arch and of the wings, lit from the glass outwards.
  {const D=K.W.shells,ring=f=>[...f.outer.map(q=>[q[1],q[2]]),...rev(f.inner.map(q=>[q[1],q[2]]))];
    K.glow(bow,[...D.bow.rim,[33.7,86.7],[-42.3,80]],under.bow,(x,z)=>{const l=Math.hypot(x+6,z-88);return[(x+6)/l,(z-88)/l];});
    K.glow([...blueW.slice(0,5),...upper.slice(1)],ring(D.west),under.west);K.glow(p.lobby,ring(D.west),under.west);K.glow(beyond,ring(D.west),under.west);K.glow(blueE,ring(D.east),under.east);K.glow(p.upE,ring(D.east),under.east);}
};
