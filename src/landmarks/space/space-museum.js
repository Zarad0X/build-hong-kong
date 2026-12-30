// Hong Kong Space Museum · 10 Salisbury Road, Tsim Sha Tsui
//
// Metres; y = 0 is the pavement beside the pool, +X east, +Z south (the harbour). State: October 2022 to November 2023.
// The dome's plan is the Lands Department's; its height, the grid of nodes and every height below were solved together from
// eleven photographs. Sources and what is not verified: studio/landmarks/space.md.
window.buildHongKongSpaceMuseum=detail=>{
  const T=window.THREE,far=detail==="map",root=new T.Group(),hk=window.makeHKFinishes(root,detail);
  root.userData.toLocal=hk.toLocal;
  const group=name=>{const g=new T.Group();g.name="space_museum_"+name;root.add(g);return g;};
  const shell=group("dome"),pool=group("pool"),stair=group("spiral_stair"),wing=group("wing"),entrance=group("entrance"),roof=group("roof"),garden=group("garden"),ground=group("ground"),signs=group("signs"),art=group("sculpture");
  const lerp=(a,b,t)=>a+(b-a)*t,clamp=(x,a,b)=>Math.min(b,Math.max(a,x));

  // ---- the dome: an egg on its side. Along the long axis: distance from the pointed end, half width, height as a share of it.
  const EGG=[[-0.27,0,.94],[-0.12,1.59,.94],[0.13,3.39,.94],[0.53,4.87,.94],[1.14,6.39,.94],[1.95,7.89,.94],[2.95,9.35,.94],[4.27,10.88,.942],[6.28,12.71,.951],[8.3,14.21,.96],[10.32,15.5,.969],[12.34,16.57,.978],[14.36,17.49,.985],[16.38,18.3,.992],[18.39,18.99,.999],[20.41,19.58,1.004],[22.43,20.05,1.004],[24.45,20.41,1.004],[26.47,20.67,1.004],[28.48,20.82,1.002],[30.5,20.86,.993],[32.52,20.78,.983],[34.54,20.41,.974],[36.56,19.88,.962],[38.58,19.13,.944],[40.59,18.17,.925],[42.61,16.87,.906],[44.63,15.21,.892],[46.65,12.99,.892],[46.95,12.63,.892],[48.16,11.02,.892],[49.17,9.29,.892],[49.98,7.38,.892],[50.58,5.49,.892],[50.99,3.65,.892],[51.24,1.17,.892],[51.34,0,.892]];
  const D={O:[4.743,-20.885],along:[.46947,.88295],across:[-.88295,.46947],Y:1.637,R:20.9,P0:-.0558,STEP:.08373,N:36,BASE:.24};
  const fine=[];                                     // [u, half width squared, height share, x, z of the axis]
  for(let i=0,k=0;i<=420;i++){const e=.5-.5*Math.cos(Math.PI*i/420),u=lerp(EGG[0][0],EGG.at(-1)[0],e);while(k<EGG.length-2&&EGG[k+1][0]<u)k++;const a=EGG[k],b=EGG[k+1],t=(u-a[0])/(b[0]-a[0]);fine.push([u,lerp(a[1]**2,b[1]**2,t),lerp(a[2],b[2],t)]);}
  const at=(u,v,y)=>[D.O[0]+u*D.along[0]+v*D.across[0],y,D.O[1]+u*D.along[1]+v*D.across[1]];
  const level=v=>D.Y+D.R*Math.tanh(D.P0+D.STEP*v);   // height of the ring of nodes number v, counted from the lowest
  const rings=new Map(),CROWN=D.Y+Math.max(...fine.map(([,r,f])=>Math.sqrt(r)*f))-.003;
  function ring(y){                                  // one horizontal section: distance run from the pointed end, u, half width
    y=Math.min(y,CROWN);const key=Math.round(y*1e4);if(rings.has(key))return rings.get(key);
    const h=Math.max(0,y-D.Y),w=fine.map(([u,r,f])=>[u,r-(h/f)**2]),out=[];
    w.forEach(([u,q],i)=>{const p=w[i-1];if(p&&(p[1]>0)!==(q>0))out.push([lerp(p[0],u,p[1]/(p[1]-q)),0]);if(q>0)out.push([u,Math.sqrt(q)]);});
    if(out.at(-1)[1]>0)out.push([fine.at(-1)[0],0]);
    let s=0;const r=out.map(([u,v],i)=>{if(i)s+=Math.hypot(u-out[i-1][0],v-out[i-1][1]);return [s,u,v];});r.long=s;rings.set(key,r);return r;
  }
  // Point of the dome at height y, q nodes round from the pointed end; q runs west, south, east. `out`: metres off the surface.
  function dome(q,y,out=0){
    const r=ring(y),t=((q/D.N)%1+1)%1,side=t<=.5?1:-1,s=(t<=.5?t:1-t)*2*r.long;let i=1;while(i<r.length-1&&r[i][0]<s)i++;
    const a=r[i-1],b=r[i],k=clamp((s-a[0])/Math.max(1e-6,b[0]-a[0]),0,1),u=lerp(a[1],b[1],k),v=lerp(a[2],b[2],k);
    const n=normal(u,side*v,y);return [...at(u+n[0]*out,side*v+n[1]*out,y+n[2]*out),n];
  }
  function normal(u,v,y){
    const h=Math.max(0,y-D.Y);let i=1;while(i<fine.length-2&&fine[i][0]<u)i++;const a=fine[Math.max(0,i-3)],b=fine[Math.min(fine.length-1,i+3)],f=fine[i][2];
    const g=[-(b[1]-a[1])/(b[0]-a[0])/2+(h*h)/2*((1/b[2])**2-(1/a[2])**2)/(b[0]-a[0]),v,h/f/f],l=Math.hypot(...g)||1;return g.map(x=>x/l);
  }

  // ---- materials. Colours read off dated photographs; see the note
  const std=(color,roughness=.8,metalness=0,more={})=>new T.MeshStandardMaterial({color,roughness,metalness,...more});
  const clad=window.HK_PROPS.cladding({hk,across:46,roofs:24,seed:"space-museum"}),relief=far?0:3;
  const M={
    wall:std("#bfa399",.62),edge:std("#a78a7e",.7),band:std("#8f7466",.74),cap:std("#a78a7e",.7),slot:std("#231d1a",.95),soffit:std("#a99186",.86),
    brick:std("#775e54",.78),brown:std("#5f4038",.8),paving:std("#775246",.82),floor:std("#5b4a37",.8),step:std("#8d5f57",.8),tread:std("#b2847a",.8),strip:std("#7c8480",.75),plinth:std("#8f7467",.78),nose:std("#45403e",.7),
    roof:std("#c9aa95",.9),line:std("#a67d6f",.9),plaster:std("#b58f82",.85),grate:std("#4b4742",.8),
    steel:std("#aca9a2",.42,.35),dark:std("#15181a",.42,.1),black:std("#141414",.55),post:std("#6d3b30",.7),
    glass:std("#1b2327",.16,.1),sky:std("#51636b",.18,.1),lawn:std("#77733c",.96),hedge:std("#40592b",.95),soil:std("#6b5644",.97),
    water:std("#735937",.75),
  };
  // The entrance hall is lit warm (photographs of 2020): walls and dome get light of their own inside it.
  const HALL_LIGHT=!far&&window.SpaceMuseumHall?.light||"";
  if(HALL_LIGHT)for(const m of [M.wall,M.brick])hk.shader(m,"space-hall-v3",HALL_LIGHT.replace("(.36+","(.66+"));
  const tile=(m,size,color,grout,joint,more={})=>clad.tile(m,{color,grout,size,joint,relief,vary:.05,uv:true,...more});
  tile(M.wall,[72,208],"#c6aba0","#1f1714",10,{vary:.05,relief:0});M.slope=std("#d0b09d",.62);tile(M.slope,[72,208],"#d0b09d","#2d2320",9,{gloss:.03});tile(M.edge,[72,208],"#a78a7e","#2d2320",9);tile(M.band,[72,208],"#a38a7a","#1e1816",20,{vary:.03,relief:0});
  tile(M.brick,[140,140],"#775e54","#5b4138",9,{vary:.10});tile(M.brown,[140,140],"#5f4038","#33241f",9,{vary:.08});tile(M.plinth,[238,238],"#8f7467","#3d302b",13,{vary:.08});tile(M.paving,[140,140],"#775246","#5e4238",8,{vary:.10});
  tile(M.tread,[1200,600],"#b2847a","#94695f",6,{vary:.05,gloss:0});tile(M.grate,[42,700],"#5a544c","#171513",16,{vary:.06});tile(M.cap,[72,72],"#bfa297","#2d2320",9,{relief:0,gloss:0});tile(M.floor,[200,200],"#5b4a37","#1f1a15",20,{vary:.16});tile(M.roof,[300,300],"#cfa588","#93806f",10,{vary:.05});
  clad.glass(M.glass,{sky:"#5f6d73",up:"#3f4a50",town:"#191c1d",mirror:.42,pane:[1.45,2.4],at:[0,.75],joint:0,line:"#1c1e1f",tilt:.12,bow:.2});
  clad.glass(M.sky,{sky:"#8fa1aa",up:"#74868f",town:"#2b3338",mirror:.6,pane:[2,2.6],at:[0,0],joint:0,line:"#1c1e1f",tilt:.12,bow:.2});

  // The dome's skin, computed from the grid of nodes: strips between them, discs on them, square tiles in every diamond.
  M.shell=std("#b0aca5",.78);M.shell.defines={...M.shell.defines,USE_UV:""};
  hk.shader(M.shell,"space-dome-v2"+(far?"far":""),`{
    vec2 g=vUv,px=max(fwidth(g),vec2(1e-5));float lat=${D.P0.toFixed(4)}+${D.STEP.toFixed(5)}*g.y,c=2./(exp(lat)+exp(-lat)),W=4.07*c,V=${(D.R*D.STEP).toFixed(4)}*c;
    float p=max(px.x*W,px.y*V)*.55+1e-4,s1=g.x+.5*g.y-.5,s2=g.x-.5*g.y-.5,n1=floor(s1+.5),n2=floor(s2+.5),G=length(vec2(1./W,.5/V)),L=length(vec2(.5*W,V));
    float d1=abs(s1-n1)/G,d2=abs(s2-n2)/G;vec2 far_=vec2((s1-n1+s2-n2)*.5*W,(s1-n1-s2+n2)*V);float disc=length(far_);
    vec2 cell=vec2(floor(s1),floor(s2));float seed=sHash(cell),t=asin(tanh(lat))*${D.R.toFixed(2)};
    vec2 m=vec2((g.x-(cell.x+cell.y+1.)*.5-.5)*W,t+seed*.03),S=vec2(.1);
    float strip=1.-smoothstep(.052-p,.052+p,min(d1,d2)),edge=max(sLine(d1-.055,.009,p),sLine(d2-.055,.009,p));
    float cross_=max((1.-smoothstep(.052-p,.052+p,d1))*sRule(s2*L,.335,.008,p),(1.-smoothstep(.052-p,.052+p,d2))*sRule(s1*L,.335,.008,p));
    float joint=max(sRule(m.x,S.x,.011,p),sRule(m.y,S.y,.011,p));joint=mix(joint,cross_,strip);joint=max(joint,edge);
    float round_=1.-smoothstep(.098-p,.098+p,disc);joint=mix(joint,0.,round_);joint=max(joint,sLine(disc-.102,.010,p));
    float near_=1.-smoothstep(.02,.07,p);vec2 id=floor(m/S);float one=sHash(id+cell*13.7);
    // Rain has run down the shell for forty years: long streaks, thicker towards the foot, and darker patches lying across it.
    float run=g.x*4.07,low=1.-smoothstep(1.,11.,g.y);
    float streak=.3*sWave(vec2(run*3.1,g.y*.22))+.35*sWave(vec2(run*8.3,g.y*.35+3.))+.35*sWave(vec2(run*21.,g.y*.6+7.));
    float dirt=smoothstep(.42,.85,streak)*(.35+.65*low)*(.45+.55*smoothstep(.3,.7,sWave(vec2(run*.13,g.y*.31+2.)))),patch_=smoothstep(.5,.85,sWave(vec2(run*.10,g.y*.55))*.65+sWave(vec2(run*.31,g.y*1.3+4.))*.35);${far?"":"if(hkPos.x<6.&&hkPos.z>-4.85&&hkPos.z<18.&&hkPos.y<8.25){dirt=0.;patch_=0.;}float under=(1.-smoothstep(-1.,4.,hkPos.x))*(1.-smoothstep(-5.2,-4.8,hkPos.z))*(1.-smoothstep(6.5,8.5,hkPos.y));dirt*=1.-.6*under;patch_*=1.-.8*under;outgoingLight=mix(outgoingLight,diffuseColor.rgb*(.08+.25*sDay),.85*under);"}
    vec3 tone=vec3(1.+(one-.5)*.09*near_)*mix(vec3(1.),vec3(.66,.63,.58),dirt*.45)*mix(vec3(1.),vec3(.80,.81,.81),patch_*.6)*(1.-.30*strip*smoothstep(.02,.09,p)-.10*max(edge,round_)*smoothstep(.02,.06,p));
    vec3 dn=normalize((hkLocal*vec4(inverseTransformDirection(normal,viewMatrix),0.)).xyz),eye=sAtlas?sEye:cameraPosition,see=normalize((hkLocal*vec4(hkWorld-eye,0.)).xyz);
    vec3 r=reflect(see,normalize(dn+.05*near_*vec3(one-.5,sHash(id+7.)-.5,sHash(id+3.)-.5)));float facing=abs(dot(dn,see)),gloss=(.035+.42*pow(1.-facing,4.)*(1.-.6*max(dn.y,0.)))*(1.-joint)*(1.-.5*dirt);
    vec3 above=mix(vec3(.38,.39,.40),vec3(.80,.82,.84),smoothstep(-.1,.6,r.y))*sDay;
    float g_=dot(outgoingLight,vec3(.3,.59,.11));outgoingLight=mix(outgoingLight,vec3(g_),.6)*mix(vec3(1.02,1.,.965),vec3(1.),smoothstep(.12,.45,g_));outgoingLight=mix(mix(outgoingLight*tone,above,gloss),outgoingLight*vec3(.24,.23,.22),joint*.95);
    // The floodlights in the trough, one every 1.1 m.
    float lamp=.72+.28*cos(run*5.7),up=hkPos.y-.3;outgoingLight+=vec3(1.,.62,.24)*(1.-smoothstep(.25,.75,sDay))*(1.25*exp(-max(up,0.)*.85)*mix(lamp,1.,smoothstep(.5,2.5,up))+.10*exp(-max(up,0.)*.22))*mix(1.,.35,joint);
    vec3 in_=(hkLocal*vec4(eye,1.)).xyz;bool sIn=in_.x>-21.4&&in_.x<6.&&in_.z>-4.9&&in_.z<18.3&&in_.y<8.3;
    ${HALL_LIGHT.replace("+diffuseColor.rgb","+(1.-.7*joint)*diffuseColor.rgb").replace("hkPos.y<9.15","hkPos.y<(sIn?12.:9.15)")+(HALL_LIGHT&&window.SpaceMuseumHall.shell)}
  }`,{sDay:hk.strength,sEye:{value:hk.view.eye},sAtlas:hk.view.onMap},`uniform mat4 hkLocal;uniform float sDay;uniform vec3 sEye;uniform bool sAtlas;
    float sHash(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float sWave(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(sHash(i),sHash(i+vec2(1.,0.)),f.x),mix(sHash(i+vec2(0.,1.)),sHash(i+1.),f.x),f.y);}
    float sLine(float d,float j,float w){return (1.-smoothstep(.5*j,.5*j+w,abs(d)))*min(1.,j/w+.15);}
    float sRule(float x,float P,float j,float w){float d=abs(fract(x/P+.5)-.5)*P;return mix(clamp(min(d+w,.5*j)-max(d-w,-.5*j),0.,2.*w)/(2.*w),j/P,smoothstep(.45,.9,2.*w/P));}`);

  // ---- polygons are gathered by group and material and become one mesh each
  const sheets=new Map();
  function face(parent,material,pts,uv){
    const key=parent.uuid+material.uuid;if(!sheets.has(key))sheets.set(key,{parent,material,p:[],uv:[]});const s=sheets.get(key);
    for(let i=1;i<pts.length-1;i++)for(const k of [0,i,i+1]){s.p.push(...pts[k].slice(0,3));s.uv.push(...uv[k]);}
  }
  // An upright wall between two plan points, seen from outside from left to right; u in metres so that the tiles run on.
  const wall=(g,m,a,b,y0,y1,u=0)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),p=y=>Array.isArray(y)?y:[y,y],[ya,yb]=p(y0),[za,zb]=p(y1);face(g,m,[[a[0],ya,a[1]],[b[0],yb,b[1]],[b[0],zb,b[1]],[a[0],za,a[1]]],[[u,ya],[u+l,yb],[u+l,zb],[u,za]]);return u+l;};
  const flat=(g,m,poly,y,down=false)=>{const v=poly.map(p=>new T.Vector2(p[0],p[1])),h=Array.isArray(y)?y:poly.map(()=>y);for(const t of T.ShapeUtils.triangulateShape(v,[])){let q=t;const [a,b,c]=t.map(i=>poly[i]),turn=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);if((turn>0)!==down)q=[t[0],t[2],t[1]];face(g,m,q.map(i=>[poly[i][0],h[i],poly[i][1]]),q.map(i=>poly[i]));}};
  const box=(g,m,x0,x1,y0,y1,z0,z1,top=m)=>{wall(g,m,[x0,z1],[x1,z1],y0,y1,x0);wall(g,m,[x1,z1],[x1,z0],y0,y1,-z1);wall(g,m,[x1,z0],[x0,z0],y0,y1,-x1);wall(g,m,[x0,z0],[x0,z1],y0,y1,z0);flat(g,top,[[x0,z0],[x1,z0],[x1,z1],[x0,z1]],y1);flat(g,m,[[x0,z0],[x1,z0],[x1,z1],[x0,z1]],y0,true);};
  const prism=(g,m,poly,y0,y1,top=m,under=true)=>{const area=poly.reduce((s,p,i)=>{const q=poly[(i+1)%poly.length];return s+p[0]*q[1]-q[0]*p[1];},0),r=area>0?[...poly].reverse():poly;let u=0;r.forEach((p,i)=>u=wall(g,m,p,r[(i+1)%r.length],y0,y1,u));flat(g,top,poly,y1);if(under)flat(g,m,poly,y0,true);};
  const offset=(path,d)=>path.map((p,i)=>{const a=path[Math.max(0,i-1)],b=path[Math.min(path.length-1,i+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]);return [p[0]+(b[1]-a[1])/l*d,p[1]-(b[0]-a[0])/l*d];});   // to the right of the direction = inside, for a wall seen from left to right
  const smooth=(pts,n)=>new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(p[0],0,p[1])),false,"centripetal").getSpacedPoints(n).map(p=>[p.x,p.z]);
  const round=new Map(),rod=(g,m,a,b,r,sides=far?5:8)=>{const key=g.uuid+m.uuid+sides;if(!round.has(key))round.set(key,{g,m,sides,list:[]});round.get(key).list.push([a,b,r]);};

  // ---- dome
  {
    const rows=[];for(let v=-.17;v<12;v+=far?1:.5)rows.push(v);rows.push(...(far?[12,14,17,21,26,34]:[12,13,14,15.5,17,19,21,24,28,34,42]));const n=far?72:144,p=[],nn=[],uv=[],idx=[];
    for(const v of rows)for(let i=0;i<=n;i++){const y=v<0?D.BASE:Math.min(CROWN,level(v)),q=i/n*D.N,a=dome(q,y),k=a[3];p.push(a[0],a[1],a[2]);nn.push(k[0]*D.along[0]+k[1]*D.across[0],k[2],k[0]*D.along[1]+k[1]*D.across[1]);uv.push(q,v);}
    const w=n+1;for(let j=0;j<rows.length-1;j++)for(let i=0;i<n;i++){const a=j*w+i;idx.push(a,a+1,a+w,a+1,a+w+1,a+w);}
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("normal",new T.Float32BufferAttribute(nn,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.setIndex(idx);
    const m=new T.Mesh(g,M.shell);m.name="space_museum_dome_skin";shell.add(m);
  }
  const strip=(g,m,a,b,ya,yb,u=0,k=1)=>{for(let i=1,s=u;i<a.length;i++){const l=Math.hypot(a[i][0]-a[i-1][0],a[i][1]-a[i-1][1]),w=Math.hypot(b[i][0]-a[i][0],b[i][1]-a[i][1])+Math.abs(yb-ya);face(g,m,[[a[i-1][0],ya,a[i-1][1]],[a[i][0],ya,a[i][1]],[b[i][0],yb,b[i][1]],[b[i-1][0],yb,b[i-1][1]]],[[s,0],[s+l,0],[s+l,w],[s,w]]);s+=l;}};

  // ---- the trough of floodlights round its foot, and the pool
  const TROUGH={runs:[[11.6,24.7],[26.5,40.6]],kerb:.28,grate:.85,top:1.4,y:.55},POOL=[[-5,33.4],[.6,38.8],[29.6,38.7],[45.9,27],[45.4,-12.7],[34.9,-27.1],[3.2,-28.5]],BANK=[[-2.9,-22.7],[-3.3,-21.2],[-4.1,-19.1],[-5.5,-15.7],[-6.6,-11.8],[-7.1,-8],[-5,-4.9]],WATER=.05,RIM={y:.5,w:.68};
  const foot=(out,run=TROUGH.runs[0],n=far?30:76)=>Array.from({length:n+1},(_,i)=>{const q=lerp(...run,i/n),a=dome(q,1.7),k=dome(q,1.7)[3],l=Math.hypot(k[0],k[1]);const e=Math.min(1,Math.sqrt((run[0]<20?i:n-i)/n*12)),o=out>.3?.3+(out-.3)*e:out;return at0(a,k[0]/l*o,k[1]/l*o);});
  function at0(a,du,dv){return [a[0]+du*D.along[0]+dv*D.across[0],a[2]+du*D.along[1]+dv*D.across[1]];}
  for(const run of TROUGH.runs){
    const [a,b,c,d]=[-.05,TROUGH.kerb,TROUGH.grate,TROUGH.top].map(o=>foot(o,run));          // the walk runs west, south, east, north: outside lies on its left
    strip(pool,M.brick,b,a,.27,.27);strip(pool,M.brick,c,b,.10,.10);strip(pool,M.grate,offset(c,.05),offset(b,-.02),.13,.13);
    strip(pool,M.brick,c.slice().reverse(),c.slice().reverse(),.1,TROUGH.y);strip(pool,M.brick,d,c,TROUGH.y,TROUGH.y);strip(pool,M.brick,d,d,-.14,TROUGH.y);
    for(const e of [0,a.length-1]){const p=[c[e],d[e]];if(e)p.reverse();wall(pool,M.brick,p[0],p[1],-.14,TROUGH.y);}
  }
  {
    // The rim: square tiles, a seat towards the pavement.
    const foot2=offset(POOL,.09),inner=offset(POOL,RIM.w).map((p,i)=>i===0?[-5+RIM.w,33.2]:p);let u=0;
    for(let i=1;i<POOL.length;i++){const A=POOL[i-1],B=POOL[i],a_=inner[i-1],b_=inner[i];const A2=foot2[i-1],B2=foot2[i];wall(pool,M.brown,A2,B2,-.05,.23,u);face(pool,M.slot,[[B[0],.23,B[1]],[A[0],.23,A[1]],[A2[0],.23,A2[1]],[B2[0],.23,B2[1]]],[[0,0],[1,0],[1,1],[0,1]]);u=wall(pool,M.brown,A,B,.23,RIM.y,u);wall(pool,M.brown,b_,a_,-.14,RIM.y,-u);const l=Math.hypot(B[0]-A[0],B[1]-A[1]),t=[(B[0]-A[0])/l,(B[1]-A[1])/l],q=p=>[(p[0]-A[0])*t[0]+(p[1]-A[1])*t[1],(p[0]-A[0])*t[1]-(p[1]-A[1])*t[0]];face(pool,M.brick,[[A[0],RIM.y,A[1]],[B[0],RIM.y,B[1]],[b_[0],RIM.y,b_[1]],[a_[0],RIM.y,a_[1]]],[A,B,b_,a_].map(q));}
    const bed=[[-5,15.9],...POOL,...BANK.slice(0,3),[-6.6,-11.8],[-7.2,-8],[-7.4,-5.2],[5,-5]];
    flat(pool,M.floor,bed,-.13);
    const v=bed.map(p=>new T.Vector2(p[0],p[1])),pos=[],uv=[];for(const t of T.ShapeUtils.triangulateShape(v,[])){const [a,b,c]=t.map(i=>bed[i]),turn=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);for(const i of turn>0?[t[0],t[2],t[1]]:t){pos.push(bed[i][0],0,bed[i][1]);uv.push(...bed[i]);}}
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
    // From afar: brown water that takes the sky towards the edge of sight. From near by, close/space-water.js.
    if(far)hk.shader(M.water,"space-pool-far",`{vec3 see=normalize((hkLocal*vec4(hkWorld-(wAtlas?wEye:cameraPosition),0.)).xyz);vec2 q=hkPos.xz;float a=sin(q.x*.31+sin(q.y*.23)*2.)*sin(q.y*.27+q.x*.11);
      outgoingLight=mix(outgoingLight*(1.+.10*a),vec3(.42,.40,.36)*wDay,clamp(.05+.9*pow(1.-abs(see.y),4.)+.04*a,0.,1.));}`,{wDay:hk.strength,wEye:{value:hk.view.eye},wAtlas:hk.view.onMap},"uniform mat4 hkLocal;uniform float wDay;uniform vec3 wEye;uniform bool wAtlas;");
    const water=new T.Mesh(g,M.water);water.position.y=WATER;water.name="space_museum_pool_water";water.userData.ground=true;pool.add(water);
    // Behind the pool in the south-west: a dark brick bank, and two round drums standing in the water.
    wall(pool,M.brown,[-5,33.4],[-5,21],-.05,.95);wall(pool,M.brown,[-4.45,20.8],[-4.45,33.2],-.14,.95);wall(pool,M.brown,[-4.45,33.2],[-5,33.4],-.14,.95);flat(pool,M.brick,[[-5,20.8],[-4.45,20.8],[-4.45,33.2],[-5,33.4]],.95);
    for(const [x,z,r,h] of [[-3.4,20.5,1.4,1.05],[-1.8,28.8,.85,.55]]){const n=far?12:28,c=Array.from({length:n},(_,i)=>[x+r*Math.cos(i/n*Math.PI*2),z+r*Math.sin(i/n*Math.PI*2)]);prism(pool,M.brown,c,-.14,h,M.brick,false);}
  }

  // ---- ★ the spiral stair: two upright ribbons of tile on one path, plastered below
  const S={x:41.4,z:-5.3,out:2.4,in:1.08,a0:135,sweep:295,run:4.55,floor:[.5,4.55]};
  const rise=t=>t,floorAt=t=>lerp(...S.floor,rise(t)),topAt=t=>floorAt(t)+.97+.18*t,soft=v=>.46+.5*(v+Math.sqrt(v*v+.12)),underAt=t=>soft(topAt(t)-1.91),underIn=t=>soft(topAt(t)-2.45);
  {
    const n=far?40:92,line=r=>{const p=[];for(let i=0;i<=n;i++){const f=(S.a0+S.sweep*i/n)*Math.PI/180;p.push([S.x+r*Math.cos(f),S.z+r*Math.sin(f),i/n]);}const f=(S.a0+S.sweep)*Math.PI/180,e=p.at(-1);p.push([e[0]-Math.sin(f)*S.run,e[1]+Math.cos(f)*S.run,1]);return p;};
    const W=.13,o0=line(S.out),o1=line(S.out-W),i1=line(S.in+W),i0=line(S.in),q=(p,y)=>[p[0],y,p[1]];
    const ribbon=(m,a,flip,y0,y1,cap)=>{for(let i=1,s=0;i<a.length;i++){const p=a[i-1],r=a[i],l=Math.hypot(r[0]-p[0],r[1]-p[1]),v=[q(p,y0(p[2])),q(r,y0(r[2])),q(r,y1(r[2])),q(p,y1(p[2]))],t=cap?[[s,0],[s+l,0],[s+l,.072],[s,.072]]:[[s,v[0][1]],[s+l,v[1][1]],[s+l,v[2][1]],[s,v[3][1]]];face(stair,m,flip?[v[1],v[0],v[3],v[2]]:v,flip?[t[1],t[0],t[3],t[2]]:t);s+=l;}};
    const lay=(m,a,b,h,down,k=1,hb=h)=>{for(let i=1,s=0;i<a.length;i++){const l=Math.hypot(a[i][0]-a[i-1][0],a[i][1]-a[i-1][1])*k,v=[q(a[i-1],h(a[i-1][2])),q(a[i],h(a[i][2])),q(b[i],hb(b[i][2])),q(b[i-1],hb(b[i-1][2]))],w=Math.hypot(b[i][0]-a[i][0],b[i][1]-a[i][1]),t=[[s,0],[s+l,0],[s+l,w],[s,w]];face(stair,m,down?v:[v[1],v[0],v[3],v[2]],down?t:[t[1],t[0],t[3],t[2]]);s+=l;}};
    // Walking up, the outer ribbon is on the left: its outside faces left.
    ribbon(M.wall,o0,true,underAt,topAt);ribbon(M.wall,o1,false,floorAt,topAt);ribbon(M.wall,i1,true,floorAt,topAt);ribbon(M.wall,i0,false,underIn,topAt);
    lay(M.edge,o0,o1,topAt,false);lay(M.edge,i1,i0,topAt,false);if(far)lay(M.plaster,o0,i0,underAt,true,1,underIn);S.under=[underAt,underIn];S.ribbon=ribbon;
    if(far)lay(M.paving,o1,i1,floorAt,false);
    for(const [a,b] of [[o0,o1],[i1,i0]])wall(stair,M.wall,[a[0][0],a[0][1]],[b[0][0],b[0][1]],.46,topAt(0));
    // The bridge from the pavement and the landing under the stair.
    prism(stair,M.brown,[[45.8,-5.25],[44.05,-5.45],[42.6,-4.95],[41,-5.6],[39.2,-7.1],[36.6,-6.6],[37.6,.2],[39.7,-.3],[40.6,-2],[45.8,-2.3]],-.14,RIM.y+.02,M.paving,false);
    prism(stair,M.brown,[[45.4,-5.3],[46.35,-5.3],[46.35,-4.95],[45.4,-4.95]],-.05,RIM.y+.02,M.paving,false);
    for(const [x,h] of [[46.55,.17],[46.12,.335]])box(stair,M.brick,45.4,x,-.05,h,-4.95,-2.45,M.paving);
    S.lines={o0,o1,i1,i0};
  }
  // Doors into the dome: black, the lower one on the landing with a vent above it, the upper one at the end of the stair.
  const hole=(g,m,q0,q1,y0,y1,out=.03)=>{const n=far?2:4;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const p=(a,b)=>dome(lerp(q0,q1,a/n),lerp(y0,y1,b/n),out).slice(0,3);face(g,m,[p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1)],[[i,j],[i+1,j],[i+1,j+1],[i,j+1]]);}};
  const DOOR={low:[25.36,25.72,.5,2.42],vent:[25.4,25.62,2.72,2.96],up:[25.42,25.69,4.55,7.1]};
  hole(shell,M.dark,...DOOR.low);hole(shell,M.dark,...DOOR.vent);hole(shell,M.dark,...DOOR.up);

  // ---- the hanging walls: tile on both sides, three bands on the outer face
  const H={top:11.07,foot:3.56,slot:[8.33,8.41],band:[6.25,7.03],low:[4.84,4.92],roof:9.2,box:8.2,t:.42},HS={...H,top:10.3,foot:3.15,slot:[7.48,7.56],band:[5.6,6.28],low:[4.28,4.36]};
  function screen(path,{from=1.25,to=1e9,ends=[true,true],h:V=H}={}){
    const foot=V.foot,inn=offset(path,H.t),deep=offset(path,.09);let u=0;const len=[0];for(let i=1;i<path.length;i++)len.push(len[i-1]+Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]));
    for(let i=1;i<path.length;i++){
      const a=path[i-1],b=path[i],l=len[i]-len[i-1],cut=[0,1];for(const e of [from,Math.min(to,len.at(-1))])if(e>len[i-1]+.01&&e<len[i]-.01)cut.push((e-len[i-1])/l);cut.sort((x,y)=>x-y);
      for(let k=1;k<cut.length;k++){
        const m=(p,r,t)=>[lerp(p[0],r[0],t),lerp(p[1],r[1],t)],A=m(a,b,cut[k-1]),B=m(a,b,cut[k]),C=m(deep[i-1],deep[i],cut[k-1]),E=m(deep[i-1],deep[i],cut[k]),U=len[i-1]+cut[k-1]*l,mid=len[i-1]+(cut[k-1]+cut[k])/2*l,on=mid>from&&mid<to;
        if(!on){wall(wing,M.wall,A,B,foot,V.top,U);continue;}
        let y=foot;for(const [s,mat] of [[V.low,M.slot],[V.band,M.band],[V.slot,M.slot]]){
          wall(wing,M.wall,A,B,y,s[0],U);wall(wing,mat,C,E,s[0],s[1],U);for(const [h,down] of [[s[0],false],[s[1],true]]){const p=down?[B,A,C,E]:[A,B,E,C];face(wing,down?M.slot:mat,p.map(e=>[e[0],h,e[1]]),[[0,0],[.1,0],[.1,.1],[0,.1]]);}y=s[1];}
        wall(wing,M.wall,A,B,y,V.top,U);
        if(Math.abs(U-from)<.02)for(const [s,mat] of [[V.low,M.slot],[V.band,M.band],[V.slot,M.slot]])wall(wing,mat,A,C,s[0],s[1]);
      }
      wall(wing,M.wall,inn[i],inn[i-1],foot,V.top,-len[i]);u=len[i-1];const cap=[[a[0],a[1]],[b[0],b[1]],inn[i],inn[i-1]],t=[[u,0],[u+l,0],[u+l,H.t],[u,H.t]];
      face(wing,M.edge,cap.map(e=>[e[0],V.top,e[1]]),t);face(wing,M.edge,[1,0,3,2].map(e=>[cap[e][0],foot,cap[e][1]]),[1,0,3,2].map(e=>t[e]));
    }
    if(ends[0])wall(wing,M.edge,inn[0],path[0],foot,V.top);if(ends[1])wall(wing,M.edge,path.at(-1),inn.at(-1),foot,V.top);
    return inn;
  }
  const ARC=[[-21.6,-5.12],[-19,-5.5],[-17.4,-6.1],[-15.1,-7.9],[-13.25,-10.7],[-12,-12.9],[-10.75,-15.6],[-9.2,-19],[-7.05,-23.9]],KY=far?18:44;
  // From the north, left to right: the free end by the pillar, the hollow curve, then straight on to the west.
  const north=[...smooth(ARC.slice().reverse(),KY),[-45.2,-4.8]],nIn=screen(north,{from:.5,to:41.5,ends:[true,false]});
  const south=[[-44.8,21.7],[1.2,21.7],...smooth([[2.4,21.75],[4.4,22.25],[7.2,24]],far?5:12)];
  const sLen=south.reduce((s,p,i)=>i?s+Math.hypot(p[0]-south[i-1][0],p[1]-south[i-1][1]):0,0);screen(south,{from:1.2,to:sLen-.35,ends:[true,false],h:HS});
  {   // the pier that ends the south wall stands above it
    const [a,b]=[south.at(-2),south.at(-1)],l=Math.hypot(b[0]-a[0],b[1]-a[1]),t=[(b[0]-a[0])/l,(b[1]-a[1])/l],n=[t[1],-t[0]],P=(s,d)=>[b[0]+t[0]*s+n[0]*d,b[1]+t[1]*s+n[1]*d];
    prism(wing,M.wall,[P(-.05,-.06),P(.42,-.06),P(.42,.95),P(-.05,.95)],HS.foot-.05,10.75,M.edge);
  }
  // West end: one blank wall over an open ground floor.
  wall(wing,M.wall,[-45.2,-4.8],[-44.8,21.7],[H.foot,HS.foot],[H.top,HS.top]);wall(wing,M.wall,[-44.4,21.3],[-44.8,-4.4],9.1,[HS.top,H.top]);flat(wing,M.edge,[[-45.2,-4.8],[-44.8,-4.4],[-44.4,21.3],[-44.8,21.7]],[H.top,H.top,HS.top,HS.top]);
  // Roof, soffit, and the floors one sees from below.
  const E_=[[-.5,-19.1],[-1.8,-17.3],[-3.2,-14.8],[-4.1,-12.3],[-4.7,-8.7],[-5,-6.1],[-5,-4.3]],east=far?E_:smooth(E_,18);
  const deck=[...nIn.slice(0).reverse().filter(p=>p[1]>-19.1||p[0]<-12),[-8.35,-19.1],...east,...Array.from({length:far?6:12},(_,i)=>{const n=far?6:12,a=dome(lerp(5.1,10.5,i/(n-1)),H.roof,-.25);return [a[0],a[2]];}),[2.2,15.9],[-5.6,15.9],[-6.4,21.3],[-44.4,21.3]].map(p=>[p[0],p[1]]);
  flat(roof,M.roof,deck,H.roof);
  flat(entrance,M.soffit,[[-8.35,-19.1],...east,[-15.6,-4.3],...nIn.filter(p=>p[1]>-19&&p[1]<-9).reverse()],H.box,true);
  {const p=[[-45.2,-4.8],[-15.6,-5.2],[-15.6,-2.9],[-43,-2.2],[-43,14.7],[-21,14.7],[-21,18.4],[-6,18.4],[-6,21.3],[-44.8,21.7]];flat(wing,M.soffit,p,p.map(([,z])=>lerp(H.foot,HS.foot,(z+4.8)/26.5)+.02),true);}
  // The bridge over the entrance: its north face, and the parapet that hollows out along the dome.
  wall(entrance,M.wall,[-.5,-19.1],[-8.75,-19.1],H.box,H.top);
  for(let i=1,u=0;i<east.length;i++){const a=east[i-1],b=east[i],inn=offset(east,.38);u=wall(entrance,M.wall,b,a,H.box,H.top,-u-3);wall(entrance,M.wall,inn[i-1],inn[i],H.roof,H.top);flat(entrance,M.edge,[a,b,inn[i],inn[i-1]],H.top);}
  wall(entrance,M.wall,[-8.4,-18.7],[-.9,-18.7],H.roof,H.top);flat(entrance,M.edge,[[-8.6,-19.1],[-.5,-19.1],[-.9,-18.7],[-8.4,-18.7]],H.top);
  wall(entrance,M.wall,[-3.4,-4.3],[-5,-4.3],H.box,H.top);

  // ---- ★ the pillar: one upright slab with its foot in the water
  {const A=[-1.6,-20.95],n=[-.473,.881],w=[.92,.392],P=(s,d)=>[A[0]+n[0]*s-w[0]*d,A[1]+n[1]*s-w[1]*d];prism(entrance,M.wall,[P(0,0),P(0,.47),P(2.28,.47),P(2.28,0)],-.14,15.55,M.edge,false);}

  // ---- ★ the link to the dome behind the pier, the well inside it, and the glass under the hanging wall
  {
    const a=[6.35,23.35],b=[8.7,21.7],p=t=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)],k=offset([a,b],1.1),i=t=>[lerp(k[0][0],k[1][0],t),lerp(k[0][1],k[1][1],t)],o=.3;
    wall(wing,M.edge,a,b,8,9.15);wall(wing,M.edge,p(o),b,5,8,1);wall(wing,M.edge,a,b,3.7,5);wall(wing,M.wall,i(0),i(o),6.45,8);wall(wing,M.glass,i(0),i(o),5,6.45);wall(wing,M.edge,i(o),p(o),5,8);
    flat(wing,M.edge,[a,b,i(1),i(0)],9.15);wall(wing,M.edge,i(1),i(0),5,9.15);flat(wing,M.soffit,[a,b,i(1),i(0)],3.7,true);flat(wing,M.brick,[a,p(o),i(o),i(0)],5);
    // The roof stops at a low wall; between it and the hanging wall the well is open to the sky.
    wall(wing,M.edge,[-5.6,15.75],[4.6,16.15],3.2,10);flat(wing,M.edge,[[-5.6,15.75],[4.6,16.15],[4.5,15.8],[-5.6,15.4]],10);wall(wing,M.edge,[4.5,15.8],[-5.6,15.4],H.roof,10);
    if(far){wall(wing,M.glass,[-6.4,17.9],[5,17.9],.9,3.4);wall(wing,M.glass,[-44.4,18.4],[-6.4,18.4],-.05,HS.foot+.06);}
    wall(wing,M.edge,[-5.6,21.3],[-5.6,15.8],HS.foot,H.roof+.02);
    flat(ground,M.brown,[[-6.4,17.85],[5,17.85],[5,18.4],[2.8,19],[-4.4,20.9],[-6.4,20.9]],.9);wall(ground,M.brown,[-4.45,20.8],[3,18.9],-.14,.9);wall(ground,M.brown,[3,18.9],[5,18.3],-.14,.9);
  }
  // Mast and column in one line, dark red.
  rod(wing,M.post,[-4.1,1,20.1],[-4.1,HS.foot+.1,20.1],.2,far?6:16);rod(wing,M.post,[-4.1,3.2,20.4],[-4.1,14.6,20.4],.075);

  // ---- ★ the wedge of roof light: tiled slope to the north, raking glass to the south
  {
    const lo=[[-16.3,H.roof,4.8],[-6.3,H.roof,9.4]],hi=[[-21.5,15.5,16.5],[-6.5,15.5,16]],gl=[[-21.8,10.9,20.4],[-10.2,10.9,20.1]],len=Math.hypot(5.2,5.8,11.7);
    face(roof,M.slope,[lo[1],lo[0],hi[0],hi[1]],[[0,0],[-11,0],[-15,len],[0,len]]);
    const dn=(p,d=.34)=>[p[0],p[1]-d,p[2]];face(roof,M.soffit,[dn(lo[0]),dn(lo[1]),dn(hi[1]),dn(hi[0])],[[0,0],[1,0],[1,1],[0,1]]);
    for(const [a,b] of [[hi[0],hi[1]],[hi[1],lo[1]],[lo[0],hi[0]]])face(roof,M.edge,[dn(a),dn(b),b,a],[[0,0],[12,0],[12,.34],[0,.34]]);
    const a=dn(hi[0],.5),b=dn(hi[1],.5);face(roof,M.sky,[gl[0],gl[1],b,a],[[0,0],[12,0],[15,6],[0,6]]);
    face(roof,M.sky,[gl[1],[-6.4,H.roof,16.2],b],[[0,0],[5,0],[5,6]]);face(roof,M.sky,[[-6.4,H.roof,16.2],dn(lo[1]),b],[[0,0],[6,0],[0,6]]);
    face(roof,M.sky,[dn(lo[0]),[-21.6,H.roof,16.7],a],[[0,0],[12,0],[12,6]]);face(roof,M.sky,[[-21.6,H.roof,16.7],[gl[0][0],H.roof,gl[0][2]],gl[0],a],[[0,0],[4,0],[4,1],[0,6]]);
    wall(roof,M.edge,[-21.8,20.45],[-10.2,20.15],H.roof,10.95);
    for(let i=0;i<8;i++){const t=i/7,p=[lerp(gl[0][0],gl[1][0],t),gl[0][1]+.08,lerp(gl[0][2],gl[1][2],t)],r=[lerp(a[0],b[0],t),a[1]+.12,lerp(a[2],b[2],t)];rod(roof,M.steel,p,r,.09,4);}
  }
  // Low walls on the roof: the lower corner in the north-west, a small wall by the bridge, plant boxes (their form is a guess).
  {
    const a=[-25,.2],b=[-41.4,10.2];wall(roof,M.wall,a,b,H.roof,10.7);wall(roof,M.wall,offset([a,b],.35)[1],offset([a,b],.35)[0],H.roof,10.7);flat(roof,M.edge,[a,b,offset([a,b],.35)[1],offset([a,b],.35)[0]],10.7);
    for(const [x,z,w,d,h] of [[-39,9.3,2.2,1.5,1.6],[-36.8,7.7,1.9,1.4,1.5],[-42.5,18.7,2,1.5,1.7]])box(roof,M.soffit,x-w/2,x+w/2,H.roof,H.roof+h,z-d/2,z+d/2);
  }

  // ---- the forecourt: steps, platform, three-cornered plinth, name wall
  const Y=.75,STEPS=Array.from({length:6},(_,i)=>[[-2.9-.12*i,-28.7+.58*i],[-10.15+.25*i,-28.85+.6*i],[-16.1+1.03*i,-24.7+.62*i]]);
  const LAWN=[[-15.9,-24.5],[-19.4,-20.6],[-24.5,-16.9],[-29.5,-13.2],[-43.4,-5.8],[-43.4,-4.6],[-23,-4.3],[-18.3,-4.3],[-16.3,-5.6],[-14.1,-7.6],[-11.2,-14.6],[-9.9,-16.9],[-7.3,-18.5],[-11,-21.5]],NAME={a:[-9.9,-16.95],b:[-17,-15.95],deep:1.9,top:3.25};
  {
    STEPS.forEach((s,i)=>{const h=.125*(i+1),n=STEPS[i+1];for(let k=1;k<3;k++){const a=s[k-1],b=s[k],o=offset(s,-.03).slice(k-1,k+1),q=offset(s,.05).slice(k-1,k+1);wall(entrance,M.step,a,b,h-.125,h-.04);wall(entrance,M.strip,o[0],o[1],h-.04,h+.018);flat(entrance,M.strip,[o[0],o[1],q[1],q[0]],h+.018);}
      if(n)flat(entrance,M.tread,[...s,...[...n].reverse()],h);else flat(entrance,M.tread,[...s,...LAWN.slice(8,13).reverse(),[-15.4,-5.3],[-15.4,-4.9],...[...BANK].reverse()],h);
      if(n)wall(entrance,M.step,n[2],s[2],-.02,h);});
    wall(entrance,M.brown,[-2.6,-4.9],[-5.2,-4.9],-.14,Y);
    prism(entrance,M.plinth,[[3.2,-28.5],[-2.7,-28.7],[-2.9,-22.7]],-.14,1.2,M.plinth,false);
    for(let i=1,u=0;i<BANK.length;i++)u=wall(entrance,M.brown,BANK[i],BANK[i-1],-.14,Y,u);
    const [a,b]=[NAME.a,NAME.b],q=offset([a,b],NAME.deep);prism(entrance,M.wall,[a,b,q[1],q[0]],-.05,NAME.top,M.edge,false);
  }
  {const e=[[-16.3,-5.6],[-14.1,-7.6],[-11.2,-14.6],[-9.9,-16.9]];for(let i=1;i<e.length;i++){wall(ground,M.brick,e[i],e[i-1],.3,Y);wall(ground,M.brick,e[i-1],e[i],.3,Y);}}
  // Glass of the entrance hall, tall, dark, at the back of the porch; on the ground floor a tiled wall with posters goes on westwards.
  const HALL={z:-4.9,x:[-15.4,-5],door:[-13.6,-10.9],y1:H.box};
  if(far)wall(entrance,M.glass,[HALL.x[1],HALL.z],[HALL.x[0],HALL.z],Y,H.box);
  wall(wing,M.wall,[-15.4,-3.1],[-43.6,-2.4],-.05,H.foot+.03);wall(wing,M.wall,[-15.4,HALL.z],[-15.4,-3.1],-.05,H.box);wall(wing,M.wall,[-43.6,-2.4],[-43.2,18.4],-.05,H.foot+.03);

  // ---- lawn and planting on the museum's own plot
  flat(ground,M.lawn,LAWN,[.12,.12,.12,.12,.12,.3,.5,.6,.65,.68,.68,.68,.68,.6]);
  flat(ground,M.paving,[[-43.4,-4.6],[-23,-4.3],[-18.3,-4.3],[-16.3,-5.6],[-15.4,-5.3],[-15.4,-3.1],[-43.6,-2.4]],.1);
  const grow=window.HK_PROPS.grove({group:garden,seed:"space-museum"},detail);
  const hedge=(pts,y,o)=>grow.shrubs(pts.map(p=>[p[0],y,p[1]]),o);
  hedge([[-16.2,-24],[-19.6,-20.1],[-24.6,-16.4],[-29.6,-12.7],[-43,-5.6]],.05,{height:.9,width:.75,kind:"dark",seed:3});
  hedge([[-8.4,-18.75],[-11.3,-21],[-15.6,-24]],.3,{height:.75,width:.7,kind:"dark",seed:4});
  if(far)hedge([[-11,-18.2],[-13,-18],[-15.2,-17.6]],.55,{height:1.15,width:1.3,kind:"green",seed:5});
  hedge([[-14.6,-8],[-16.6,-6],[-18.5,-4.8],[-23,-4.8],[-43,-5]],.45,{height:.6,width:.6,kind:"green",seed:6});
  // the clump of yellow palms: many thin stems, long hanging fronds, some of them brown
  [[-17.9,-17.5,6.6],[-18.4,-17,6.1],[-18.8,-17.8,5.7],[-18.2,-18.3,5.2],[-17.5,-18.1,4.6],[-19.2,-17.1,4.4],[-17.3,-16.9,3.7],[-18.9,-18.5,3.4],[-17.9,-16.6,3]].forEach(([x,z,h],i)=>far&&grow.palm(x,.4,z,h,{kind:"royal",reach:2.5,lean:.10+.05*(i%4),tint:i%4===2?[1.15,.80,.5]:[.72,.70,.55],seed:i+1}));
  grow.cover([[-17.4,-16.4],[-20.4,-15.6],[-20.4,-19],[-17,-19]],{y:.4,height:.6,kind:"dark",seed:7});
  grow.tree(-34.6,.1,-9.2,14,{kind:"camphor",spread:18,tint:[.68,.74,.72],seed:8});
  grow.plant("garden");

  // ---- signs: words read on photographs of 2021 to 2025
  const word=(g,text,w,h,p,angle,font,layers=far?1:4,color="#17171a",bold=.035)=>{
    const map=hk.canvas(1024,Math.max(32,Math.round(1024*h/w)),(c,W,HH)=>{c.fillStyle=color;c.textAlign="center";c.textBaseline="middle";c.font=`${font} ${HH*.92}px ${/[^ -~]/.test(text)?'"Heiti TC","PingFang HK","Noto Sans TC",':""}Arial,sans-serif`;c.strokeStyle=color;c.lineWidth=HH*bold;const k=W*.985/c.measureText(text).width;c.translate(W/2,HH/2);c.scale(k,1);c.fillText(text,0,HH*.03);if(bold)c.strokeText(text,0,HH*.03);});
    const m=std("#ffffff",.5,0,{map,alphaTest:.45});for(let i=0;i<layers;i++){const s=new T.Mesh(new T.PlaneGeometry(w,h),m);s.position.set(p[0]+Math.sin(angle)*(.012+i*.009),p[1],p[2]+Math.cos(angle)*(.012+i*.009));s.rotation.y=angle;g.add(s);}
  };
  {
    const a=NAME.a,b=NAME.b,l=Math.hypot(b[0]-a[0],b[1]-a[1]),t=[(b[0]-a[0])/l,(b[1]-a[1])/l],n=[-t[1]*-1,-t[0]],P=(s,y,o=0)=>[a[0]+t[0]*s-Math.abs(t[1])*o,y,a[1]+t[1]*s-Math.abs(t[0])*o],angle=Math.atan2(-Math.abs(t[1]),-Math.abs(t[0]));
    word(signs,"香港太空館",2.95,.5,P(2.72,2.74),angle,"bold");word(signs,"HONG KONG SPACE MUSEUM",3.4,.235,P(2.72,2.29),angle,"bold");
    const c=Math.atan2(.034,-1);word(signs,"梳士巴利道十號",1.43,.185,[-1.57,.93,-28.70],c,"bold",far?1:4,"#26221f");word(signs,"10 Salisbury Road",1.43,.17,[-1.57,.68,-28.70],c,"bold",far?1:4,"#26221f");
    M.lampbox=std("#75736d",.6);for(let i=0;i<5;i++){const q=P(.7+i*1.25,3.25,-.25);box(signs,M.lampbox,q[0]-.11,q[0]+.11,3.25,3.5,q[2]-.09,q[2]+.09);}
  }

  const CRAB=[24.75,34.45];
  const api={CRAB,HS,T,hk,M,D,std,clad,tile,face,wall,flat,box,prism,offset,smooth,rod,strip,dome,ring,level,foot,at0,hole,word,lerp,groups:{shell,pool,stair,wing,entrance,roof,garden,ground,signs,art},S,H,Y,HALL,TROUGH,POOL,RIM,WATER,DOOR,floorAt,topAt,STEPS,LAWN,NAME,BANK,root,detail};
  if(far){   // the bronze in the pool, just its outline
    const m=std("#5d685e",.7,.2),[x,z]=CRAB;for(let i=0;i<8;i++){const a=i/8*Math.PI*2+.05,X=x+1.05*Math.cos(a),Z=z+1.05*Math.sin(a);rod(art,m,[X,-.1,Z],[X,1.58,Z],.07);rod(art,m,[X,1.52,Z],[x,1.48,z],.08);}for(const s of [-1,1]){rod(art,m,[x,1.5,z-s*.15],[x,2.08,z-s*.23],.06);rod(art,m,[x-.2,2.13,z-s*.23],[x+.35,2.22,z-s*.23],.06);}
  }else window.SpaceMuseumClose?.(api);

  // ---- build what was gathered
  for(const {parent,material,p,uv} of sheets.values()){
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
    const m=new T.Mesh(g,material);m.name=parent.name+"_"+(Object.keys(M).find(k=>M[k]===material)??"part");parent.add(m);
  }
  const up=new T.Vector3(0,1,0),pose=new T.Object3D();
  for(const {g,m,sides,list} of round.values()){
    const mesh=new T.InstancedMesh(new T.CylinderGeometry(1,1,1,sides,1),m,list.length);
    list.forEach(([a,b,r],i)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A);pose.position.copy(A).addScaledVector(d,.5);pose.quaternion.setFromUnitVectors(up,d.clone().normalize());pose.scale.set(r,d.length(),r);pose.updateMatrix();mesh.setMatrixAt(i,pose.matrix);});
    mesh.computeBoundingBox();mesh.computeBoundingSphere();mesh.name=g.name+"_rods";g.add(mesh);
  }
  root.userData.detailViews={
    salisbury:{target:[10,7,-6],theta:2.7,phi:1.52,distance:44,fieldOfView:60,mobile:{distance:62}},
    shell:{target:[21,8.5,1],theta:2.1,phi:1.55,distance:44,fieldOfView:56,mobile:{distance:62}},
    entrance:{target:[-9,4.6,-14],theta:-2.75,phi:1.6,distance:22,fieldOfView:66,mobile:{distance:28}},
    stair:{target:[41.4,2.7,-3.6],theta:2.42,phi:1.56,distance:9.6,fieldOfView:60},
    ceramic:{target:[31.5,2.6,-13.6],theta:2.42,phi:1.6,distance:7,fieldOfView:52},
    lobby:{target:[-12.4,2.9,-1],theta:3.05,phi:1.6,distance:8.4,fieldOfView:66},
    pool:{target:[10,5,20],theta:.5,phi:1.52,distance:34,fieldOfView:58,mobile:{distance:46}},
    crab:{target:[24.75,1.25,34.4],theta:.55,phi:1.5,distance:5.6,fieldOfView:52},
    roof:{target:[-2,7,2],theta:-2.9,phi:.92,distance:68,fieldOfView:46,mobile:{distance:92}},
    night:{target:[9,5.5,-15],theta:2.66,phi:1.63,distance:31,fieldOfView:64,exposure:1.05,lightScale:[.2,.16,.22],mobile:{distance:44}},
  };
  if(!detail)root.userData.setPreviewView=id=>{const on=id==="night";hk.strength.value=on?.17:1;root.userData.night?.(on);};
  if(!far)window.SpaceMuseumAge?.(api);
  hk.finish();
  return root;
};
