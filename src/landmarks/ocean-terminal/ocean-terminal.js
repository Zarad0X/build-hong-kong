// 海運大廈 · Ocean Terminal, Harbour City, Tsim Sha Tsui
//
// Metres. y = 0 is the apron of the pier (the map's ground); the harbour lies 3 m lower.
// +X points to the shore, -X to the open harbour, +Z to the Star Ferry, -Z to Gateway Boulevard.
// Plan: OpenStreetMap ways 112453139, 605240697 and 1443753434-41. The south front was measured on a
// photograph of November 2017 whose camera was solved from 24 columns: bays of 7.78 m, right to about
// 0.3 m. The heights of the extension are scaled from the architect's published section.
//
// Shared by all three models. What only shows close to: close/.
window.OCEAN_TERMINAL={
  sea:-3,axis:3.2,half:25.8,bay:7.78,x0:-105.4,from:-4,to:32,
  floors:[0,5.4,10.1,14.7,18.3],finTop:19.76,finFoot:14.2,
  pier:[-215.3,164.2,-36.6,41.5],
  full:[-1,5,11,17,22,27],louvred:[3,4,30],decks:[[-2,-1],[5,8]],
  // Extension: height, seaward tip of each terrace and of the glass behind it.
  levels:[[5.8,-202.6,-195.5],[10.3,-198.5,-189.6],[14.9,-193.8,-181.8],[20.5,-187.3,0]],
  deck:19.15,join:-137.2
};
window.buildOceanTerminal=detail=>{
  const P=window.makeLandmarkParts("ocean-terminal",detail),{T,hk,root,far,pi,mat,box,beam,tube,face,slab}=P;
  const S=window.OCEAN_TERMINAL,{body,base,roof,ground}=P;
  const part=name=>{const g=new T.Group();g.name="ocean-terminal_"+name;root.add(g);return g;};
  const deck=part("extension"),frame=part("sign_frame"),pier=part("pier"),ramp=part("ramp"),flags=part("flags"),sea=part("sea");
  const two={side:T.DoubleSide};
  const pane=(name,color,amount,height,pitch,extra={})=>{
    const m=mat(color,.2,.15,{...two,...extra});hk.glass("ocean-terminal_"+name,m,amount,height,pitch);return m;
  };
  // Coated glass mirrors cloud and open sky, a little different from pane to pane. No photograph shows
  // buildings in it, which is what the shared glass paints.
  const coated=(color,low,high,share,vary=.16,extra={})=>{
    const k=mat(color,.22,.15,{...two,...extra});
    hk.shader(k,"ocean-terminal-sky",`
      vec3 mn=inverseTransformDirection(normal,viewMatrix),ray=isOrthographic?-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):normalize(hkWorld-cameraPosition),r=reflect(ray,mn);
      vec2 cell=vec2((hkPos.x+hkPos.z)/1.57,hkPos.y/1.6),span=fwidth(cell);
      float seed=mix(hkNoise(floor(cell)+7.),.5,smoothstep(.3,.9,max(span.x,span.y)));
      float cloud=.5+.3*sin(r.x*4.+hkPos.x*.05+sin(r.y*7.+hkPos.x*.09)*1.4)+.2*sin(r.z*6.-hkPos.x*.13+r.y*9.);
      vec3 open=mix(otLow,otHigh,clamp((cloud-.5)*(1.+otVary)+.42+r.y*.5+.1*(seed-.5),0.,1.))*(1.+otVary*(2.*seed-1.));
      float slant=1.-min(1.,abs(dot(mn,ray))),edge=pow(slant,3.);
      outgoingLight=mix(outgoingLight,open,min(1.,otShare*(.55+.75*smoothstep(.1,.7,slant))+.3*edge));diffuseColor.a=min(1.,diffuseColor.a+.3*edge);
    `,{otLow:{value:new T.Color(low)},otHigh:{value:new T.Color(high)},otShare:{value:share},otVary:{value:vary}},"uniform vec3 otLow,otHigh;uniform float otShare,otVary;");
    return k;
  };
  const m={
    white:mat("#e3e1da",.72,.02),fin:mat("#dcdad2",.75,.02),wall:mat("#dedcd4",.8,.02),shade:mat("#8d8d89",.9,0),
    dim:mat("#4b4d4c",.95,0),slab:mat("#bfbdb5",.85,0),sheet:mat("#eceeee",.36,.12,two),soffit:mat("#a4a8a8",.55,.12,two),
    teal:coated("#1f5054","#2c6869","#94c2bc",.78,.2),dark:far?coated("#16222b","#16232d","#4c677b",.75):coated("#16222b","#172531","#7d9db3",.62,.42,{transparent:true,opacity:.5,depthWrite:false}),night:coated("#16222b","#14202a","#3f5668",.7),clear:pane("clear","#a9c6c4",.16,20,1.5,{transparent:true,opacity:far?.45:.24,depthWrite:false}),
    mullion:mat("#d8dbd8",.5,.2),black:mat("#33363a",.6,.15),charcoal:mat("#2d3033",.62,.15),louvre:mat("#2f2c2b",.75,.1),
    asphalt:mat("#726d65",.95,0),paver:mat("#4d4d4b",.88,0),concrete:mat("#8a867b",.95,0),wet:mat("#4a4943",.95,0),
    void:mat("#15191a",1,0),grass:mat("#6d7a3b",1,0),steel:mat("#e4e4de",.5,.15),truss:mat("#deded8",.55,.15),seat:mat("#b7ab93",.85,0),road:mat("#6a6966",.95,0),red:mat("#8f2a2b",.8,0,two),
    screen:mat("#33464f",.4,.1,{emissive:"#5c7f8d",emissiveIntensity:.35}),stone:mat("#b1a693",.85,0),leaf:mat("#456230",1,0),
    water:mat("#35504d",.3,.05),plaza:mat("#86837d",.9,0),post:mat("#8d9194",.45,.5),pink:mat("#a98278",.92,0)
  };
  const K={...P,S,m,part,deck,frame,pier,ramp,flags,sea,two};
  const X=i=>S.x0+S.bay*i,B=(g,k,x0,x1,y0,y1,z0,z1)=>box(g,k,(x0+x1)/2,(y0+y1)/2,(z0+z1)/2,Math.abs(x1-x0),Math.abs(y1-y0),Math.abs(z1-z0));
  // d metres outside the long wall; s = 1 is the Star Ferry side, -1 the Gateway side.
  const Z=(s,d)=>S.axis+s*(S.half+d),L=(g,k,s,x0,x1,y0,y1,d0,d1)=>B(g,k,x0,x1,y0,y1,Z(s,d0),Z(s,d1));
  Object.assign(K,{X,B,Z,L});

  // An outline with rounded corners: points are [x, z, radius].
  const rounded=(pts,steps=far?4:9)=>{
    const out=[];
    pts.forEach(([x,z,r=0],i)=>{
      const a=pts[(i+pts.length-1)%pts.length],b=pts[(i+1)%pts.length];
      if(!r)return void out.push([x,z]);
      const u=[a[0]-x,a[1]-z],w=[b[0]-x,b[1]-z],lu=Math.hypot(...u),lw=Math.hypot(...w);
      const half=Math.acos((u[0]*w[0]+u[1]*w[1])/lu/lw)/2,cut=Math.min(r/Math.tan(half),lu*.49,lw*.49),R=cut*Math.tan(half);
      const p=[x+u[0]/lu*cut,z+u[1]/lu*cut],q=[x+w[0]/lw*cut,z+w[1]/lw*cut],mid=[u[0]/lu+w[0]/lw,u[1]/lu+w[1]/lw],lm=Math.hypot(...mid);
      const c=[x+mid[0]/lm*R/Math.sin(half),z+mid[1]/lm*R/Math.sin(half)],s=Math.atan2(p[1]-c[1],p[0]-c[0]);
      let e=Math.atan2(q[1]-c[1],q[0]-c[0])-s;while(e>pi)e-=2*pi;while(e<-pi)e+=2*pi;
      for(let k=0;k<=steps;k++)out.push([c[0]+R*Math.cos(s+e*k/steps),c[1]+R*Math.sin(s+e*k/steps)]);
    });
    out.pts=pts;out.steps=steps;return out;
  };
  // Outward normal at each point of an outline.
  const outward=poly=>{
    let area=0;poly.forEach(([x,z],i)=>{const[a,b]=poly[(i+1)%poly.length];area+=x*b-a*z;});
    const f=area>0?1:-1,n=poly.length;
    return poly.map((p,i)=>{
      const a=poly[(i+n-1)%n],b=poly[(i+1)%n],e=(q,r)=>{const l=Math.hypot(r[0]-q[0],r[1]-q[1])||1;return[(r[1]-q[1])/l*f,-(r[0]-q[0])/l*f];};
      const u=e(a,p),w=e(p,b),d=Math.max(.35,1+u[0]*w[0]+u[1]*w[1]);return[(u[0]+w[0])/d,(u[1]+w[1])/d];
    });
  };
  // The same outline drawn d metres further in. Round corners keep their centre until the radius runs out,
  // so a deep inset never folds over itself.
  const inset=(poly,d)=>{
    const src=poly.pts??poly,n=outward(src),area=src.reduce((s,[x,z],i)=>{const[a,b]=src[(i+1)%src.length];return s+x*b-a*z;},0);
    const moved=src.map((p,i)=>{
      const a=src[(i+src.length-1)%src.length],b=src[(i+1)%src.length],turn=((p[0]-a[0])*(b[1]-p[1])-(p[1]-a[1])*(b[0]-p[0]))*area;
      return[p[0]-n[i][0]*d,p[1]-n[i][1]*d,p[2]?Math.max(.05,p[2]+(turn>0?-d:d)):0];
    });
    return poly.pts?rounded(moved,poly.steps):moved;
  };
  // A skin drawn through copies of an outline: profile is [inset, y], smooth around, crisp between bands.
  // `skip` leaves out the pieces between two points for which it answers true.
  function skin(g,k,poly,profile,{open=false,skip}={}){
    const n=poly.length,nor=outward(poly),rings=profile.map(([d])=>d&&poly.pts?inset(poly,d):poly.map((p,i)=>[p[0]-nor[i][0]*d,p[1]-nor[i][1]*d])),pos=[],nrm=[],uv=[],idx=[],run=[0];
    for(let i=0;i<n;i++)run.push(run[i]+Math.hypot(poly[(i+1)%n][0]-poly[i][0],poly[(i+1)%n][1]-poly[i][1]));
    for(let j=1;j<profile.length;j++){
      const[a,ya]=profile[j-1],[b,yb]=profile[j],l=Math.hypot(b-a,yb-ya)||1,h=(ya-yb)/l,up=(b-a)/l;
      for(let i=0;i<=n;i++){
        const o=nor[i%n],lo=Math.hypot(...o);
        for(const q of[j-1,j]){const p=rings[q][i%n],y=profile[q][1];pos.push(p[0],y,p[1]);nrm.push(o[0]/lo*h,up,o[1]/lo*h);uv.push(run[i],y);}
      }
      const at=(j-1)*2*(n+1);
      for(let i=0;i<(open?n-1:n);i++){if(skip?.(poly[i],poly[(i+1)%n]))continue;const q=at+i*2;idx.push(q,q+1,q+2,q+2,q+1,q+3);}
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute("position",new T.Float32BufferAttribute(pos,3));geo.setAttribute("normal",new T.Float32BufferAttribute(nrm,3));geo.setAttribute("uv",new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);
    k.side=T.DoubleSide;const mesh=new T.Mesh(geo,k);g.add(mesh);return mesh;
  }
  // A flat top or underside.
  function plate(g,k,poly,y,up=true,holes=[]){
    const v=p=>new T.Vector2(p[0],p[1]),all=[...poly,...holes.flat()],pos=[],nrm=[],uv=[];
    for(const t of T.ShapeUtils.triangulateShape(poly.map(v),holes.map(h=>h.map(v)))){
      const[a,b,c]=t.map(i=>all[i]),turn=(b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]);
      for(const q of(turn>0)===up?[a,c,b]:[a,b,c]){pos.push(q[0],y,q[1]);nrm.push(0,up?1:-1,0);uv.push(q[0],q[1]);}
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute("position",new T.Float32BufferAttribute(pos,3));geo.setAttribute("normal",new T.Float32BufferAttribute(nrm,3));geo.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    const mesh=new T.Mesh(geo,k);g.add(mesh);return mesh;
  }
  Object.assign(K,{rounded,outward,skin,plate,inset});

  // ======== 1. The terminal of 1966 ========
  const x0=X(S.from),x1=X(S.to+1),[,f1,f2,f3,f4]=S.floors,end=179;
  B(body,m.shade,x0,end,f1-.4,f1,Z(-1,0),Z(1,0));
  B(body,m.wall,x0,164.8,0,f1-.4,Z(-1,-4),Z(1,-4));
  B(body,m.shade,x0,x1,f1,f2,Z(-1,-3.4),Z(1,-3.4));
  B(body,m.dim,x0,x1,f2,f3-.7,Z(-1,-.6),Z(1,-.6));
  B(body,m.slab,x0,end,f3-.7,f3,Z(-1,.75),Z(1,.75));
  B(body,m.dim,x0+4,end-4,f3,f4-.7,Z(-1,-11),Z(1,-11));
  B(body,m.slab,x0,end,f4-.7,f4-.04,Z(-1,.75),Z(1,.75));
  B(body,m.wall,164.8,end,f1,f3-.7,Z(-1,0),Z(1,-1));
  B(body,m.wall,end-.4,end,f3,f4,Z(-1,0),Z(1,0));
  B(roof,m.asphalt,x0,end,f4-.04,f4,Z(-1,.7),Z(1,.7));
  for(const s of[1,-1]){
    // Ground floor, one storey, standing forward, with the beam that carries the rails of the gangways.
    L(base,m.wall,s,-141.2,s>0?150.2:125.8,0,4.05,-4.2,2.4);
    L(base,m.slab,s,-141.2,s>0?150.2:125.8,4.05,4.5,-4.2,2.6);
    // By 2024 dark shop fronts ran along most of the south quay.
    if(s>0){L(base,m.black,1,-45,150,0,3.92,2.4,2.44);if(far)L(base,m.dark,1,-45,150,.5,2.9,2.44,2.46);}
    L(base,m.white,s,-141.2,s>0?104:125.8,3.94,4.7,2.6,4.4);
    // Columns, brackets, sills and the fins in front of the car park.
    for(let i=S.from;i<=S.to+(s>0?0:1);i++){
      const x=X(i);
      L(body,m.white,s,x-.28,x+.72,4.5,f3-.7,-.4,.75);L(body,m.white,s,x-.78,x-.28,4.5,f3-.7,-.4,.3);
      if(!far)face(body,m.white,[x+.55,12.6,Z(s,.7)],[x+.55,14.1,Z(s,1.85)],[x+.55,14.1,Z(s,.7)]),face(body,m.white,[x-.1,12.6,Z(s,.7)],[x-.1,14.1,Z(s,1.85)],[x-.1,14.1,Z(s,.7)]),face(body,m.white,[x-.1,12.6,Z(s,.7)],[x+.55,12.6,Z(s,.7)],[x+.55,14.1,Z(s,1.85)],[x-.1,14.1,Z(s,1.85)]);
    }
    for(let i=S.from;i<=S.to-(s>0?1:0);i++){
      const a=X(i)+.72,b=X(i+1)-.78,full=S.full.includes(i),solid=s>0&&i>27;
      if(full){L(body,m.teal,s,a,b,6.25,13.35,-.2,.32);continue;}
      L(body,m.teal,s,a,b,10.25,13.35,-.5,-.1);
      L(body,m.white,s,a,b,9.75,10.25,-.5,.12);
      L(body,m.white,s,a,b,5.4,solid?9.3:6.35,-.5,-.12);
      if(!solid)L(body,m.dim,s,a,b,8.9,9.75,-3.4,-.5);
    }
    L(body,m.white,s,x0,x1,4.5,5.65,-.2,.95);
    const n=Math.round((x1-x0)/S.bay*10);
    for(let i=0;i<n;i++){const x=x0+(i+.5)*.778;L(body,m.fin,s,x-.09,x+.09,S.finFoot,S.finTop,1,1.8);}
    if(far)L(body,m.slab,s,x0,x1,14.7,15.7,.7,.8),L(body,m.steel,s,x0,x1,19.2,19.35,.7,.8);
  }
  // East end of the south front: a flush glazed bay, then a glass box two storeys high whose upper part is a screen.
  L(body,m.teal,1,X(32)+.72,151.4,5.95,13.9,-.4,.75);
  L(body,m.white,1,X(32)+.4,151.4,9.55,10.05,-.4,.95);
  L(body,m.sheet,1,151.4,164.8,5.7,18.45,-1,2.2);
  L(body,m.teal,1,151.75,164.4,6.1,8.25,2.2,2.26);
  L(body,m.screen,1,151.75,164.4,8.6,18.1,2.2,2.3);
  // Entrance from the square: a deep porch on white columns, a wide stair, a screen above.
  B(body,m.sheet,164.8,178.9,9.2,14.75,Z(1,-1),53);
  B(body,m.black,164.8,178.9,9.25,10.25,52.9,53.06);
  B(body,m.screen,165.2,178.5,10.35,14.55,52.9,53.08);
  for(const x of[168,175.6])for(const z of[52,43.5,35])B(base,m.white,x-.45,x+.45,0,9.2,z-.45,z+.45);
  B(base,m.dim,178.3,178.9,0,9.2,29,52.9);
  if(far)face(base,m.stone,[168.5,0,48.6],[175.1,0,48.6],[175.1,5.4,31],[168.5,5.4,31]);

  // ======== 2. The extension of 2017 ========
  const edge=tip=>rounded([[tip,-25.5,3.2],[tip,31.6,3.2],[-153.6,31.6,5],[-149.6,26.6,4],[-141,24.6],[S.join,24.6],[S.join,-18.5],[-141,-18.5],[-149.6,-20.5,4],[-153.6,-25.5,5]]);
  const wall=(tip,out=0)=>rounded([[tip,-23.2-out,1.8],[tip,29.3+out,1.8],[-155.2,29.3+out,2.4],[-151.6,24.8,1.2],[S.join,24.2],[S.join,-18.2],[-151.6,-18.7,1.2],[-155.2,-23.2-out,2.4]]);
  const nose=(g,poly,y,deep,reach)=>{
    skin(g,m.sheet,poly,[[.34,y+.06],[.02,y-.06],[0,y-.14],[.12,y-.46]]);
    if(!far)skin(g,m.black,poly,[[.12,y-.46],[.24,y-.52]]);
    skin(g,m.soffit,poly,[[.22,y-.5],[reach,y-deep]]);
    plate(g,m.soffit,inset(poly,reach),y-deep,false);
  };
  K.terraces=[];
  S.levels.slice(0,3).forEach(([y,tip],i)=>{
    const poly=edge(tip);K.terraces.push({y,poly,tip});
    nose(deck,poly,y,i?1.5:1.9,i?3.4:5);
    plate(deck,m.paver,inset(poly,.34),y+.06);
  });
  // The top: two raised roofs with the stepped seats between them, and the open deck behind.
  const south=rounded([[-187.3,7.6,2.6],[-187.3,31.6,3.2],[-153.6,31.6,5],[-149.6,26.6,4],[-141,24.6],[-141,19.6],[-163.6,19.6],[-163.6,10.2],[-168,10.2],[-168,7.6,1.8]]),
    north=rounded([[-187.3,-25.5,3.2],[-187.3,-4.6,2.6],[-168,-4.6,1.8],[-168,-7.2],[-163.6,-7.2],[-163.6,-13],[-141,-13],[-141,-18.5],[-149.6,-20.5,4],[-153.6,-25.5,5]]);
  K.tops=[south,north];
  for(const poly of K.tops){
    nose(deck,poly,S.levels[3][0],1.35,1.7);
    plate(deck,poly===north?m.grass:m.paver,inset(poly,.34),S.levels[3][0]+.06);
  }
  // Floor of the deck.
  const floor=[[-172.3,-4.6],[-172.3,7.6],[-168,7.6],[-168,10.2],[-163.6,10.2],[-163.6,19.6],[S.join,19.6],[S.join,-13],[-163.6,-13],[-163.6,-7.2],[-168,-7.2],[-168,-4.6]];
  plate(deck,m.paver,floor,S.deck);skin(deck,m.black,floor,[[0,S.deck],[0,S.deck-1.2]]);
  B(deck,m.paver,S.join-1,S.join+3,S.floors[4]-.1,S.deck-.42,Z(-1,2),Z(1,-3));
  // Glass of the three upper floors.
  K.glazing=[[5.8,8.95,-195.5],[10.3,13.45,-189.6]].map(([y,top,tip])=>({y,top,poly:wall(tip)}));
  for(const {y,top,poly} of K.glazing)skin(deck,m.dark,poly,[[0,top+.45],[0,y]],{skip:(a,b)=>a[0]>S.join-.1&&b[0]>S.join-.1});
  K.rooms=[
    rounded([[-181.8,9.2,1.6],[-181.8,29.3,1.8],[-155.2,29.3,2.4],[-151.6,24.8,1.2],[S.join,24.2],[S.join,14],[-172.3,14],[-172.3,9.2]]),
    rounded([[-181.8,-23.2,1.8],[-181.8,-6.2,1.6],[-172.3,-6.2],[-172.3,-11],[S.join,-11],[S.join,-18.2],[-151.6,-18.7,1.2],[-155.2,-23.2,2.4]])
  ];
  for(const poly of K.rooms)skin(deck,m.dark,poly,[[0,19.4],[0,14.9]]);
  // Stepped seats down to the third-floor terrace.
  const steps=10,rise=(S.deck-14.96)/steps;
  for(let i=0;i<steps;i++)B(deck,m.seat,-181.3+i*.9,-172.2,14.96+i*rise,14.96+(i+1)*rise,far?-5.6:-3.9,far?8.6:6.9);
  // Ground floor: a glass room at the tip, the lane that passes under the building, dark panels behind it.
  K.tip=rounded([[-200.4,-19.5,2],[-200.4,23.5,2],[-187.9,23.5],[-187.9,-19.5]]);
  skin(deck,m.dark,K.tip,[[0,4],[0,0]]);
  B(deck,m.charcoal,-178.8,-141.2,0,5,-21.4,25.6);
  B(deck,m.charcoal,-141.2,S.join,0,5,Z(-1,0),Z(1,0));
  // Lift towers and the winged roof over the escalators.
  for(const [z0,z1] of[[-7.2,-1.6],[8.7,14.2]]){
    B(deck,m.charcoal,-163.4,-153.3,S.deck,23.05,z0,z1);
    const cap=[[-164.4,z0-.9],[-164.4,z1+.9],[-152.3,z1+.9],[-152.3,z0-.9]];
    skin(deck,m.charcoal,cap,[[1,22.6],[0,23.15],[0,23.4],[1.1,23.55]]);
    B(deck,m.louvre,-163.2,-153.5,23.4,25.45,z0+.2,z1-.2);B(deck,m.black,-163.4,-153.3,25.45,25.8,z0,z1);
  }
  const wing=rounded([[-161.8,-3.6,2.4],[-161.8,10.6,2.4],[-129.1,10.6,2.4],[-129.1,-3.6,2.4]]);
  skin(deck,m.sheet,wing,[[1.6,23.93],[0,23.42],[1.9,22.86]]);
  plate(deck,m.sheet,inset(wing,1.6),23.93);plate(deck,m.sheet,inset(wing,1.9),22.86,false);
  for(const x of[-152.7,-141.4])for(const z of[.6,6.4])for(const d of[-3.4,3.7])beam(deck,m.sheet,[x,x>-145?18.5:S.deck,z],[x+d,22.95,z+(z<3?-1:1)*.9],.42,.5);

  // ======== 3. Roof of the car park: plant and the tall sign frame ========
  B(roof,m.wall,-43.5,-4.3,f4,24.2,11.1,22.4);
  for(let i=-2;i<=16;i++){
    const x=X(i);
    if(i<8||i>12){B(frame,m.white,x-.4,x+.4,f4,24.1,22,22.8);beam(frame,m.white,[x,23.7,22.2],[x,23.2,11.6],.55,.8);B(frame,m.white,x-.35,x+.35,f4,23.4,11,11.7);}
    beam(frame,m.truss,[x,24,22.4],[x,33.4,22.4],.16);beam(frame,m.truss,[x,33.4,22.4],[x,24.4,13],.14);
  }
  for(const y of[33.4,31.8,30.3,28.8,27.2,25.6])beam(frame,m.truss,[X(-2),y,22.4],[X(16),y,22.4],y>33?.16:.11);
  for(const [y,z] of[[30.6,19.5],[27.6,16.3],[24.5,13.1]])beam(frame,m.truss,[X(-2),y,z],[X(16),y,z],.12);
  // Decks for plant fill one bay at the west end and the three bays beside the plant house; the six between
  // are open portals (harbour photograph of November 2017, roof photographs of April 2024).
  for(const[a,b]of S.decks)B(frame,m.truss,X(a)-.4,X(b)+(b<0?.4:0),23.9,24.05,11.7,22);
  // Cooling towers on the plant house.
  for(const x of[-38.6,-30.4]){B(roof,m.shade,x-2.4,x+2.4,24.2,28.2,14.6,19.4);tube(roof,m.shade,x,28.7,17,1.5,1,1.5,far?8:20);}
  for(let i=0;i<38;i++){
    const x=46.7+i*3.1,z=Z(1,.55);
    if(far){tube(flags,m.steel,x,(f4+24.9)/2,z,.05,24.9-f4,.05,4);if(i%1===0)box(flags,m.red,x+.75,24.1,z,1.5,1,.03);}
    else tube(flags,m.steel,x,(f4+25)/2,z,.055,25-f4,.035,8);
  }

  // ======== 4. The pier and the spiral ramp ========
  const quay=rounded([[S.pier[0],S.pier[2]+1,2],[S.pier[0],S.pier[3]+.2,2.4],[163.2,39.4],[163.2,117],[179.2,117],[179.2,-22.5],[174.6,-22.5],[174.6,-78],[162.9,-78],[162.9,S.pier[2]]]);
  plate(ground,m.concrete,quay,0);
  // The square between the terminal, Star House and the Star Ferry, and Gateway Boulevard on the other side.
  B(ground,m.plaza,163.5,178.8,-.1,.02,31.2,117);B(ground,m.asphalt,167.4,174.6,-.1,.02,-78,-36);B(ground,m.pink,163.4,167.4,-.1,.14,-78,-36);B(ground,m.wall,163,163.4,0,1.1,-78,-38);
  // Covered walk to the ferry: grey posts 10.4 m apart, a ribbon of roof with a wing of glass on each side.
  for(let i=0;i<7;i++){const z=57+i*9.8;tube(ground,m.post,167.2,2.15,z,.17,4.3,.17,far?8:18);if(!far)for(const e of[-3,2.3])beam(ground,m.post,[167.2,4.35,z],[167.2+e,4.35+Math.abs(e)*.16,z],.1,.2);}
  B(ground,m.post,166.2,168.2,4.3,4.6,53,117);B(ground,m.sheet,166.1,168.3,4.6,4.66,53,117);
  for(const[a,b]of[[163.8,166.3],[168.1,169.5]])face(ground,m.clear,[a,a<165?4.95:4.5,53.2],[b,b>169?4.85:4.5,53.2],[b,b>169?4.85:4.5,117],[a,a<165?4.95:4.5,117]);
  skin(pier,m.wet,quay,[[0,0],[0,-.95],[.5,-.95],[.5,-1.3]]);
  // Two lanes climb three turns around a white drum with a garden on top (photograph 2017-11): cars leave
  // the roof northwards along the east side and turn left on the way down.
  const C=[144.5,-57],turns=3,seg=far?20:56,r0=10.2,r1=17.6,a0=0;
  const spiral=(r,y,k)=>{const a=a0+k*2*pi;return[C[0]+r*Math.cos(a),y+k*(f4/turns),C[1]+r*Math.sin(a)];};
  const strip=(k,a,b)=>{
    const pos=[],idx=[],uv=[],n=seg*turns;
    for(let i=0;i<=n;i++){const t=i/n*turns;pos.push(...spiral(...a,t),...spiral(...b,t));uv.push(t*88,0,t*88,1);if(i<n){const q=i*2;idx.push(q,q+2,q+1,q+1,q+2,q+3);}}
    const geo=new T.BufferGeometry();geo.setAttribute("position",new T.Float32BufferAttribute(pos,3));geo.setAttribute("uv",new T.Float32BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();
    k.side=T.DoubleSide;ramp.add(new T.Mesh(geo,k));
  };
  strip(m.road,[r0,.02],[r1,.02]);strip(m.soffit,[r0,-.55],[r1,-.55]);
  for(const[r,t]of[[r1,.28],[r0,-.28]]){strip(m.white,[r+t,-.6],[r+t,1.05]);strip(m.white,[r,1.05],[r,-.02]);strip(m.white,[r+t,1.05],[r,1.05]);}
  for(let i=0;i<12;i++){const a=i*pi/6;tube(ramp,m.white,C[0]+13.9*Math.cos(a),(f4-7+S.sea)/2,C[1]+13.9*Math.sin(a),.42,f4-7-S.sea,.42,far?6:14);}
  tube(ramp,m.white,C[0],(f4+.9+S.sea)/2,C[1],r0-.28,f4+.9-S.sea,r0-.28,far?24:64);
  tube(ramp,m.grass,C[0],f4+.92,C[1],r0-1,.1,r0-1,far?20:56);
  // From the top of the ramp straight on to the roof.
  const road=[[C[0]+r0,C[1]],[C[0]+r1,C[1]],[162.4,-22],[C[0]+r0,-22]];
  slab(ramp,m.slab,road,f4-.6,.58);plate(ramp,m.road,road,f4+.02);
  B(ramp,m.white,C[0]+r1,C[0]+r1+.28,f4-.6,f4+1.05,C[1],-22.6);B(ramp,m.white,C[0]+r0-.28,C[0]+r0,f4-.6,f4+1.05,C[1]+3,-22.6);
  for(const z of[-29,-41])for(const x of[155.4,161.4])B(ramp,m.white,x-.4,x+.4,S.sea,f4-.6,z-.4,z+.4);

  if(!far){window.oceanTerminalOld(K);window.oceanTerminalDeck(K);window.oceanTerminalPier(K,detail);}
  root.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true;});
  sea.visible=detail===undefined;
  // 380 m long: the map measures how near the eye is along the whole pier, not at its middle.
  root.userData.lodPath=[[-205,3],[160,3]];
  if(!far){
    const aged=window.HK_PROPS.weather({hk,seed:"ocean-terminal"}),rooms=window.HK_PROPS.rooms({hk,seed:"ocean-terminal"}),finish=hk.finish;
    // Salt air: the ledges of the old terminal are streaked, the extension is clean.
    aged(m.white,"plaster",{runs:.95,broad:.14,patch:.03,foot:.4,top:.5,stain:[.36,.35,.31]});aged(m.wall,"plaster",{runs:1,broad:.15,patch:.05,foot:.6,stain:[.34,.33,.29]});
    aged(m.fin,"concrete",{runs:.5,broad:.14,patch:0,top:.5});aged(m.slab,"concrete",{runs:.75,broad:.17});aged(m.wet,"concrete",{runs:.95,broad:.25,foot:.5,stain:[.12,.12,.1]});aged(K.timber,"timber",{runs:.6,broad:.25});aged(m.truss,"paint",{runs:.2,broad:.12,top:.4});
    aged(m.concrete,"concrete",{runs:0,broad:.07,patch:0,top:.15});aged(m.sheet,"paint",{runs:.03,broad:.02});
    for(const k of[m.dim,m.shade])aged(k,"shade");
    rooms(K.shop,"hall",{lit:.35,fill:.8,cell:[3.9,3.4],mirror:.1});
    hk.finish=()=>{rooms.finish(root);aged.finish(root);finish();};
  }
  // A view is written as where the camera stands, what it looks at and its field of view.
  const from=([x,y,z],[a,b,c],fieldOfView)=>{
    const d=[x-a,y-b,z-c],distance=Math.hypot(...d);
    return {target:[a,b,c],theta:Math.atan2(d[0],d[2]),phi:Math.acos(d[1]/distance),distance,fieldOfView};
  };
  return P.done({
    orbit:from([-330,120,250],[-20,4,0],34),
    terraces:from([-262,14,82],[-172,10,4],38),
    front:from([96,6,150],[10,10,28],42),
    deck:from([-214,32,14],[-160,18,4],44),
    entrance:from([172.4,1.9,98],[170.6,6.6,50],54),
    carpark:from([62,48,104],[-50,20,10],40),
    ramp:from([88,34,-118],[146,8,-44],40)
  });
};
