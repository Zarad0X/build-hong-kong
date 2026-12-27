// Ordinary buildings between the landmarks, in one mesh and one draw call.
//
// The data (<id>-blocks.js, made by tools/blocks.mjs) gives each outline, height, floor count, wall
// and glass colour, and which of the shared kinds of facade it has. What is drawn from that is
// simplified on purpose: how windows are spaced, the plant on the roof and the shopfronts follow
// common practice for the kind, not a record of the building. No names or signs here: those
// a photograph shows are in <id>-fronts.js. Nothing is clickable.
window.buildStreetBlocks=function(id){
  const T=window.THREE,D=window.HK_BLOCK_DATA[id],root=new T.Group();
  const pos=[],nor=[],wall=[],look=[],tint=[],glass=[],index=[],colour=new T.Color();
  const linear=hex=>{colour.set("#"+hex);return [colour.r,colour.g,colour.b];};
  // kind: 0 curtain wall, 1 ribbon windows, 2 windows in a wall, 3 piers, 4 blank, 5 open car park, 8 roof plant, 9 roof
  // Walls that <id>-fronts.js draws window by window are left out here, whole or up to a height.
  const fronts=window.HK_STREET_FRONTS?.[id],cuts=(fronts?.cuts??[]).map(([a,b,c,d,top=1e3])=>[...[[a,b],[c,d]].map(([s,t])=>[fronts.origin[0]+s*fronts.along[0]+t*fronts.along[1],fronts.origin[1]+s*fronts.along[1]-t*fronts.along[0]]),top]);
  const cut=(a,b)=>cuts.find(([p,q])=>[[a,b],[b,a]].some(([m,n])=>Math.hypot(m.x-p[0],m.y-p[1])<.2&&Math.hypot(n.x-q[0],n.y-q[1])<.2))?.[2]??0;
  let now;
  const vertex=(x,y,z,nx,ny,nz,u,v,length,kind=now.kind)=>{
    pos.push(x,y,z);nor.push(nx,ny,nz);wall.push(u,v,length,now.h);look.push(kind,now.floor,now.bay,now.seed);tint.push(...(kind===9?now.roof:kind===8?now.plant:now.wall));glass.push(...now.glass,now.foot);return pos.length/3-1;};
  function face(ax,az,bx,bz,y0,y1,kind,flip=1){
    const dx=bx-ax,dz=bz-az,l=Math.hypot(dx,dz);if(l<.05)return;
    const nx=dz/l*flip,nz=-dx/l*flip,a=vertex(ax,y0,az,nx,0,nz,0,y0,l,kind),b=vertex(bx,y0,bz,nx,0,nz,l,y0,l,kind),c=vertex(bx,y1,bz,nx,0,nz,l,y1,l,kind),d=vertex(ax,y1,az,nx,0,nz,0,y1,l,kind);
    if(flip>0)index.push(a,c,b,a,d,c);else index.push(a,b,c,a,c,d);
  }
  function box(x,z,w,d,cos,sin,y0,y1,kind=8){
    const p=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[x+a*w/2*cos-b*d/2*sin,z+a*w/2*sin+b*d/2*cos]);
    for(let i=0;i<4;i++)face(...p[i],...p[(i+1)%4],y0,y1,kind);
    const t=p.map(([a,b])=>vertex(a,y1,b,0,1,0,a,b,9,8));index.push(t[0],t[2],t[1],t[0],t[3],t[2]);
  }
  const random=s=>()=>{s=Math.imul(s^s>>>15,2246822519)+0x9e3779b9|0;const v=Math.imul(s^s>>>13,3266489917);return ((v^v>>>16)>>>0)/4294967296;};
  for(const [key,base,h,floors,kind,wallHex,glassHex,roofHex,rings] of D){
    const outer=[],list=rings[0];for(let i=0;i<list.length;i+=2)outer.push(new T.Vector2(list[i]/10,list[i+1]/10));
    if(T.ShapeUtils.area(outer)<0)outer.reverse();                    // seen from above with z down the page: clockwise
    const holes=rings.slice(1).map(r=>{const o=[];for(let i=0;i<r.length;i+=2)o.push(new T.Vector2(r[i]/10,r[i+1]/10));if(T.ShapeUtils.area(o)>0)o.reverse();return o;});
    const rand=random((key+Math.round(base*10))%2147483647|0),foot=base>0?base:4.4,upper=Math.max(1,base>0?floors:floors-1);
    now={kind,h,foot:base>0?base:0,floor:Math.max(2.5,(h-foot)/Math.max(1,Math.round((h-foot)/Math.max(2.5,Math.min(5,(h-foot)/upper))))),bay:[1.45,1.5,2.5+rand()*.9,3.2+rand()*1.2,4,7.5][kind]??3,seed:rand()*100,wall:linear(wallHex),glass:linear(glassHex),roof:linear(roofHex),plant:linear(roofHex).map((c,i)=>c*.45+linear(wallHex)[i]*.55)};
    let longest=0,cos=1,sin=0;outer.forEach((p,i)=>{const q=outer[(i+1)%outer.length],l=p.distanceTo(q);if(l>longest){longest=l;cos=(q.x-p.x)/l;sin=(q.y-p.y)/l;}});
    const rim=h>9?1.1:.5;
    for(const ring of [outer,...holes]){
      const n=ring.length;
      for(let i=0;i<n;i++){const a=ring[i],b=ring[(i+1)%n];const from=base>0?base:cut(a,b);if(from<h)face(a.x,a.y,b.x,b.y,from,h+rim,kind);}
      // The inner side and the top of the parapet.
      const inset=ring.map((p,i)=>{const a=ring[(i+n-1)%n],b=ring[(i+1)%n],d1=new T.Vector2().subVectors(p,a).normalize(),d2=new T.Vector2().subVectors(b,p).normalize(),k=new T.Vector2(-d1.y-d2.y,d1.x+d2.x),q=Math.max(.5,k.lengthSq()/2);return new T.Vector2(p.x+k.x*.25/q,p.y+k.y*.25/q);});
      for(let i=0;i<n;i++){const j=(i+1)%n,a=ring[i],b=ring[j],c=inset[j],d=inset[i];face(d.x,d.y,c.x,c.y,h,h+rim,8,-1);
        const t=[a,b,c,d].map(p=>vertex(p.x,h+rim,p.y,0,1,0,p.x,p.y,9,8));index.push(t[0],t[2],t[1],t[0],t[3],t[2]);}
    }
    const first=pos.length/3;for(const r of [outer,...holes])for(const p of r)vertex(p.x,h,p.y,0,1,0,p.x*cos+p.y*sin,p.y*cos-p.x*sin,9,9);
    for(const [a,b,c] of T.ShapeUtils.triangulateShape(outer,holes))index.push(first+a,first+c,first+b);
    // A part that starts above the street has an underside: it may stand out over the storey below.
    if(base>0&&base<9){const f=pos.length/3;for(const r of [outer,...holes])for(const p of r)vertex(p.x,base,p.y,0,-1,0,p.x,p.y,9,8);for(const [a,b,c] of T.ShapeUtils.triangulateShape(outer,holes))index.push(f+a,f+b,f+c);}
    // Lift and plant rooms with tanks, kept clear of the edge.
    const inside=(x,z)=>{let c=false,d=1e9;for(const r of [outer,...holes])for(let i=0,j=r.length-1;i<r.length;j=i++){const a=r[i],b=r[j];if((a.y>z)!==(b.y>z)&&x<(b.x-a.x)*(z-a.y)/(b.y-a.y)+a.x)c=!c;
      const vx=b.x-a.x,vz=b.y-a.y,t=Math.max(0,Math.min(1,((x-a.x)*vx+(z-a.y)*vz)/(vx*vx+vz*vz||1)));d=Math.min(d,Math.hypot(x-a.x-vx*t,z-a.y-vz*t));}return c?d:-d;};
    const xs=outer.map(p=>p.x),zs=outer.map(p=>p.y),x0=Math.min(...xs),x1=Math.max(...xs),z0=Math.min(...zs),z1=Math.max(...zs),spots=[];
    for(let i=0;i<60;i++){const x=x0+(x1-x0)*rand(),z=z0+(z1-z0)*rand(),d=inside(x,z);if(d>1.3)spots.push([d,x,z]);}
    spots.sort((a,b)=>b[0]-a[0]);
    if(spots.length&&h>12&&kind!==5){
      // Five ways to arrange the plant, by size and chance: stepped in the middle, a stair core to one side,
      // a long plant room, a louvred screen round open plant, or little more than a stair hut.
      const big=spots[0][0],pick=rand(),type=big<3?(pick<.55?4:1):pick<.26?0:pick<.48?1:pick<.70?2:pick<.88?3:4,taken=[];
      const put=(d,x,z,l,w,up)=>{box(x,z,l,w,cos,sin,h,h+up);taken.push([x,z,Math.hypot(l,w)/2]);return h+up;};
      const side=spots.find(([d])=>d>big*.35&&d<big*.65)??spots[0];
      if(type===0){const [d,x,z]=spots[0],w=Math.min(d*1.2,9),l=Math.min(d*1.45,13),top=put(d,x,z,l,w,2.8+rand()*2.2);if(d>3)box(x-l*.18*cos,z-l*.18*sin,l*.42,w*.62,cos,sin,top,top+1.6+rand());}
      if(type===1){const [d,x,z]=side,w=Math.min(d*1.3,6),top=put(d,x,z,w*(.9+rand()*.4),w,3.4+rand()*2.6);if(rand()<.6)box(x,z,w*.5,w*.5,cos,sin,top,top+1.8);}
      if(type===2){let l=0,at=spots[0];const reach=(x,z)=>{let n=0;while(n<16&&inside(x+cos*(n+1),z+sin*(n+1))>1.2&&inside(x-cos*(n+1),z-sin*(n+1))>1.2)n++;return n;};for(const p of spots.slice(0,8)){const n=reach(p[1],p[2]);if(n>l){l=n;at=p;}}
        const w=Math.min(at[0]*.95,5.5);put(at[0],at[1],at[2],Math.max(w,l*1.7),w,2.6+rand()*1.6);}
      if(type===3){const [d,x,z]=spots[0],w=Math.min(d*1.25,14),l=Math.min(d*1.4,18),up=2.6+rand()*1.6,t=.18;
        for(const k of [-1,1]){box(x-k*w/2*sin,z+k*w/2*cos,l,t,cos,sin,h,h+up);box(x+k*l/2*cos,z+k*l/2*sin,t,w,cos,sin,h,h+up);}
        for(let i=0;i<4;i++){const u=(i%2?.24:-.24)*l,v=(i<2?.24:-.24)*w;box(x+u*cos-v*sin,z+u*sin+v*cos,l*.28,w*.28,cos,sin,h,h+up*(.45+.4*rand()));}
        taken.push([x,z,Math.hypot(l,w)/2]);}
      if(type===4){const [d,x,z]=side,w=Math.min(2.2+rand(),d*1.2);put(d,x,z,w*1.3,w,2.4+rand()*.5);}
      const more=Math.floor((type===4?1:2)+rand()*(1+big/3));
      for(const [e,a,b] of spots.slice(1)){
        if(taken.length>more)break;const s=Math.min(.7+rand()*1.7,e*.8);if(taken.some(([p,q,r])=>Math.hypot(p-a,q-b)<r+s))continue;
        taken.push([a,b,s]);box(a,b,s*(1.1+rand()*.9),s*(.7+rand()*.6),cos,sin,h+.25,h+1+rand()*1.3);
      }
    }
  }
  const eye=new T.Vector3(),shown={value:1},m=new T.MeshStandardMaterial({color:"#ffffff",roughness:.85,metalness:0});
  m.customProgramCacheKey=()=>"hk-blocks";
  m.onBeforeCompile=s=>{
    s.uniforms.hkEye={value:eye};s.uniforms.hkIn=shown;
    s.vertexShader="attribute vec4 wall;attribute vec4 look;attribute vec3 tint;attribute vec4 pane;varying vec4 vWall;varying vec4 vLook;varying vec3 vTint;varying vec3 vPane;varying float vFoot;varying vec3 vWorld;varying vec3 vOut;\n"
      +s.vertexShader.replace("#include <project_vertex>","vWall=wall;vLook=look;vTint=tint;vPane=pane.rgb;vFoot=pane.w;vOut=normal;vWorld=(modelMatrix*vec4(position,1.)).xyz;\n#include <project_vertex>");
    s.fragmentShader=`varying vec4 vWall;varying vec4 vLook;varying vec3 vTint;varying vec3 vPane;varying float vFoot;varying vec3 vWorld;varying vec3 vOut;uniform vec3 hkEye;uniform float hkIn;
      float h1(vec2 p){vec3 a=fract(p.xyx*vec3(.1031,.103,.0973));a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
      float n1(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1.,0.)),f.x),mix(h1(i+vec2(0.,1.)),h1(i+vec2(1.,1.)),f.x),f.y);}
      float n3(vec2 p){return .5*n1(p)+.3*n1(p*2.7+9.)+.2*n1(p*6.1+31.);}
      // 1 inside lo..hi, with an edge one pixel wide.
      float span(float x,float lo,float hi,float a){return smoothstep(lo-a*.5,lo+a*.5,x)*(1.-smoothstep(hi-a*.5,hi+a*.5,x));}
      vec3 hkGlow;float hkMirror;
      // What a pane returns: open sky above, the buildings opposite below.
      // From far away (soft = 1) a whole wall returns one direction, so the skyline opposite is averaged.
      vec3 sky(vec3 r,float soft){
        float turn=atan(r.z,r.x)*9.,line=mix(.10+.34*h1(vec2(floor(turn),3.))+.10*h1(vec2(floor(turn*2.7),8.)),.30,soft),blur=mix(.03,.34,soft),far=smoothstep(line+blur,line-blur,r.y);
        vec3 c=mix(vec3(.50,.58,.63),vec3(.17,.30,.45),smoothstep(0.,.75,r.y));
        float rows=mix(.75+.25*step(.45,fract(r.y*38.)),.89,soft);
        return mix(c,vec3(.16,.17,.17)*mix(.6+.8*h1(vec2(floor(turn),5.)),1.,soft)*rows,far*.85);
      }
      vec3 facade(vec3 ray,out float rough){
        float u=vWall.x,v=vWall.y,L=vWall.z,H=vWall.w,kind=vLook.x,fh=vLook.y,seed=vLook.w;
        rough=.88;hkGlow=vec3(0.);hkMirror=0.;
        vec2 at=vec2(u+seed*7.,v);float px=max(fwidth(u),fwidth(v)),near=smoothstep(.10,.015,px);
        float broad=n3(at*vec2(.05,.03)+seed),grain=n3(at*vec2(1.3,.9));
        // Rain runs down from every ledge; the top and the foot of a wall are the dirtiest.
        float run=n1(vec2(u*1.9+seed,v*.05))*n1(vec2(u*.55,v*.02+seed)),dirt=run*.55+.25*smoothstep(H*.72,H+1.,v)*run+.22*smoothstep(7.,0.,v);
        vec3 body=vTint*(.86+.24*broad)*(.95+.10*grain);body*=kind>3.5&&kind<8.5?vec3(1.15,1.,.83):vec3(1.05,1.,.93);body*=1.-.42*dirt;body=mix(body,vec3(dot(body,vec3(.33)))*vec3(1.02,1.,.95),.25*dirt);
        if(kind>8.5){ // roof: slabs or paint, ponding stains, no pattern far away
          vec2 p=vec2(u,v);float pond=smoothstep(.55,.75,n3(p*.16+seed));vec2 f=abs(fract(p/2.4)-.5)*2.4;float j=(1.-smoothstep(.02,.02+px,1.2-max(f.x,f.y)))*smoothstep(.35,.08,px);
          rough=.95;return vTint*(.72+.42*n3(p*.09+seed))*(1.-.22*pond)*(1.-.10*j)*(.93+.14*n3(p*1.7));}
        if(kind>7.5){float louvre=.86+.14*step(.5,fract(v*4.));rough=.8;return body*mix(1.,louvre,near*step(.5,h1(vec2(seed,2.)))*step(abs(vOut.y),.5));}
        float edge=min(u,L-u);
        if(kind>3.5&&kind<4.5||L<2.2)return body;
        float street=vFoot>.1?vFoot:kind>4.5?0.:4.4,margin=kind<.5?.12:min(.8,L*.08),n=max(1.,floor((L-2.*margin)/vLook.z+.5)),b=(L-2.*margin)/n;
        vec3 t=normalize(cross(vOut,vec3(0.,1.,0.)));float into=max(.08,-dot(ray,vOut));vec2 slope=vec2(dot(ray,t),ray.y)/into;
        vec3 refl=reflect(ray,vOut);float fres=.05+.95*pow(1.-into,5.);
        if(v<street&&vFoot<.1){ // street floor: columns, a plain fascia, glass with light behind
          float bays=max(1.,floor(L/4.6+.5)),w=L/bays,c=fract(u/w),i=floor(u/w),a=fwidth(u)/w;float open=span(c,.07,.93,a)*span(v,.25,3.25,fwidth(v));
          float shut=step(kind>1.5?.45:.80,h1(vec2(i+seed,1.)));vec2 q=vec2(fract((u+slope.x*2.5)/w),v+slope.y*2.5);
          // Behind the glass: a lit wall with shelves of goods up to head height, a door every third pane.
          vec2 z=vec2(q.x*w,q.y),g=floor(z/vec2(.42,.40)),gf=fract(z/vec2(.42,.40));float soft=smoothstep(.02,.10,px),one=h1(g+seed+i*7.);
          vec3 back=vec3(.34,.29,.22)*(.55+.6*h1(vec2(i,seed))),ware=mix(vec3(.26,.22,.17),vec3(.07,.075,.085),one)*(.5+.9*h1(g+3.+i));ware=mix(back*.45,ware,step(gf.y,.45+.4*one)*step(.05,gf.x));
          vec3 room=mix(back,mix(ware,back*.5,soft),step(z.y,2.0)*step(.3,h1(vec2(i,seed+5.))))*(.45+.55*smoothstep(0.,2.6,q.y));
          vec3 inside=mix(room,vec3(.30,.31,.31)*(.8+.2*step(.5,fract(v*9.))),shut);
          inside=mix(inside,sky(refl,0.),(1.-shut)*clamp(fres+.08,0.,.7));hkGlow=room*.35*open*(1.-shut);
          float pane=fract(c*3.),fr=1.-span(pane,.03,.97,a*3.)*span(v,.38,3.18,fwidth(v));inside=mix(inside,vec3(.10,.10,.105),fr*(1.-shut)*.9);rough=mix(.8,.25,open*(1.-shut));vec3 fascia=mix(body,vec3(.20,.20,.20)*(.6+.9*h1(vec2(i+3.,seed))),span(v,3.35,4.15,fwidth(v))*span(c,.03,.97,a));
          return mix(fascia,inside,open)*mix(.8,1.,smoothstep(0.,.5,v));}
        float fx=(u-margin)/b,fy=(v-street)/fh,cx=fract(fx),cy=fract(fy),ax=fwidth(fx),ay=fwidth(fy);vec2 cell=vec2(floor(fx),floor(fy));
        float inner=step(0.,fx)*step(fx,n)*step(v,H-.35)*step(street,v);
        float far=smoothstep(.28,.75,max(ax,ay));   // cells under two pixels melt into their mean
        if(kind>4.5){ // car park: open decks behind a parapet
          float gap=span(cy,.42,.90,ay)*inner;vec3 deck=vec3(.035)+vec3(.10,.095,.08)*smoothstep(.95,.6,cy);return mix(body,mix(deck,body*.5,step(.93,cx)),mix(gap,.45,far));}
        // lo/hi of the glass in a cell, how deep it sits, and how far a slab edge shows.
        vec2 lo=vec2(.03,.02),hi=vec2(.97,.98);float deep=.05,share=.92;
        if(kind>.5){lo=vec2(-.1,.30);hi=vec2(1.1,.86);deep=.22;share=.56;}
        if(kind>1.5){float wide=.62+.22*h1(vec2(seed,4.));lo=vec2(.5-wide*.5,.30);hi=vec2(.5+wide*.5,.84);deep=.24;share=wide*.54;}
        if(kind>2.5){lo=vec2(.17,.22);hi=vec2(.83,.97);deep=.40;share=.50;}
        float open=span(cx,lo.x,hi.x,ax)*span(cy,lo.y,hi.y,ay)*inner;
        // Looking past the edge of the opening: the reveal, not the glass.
        vec2 s=vec2(cx,cy)+slope*deep/vec2(b,fh);float clear=span(s.x,lo.x,hi.x,ax)*span(s.y,lo.y,hi.y,ay);
        vec3 reveal=body*(s.y>hi.y?.42:s.y<lo.y?.95:.62);
        // Behind the glass: a dim room, a ceiling with lights, a blind in some of the windows.
        float who=h1(cell+seed),who2=h1(cell*1.7+seed+40.);
        vec2 q=vec2(s.x,s.y)+slope*vec2(1.6/b,1.6/fh);vec3 room=mix(vec3(.028,.032,.036),vec3(.10,.10,.092),smoothstep(.55,1.2,q.y))*(kind<.5?.85+.3*who:.6+.9*who);
        float along=h1(vec2(floor(cell.x/5.+seed),cell.y)+seed);float blind=kind<.5?step(.86,along)*step(1.-.55*along*who2-.2,s.y):step(.52,who)*step(1.-.75*who2,s.y);room=mix(room,vec3(.40,.39,.36)*(.55+.5*who2)*(.88+.12*step(.5,fract(s.y*fh*11.))*near),blind*.8);
        float lit=step(.90,who2)*step(.8,fract(q.y));room+=vec3(.55,.50,.40)*lit*.5;
        vec3 mullion=kind<.5?mix(vPane*.6,vec3(.30,.31,.32),.4):vec3(.16,.165,.17);
        float frame=1.-span(s.x,lo.x+.045,hi.x-.045,ax)*span(s.y,lo.y+.03,hi.y-.03,ay);
        if(kind>.5&&kind<1.5)frame=max(1.-span(s.y,lo.y+.03,hi.y-.03,ay),1.-span(cx,.02,.98,ax));
        if(kind>1.5&&kind<2.5)frame=max(frame,span(s.x,.485,.515,ax));
        float gleam=kind<.5?.64:.24,bent=kind<.5?.014:.05,tilt=(who-.5)*bent;vec3 r=normalize(refl+vec3(tilt,(who2-.5)*bent,-tilt));
        vec3 paned=mix(room*(.35+vPane*1.9),sky(r,far)*(.55+vPane*1.5),clamp(gleam*(.65+.7*vPane.b)+fres,0.,.92));
        if(kind<.5){float slab=1.-span(cy,.20,.985,ay);paned=mix(paned,vPane*.55+sky(r,far)*.25,slab*.75);}   // opaque glass at the slab
        vec3 hole=mix(reveal,mix(paned,mullion,frame*.85),clear);
        hkMirror=open*clear*(1.-frame);rough=mix(.88,.30,hkMirror);
        vec3 outer=body;
        if(kind>.5&&kind<2.5){ // a ledge under the glass with its shadow, and air conditioners on the older walls
          outer*=1.-.28*span(cy,lo.y-.055,lo.y-.005,ay)*span(cx,lo.x-.03,hi.x+.03,ax);outer*=1.-.10*smoothstep(lo.y-.30,lo.y,cy)*step(cy,lo.y)*n1(vec2(u*5.,cell.y));
          if(kind>1.5){float has=step(.45,h1(vec2(seed,9.)))*step(.42,who2);float unit=span(cx,.56,.86,ax)*span(cy,.055,.215,ay)*has*inner;float under=span(cx,.57,.90,ax)*span(cy,.0,.055,ay)*has*inner;
            outer*=1.-.45*under;outer=mix(outer,vec3(.42,.41,.38)*(.65+.5*who)*(.9+.2*(step(.5,fract(cy*fh*14.))-.5)*smoothstep(.02,.008,px)),unit);}
        }
        if(kind>2.5)outer=mix(body*.72,body,max(1.-span(cx,lo.x,hi.x,ax),step(abs(cy-.11),0.)));   // spandrels set back between the piers
        vec3 colour=mix(outer,hole,open);
        vec3 mean=mix(body*(kind>2.5?.85:.95),mix(vec3(.10,.105,.11)*(.4+vPane*1.7),sky(refl,1.)*(.55+vPane*1.5),clamp(gleam+fres,0.,.85)),share*inner);
        rough=mix(rough,.65,far);hkMirror=mix(hkMirror,share*.6,far);
        return mix(colour,mean,far);
      }
      `+s.fragmentShader
      .replace("#include <color_fragment>","#include <color_fragment>\nfloat hkRough;vec3 hkRay=normalize(vWorld-hkEye);diffuseColor.rgb=facade(hkRay,hkRough);")
      .replace("#include <roughnessmap_fragment>","float roughnessFactor=hkRough;")
      // Glass shows what it reflects whatever way it faces the sun; walls take the light as usual.
      .replace("#include <opaque_fragment>","outgoingLight=mix(outgoingLight,diffuseColor.rgb*1.25,hkMirror*.85)+hkGlow;\n#include <opaque_fragment>")
      // Far out these wear the colours of the plain city (src/app.js) and take on their own as `show` goes to 1.
      .replace("#include <dithering_fragment>",`#include <dithering_fragment>
        if(hkIn<1.){float up=step(.5,vOut.y),shade=up>.5?1.2:(.86+.2*dot(vOut.xz,vec2(-.55,-.83)))*mix(.74,1.,clamp(vWall.y/vWall.w,0.,1.));
          vec3 plain=mix(vec3(.0242,.0497,.0685),vec3(.0561,.1070,.1559),min(1.,vWall.w/260.))*shade;gl_FragColor.rgb=mix(linearToOutputTexel(vec4(plain,1.)).rgb,gl_FragColor.rgb,hkIn);}`);
  };
  const g=new T.BufferGeometry(),put=(name,list,size)=>g.setAttribute(name,new T.Float32BufferAttribute(list,size));
  put("position",pos,3);put("normal",nor,3);put("wall",wall,4);put("look",look,4);put("tint",tint,3);put("pane",glass,4);g.setIndex(index);
  const o=new T.Mesh(g,m);o.name="street-blocks";o.castShadow=o.receiveShadow=true;root.add(o);root.userData.eye=eye;root.userData.show=t=>{shown.value=t;};
  if(fronts)root.add(window.buildStreetFronts(id,eye,shown));
  return root;
};
