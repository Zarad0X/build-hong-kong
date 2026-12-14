(() => {
  const PI = Math.PI;
  const T = window.THREE;
  const V = (x, y, z) => new T.Vector3(x, y, z);

  // detail: "map" is the distant model. It keeps every form and colour but draws each row of
  // seats as two slabs, leaves out balusters, seat legs and tree branches, and uses coarser
  // tubes and crowns. "mapExterior" replaces it when the map comes close and, like the viewer
  // (no argument), carries every part and the surface finishes. What each choice rests on is
  // in studio/landmarks/victoria.md.
  window.buildVictoriaTennis = detail => {
    const far = detail==="map";
    const model = new T.Group();
    // Shadow flags are set per group at the end, so hk.finish() is not used here.
    const hk = window.makeHKFinishes(model,detail);
    const centre = new T.Group();
    centre.name = "victoria_centre_court";
    const paths = new T.Group();
    paths.name = "victoria_park_paths";
    const outer = new T.Group();
    outer.name = "victoria_outer_courts";
    const fixtures = new T.Group();
    fixtures.name = "victoria_small_fixtures";
    model.add(paths, outer, centre, fixtures);

    const matte = (color, options) => new T.MeshStandardMaterial({color, roughness:.84, ...options});
    const unlit = (color, options) => new T.MeshBasicMaterial({color, ...options});
    const m = {
      concrete:matte(0x9eaaa6), riser:matte(0x657574), fascia:matte(0xcbd4d2),
      underside:matte(0x414e49), portal:matte(0x202f2f), metal:matte(0xb1c4c5,{metalness:.32,roughness:.53}),
      structure:matte(0x738986), steel:matte(0x738986), fillet:matte(0xe1e7de), yellow:matte(0xbba34d),
      walls:matte(0x17638c), apron:matte(0x176e9e),
      sideApron:matte(0x25789f), line:matte(0xe5ebdf),
      fence:matte(0x25473f), bitumen:matte(0x77756a), base:matte(0x3c5034),
      soil:matte(0x6f6650), kerb:matte(0x938d7d), bark:matte(0x57483a),
      foliage:matte(0xffffff,{vertexColors:true}), glass:matte(0x294347,{roughness:.38}),
      lamps:matte(0xf0ecdb), scoreboard:matte(0x161e21), blue:matte(0x1f6e87),
      greenSeats:matte(0x315950), blueSeats:matte(0x2d7095), endSeats:matte(0x3a6059)
    };
    // Finishes take effect in the viewer and on the close map; from afar the plain colours stand in.
    // Galvanised tube railings, painted steel masts and the green fence frames are metal.
    hk.satin(m.metal,.3); hk.satin(m.steel,.2); hk.satin(m.fence,.16);
    // Registered under one name in all three details, so the map can lend the distant model
    // its reflection at middle distance.
    hk.glass("victoria_glazing",m.glass,.4,8,2.6);
    const mix = (a,b,t) => [T.MathUtils.lerp(a[0],b[0],t),T.MathUtils.lerp(a[1],b[1],t)];
    let state = 719;
    const random = () => ((state = (Math.imul(state,1664525) + 1013904223) >>> 0) / 4294967296);
    function texture(width,height,paint) {
      const canvas=document.createElement("canvas");
      canvas.width=width; canvas.height=height;
      paint(canvas.getContext("2d"),width,height);
      const map=new T.CanvasTexture(canvas);
      map.colorSpace=T.SRGBColorSpace;
      map.anisotropy=4;
      return map;
    }
    const paving=matte(0xffffff,{map:texture(128,128,(ctx)=>{
      ctx.fillStyle="#70695e"; ctx.fillRect(0,0,128,128);
      for(let row=0;row<8;row++) for(let col=-1;col<4;col++) {
        const n=Math.floor(random()*16);
        ctx.fillStyle=`rgb(${158+n},${146+n},${128+n})`;
        ctx.fillRect(col*32+(row%2)*16+1,row*16+1,31,15);
      }
    })});
    paving.map.wrapS=paving.map.wrapT=T.RepeatWrapping;
    const groundMap=texture(160,160,(ctx,w,h)=>{
      const turf=ctx.createImageData(w,h);
      const n=8;
      const samples=Array.from({length:n*n},()=>random());
      function noise(x,y) {
        const i=Math.floor(x),j=Math.floor(y);
        const smooth=t=>t*t*(3-2*t);
        const sample=(u,v)=>samples[(v%n)*n+(u%n)];
        const a=T.MathUtils.lerp(sample(i,j),sample(i+1,j),smooth(x-i));
        const b=T.MathUtils.lerp(sample(i,j+1),sample(i+1,j+1),smooth(x-i));
        return T.MathUtils.lerp(a,b,smooth(y-j));
      }
      for(let y=0;y<h;y++) for(let x=0;x<w;x++) {
        const i=(y*w+x)*4;
        const grit=noise(x*n/w,y*n/h)*18+random()*11;
        turf.data.set([157+grit,163+grit,147+grit,255],i);
      }
      ctx.putImageData(turf,0,0);
    });
    groundMap.wrapS=groundMap.wrapT=T.RepeatWrapping;
    groundMap.repeat.set(.04,.04);
    m.base.map=groundMap;
    // Paint markings onto the acrylic so the nominal 50 mm lines filter cleanly at map scale.
    const courtWidth=10.97, courtLength=23.77, singlesWidth=8.23, serviceDepth=6.40;
    function markedAcrylic(rgb) {
      return matte(0xffffff,{map:texture(512,1024,(ctx,w,h)=>{
        const data=ctx.createImageData(w,h);
        for(let i=0;i<data.data.length;i+=4) {
          const grit=random()*6;
          data.data.set([rgb[0]+grit,rgb[1]+grit,rgb[2]+grit,255],i);
        }
        ctx.putImageData(data,0,0);
        const sx=w/courtWidth, sz=h/courtLength;
        const singles=(courtWidth-singlesWidth)*sx/2;
        ctx.fillStyle="#e5ebdf";
        for(const x of [0,singles-.025*sx,w-singles-.025*sx,w-.05*sx]) ctx.fillRect(x,0,.05*sx,h);
        for(const y of [0,h-.07*sz]) ctx.fillRect(0,y,w,.07*sz);
        for(const y of [h/2-serviceDepth*sz,h/2+serviceDepth*sz-.05*sz]) {
          ctx.fillRect(singles,y,w-singles*2,.05*sz);
        }
        ctx.fillRect(w/2-.025*sx,h/2-serviceDepth*sz,.05*sx,serviceDepth*2*sz);
        for(const y of [.07*sz,h-.17*sz]) ctx.fillRect(w/2-.025*sx,y,.05*sx,.1*sz);
      })});
    }
    m.field=markedAcrylic([20,50,86]);
    m.sideField=markedAcrylic([30,59,88]);
    const lettering=unlit(0xffffff,{map:texture(512,72,(ctx,w,h)=>{
      ctx.font="900 61px Arial, sans-serif";
      ctx.textAlign="center";
      ctx.textBaseline="middle";
      ctx.fillStyle="#f0f4e9";
      ctx.fillText("HONG KONG",w/2,h/2+1);
    }),transparent:true,alphaTest:.35,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1});
    function meshMaterial(color) {
      const map=texture(64,64,(ctx)=>{
        ctx.fillStyle=color;
        for(const q of [0,16,32,48]) {
          ctx.fillRect(q,0,2,64); ctx.fillRect(0,q,64,2);
        }
      });
      map.wrapS=map.wrapT=T.RepeatWrapping;
      return unlit(0xffffff,{map,side:T.DoubleSide,transparent:true,depthWrite:false,alphaTest:.06,opacity:.77});
    }
    const net=meshMaterial("#112c36");
    const fencing=meshMaterial("#385749");

    // Batch repetitive geometry by material so the stadium remains responsive on the city map.
    const batches=new Map();
    const stamp=new T.Object3D();
    const cube=new T.BoxGeometry();
    const shaft=far?new T.CylinderGeometry(1,1,1,4,1,true):new T.CylinderGeometry(1,1,1,7);
    const joint=new T.BoxGeometry();
    const seatProfile=new T.Shape().moveTo(-.44,-.48).lineTo(.44,-.48)
      .quadraticCurveTo(.5,-.48,.5,-.32).lineTo(.5,.30).quadraticCurveTo(.49,.50,.29,.50)
      .lineTo(-.29,.50).quadraticCurveTo(-.49,.50,-.5,.30).lineTo(-.5,-.32)
      .quadraticCurveTo(-.5,-.48,-.44,-.48);
    const seatBack=new T.ExtrudeGeometry(seatProfile,{depth:1,bevelEnabled:false,curveSegments:2});
    seatBack.translate(0,0,-.5);
    const up=V(0,1,0);
    function instance(group, material, geometry, position, scale, turn=0, axis, tint) {
      if(!batches.has(group)) batches.set(group,new Map());
      const groupBatches=batches.get(group);
      if(!groupBatches.has(material)) groupBatches.set(material,new Map());
      const materials=groupBatches.get(material);
      if(!materials.has(geometry)) materials.set(geometry,[]);
      stamp.position.copy(position); stamp.scale.copy(scale);
      if(axis) stamp.quaternion.setFromUnitVectors(up,axis);
      else stamp.rotation.set(0,turn,0);
      stamp.updateMatrix();
      materials.get(geometry).push({matrix:stamp.matrix.clone(),tint});
    }
    function box(group,material,x,y,z,w,h,d,turn=0,tint) {
      instance(group,material,cube,V(x,y,z),V(w,h,d),turn,undefined,tint);
    }
    function strut(group,material,a,b,radius,square=false) {
      const start=V(...a), axis=V(...b).sub(start);
      const length=axis.length();
      if(length<.001) return;
      const w=square?radius*2:radius;
      instance(group,material,square?joint:shaft,start.addScaledVector(axis,.5),V(w,length,w),0,axis.normalize());
    }
    const polygons=new Map();
    function quad(group, material, vertices, uv) {
      if(!polygons.has(group)) polygons.set(group,new Map());
      const faces=polygons.get(group);
      if(!faces.has(material)) faces.set(material,{p:[],uv:[]});
      const face=faces.get(material);
      for(const i of [0,1,2,0,2,3]) {
        const v=vertices[i];
        face.p.push(...v);
        face.uv.push(...(uv?.[i]??[v[0]/1.19,-v[2]/1.19]));
      }
    }
    const lift=([x,z],y)=>[x,y,z];
    function floor(group,material,a,b,c,d,y,yBack=y) {
      quad(group,material,[lift(a,y),lift(b,y),lift(c,yBack),lift(d,yBack)]);
    }
    function wall(group,material,a,b,low,high) {
      quad(group,material,[lift(a,low),lift(b,low),lift(b,high),lift(a,high)]);
    }
    const octagon=(x,z,cx,cz)=>[[-x+cx,-z],[x-cx,-z],[x,-z+cz],[x,z-cz],
      [x-cx,z],[-x+cx,z],[-x,z-cz],[-x,-z+cz]];
    const rings = [octagon(10.45,20.2,1.3,1.3),octagon(16.2,25.65,3.65,4.95),
      octagon(17.8,27.3,4.65,5.8),octagon(23.05,34.25,7.15,9.85),octagon(24.0,35.25,7.55,10.15)];
    const ringPoint=(a,b,s,t,u)=>mix(mix(a[s],a[(s+1)%8],u),mix(b[s],b[(s+1)%8],u),t);
    function rail(group,a,b,ya,yb,height=.98,spacing=1.14,levels=[.13,.53,1]) {
      const count=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/spacing);
      // The balusters are five centimetres thick: from afar only the rails themselves stay.
      if(!far) for(let j=0;j<=count;j++) {
        const t=j/count, p=mix(a,b,t), y=T.MathUtils.lerp(ya,yb,t);
        strut(group,m.metal,lift(p,y),lift(p,y+height),.026);
      }
      for(const f of levels) strut(group,m.metal,lift(a,ya+height*f),lift(b,yb+height*f),f===1?.033:.018);
    }
    function terrace(segment, lower, upper, tier, config) {
      const {rows,baseY,rise,landings,seat}=config;
      const hit=(t,u)=>ringPoint(lower,upper,segment,t,u);
      const along=Math.hypot(...hit(.5,0).map((v,i)=>v-hit(.5,1)[i]));
      const crossings=landings.map(u=>[u-.58/along,u+.58/along]);
      const breaks=[.018,...crossings.flat(),.982];
      const entry=(segment%2===1||segment===2||segment===6)?landings[0]:-1;
      const yaw=Math.atan2(hit(.5,1)[0]-hit(.5,0)[0],hit(.5,1)[1]-hit(.5,0)[1])-PI/2;
      for(let i=0;i<rows;i++) {
        const t=i/rows, next=(i+1)/rows, y=baseY+i*rise;
        const y0=i?y-rise:baseY-.44;
        const from=hit(t,0), to=hit(t,1);
        floor(centre,m.concrete,from,to,hit(next,1),hit(next,0),y);
        wall(centre,m.riser,from,to,y0,y);
        for(const u of landings) {
          const w=.54/along;
          const tMid=(i+.45)/rows;
          if(i>0) {
            floor(centre,m.riser,hit(t,u-w),hit(t,u+w),hit(tMid,u+w),hit(tMid,u-w),y+.023);
            floor(centre,m.concrete,hit(tMid,u-w),hit(tMid,u+w),hit(next,u+w),hit(next,u-w),y+.115);
            wall(centre,m.underside,hit(tMid,u-w),hit(tMid,u+w),y,y+.115);
          }
          floor(fixtures,m.yellow,hit(t+.026/rows,u-w),hit(t+.026/rows,u+w),hit(t+.14/rows,u+w),hit(t+.14/rows,u-w),y+.031);
        }
        for(let j=0;j<breaks.length-1;j+=2) {
          const u0=breaks[j],u1=breaks[j+1];
          const u=(u0+u1)/2;
          if(tier===1&&i<3&&Math.abs(u-entry)<.105) continue;
          const at=(i+.60)/rows;
          const a=hit(at,u0),b=hit(at,u1);
          const count=Math.floor(Math.hypot(a[0]-b[0],a[1]-b[1])/.51);
          if(far) {
            // From afar a row of seats reads as one band and its backs as another, in the mean
            // of the seats' tints. Drawing the same random numbers keeps everything generated
            // after the stands, the trees above all, identical in the three details.
            let shade=0;
            for(let j=0;j<count;j++) shade+=.84+random()*.25;
            if(!count) continue;
            const tint=new T.Color().setScalar(shade/count), trim=1-1/count;
            const a2=hit((i+.83)/rows,u0), b2=hit((i+.83)/rows,u1);
            const row=Math.atan2(b[0]-a[0],b[1]-a[1])-PI/2, backs=Math.atan2(b2[0]-a2[0],b2[1]-a2[1])-PI/2;
            box(fixtures,seat,(a[0]+b[0])/2,y+.222,(a[1]+b[1])/2,Math.hypot(a[0]-b[0],a[1]-b[1])*trim+.437,.074,.282,row,tint);
            box(fixtures,seat,(a2[0]+b2[0])/2,y+.373,(a2[1]+b2[1])/2,Math.hypot(a2[0]-b2[0],a2[1]-b2[1])*trim+.427,.31,.072,backs,tint);
            continue;
          }
          for(let j=0;j<count;j++) {
            const q=(j+.5)/count;
            const p=mix(a,b,q), back=hit((i+.83)/rows,T.MathUtils.lerp(u0,u1,q));
            const tint=new T.Color().setScalar(.84+random()*.25);
            box(fixtures,m.underside,p[0],y+.105,p[1],.076,.21,.12,yaw);
            box(fixtures,seat,p[0],y+.222,p[1],.437,.074,.282,yaw,tint);
            instance(fixtures,seat,seatBack,V(back[0],y+.373,back[1]),V(.427,.31,.072),yaw,undefined,tint);
          }
        }
      }
      for(const u of landings) {
        for(const side of [-1,1]) {
          const edge=u+side*.55/along;
          rail(fixtures,hit(.07,edge),hit(.99,edge),baseY,baseY+(rows-1)*rise,.88,1.45,[.48,1]);
        }
      }
      if(tier===1&&entry>0) {
        const a=hit(.038,entry-.032), b=hit(.038,entry+.032);
        wall(centre,m.portal,a,b,baseY+.02,baseY+1.53);
        for(const back of [a,b]) strut(fixtures,m.fascia,lift(back,baseY),lift(back,baseY+1.59),.12,true);
        strut(fixtures,m.fascia,lift(a,baseY+1.63),lift(b,baseY+1.63),.13,true);
      }
    }
    for(let s=0;s<8;s++) {
      const n=(s+1)%8, end=s===0||s===4, side=s===2||s===6;
      const aisles=end?[.19,.42,.59,.81]:side?[.15,.31,.5,.69,.85]:[.49];
      const [a,b,c,d,e]=rings;
      wall(centre,m.walls,a[s],a[n],.08,.88);
      rail(fixtures,a[s],a[n],.88,.88,.47,1.72,[.27,1]);
      terrace(s,a,b,0,{rows:8,baseY:.88,rise:.344,landings:aisles,seat:m.greenSeats});
      floor(centre,m.concrete,b[s],b[n],c[n],c[s],3.33);
      rail(fixtures,b[s],b[n],3.33,3.33,.86,1.27,[.15,.51,1]);
      terrace(s,c,d,1,{rows:end?12:10,baseY:3.79,rise:end?.38:.462,landings:aisles,seat:side?m.blueSeats:m.endSeats});
      floor(centre,m.concrete,d[s],d[n],e[n],e[s],8.04);
      rail(fixtures,e[s],e[n],8.06,8.06,1.19,1.22,[.11,.56,1]);
      const inA=mix(a[s],e[s],.96), inB=mix(a[n],e[n],.96);
      wall(centre,m.underside,inB,inA,5.15,7.98);
      floor(centre,m.underside,inB,inA,b[s],b[n],5.14,3.02);
      const bays=side?7:end?4:2;
      for(let j=0;j<bays;j++) {
        const l=(j+.009)/bays, r=(j+.991)/bays;
        const q=mix(e[s],e[n],l), u=mix(e[s],e[n],r);
        const deep=mix(d[s],d[n],(l+r)/2);
        const mid=mix(q,u,.5), inside=mix(a[s],a[n],(l+r)/2);
        wall(centre,m.fascia,u,q,5.21,7.87);
        strut(centre,m.riser,lift(q,5.18),lift(q,7.95),.061,true);
        strut(centre,m.concrete,lift(mid,.16),lift(mid,5.30),.25,true);
        strut(centre,m.riser,lift(inside,.35),lift(deep,5.50),.27,true);
        const insetQ=mix(q,inside,.57), insetU=mix(u,inside,.57);
        wall(centre,j%3===0?m.glass:m.structure,insetU,insetQ,.10,j%3===1?2.58:3.76);
        strut(centre,m.underside,lift(u,4.96),lift(q,4.96),.12,true);
        const column=mix(mid,inside,.31);
        strut(centre,m.riser,lift(column,.13),lift(column,4.15),.19,true);
        strut(centre,m.concrete,lift(column,2.15),lift(mix(q,deep,.41),4.97),.143,true);
      }
    }

    function stair(x,z,width,run,rise,turn,steps,y=0) {
      const at=(dx,dz)=>[x+dx*Math.cos(turn)+dz*Math.sin(turn),z-dx*Math.sin(turn)+dz*Math.cos(turn)];
      const tread=run/steps;
      for(let i=0;i<steps;i++) {
        const y0=y+rise*(i+1)/steps, [cx,cz]=at(0,(i+.5)*tread);
        box(centre,i%3===0?m.riser:m.concrete,cx,(y+y0)/2,cz,width,y0-y,tread+.015,turn);
        const [stripeX,stripeZ]=at(0,(i+.1)*tread);
        box(fixtures,m.yellow,stripeX,y0+.008,stripeZ,width-.18,.016,.065,turn);
      }
      for(const sign of [-1,1]) rail(fixtures,at(sign*(width/2-.08),0),at(sign*(width/2-.08),run),y,y+rise,1.05,1.2,[.15,.54,1]);
    }
    stair(-17.7,41.9,2.55,7.95,3.29,PI,17);
    stair(17.55,41.6,2.6,7.75,3.29,PI,17);
    stair(-19.8,-38.8,2.55,7.0,3.29,-.16,17);
    stair(18.5,-38.6,2.45,6.95,3.29,.18,17);
    stair(-10.35,-17.9,1.86,4.48,2.43,PI,13,.86);
    stair(10.35,17.9,1.86,4.48,2.43,0,13,.86);
    for(const x of [-18.3,18.2]) {
      box(centre,m.concrete,x,3.20,33.8,3.15,.22,4.15);
      box(centre,m.portal,x,1.91,33.65,1.61,2.71,3.32);
    }

    function court(group,x,z,y,isCentre) {
      box(group,isCentre?m.field:m.sideField,x,y-.017,z,courtWidth,.034,courtLength);
      const post=courtWidth/2+.914;
      const height=u=>.914+.156*u*u;
      for(const sign of [-1,1]) {
        const nx=x+post*sign;
        strut(fixtures,m.portal,[nx,y,z],[nx,y+1.08,z],.057);
        box(fixtures,m.metal,nx,y+1.096,z,.105,.038,.105);
      }
      // The top of the net sags in twelve steps; from afar two are enough.
      const steps=far?2:12, cells=24/steps;
      for(let j=0;j<steps;j++) {
        const u=-1+j*2/steps, v=-1+(j+1)*2/steps, a=x+post*u,b=x+post*v, ya=height(u),yb=height(v);
        quad(fixtures,net,[[a,y+.035,z],[b,y+.035,z],[b,y+yb,z],[a,y+ya,z]],[[j*cells,0],[(j+1)*cells,0],[(j+1)*cells,2],[j*cells,2]]);
        strut(fixtures,m.line,[a,y+ya,z],[b,y+yb,z],.027,true);
      }
      box(fixtures,m.line,x,y+.457,z,.051,.914,.033);
    }
    box(centre,m.apron,0,.026,0,20.88,.068,40.38);
    court(centre,0,0,.082,true);
    for(const sign of [-1,1]) {
      const label=new T.Mesh(new T.PlaneGeometry(7.35,.84),lettering);
      label.rotation.x=-PI/2;
      if(sign<0) label.rotateZ(PI);
      label.position.set(0,.074,sign*15.52);
      centre.add(label);
    }
    for(const sign of [-1,1]) {
      const x=sign*3.05;
      strut(centre,m.steel,[x,8.03,-34.7],[x,12.73,-34.7],.205,true);
      strut(fixtures,m.metal,[x,11.95,-34.95],[x+sign*.98,8.14,-36.2],.088,true);
    }
    box(centre,m.fascia,0,11.72,-34.77,9.2,3.96,1.02);
    box(centre,m.scoreboard,0,11.72,-34.23,8.54,3.31,.11);
    rail(fixtures,[-4.55,-35.1],[4.55,-35.1],13.71,13.71,.71,1.55,[.45,1]);
    // Chair, access ladder, benches and the shaded players' bays at court level.
    for(const z of [-.42,.42]) {
      strut(fixtures,m.metal,[8.7,.088,z],[7.73,1.74,z],.039,true);
      strut(fixtures,m.structure,[7.14,.088,z],[7.73,1.74,z],.043,true);
    }
    for(let j=1;j<7;j++) {
      const q=j/7;
      box(fixtures,m.metal,8.7-.97*q,.088+1.66*q,0,.15,.038,.87);
    }
    box(fixtures,m.blue,7.66,1.795,0,.55,.09,.77);
    box(fixtures,m.line,7.88,2.00,0,.074,.44,.76);
    for(const side of [-1,1]) strut(fixtures,m.metal,[7.96,1.78,side*.33],[7.96,2.72,side*.33],.023);
    box(fixtures,m.fascia,7.64,2.70,0,.92,.067,1.02);
    for(const z of [-4.15,4.15]) {
      box(fixtures,m.fascia,-8.84,.54,z,.51,.102,1.84);
      box(fixtures,m.blue,-9.10,.79,z,.09,.44,1.84);
      for(const dz of [-.62,.62]) box(fixtures,m.structure,-8.87,.29,z+dz,.39,.43,.08);
    }

    function flood(x,z,height,turn,large) {
      const mast=large?.18:.095, baseY=large?.15:.083;
      box(fixtures,m.riser,x,.13,z,large?.8:.43,.26,large?.8:.43);
      strut(fixtures,m.steel,[x,baseY,z],[x,height,z],mast);
      const width=large?3.18:1.32, rows=large?3:2, columns=large?6:3;
      box(fixtures,m.steel,x,height-.04,z,width,.12,.19,turn);
      // From afar the lamp housings merge into one bank behind the lamps.
      if(far) box(fixtures,m.steel,x,height,z,width-(large?.16:.15),rows*(large?.37:.28)-(large?.07:.06),.23,turn);
      if(large) for(const s of [-1,1]) strut(fixtures,m.metal,[x,height-2.5,z],
        [x+s*1.35*Math.cos(turn),height-.04,z-s*1.35*Math.sin(turn)],.037);
      for(let a=0;a<columns;a++) for(let b=0;b<rows;b++) {
        const s=width*((a+.5)/columns-.5), y=height+(b-(rows-1)/2)*(large?.37:.28);
        const cx=x+Math.cos(turn)*s, cz=z-Math.sin(turn)*s;
        if(!far) box(fixtures,m.steel,cx,y,cz,large?.37:.29,large?.3:.22,.23,turn);
        box(fixtures,m.lamps,cx+Math.sin(turn)*.126,y,cz+Math.cos(turn)*.126,large?.31:.245,large?.25:.185,.038,turn);
      }
    }
    for(const [x,z,h,turn] of [[-20.4,-34.7,15.8,.56],[20.5,-35.2,16.4,-.64],[-23.1,32.1,15.8,2.45],[22.3,32.65,16.1,-2.53]]) {
      flood(x,z,h,turn,true);
    }
    function fenceLine(a,b,base,h) {
      const length=Math.hypot(a[0]-b[0],a[1]-b[1]), count=Math.ceil(length/3.04);
      strut(fixtures,m.fence,lift(a,base+h),lift(b,base+h),.037);
      strut(fixtures,m.fence,lift(a,base+.11),lift(b,base+.11),.024);
      for(let i=0;i<=count;i++) {
        const p=mix(a,b,i/count);
        strut(fixtures,m.fence,lift(p,base),lift(p,base+h+.06),.041);
      }
      quad(fixtures,fencing,[lift(a,base+.14),lift(b,base+.14),lift(b,base+h),lift(a,base+h)],[[0,0],[length*3.2,0],[length*3.2,h*3.2],[0,h*3.2]]);
    }
    const courtBanks=[
      {edge:[-73.8,-24.75,-63,-29.3],courts:[[-64.2,-45.22],[-49.47,-45.36],[-33.8,-45.35]]},
      {edge:[-73.65,-24.55,-29.30,11.13],courts:[[-63.99,-5.98],[-49.29,-6.19],[-33.6,-6.28]]},
      {edge:[-73.44,-24.15,11.13,46.6],courts:[[-63.67,29.0],[-48.99,28.83],[-33.24,28.8]]},
      {edge:[24.15,63.1,-34.9,3.6],courts:[[34.3,-16.40],[52.5,-16.45]]},
      {edge:[24.15,63.1,3.6,40.55],courts:[[34.51,22.15],[49.81,22.06]]}
    ];
    for(const {edge:[left,right,top,bottom],courts} of courtBanks) {
      const x=(right+left)/2,z=(top+bottom)/2;
      box(outer,m.kerb,x,.017,z,right-left+.18,.065,bottom-top+.18);
      box(outer,m.sideApron,x,.059,z,right-left,.052,bottom-top);
      fenceLine([left,top],[right,top],.08,3.08);
      fenceLine([right,bottom],[left,bottom],.08,3.08);
      for(const edge of [left,right]) {
        fenceLine([edge,top],[edge,z-1.26],.08,3.08);
        fenceLine([edge,z+.04],[edge,bottom],.08,3.08);
        fenceLine([edge,z-1.17],[edge,z-.11],.08,2.35);
      }
      for(const [cx,cz] of courts) court(outer,cx,cz,.108,false);
      for(const [i,[cx]] of courts.entries()) {
        if(i===1&&courts.length===3) continue;
        flood(cx,top+.1,7.14,0,false);
        flood(cx,bottom-.1,7.14,PI,false);
      }
    }

    // South shroff office, terrace landing and the paved routes marked on the park plan.
    box(centre,m.fascia,0,1.43,42.53,20.8,2.84,7.79);
    box(centre,m.riser,0,2.88,42.48,21.08,.15,8.16);
    box(centre,m.concrete,0,3.08,41.72,19.16,.27,8.64);
    box(centre,m.fascia,0,3.23,42.06,18.12,.16,7.65);
    for(const [x,z] of [[-17.7,33.95],[17.55,33.85]]) {
      box(centre,m.concrete,x,3.18,z-1.04,2.71,.22,2.15);
      for(const side of [-1,1]) {
        const edge=x+side*1.31;
        rail(fixtures,[edge,z-2.1],[edge,z],3.29,3.29,1.05,1.07,[.15,.54,1]);
      }
    }
    for(let i=0;i<6;i++) {
      const x=-8.72+i*3.43;
      box(centre,i%2===1?m.portal:m.glass,x,1.46,46.441,2.60,2.22,.08);
      box(centre,m.metal,x,2.44,46.491,2.62,.059,.067);
      box(centre,m.metal,x,1.42,46.491,.053,2.24,.067);
      box(centre,m.concrete,x+1.53,1.38,46.23,.34,2.76,.67);
    }
    box(centre,m.concrete,0,2.72,46.57,21.45,.19,1.25);
    rail(fixtures,[-9.1,45.67],[9.1,45.67],3.31,3.31,1.12,1.5,[.18,.57,1]);

    function path(points,width,material=paving) {
      const pairs=points.map(([x,z],i)=>{
        const a=points[Math.max(i-1,0)],b=points[Math.min(i+1,points.length-1)];
        const dx=b[0]-a[0],dz=b[1]-a[1],length=Math.hypot(dx,dz);
        const wx=-dz*width/(2*length),wz=dx*width/(2*length);
        return [[x+wx,z+wz],[x-wx,z-wz]];
      });
      for(let i=1;i<pairs.length;i++) {
        const [a,b]=pairs[i-1],[d,c]=pairs[i];
        floor(paths,material,b,a,d,c,.038);
        wall(paths,m.kerb,b,c,-.02,.04); wall(paths,m.kerb,d,a,-.02,.04);
      }
    }
    function patch(points, material, y) {
      const shape=new T.Shape(points.map(([x,z])=>new T.Vector2(x,-z)));
      const geometry=new T.ShapeGeometry(shape);
      const uv=geometry.attributes.uv;
      for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)/1.19,uv.getY(i)/1.19);
      const ground=new T.Mesh(geometry,material);
      ground.rotation.x=-PI/2; ground.position.y=y;
      paths.add(ground);
    }
    patch([[-83,-67],[-75,-70],[-35,-70],[-24,-75],[22,-72],[49,-67],[66,-56],
      [70,-37],[69,10],[62,34],[56,54],[56,73],[40,74],[-16,70],[-77,68],[-84,53],[-84,13],[-86,-36]],m.base,-.032);
    patch([[-23,-36],[23,-36],[24.3,35.5],[23,43],[-24,44],[-25,33]],m.bitumen,.005);
    patch([[-25,-67],[-18,-71],[16,-66],[25,-56],[26,-35],[20,-32],[-23,-34],[-28,-46]],m.soil,.003);
    patch([[-13.6,-67.1],[9.1,-67.1],[9.3,-39.6],[-13.5,-39.5]],m.bitumen,.012);
    for(const [x,z] of [[-8.8,-62.6],[-2.2,-62.6],[4.4,-62.6],[-8.8,-55.8],[-2.2,-55.8],[4.4,-55.8]]) {
      box(paths,m.structure,x,.39,z,1.29,.77,.16);
      box(paths,m.blue,x,.783,z,1.525,.09,2.74);
      box(paths,m.riser,x,.91,z,1.56,.15,.04);
    }
    patch([[47,69],[54,71],[61,79],[66,94],[63,99],[57,98],[50,93],[48,83],[44,73]],m.base,-.031);
    patch([[-26,41],[23,41],[24,55],[18,57],[-23,57],[-28,45]],paving,.027);
    path([[-79,-66],[-79.7,-44],[-80.7,-22],[-79.9,8],[-79.5,40],[-78.9,48],[-73.5,55.6]],3.6);
    path([[-73.5,55.6],[-35,55.6],[-17.3,55.6],[13,55.6],[40.8,55.6],[46.9,57.4],[52.5,55.8]],5.2);
    path([[-75,70.9],[-46,70.92],[-17.2,70.8],[14,70.6],[35.4,70.5],[46.9,66.4]],5.6);
    path([[-22.8,-67],[-22.6,-49],[-22.55,-37.4]],4.1);
    path([[10.1,-69],[12.0,-56.4],[22,-52],[34,-44],[55,-42.4],[67.5,-38]],4.9);
    path([[67.1,-49],[67.5,-38],[66.1,7.5],[63.3,25.8],[58,44.4],[52.5,55.8],
      [49.7,61.8],[46.9,66.4],[48.3,72.5],[50.3,78.4],[53,84.1],[56.8,90],[61.3,95.3]],4.4);
    path([[-17.3,55.6],[-17.2,70.8]],3.6);
    path([[35.4,77],[35.4,70.5],[34.9,64.5],[36,60.5],[38.4,57.2]],2.85);
    // Circular paving junction on the approach from Hing Fat Street.
    const junction=new T.Mesh(new T.CircleGeometry(8.7,far?24:64),matte(0xa39780));
    junction.rotation.x=-PI/2; junction.position.set(47.3,.054,66.35); paths.add(junction);
    for(const radius of [8.41,6.8,4.74,2.55]) {
      const course=new T.Mesh(new T.RingGeometry(radius-.075,radius+.075,far?24:64),m.kerb);
      course.rotation.x=-PI/2; course.position.set(47.3,.062,66.35); paths.add(course);
    }

    // 320 facets a crown close up, 80 from afar: the same lumps, sampled more coarsely.
    const canopy=new T.IcosahedronGeometry(1,far?1:3);
    const treeColor=[];
    const p=canopy.attributes.position;
    const color=new T.Color();
    for(let i=0;i<p.count;i++) {
      const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
      const knot=.91+Math.sin(x*10.8+z*7.7)*Math.cos(y*10.2+z*8.2)*.106+Math.sin((x+y-z)*24)*.025;
      p.setXYZ(i,x*knot,y*knot,z*knot);
      color.setHSL(.242+.04*y,.26+Math.max(y,0)*.11,.143+y*.056+Math.sin(x*8.3+z*12.1)*.021);
      treeColor.push(color.r,color.g,color.b);
    }
    canopy.setAttribute("color",new T.Float32BufferAttribute(treeColor,3));
    canopy.computeVertexNormals();
    function tree(x,z,r,h) {
      const base=h*.49;
      strut(paths,m.bark,[x,0,z],[x-.16,base+.33,z+.1],.14+r*.034);
      const shade=new T.Color().setHSL(.19+random()*.09,.46,.27+random()*.27);
      for(let i=0;i<5;i++) {
        const az=i*2.399+random()*.85;
        const cx=x+Math.cos(az)*r*.51,cz=z+Math.sin(az)*r*.51;
        const cy=base+r*(.31+random()*.44),w=r*(.53+random()*.23);
        if(!far) strut(paths,m.bark,[x,base*.69,z],[cx,cy,cz],.066+r*.012);
        instance(paths,m.foliage,canopy,V(cx,cy,cz),V(w,w*.82,w*.93),az,undefined,shade);
      }
      instance(paths,m.foliage,canopy,V(x,base+r*.91,z),V(r*.73,r*.68,r*.73),random()*PI,undefined,shade);
    }
    for(const [x,z,r,h] of [
      [-83,-62,4.6,8.4],[-86,-51,4.1,8.7],[-85,-37,5.0,9.3],[-84,-23,4.5,8.7],[-84,-9,5.1,8.9],[-85,5,4.4,8.7],
      [-84,16,4.6,9],[-85,29,5.0,9],[-84,40,4.7,8.6],[-84,51,4.0,8.0],[-76,62,3.4,6.8],
      [-67,-66,4.15,8],[-51,-66.5,3.8,7.9],[-36,-67.2,5.15,9.9],[-31,-55,3.55,7.5],[-15,-65,4.0,8.2],
      [-7,-57.6,3.8,7.8],[1,-67,5.6,10.2],[15,-63,5.4,10.2],[24,-56,4.0,8.5],[32,-61,5.2,9.7],[45,-57,5.6,9.1],
      [54,-51,4.6,8.9],[61,-46,4.35,8.7],[72,-42,4.05,8.6],[69,-27,3.55,7.9],[69,-13,3.4,7.5],[68.5,6,2.85,7.2],
      [66.8,18,3.25,7.6],[65,33,4,8.5],[62,49,4.25,8.3],[55,82,3.4,7.8],[61,88,3.8,8.1],
      [-67,49.9,3.5,7.7],[-59,49.4,3.7,7.8],[-45,49.7,4.2,7.7],[-37,50,3.7,7.8],[-26,51,3.35,7.5],
      [-59,62.7,3.5,7.5],[-49,63.3,4.4,9.1],[-36,63.1,3.9,8.4],[-27,64.1,3.5,8.1],[-7,64.8,4.5,9.7],
      [4,61.3,4.4,8.2],[16,62.8,4.3,9.2],[23,63.7,3.65,8.0],[25,47.9,4.7,9.7],[32,46.2,4.2,8.4],[43,46.8,4.3,8.9]
    ]) tree(x,z,r,h);
    for(const [x,z] of [[-63,58],[-49,58],[-30,58],[-5,58],[12,58],[29,58],[61,44],[-77,31],[-77,10],[-77,-17],[-20,-58],[12,-55]]) {
      const turn=x<-76?PI/2:0;
      for(const dz of [-.22,.22]) box(paths,m.kerb,x,.47,z+dz,1.63,.1,.13,turn);
      box(paths,m.structure,x,.21,z,1.45,.42,.24,turn);
      strut(paths,m.steel,[x+.73,.06,z+1.66],[x+.73,3.15,z+1.66],.064);
      box(paths,m.concrete,x+.73,3.17,z+1.66,.31,.1,.26);
    }

    for(const [group,faces] of polygons) for(const [material,face] of faces) {
      const geometry=new T.BufferGeometry();
      geometry.setAttribute("position",new T.Float32BufferAttribute(face.p,3));
      geometry.setAttribute("uv",new T.Float32BufferAttribute(face.uv,2));
      geometry.computeVertexNormals();
      group.add(new T.Mesh(geometry,material));
    }
    for(const [group,materials] of batches) for(const [material,geometries] of materials) for(const [geometry,items] of geometries) {
      const instanced=new T.InstancedMesh(geometry,material,items.length);
      items.forEach(({matrix,tint},i)=>{
        instanced.setMatrixAt(i,matrix);
        if(tint) instanced.setColorAt(i,tint);
      });
      instanced.computeBoundingBox();
      instanced.computeBoundingSphere();
      group.add(instanced);
    }
    centre.traverse(part=>{if(part.isMesh){part.castShadow=part.material!==lettering;part.receiveShadow=true;}});
    outer.traverse(part=>{if(part.isMesh) part.receiveShadow=true;});
    paths.traverse(part=>{
      if(part.isMesh){part.castShadow=part.material===m.foliage;part.receiveShadow=true;}
    });
    fixtures.traverse(part=>{
      if(part.isMesh&&!part.material.transparent){part.castShadow=true;part.receiveShadow=true;}
    });
    model.userData.detailViews={
      overview:{target:[-7,1.8,9],theta:-.52,phi:.71,span:156,frameWidth:184,exposure:1.03},
      court:{target:[0,4.1,-1.1],theta:-.52,phi:.91,span:63,frameWidth:88,exposure:1.04},
      exterior:{target:[-2.3,3.95,29.6],theta:.64,phi:1.27,span:44,frameWidth:63,exposure:1.04}
    };
    return model;
  };
})();
