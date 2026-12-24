// Shared street props: clipped planting, HK_PROPS.topiary(options, detail). Needs core.js.
//   form "tree"  the small Chinese banyan (Ficus microcarpa) of office plazas and pavements,
//                clipped to a smooth dome: thin leaning stem, no aerial roots
//   form "pot"   a shrub clipped to a ball in a black glazed jar
// Its own kind, apart from the old wild banyan in tree.js, so a plaza does not download that
// tree's Blender trunks. There is no close-only file: everything is built here from the seed.
// After photographs of The Center, 99 Queen's Road Central (August 2022). See docs/props.md.
window.HK_PROPS=window.HK_PROPS||{};
(()=>{
  "use strict";
  const {T,TAU,clamp,mix,rng,noise3,once,painted,dataTexture,gridNoise,foliage,contact,builder,tube,bezier}=window.HK_PROPS.lib;
  const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a));return t*t*(3-2*t);};
  const V=(x,y,z)=>new T.Vector3(x,y,z);

  // ---- Leaves: a 4x2 atlas, each cell about half a metre on its card, a leaf 5-6 cm.
  // Top row, "mats": the clipped face seen from outside, rosettes of leaves over darker ones.
  // Bottom row, "sprigs": twigs seen from the side, for the leafy edge of the outline.
  // In each row the last two cells carry fresh yellow-green tips.
  const ATLAS={w:2048,h:1024,cols:4,rows:2};
  function leafAtlas(){
    return once("topiary-leaves",()=>{
      const {w:W,h:H,cols,rows}=ATLAS,S=W/cols,r=rng("topiary-leaves");
      const twigs=[],leaves=[];
      const leaf=(x,y,a,len,age,shade)=>leaves.push({x,y,a,len,wid:len*(.4+r()*.08),age,shade:shade*(.72+r()*.5),
        tone:r(),tilt:[(r()-.5)*1.1,(r()-.5)*1.1]});
      // Leaves around a twig end: longer outside, one or two pointing at the viewer (short).
      const rosette=(x,y,age,shade,lead,spread)=>{
        // Alternate leaves up the last centimetres of a twig: each starts a little further along,
        // on its own stalk, so they stay single leaves and never join into a lobed star.
        const n=6+Math.floor(r()*3),a0=r()*TAU;
        for(let k=0;k<n;k++){
          const a=lead===undefined?a0+k*2.4+(r()-.5)*.7:lead+(k/(n-1)-.5)*spread+(r()-.5)*.4;
          const len=(k>n-3?34:48)+r()*16,off=len*.5+(k>n-3?3:9+r()*15);
          leaf(x+Math.cos(a)*off+(r()-.5)*12,y+Math.sin(a)*off+(r()-.5)*12,a+(r()-.5)*.5,len,k>n-4?age:age*.45,shade);
        }
      };
      for(let cell=0;cell<cols*rows;cell++){
        const ox=(cell%cols)*S,oy=Math.floor(cell/cols)*S,cx=ox+S/2,cy=oy+S/2,young=cell%cols>1;
        if(cell<cols){
          for(let k=0;k<70;k++){const a=r()*TAU,d=Math.sqrt(r())*S*.36;leaf(cx+Math.cos(a)*d,cy+Math.sin(a)*d,r()*TAU,42+r()*18,0,.42+r()*.2);}
          const n=9+Math.floor(r()*3);
          for(let k=0;k<n;k++){
            const a=k*2.4+r()*.6,d=Math.sqrt((k+.4)/n)*S*.36;
            rosette(cx+Math.cos(a)*d,cy+Math.sin(a)*d,young&&r()<.75?.7+r()*.3:r()*.15,.85+r()*.25);
          }
        }else{
          for(let k=0;k<5;k++){
            const lead=-Math.PI/2+(k-2)*.36+(r()-.5)*.2,len=S*(.66+r()*.2)*(1-.09*Math.abs(k-2));
            const sx=cx+(k-2)*22,sy=oy+S-6,ex=sx+Math.cos(lead)*len,ey=sy+Math.sin(lead)*len;
            const bx=(sx+ex)/2+(r()-.5)*30,by=(sy+ey)/2,at=t=>[(1-t)*(1-t)*sx+2*t*(1-t)*bx+t*t*ex,(1-t)*(1-t)*sy+2*t*(1-t)*by+t*t*ey];
            twigs.push([sx,sy,bx,by,ex,ey]);
            const fresh=young?.65+r()*.35:r()*.15;
            for(let j=0;j<15;j++){
              const t=.12+j/15*.82,[x,y]=at(t),side=j%2?1:-1,a=lead+side*(.75+r()*.5),l=44+r()*16;
              leaf(x+Math.cos(a)*l*.55,y+Math.sin(a)*l*.55,a,l,fresh*smooth(.55,1,t),.5+.5*t);
            }
            rosette(ex,ey,fresh,1,lead,2.6);
          }
        }
      }
      const inCell=l=>{const cx=(Math.floor(l.x/S)+.5)*S,cy=(Math.floor(l.y/S)+.5)*S;return Math.max(Math.abs(l.x-cx),Math.abs(l.y-cy))+l.len*.5<S/2-2;};
      const shown=leaves.filter(inCell);
      const half=(c,L,w,side)=>{c.beginPath();c.moveTo(-L/2,0);c.bezierCurveTo(-L*.34,side*w*.62,L*.24,side*w*.72,L/2,0);c.closePath();};
      const enc=v=>Math.round(128+127*v);
      const paint=normals=>(c,w,h)=>{
        c.clearRect(0,0,w,h);
        if(normals){c.fillStyle="rgb(128,128,255)";c.fillRect(0,0,w,h);}
        c.lineCap="round";c.lineWidth=5;c.strokeStyle=normals?"rgb(128,128,255)":"rgb(74,66,48)";
        for(const [a,b,d,e,f,g] of twigs){c.beginPath();c.moveTo(a,b);c.quadraticCurveTo(d,e,f,g);c.stroke();}
        for(const l of shown){
          c.save();c.translate(l.x,l.y);c.rotate(l.a);
          for(const side of [-1,1]){
            half(c,l.len,l.wid,side);
            if(normals){
              const nx=l.tilt[0]-Math.sin(l.a)*side*.4,ny=l.tilt[1]+Math.cos(l.a)*side*.4,k=Math.hypot(nx,ny,1);
              c.fillStyle=`rgb(${enc(nx/k)},${enc(-ny/k)},${enc(1/k)})`;
            }else{
              const old=[54+l.tone*30,90+l.tone*32,36+l.tone*14],fresh=[136+l.tone*32,162+l.tone*24,48+l.tone*20];
              const k=l.shade*(side<0?1.08:.92);
              c.fillStyle=`rgb(${old.map((v,i)=>mix(v,fresh[i],l.age)*k|0)})`;
            }
            c.fill();
          }
          if(!normals){
            c.strokeStyle=`rgba(${l.age>.4?"206,214,128":"142,164,104"},${.6*l.shade})`;c.lineWidth=1.8;
            c.beginPath();c.moveTo(-l.len/2-9,0);c.lineTo(l.len*.42,0);c.stroke();
          }
          c.restore();
        }
      };
      return {map:painted("topiary-leaves-colour",W,H,paint(false),{repeat:false}),
        normalMap:painted("topiary-leaves-normal",W,H,paint(true),{srgb:false,repeat:false})};
    });
  }
  // ---- Bark of a young stem: grey-brown skin, fine upright wrinkles, short raised lenticels,
  // darker stains. A seamless tile, wrapped a whole number of times round each stem. Alpha
  // holds the height, read by the bump.
  function barkPicture(height){
    return dataTexture("topiary-bark-"+(height?"height":"colour"),256,512,(d,W,H)=>{
      const r=rng("topiary-bark"),wide=gridNoise(W,H,5,5,"tb1"),fine=gridNoise(W,H,42,9,"tb2"),grain=gridNoise(W,H,64,90,"tb3"),stain=gridNoise(W,H,4,6,"tb4");
      const lift=new Float32Array(W*H);
      for(let k=0;k<520;k++){
        const x=Math.floor(r()*W),y=Math.floor(r()*H),len=4+Math.floor(r()*r()*18),up=.25+r()*.5;
        for(let j=0;j<len;j++)for(const [dy,s] of [[0,1],[1,.7],[2,-.5]])lift[(y+dy)%H*W+(x+j)%W]=.6*up*s*Math.sin(Math.PI*(j+.5)/len);
      }
      for(let i=0;i<W*H;i++){
        const h=clamp(.5+(wide[i]-.5)*.4+(fine[i]-.5)*.3+(grain[i]-.5)*.22+lift[i]*.5),o=i*4;
        const k=(.6+.5*h+.18*Math.max(0,lift[i]))*(1-.24*smooth(.5,.95,stain[i]));
        const c=height?[h*255,h*255,h*255]:[(142+34*wide[i])*k,(128+32*wide[i])*k,(110+30*wide[i])*k];
        d[o]=c[0];d[o+1]=c[1];d[o+2]=c[2];d[o+3]=255;
      }
    },{srgb:!height});
  }
  // Two corrections for dense clipped leaves. Clear pixels of the picture are black, which
  // darkens its smaller mipmaps: dividing by alpha takes that out again. And leaves in the
  // shade of the crown lose their gloss, or lights without shadows put a blue sheen on them.
  function denseLeaves(material){
    const before=material.onBeforeCompile,key=material.customProgramCacheKey();
    material.customProgramCacheKey=()=>key+"-dense";
    material.onBeforeCompile=s=>{
      before(s);
      s.fragmentShader=s.fragmentShader
        .replace("#include <map_fragment>","#include <map_fragment>\ndiffuseColor.rgb/=clamp(diffuseColor.a,.2,1.);")
        .replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
          float hkGloss=.45*smoothstep(.45,1.25,vColor.g);
          material.specularColor*=hkGloss;material.specularF90*=hkGloss;`);
    };
    return material;
  }
  function materials(far){
    return once("topiary-materials-"+(far?"far":"close"),()=>{
      const plain=o=>new T.MeshStandardMaterial({vertexColors:true,metalness:0,...o});
      const glaze=plain({roughness:.32});
      if(far) return {wood:plain({color:"#77695a",roughness:.9}),leaves:plain({roughness:.85}),glaze};
      const atlas=leafAtlas();
      return {glaze,
        wood:plain({map:barkPicture(false),bumpMap:barkPicture(true),bumpScale:3,roughness:.92}),
        leaves:denseLeaves(foliage(plain({map:atlas.map,normalMap:atlas.normalMap,normalScale:new T.Vector2(.7,.7),alphaTest:.5,side:T.DoubleSide,roughness:.62}),ATLAS.w,ATLAS.h)),
        leafDepth:new T.MeshDepthMaterial({map:atlas.map,alphaTest:.5,depthPacking:T.RGBADepthPacking,side:T.DoubleSide}),
        inside:plain({roughness:1}),
      };
    });
  }

  // ---- The clipped surface. A few overlapping lobes, blended so shears seem to have passed
  // over them, with a flat underside: one distance from the centre for every direction.
  function clippedSurface(centre,lobes,base,seed){
    const reach=d=>{
      let sum=0;
      for(const l of lobes){
        const ax=d.x/l.rx,ay=d.y/l.ry,az=d.z/l.rz,bx=-l.x/l.rx,by=-l.y/l.ry,bz=-l.z/l.rz;
        const A=ax*ax+ay*ay+az*az,B=ax*bx+ay*by+az*bz,C=bx*bx+by*by+bz*bz-1,D=B*B-A*C;
        if(D>=0){const t=(-B+Math.sqrt(D))/A;if(t>0)sum+=Math.pow(t,14);}
      }
      let R=Math.pow(sum,1/14)||.1;
      if(d.y<0){const floor=(centre.y-base)/-d.y;R=Math.pow(Math.pow(R,-9)+Math.pow(floor,-9),-1/9);}
      return R*(1+.07*(noise3(d.x*2.4+9,d.y*2.4,d.z*2.4,seed)-.5));
    };
    const point=(d,k=1)=>d.clone().multiplyScalar(reach(d)*k).add(centre);
    const u=V(0,0,0),w=V(0,0,0);
    const normal=d=>{
      u.set(-d.z,0,d.x);if(u.lengthSq()<1e-6)u.set(1,0,0);u.normalize();w.crossVectors(d,u);
      const e=.03,at=(a,s)=>point(d.clone().addScaledVector(a,s).normalize());
      const n=V(0,0,0).crossVectors(at(u,e).sub(at(u,-e)),at(w,e).sub(at(w,-e))).normalize();
      return n.dot(d)<0?n.negate():n;
    };
    return {reach,point,normal,centre};
  }
  // Evenly spread points over the surface, with normals: one for every `per` square metres.
  function scatter(surface,per,r){
    const probe=(count,visit)=>{
      const share=4*Math.PI/count;
      for(let i=0;i<count;i++){
        const y=1-2*(i+.5)/count,a=i*2.399963,s=Math.sqrt(1-y*y),d=V(Math.cos(a)*s,y,Math.sin(a)*s);
        const R=surface.reach(d),n=surface.normal(d);visit(d,n,share*R*R/Math.max(.2,n.dot(d)));
      }
    };
    let area=0,owed=r();const points=[];
    probe(500,(d,n,a)=>area+=a);
    const count=Math.round(area/per)*3,wobble=1.6/Math.sqrt(count);
    probe(count,(d,n,a)=>{
      owed+=a/per;if(owed<1)return;owed-=1;
      const e=d.clone().add(V(r()-.5,r()-.5,r()-.5).multiplyScalar(wobble)).normalize();
      points.push({p:surface.point(e),n});
    });
    return points;
  }
  const sphere=detail=>once("topiary-sphere-"+detail,()=>{
    const p=new T.IcosahedronGeometry(1,detail).attributes.position,keys=new Map(),dirs=[],index=[];
    for(let i=0;i<p.count;i++){
      const d=V(p.getX(i),p.getY(i),p.getZ(i)).normalize(),k=d.toArray().map(v=>Math.round(v*1e4)).join();
      if(!keys.has(k)){keys.set(k,dirs.length);dirs.push(d);}
      index.push(keys.get(k));
    }
    return {dirs,index};
  });

  // One leaf card. `up` runs from the foot of the cell to its top.
  function card(b,centre,face,up,size,cell,normal,colour){
    const u0=(cell%ATLAS.cols)/ATLAS.cols,v0=1-(Math.floor(cell/ATLAS.cols)+1)/ATLAS.rows;
    const right=V(0,0,0).crossVectors(up,face).normalize(),ids=[];
    for(const [x,y] of [[0,0],[1,0],[1,1],[0,1]]){
      const p=centre.clone().addScaledVector(right,(x-.5)*size).addScaledVector(up,(y-.5)*size);
      const col=colour(p);
      ids.push(b.vert(p.x,p.y,p.z,col,u0+x/ATLAS.cols,v0+y/ATLAS.rows,[normal.x,normal.y,normal.z]));
      b.attr("card",[face.x,face.y,face.z]);
    }
    b.tri(ids[0],ids[1],ids[2]);b.tri(ids[0],ids[2],ids[3]);
  }
  // Covers a surface: mats lying roughly along it, sprigs standing out of it.
  function clothe(b,surface,{per,size,fresh,bare,limbs=[],colour,r,seed}){
    const points=scatter(surface,per,r);
    points.forEach(({p,n},i)=>{
      // Thinner underneath, where the limbs can be seen going in.
      if(n.y<-.6&&r()<bare)return;
      const jitter=()=>V(r()-.5,r()-.5,r()-.5),sprig=i%5<2;
      // A mat lying across a limb would cut it off in a straight line: leave room round each.
      if(!sprig&&n.y<-.2&&limbs.some(q=>q.distanceToSquared(p)<size*size*.55))return;
      // Fresh growth in patches, on top and where the light reaches.
      const patch=noise3(p.x*.9+3,p.y*.9,p.z*.9,seed+7),young=r()<fresh*(.35+1.3*patch)*smooth(-.5,.7,n.y);
      const cell=(sprig?ATLAS.cols:0)+(young?2:0)+Math.floor(r()*2),s=size*(.82+r()*.4);
      // Leaning towards the sky: leaves on the far side of the crest still glow a little.
      const shadeNormal=n.clone().addScaledVector(jitter(),n.y<-.3?.2:.5).add(V(0,.4*smooth(-.3,.3,n.y),0)).normalize(),clump=noise3(p.x*4.2/size*.5,p.y*4.2/size*.5,p.z*4.2/size*.5,seed+3),tone=(.62+.76*clump)*(.85+r()*.3);
      const tint=q=>colour(q,n,tone);
      if(sprig){
        const up=n.clone().addScaledVector(jitter(),.75).add(V(0,.3,0)).normalize();
        const face=jitter().cross(up).normalize();
        card(b,p.clone().addScaledVector(up,-s*(.3+r()*.12)),face,up,s,cell,shadeNormal,tint);
      }else{
        const face=n.clone().addScaledVector(jitter(),1.1).normalize();
        const up=jitter().cross(face).normalize();
        card(b,p.clone().addScaledVector(n,-size*(.1+r()*.3)),face,up,s,cell,shadeNormal,tint);
      }
    });
  }
  function hull(surface,detail,scale,colour){
    const {dirs,index}=sphere(detail),b=builder();
    for(const d of dirs){const p=surface.point(d,typeof scale==="function"?scale(d):scale);b.vert(p.x,p.y,p.z,colour(p,surface.normal(d)));}
    for(let i=0;i<index.length;i+=3)b.tri(index[i],index[i+1],index[i+2]);
    return b.geometry();
  }
  const mesh=(group,name,geometry,material,depth)=>{
    const m=new T.Mesh(geometry,material);m.name="prop_topiary_"+name;if(depth)m.customDepthMaterial=depth;group.add(m);return m;
  };
  // Linear colours of the clipped face as the close model shows it from afar.
  const LEAF_FAR=[.054,.104,.0235],FRESH_FAR=[.14,.212,.034];

  // ================================================================ Clipped street tree
  const BEDS=["none","square","round"];
  function clippedTree(o,detail){
    const far=detail==="map",seed=o.seed??0,r=rng("topiary-tree/"+seed);
    // Every default is drawn, used or not, so an explicit value never shifts the others.
    const draw={h:r(),s:r(),base:r(),stems:r(),lean:r(),dir:r(),fresh:r(),lobes:r(),bark:r(),turn:r(),dark:r()};
    const H=o.height??5.4+draw.h*1.6,S=o.spread??H*(.72+draw.s*.2);
    const base=o.crownBase??clamp(H*(.35+draw.base*.06),1.7,H*.6);
    const stems=o.stems??(draw.stems<.62?1:draw.stems<.88?2:3);
    const lean=o.lean??.05+draw.lean*.2,dir=o.leanTo??draw.dir*TAU,fresh=clamp(o.fresh??.3+draw.fresh*.5);
    const bed=o.bed??"none",bedSize=o.bedSize??1.8;
    if(!BEDS.includes(bed))throw new Error(`HK_PROPS.topiary: unknown bed "${bed}". Known: ${BEDS.join(", ")}`);
    if(!(H-base>.8))throw new Error("HK_PROPS.topiary: a tree's height must be at least 0.8 m above its crownBase");
    const M=materials(far),group=new T.Group();group.name="prop_topiary_tree";
    const R=S/2,depth=H-base,lx=Math.cos(dir)*lean*base,lz=Math.sin(dir)*lean*base;
    // The crown: one broad dome, or a dome with one to three shoulders grown into it.
    const centre=V(lx,base+depth*.42,lz),lobes=[],n=draw.lobes<.3?0:draw.lobes<.6?1:draw.lobes<.85?2:3;
    lobes.push({x:0,y:0,z:0,rx:R*(n?.88:1),ry:depth*.58,rz:R*(n?.84:.94)});
    for(let k=0;k<3;k++){
      const a=draw.turn*TAU+k*2.2+r()*.7,q=.5+r()*.1,y=-.05-r()*.16,s=.46+r()*.08;
      if(k<n)lobes.push({x:Math.cos(a)*R*q,y:depth*y,z:Math.sin(a)*R*q,rx:R*s,ry:depth*(.36+.1*r()),rz:R*s});
    }
    const surface=clippedSurface(centre,lobes,base,seed);
    // Light on the crown: bright on top, deep green on the sides, dark underneath.
    const dark=.9+draw.dark*.22,light=(p,n)=>dark*mix(.6,1.12,smooth(-.85,.7,n.y))*(.78+.22*smooth(base,base+depth*.5,p.y));

    const limbPoints=[],bark=builder(),barkTone=.86+draw.bark*.28,shadeUnder=y=>1-.62*smooth(base-.3,base+depth*.16,y);
    const wood=(pts,radius,sides,wrap)=>tube(bark,pts,radius,sides,p=>{const k=barkTone*shadeUnder(p.y)*(.72+.28*smooth(0,.35,p.y));return [k,k*(.98+.02*draw.bark),k*.97];},{uRepeat:wrap,vScale:1});
    // Keeps wood inside the crown: beyond `k` of the way to the clipped face it is pulled back.
    const within=(p,k=.84)=>{
      const v=p.clone().sub(centre),l=v.length();if(l<1e-4||p.y<base)return p;
      const most=surface.reach(v.clone().divideScalar(l))*k;return l>most?v.multiplyScalar(most/l).add(centre):p;
    };
    const limbEnd=(a,out)=>within(V(centre.x+Math.cos(a)*out,base+depth*(.3+r()*.2),centre.z+Math.sin(a)*out));
    const limbTotal=stems===1?5:6;
    for(let k=0;k<stems;k++){
      const a=dir+(stems===1?0:k/stems*TAU+.4),out=stems===1?0:.09+.05*r();
      const foot=V(Math.cos(a)*out,-.12,Math.sin(a)*out),forkY=base*(stems===1?.7:.8)*(.94+r()*.12);
      const fan=stems===1?0:R*.16,fork=V(lx*.8+Math.cos(a)*fan,forkY,lz*.8+Math.sin(a)*fan);
      const girth=(H/6)*(stems===1?.135:.098)*(.9+r()*.22),side=V(-Math.sin(dir),0,Math.cos(dir));
      const phase=r()*TAU,ribs=4+Math.floor(r()*2),bend=(r()-.5)*.24,kink=r()*9;
      // The stem runs on past the fork as the first limb, so nothing ends in a stump there.
      const first=draw.turn*TAU+k*2.1,upTo=limbEnd(first,R*(.3+r()*.15)),steps=far?3:22,cut=far?2:16;
      const pts=Array.from({length:steps+1},(_,i)=>{
        if(i>cut){const t=(i-cut)/(steps-cut);return fork.clone().lerp(upTo,t).add(V(0,-Math.sin(t*Math.PI)*.12,0));}
        // More rings near the ground, where the root collar flares.
        const t=Math.pow(i/cut,1.35),p=foot.clone().lerp(fork,t),w=Math.sin(t*Math.PI);
        p.addScaledVector(side,w*bend*base*.4);
        return far?p:p.add(V((noise3(t*3.4,kink,0,seed)-.5)*.17*w,0,(noise3(0,kink,t*3.4,seed)-.5)*.17*w));
      });
      if(!far)for(let pass=0;pass<2;pass++){
        const old=pts.map(p=>p.clone());
        for(let i=3;i<steps;i++)pts[i].lerp(old[i-1].clone().add(old[i+1]).multiplyScalar(.5),.6);
      }
      wood(pts,(t,an)=>{
        const i=Math.round(t*steps),y=pts[i].y,up=Math.max(0,(i-cut)/(steps-cut));
        const flare=Math.exp(-Math.max(0,y)/.3),rib=Math.cos(an*ribs+phase+y*2.8);
        const g=girth*(1-.2*Math.min(1,y/forkY))*(1-.72*Math.pow(up,.7));
        return far?g*(1+.5*flare):g*(1+flare*(.65+.5*rib)+.06*rib+.16*(noise3(Math.cos(an)*1.3,y*3.2,Math.sin(an)*1.3+k*5,seed)-.5));
      },far?6:14,2);
      const limbs=Math.max(1,Math.round(limbTotal/stems)-1),all=[pts.slice(cut)];
      for(let j=0;j<limbs;j++){
        const b=first+(j+1)/(limbs+1)*TAU+(r()-.5)*.5,at=cut-(far?0:Math.floor(r()*3)),from=pts[at],end=limbEnd(b,R*(.42+r()*.2));
        const rr=girth*(.5+r()*.18),h=V(Math.cos(b),0,Math.sin(b));
        // Starts back inside the stem and leaves it rising, then arches out: a closed, swollen join.
        const start=from.clone().addScaledVector(h,-girth*.1).add(V(0,-girth*.9,0));
        const path=bezier(start,from.clone().lerp(end,.45).add(V(0,(r()-.65)*.45,0)),end,far?1:8);
        if(!far)path.forEach((p,i)=>{if(i>1)p.add(V((noise3(i*.8,b*3,1,seed)-.5)*.13,(noise3(i*.8,b*3,5,seed)-.5)*.1,(noise3(i*.8,b*3,9,seed)-.5)*.13));});
        wood(path,t=>Math.min(rr*(1.3-.85*Math.pow(t,.5)),girth*(.5+3*t)),far?3:8,1);all.push(path);
      }
      if(far)continue;
      for(const path of all)path.forEach((p,i)=>{limbPoints.push(p);if(i)limbPoints.push(p.clone().lerp(path[i-1],.5));});
      // Branches and twigs, spreading under and into the leaves.
      all.forEach((path,j)=>{
        const e=path.length-1,rr=girth*(j?.24:.27);
        for(let m=0;m<4;m++){
          const q=path[Math.max(1,e-3+m)],c=Math.atan2(path[e].z-path[0].z,path[e].x-path[0].x)+(m-1.5)*.8+(r()-.5)*.5,l=R*(.34+r()*.24);
          const tip=within(V(q.x+Math.cos(c)*l,Math.max(q.y+.1,base+depth*(.16+r()*.3)),q.z+Math.sin(c)*l));
          const twig=bezier(q,q.clone().lerp(tip,.5).add(V(0,-.06,0)),tip,4);
          wood(twig,t=>rr*(.8-.55*t),5,1);
          for(let f=0;f<2;f++){
            const q2=twig[1+f*2],c2=c+(f?-.7:.7),tip2=within(V(q2.x+Math.cos(c2)*l*.7,q2.y+.12+r()*.3,q2.z+Math.sin(c2)*l*.7),.9);
            wood([q2,q2.clone().lerp(tip2,.5).add(V(0,-.04,0)),tip2],t=>rr*(.38-.28*t),3,1);
          }
        }
      });
      // Scars where limbs were pruned off: low rounded collars.
      for(let j=0;j<2;j++){
        const q=pts[5+Math.floor(r()*(cut-7))],b=r()*TAU,d=V(Math.cos(b),.2,Math.sin(b)).normalize(),size=girth*(.3+r()*.14);
        const skin=girth*(1-.2*q.y/forkY);
        wood([.5,.98,1.1,1.16,1.17].map(v=>q.clone().addScaledVector(d,skin*v)),t=>size*[1.4,1.2,.9,.5,.04][Math.round(t*4)],8,1);
      }
    }
    mesh(group,"wood",bark.geometry(),M.wood);

    if(far){
      mesh(group,"crown",hull(surface,3,1.01,(p,n)=>{
        const k=light(p,n)*(.7+.6*noise3(p.x*2.6,p.y*2.6,p.z*2.6,seed)),f=clamp(fresh*(.35+1.3*noise3(p.x*.9+3,p.y*.9,p.z*.9,seed+7))*smooth(-.5,.7,n.y));
        return LEAF_FAR.map((v,i)=>mix(v,FRESH_FAR[i],f)*k);
      }),M.leaves);
    }else{
      const leaves=builder();
      clothe(leaves,surface,{per:.021,size:.5,fresh,bare:.45,limbs:limbPoints,r,seed,colour:(p,n,tone)=>{const k=light(p,n)*tone*1.12;return [k,k,k];}});
      if(bed!=="none")hedge(leaves);
      mesh(group,"leaves",leaves.geometry(),M.leaves,M.leafDepth);
      // The shaded depth behind the leaves; keeps the sky out of a dense crown.
      mesh(group,"inside",hull(surface,4,d=>d.y<0?mix(.91,.5,smooth(0,.6,-d.y)):.91,(p,n)=>{const k=light(p,n)*(.6+.8*noise3(p.x*6,p.y*6,p.z*6,seed));return [.034*k,.064*k,.017*k];}),M.inside);
    }
    if(bed!=="none")bedCore();
    group.add(contact(S*.95,S*.95,.4,true));
    group.userData.prop={kind:"topiary",form:"tree",seed,height:H,spread:S,crownBase:base,stems,lean,fresh,lobes:n+1,bed};
    return group;

    // An ankle-high clipped hedge filling the tree pit: mats over its top and sides, a few
    // sprigs standing out.
    function hedge(b){
      const w=bedSize/2,h=.24,count=Math.round(bedSize*bedSize*125+bedSize*70);
      for(let i=0;i<count;i++){
        // The top is filled by an even sequence, so no bare patch is left.
        const rim=r()<.4,s=Math.floor(r()*4),q=(i*.7548777%1)*2-1,q2=(i*.5698403%1)*2-1,a=q*Math.PI;let x,z,n;
        if(bed==="round"){const d=rim?1:Math.sqrt(q2*.5+.5);x=Math.cos(a)*w*d;z=Math.sin(a)*w*d;n=V(Math.cos(a),0,Math.sin(a));}
        else{x=rim?[w,-w,q*w,q*w][s]:q*w;z=rim?[q*w,q*w,w,-w][s]:q2*w;n=V([1,-1,0,0][s],0,[0,0,1,-1][s]);}
        n=rim?n.add(V(0,.4,0)).normalize():V(0,1,0);
        const sprig=r()<.25,size=.2+r()*.09,y=rim?.05+r()*(h-.05):h-r()*.03,tilt=V(r()-.5,r()-.5,r()-.5);
        const up=sprig?V(0,1,0).addScaledVector(tilt,.8).normalize():null,face=sprig?tilt.cross(up).normalize():n.clone().addScaledVector(tilt,rim?.9:1.7).normalize();
        const k=(rim?.4+2*y:.95)*(.78+r()*.4)*dark;
        card(b,V(x,y-(sprig?size*.2:0),z),face,up??V(r()-.5,r()-.5,r()-.5).cross(face).normalize(),size,(sprig?ATLAS.cols:0)+(r()<fresh*.5?2:0)+Math.floor(r()*2),n,()=>[k,k,k]);
      }
    }
    function bedCore(){
      const w=bedSize*(far?1.04:.94),h=far?.27:.15;
      const g=(bed==="round"?new T.CylinderGeometry(w/2,w/2,h,far?10:24):new T.BoxGeometry(w,h,w)).translate(0,h/2,0).toNonIndexed();
      const c=far?LEAF_FAR.map(v=>v*.8):[.009,.018,.005],count=g.attributes.position.count;
      g.setAttribute("color",new T.Float32BufferAttribute(Array.from({length:count*3},(_,i)=>c[i%3]),3));
      mesh(group,"bed",g,far?M.leaves:M.inside);
    }
  }

  // ================================================================ Clipped ball in a glazed jar
  function pottedBall(o,detail){
    const far=detail==="map",seed=o.seed??0,r=rng("topiary-pot/"+seed);
    const draw={s:r(),h:r(),fresh:r(),pot:r(),turn:r(),dark:r()};
    const S=o.spread??.84+draw.s*.24,H=o.height??S+.5+draw.h*.12,fresh=clamp(o.fresh??smooth(.15,.85,draw.fresh));
    const M=materials(far),group=new T.Group();group.name="prop_topiary_pot";
    const potR=S*(.28+.025*draw.pot),potH=H*(.32+.03*draw.pot),R=S/2,centre=V(0,H-R*.94,0);
    // The jar: narrow foot, high shoulder, drawn in under a rolled rim. Then the soil inside.
    const profile=far?[[.62,0],[1,.66],[.9,1],[0,.94]]
      :[[0,0],[.62,0],[.66,.04],[.78,.24],[.92,.46],[1,.66],[.99,.78],[.9,.89],[.85,.92],[.93,.95],[.95,.985],[.9,1],[.82,.985],[.8,.92],[0,.92]];
    const jar=new T.LatheGeometry(profile.map(([x,y])=>new T.Vector2(x*potR,y*potH)),far?8:28);
    {
      const p=jar.attributes.position,c=[];
      for(let i=0;i<p.count;i++){
        const x=Math.hypot(p.getX(i),p.getZ(i))/potR,y=p.getY(i)/potH,soil=y>.9&&x<.81;
        const v=soil?[.035,.024,.015]:[.0085,.009,.0105].map(k=>k*(1+.6*noise3(p.getX(i)*7,y*2,p.getZ(i)*7,seed)));
        c.push(...v);
      }
      jar.setAttribute("color",new T.Float32BufferAttribute(c,3));
    }
    mesh(group,"jar",jar,M.glaze);
    const surface=clippedSurface(centre,[{x:0,y:0,z:0,rx:R,ry:R*.94,rz:R*(.96+.06*draw.turn)}],centre.y-R*.86,seed);
    const dark=(.74+.36*fresh)*(.94+draw.dark*.12),light=n=>dark*mix(.26,1.1,smooth(-.8,.7,n.y));
    if(far){
      mesh(group,"crown",hull(surface,1,1.03,(p,n)=>LEAF_FAR.map((v,i)=>mix(v,FRESH_FAR[i],fresh*.7*smooth(-.6,.7,n.y))*light(n)*(.85+.3*noise3(p.x*6,p.y*6,p.z*6,seed)))),M.leaves);
    }else{
      const bark=builder(),stems=5+Math.floor(r()*3);
      for(let k=0;k<stems;k++){
        const a=k/stems*TAU+r()*.6,q=potR*(.1+r()*.2),e=R*(.35+r()*.25),y=potH*.9;
        const from=V(Math.cos(a)*q,y,Math.sin(a)*q),end=V(Math.cos(a)*e,centre.y-R*.45,Math.sin(a)*e);
        tube(bark,bezier(from,V(from.x*1.2,(y+end.y)/2,from.z*1.2),end,4),t=>S*(.017-.008*t),5,()=>[.75,.72,.66],{uRepeat:1,vScale:1});
      }
      mesh(group,"wood",bark.geometry(),M.wood);
      const leaves=builder();
      clothe(leaves,surface,{per:.0062,size:.27,fresh:fresh*1.2,bare:0,r,seed,colour:(p,n,tone)=>{const k=light(n)*tone*1.12;return [k,k,k];}});
      mesh(group,"leaves",leaves.geometry(),M.leaves,M.leafDepth);
      mesh(group,"inside",hull(surface,2,.8,(p,n)=>[.026,.048,.013].map(v=>v*light(n))),M.inside);
    }
    group.add(contact(potR*3.2,potR*3.2,.55,true));
    group.userData.prop={kind:"topiary",form:"pot",seed,height:H,spread:S,fresh};
    return group;
  }

  const FORMS={tree:clippedTree,pot:pottedBall};
  window.HK_PROPS.topiary=(o={},detail)=>{
    const form=o.form??"tree",make=Object.hasOwn(FORMS,form)&&FORMS[form];
    if(!make)throw new Error(`HK_PROPS.topiary: unknown form "${form}". Known: ${Object.keys(FORMS).join(", ")}`);
    return make(o,detail);
  };
  window.HK_PROPS.topiaryForms=Object.keys(FORMS);
})();
