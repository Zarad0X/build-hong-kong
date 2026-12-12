/* Tseung Kwan O Promenade Southern Bridge. Local x follows the surveyed chord
 * from the west landing to LOHAS Park; +z points toward Junk Bay. Metres. */
(() => {
  const T=window.THREE;
  const V=(x,y,z)=>new T.Vector3(x,y,z);
  const PI=Math.PI;
  const up=V(0,1,0);
  const mix=T.MathUtils.lerp;

  window.buildTkoSouthBridge=()=>{
    const root=new T.Group();
    const named=(name,parent=root)=>{
      const group=new T.Group();group.name=name;parent.add(group);return group;
    };
    const bridge=named("south_bridge_150m");
    const steel=named("diagonal_steel_arch_and_hangers",bridge);
    const ramps=named("ramps_stairs_and_landings");
    const prom=named("tko_two_waterfront_walkways");
    const terrace=named("west_viewing_deck");
    const scenery=named("tko_scenery");
    const fittings=named("tko_fittings");
    const water=named("tko_studio_water");
    water.visible=false;

    const matte=(color,options)=>new T.MeshStandardMaterial({color,roughness:.78,...options});
    const surface=(color,options)=>matte(color,{side:T.DoubleSide,...options});
    const m={
      fascia:surface(0xbacdd5,{roughness:.44,metalness:.20}), coping:surface(0xe3e7e4),
      soffit:surface(0x667883,{roughness:.68}), rib:surface(0xbfcfd8,{roughness:.47,metalness:.23}),
      ribInner:surface(0x8b9ca5,{roughness:.55,metalness:.23}), plate:matte(0xa4b4bb,{metalness:.23,roughness:.45}),
      stainless:matte(0x9ea9a3,{metalness:.38,roughness:.46}), metalDark:matte(0x4d5a58),
      stone:surface(0xb2aa99), cap:surface(0xc5c1b1), weathered:surface(0x858272), concrete:surface(0xada99b),
      westDeck:surface(0xbba280), walkway:surface(0xcaba9e), darkPaver:surface(0x8b8071),
      burgundy:matte(0x644148), railWhite:matte(0xcbc8b6), green:surface(0x396b5a), stripe:surface(0xd4ddc9),
      land:surface(0x5e6a50), lawn:surface(0x566c42),
      wood:matte(0x8a6950), bark:matte(0x594e3d), rockBase:surface(0x8c8678),
      marker:surface(0xcda857), rubber:surface(0x323b3a), whiteLamp:matte(0xe9e7d9)
    };
    let seed=28947;
    const random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
    function texture(w,h,paint,repeat=false){
      const canvas=document.createElement("canvas");canvas.width=w;canvas.height=h;
      paint(canvas.getContext("2d"),w,h);
      const map=new T.CanvasTexture(canvas);
      map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;
      if(repeat) map.wrapS=map.wrapT=T.RepeatWrapping;
      return map;
    }
    // Independently drawn paving at architectural scale. The rotated overhead photograph
    // locates the alternating patches on the bridge and the separately striped east bank.
    function mosaic(w,h,color,cellX,cellY){
      return texture(w,h,(ctx)=>{
        for(let y=0;y<h;y+=cellY) for(let x=0;x<w;x+=cellX){
          const u=(x+cellX*.5)/w,v=(y+cellY*.5)/h;
          const [r,g,b]=color(u,v);const a=(random()-.5)*15;
          ctx.fillStyle=`rgb(${r+a},${g+a},${b+a})`;
          ctx.fillRect(x,y,cellX,cellY);
          ctx.fillStyle="#392b1f27";
          ctx.fillRect(x,y,cellX,.9);ctx.fillRect(x,y,.7,cellY);
        }
        for(let i=0;i<w*h*.027;i++){
          ctx.fillStyle=random()>.53?"#ffffff24":"#372e261c";
          ctx.fillRect(random()*w,random()*h,.55+random()*1.25,.55+random()*1.30);
        }
      },true);
    }
    const wave=(u,v,cycles,phase)=>{
      const line=.50+Math.sin(u*cycles*2*PI+phase)*.425;
      if(v<line-.07) return [161,117,98];
      return [221,181,102];
    };
    m.bridgePavers=surface(0xffffff,{map:mosaic(2048,128,(u,v)=>wave(u,v,6.1,-.45),4,4)});
    m.westPavers=surface(0xffffff,{map:mosaic(1024,128,(u,v)=>wave(u,v,6,.42),4,4)});
    m.eastPavers=surface(0xffffff,{map:mosaic(512,128,(u)=>{
      const colors=[[202,176,125],[174,127,107],[195,158,127],[209,185,137],[153,113,99],[213,185,131]];
      return colors[Math.min(5,Math.floor(u*6))];
    },8,5)});
    m.plazaPavers=surface(0xffffff,{map:mosaic(512,128,()=>[192,168,140],12,7)});
    m.green.map=mosaic(128,64,()=>[217,221,207],7,5);
    const meshMap=texture(64,64,(ctx,w,h)=>{
      ctx.strokeStyle="#61706a";ctx.lineWidth=1.4;
      for(const x of [0,16,32,48,64]){
        ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,h);ctx.stroke();
        ctx.beginPath();ctx.moveTo(0,x);ctx.lineTo(w,x);ctx.stroke();
      }
    },true);
    m.wire=new T.MeshBasicMaterial({map:meshMap,side:T.DoubleSide,alphaTest:.32,transparent:true,depthWrite:false});

    const faces=new Map();
    const instances=new Map();
    const cube=new T.BoxGeometry(1,1,1);
    const spindle=new T.CylinderGeometry(1,1,1,6);
    const knob=new T.IcosahedronGeometry(1,1);
    const stamp=new T.Object3D();
    function quad(group,material,a,b,c,d,uv){
      if(!faces.has(group)) faces.set(group,new Map());
      const set=faces.get(group);
      if(!set.has(material)) set.set(material,{pos:[],uv:[]});
      const batch=set.get(material), points=[a,b,c,d];
      for(const i of [0,1,2,0,2,3]){
        const p=points[i];batch.pos.push(p.x,p.y,p.z);batch.uv.push(...(uv?.[i]??[p.x*.13,p.z*.13]));
      }
    }
    function instance(group,material,geometry,position,scale,rotation=0,axis){
      if(!instances.has(group)) instances.set(group,new Map());
      const set=instances.get(group);
      if(!set.has(material)) set.set(material,new Map());
      const byShape=set.get(material);
      if(!byShape.has(geometry)) byShape.set(geometry,[]);
      stamp.position.copy(position);stamp.scale.copy(scale);
      if(axis) stamp.quaternion.setFromUnitVectors(up,axis);
      else stamp.rotation.set(0,rotation,0);
      stamp.updateMatrix();byShape.get(geometry).push(stamp.matrix.clone());
    }
    const box=(g,m,x,y,z,w,h,d,turn=0)=>instance(g,m,cube,V(x,y,z),V(w,h,d),turn);
    function rod(g,mat,a,b,radius,form=spindle,wide=radius){
      const vector=b.clone().sub(a), length=vector.length();
      if(length<.0002) return;
      instance(g,mat,form,a.clone().lerp(b,.5),V(wide,length,radius),0,vector.normalize());
    }
    const yPlus=(p,dy)=>V(p.x,p.y+dy,p.z);
    const normal=t=>V(-t.z,0,t.x).normalize();
    const sidePoint=(r,n,y=0)=>r.p.clone().addScaledVector(r.n,n).addScaledVector(up,y);
    function sample(points,spacing=1){
      const path=new T.CatmullRomCurve3(points.map(v=>V(...v)),false,"centripetal");
      const length=path.getLength();
      const count=Math.ceil(length/spacing);
      return Array.from({length:count+1},(_,i)=>{
        const q=i/count;
        return {p:path.getPointAt(q),n:normal(path.getTangentAt(q)),s:q*length};
      });
    }
    function strip(group,material,rows,lo,hi,dy=0,repeat=1,phase=0){
      const length=rows.at(-1).s||1;
      for(let j=1;j<rows.length;j++){
        const a=rows[j-1],b=rows[j],u0=a.s/length*repeat+phase,u1=b.s/length*repeat+phase;
        quad(group,material,sidePoint(a,lo,dy),sidePoint(b,lo,dy),sidePoint(b,hi,dy),sidePoint(a,hi,dy),
          [[u0,0],[u1,0],[u1,1],[u0,1]]);
      }
    }
    function edge(group,material,rows,offset,dy,radius){
      for(let i=1;i<rows.length;i++) rod(group,material,sidePoint(rows[i-1],offset,dy),sidePoint(rows[i],offset,dy),radius);
    }
    function curb(group,material,rows,offset,y0,y1){
      for(let i=1;i<rows.length;i++){
        const a=rows[i-1],b=rows[i];
        quad(group,material,sidePoint(a,offset,y0),sidePoint(b,offset,y0),sidePoint(b,offset,y1),sidePoint(a,offset,y1));
      }
    }
    function fill(group,material,outline,y){
      const points=outline.map(([x,z])=>new T.Vector2(x,-z));
      const shape=new T.Shape(points);
      const geometry=new T.ShapeGeometry(shape);
      const uv=geometry.attributes.uv;
      for(let i=0;i<uv.count;i++) uv.setXY(i,uv.getX(i)*.11,uv.getY(i)*.065);
      const tile=new T.Mesh(geometry,material);
      tile.rotation.x=-PI/2;tile.position.y=y;group.add(tile);
      return outline.map(([x,z])=>V(x,y,z));
    }

    // Project the two endpoints inward along the bank. Use the same mask for paving,
    // revetment and furniture so the shoreline fades as a single continuous scene.
    function bankFade(rows,length){
      const ends=[rows[0],rows.at(-1)].map((row,i)=>{
        const direction=V(row.n.z,0,-row.n.x).multiplyScalar(i?-1:1);
        return new T.Vector4(row.p.x,row.p.z,direction.x,direction.z);
      });
      function opacity(p){
        const distance=({x,y,z,w})=>(p.x-x)*z+(p.z-y)*w;
        return ends.reduce((a,end)=>a*T.MathUtils.smoothstep(distance(end),1,length),1);
      }
      return {ends,length,opacity,materials:new Map()};
    }
    function feathered(material,fade){
      if(fade.materials.has(material)) return fade.materials.get(material);
      const inland=material===m.land;
      const soft=material.clone();
      soft.transparent=true;
      soft.alphaTest=.012;
      soft.customProgramCacheKey=()=>`tko-bank-${inland}`;
      soft.onBeforeCompile=shader=>{
        shader.uniforms.bankStart={value:fade.ends[0]};
        shader.uniforms.bankEnd={value:fade.ends[1]};
        shader.uniforms.bankFadeLength={value:fade.length};
        shader.vertexShader=shader.vertexShader
          .replace("#include <common>","#include <common>\nvarying vec2 bankPosition; varying float bankInset;")
          .replace("#include <begin_vertex>",`#include <begin_vertex>
            vec4 bankVertex = vec4(transformed, 1.0);
            #ifdef USE_INSTANCING
              bankVertex = instanceMatrix * bankVertex;
            #endif
            bankPosition = bankVertex.xz;
            bankInset = uv.y;
          `);
        shader.fragmentShader=shader.fragmentShader
          .replace("#include <common>",`#include <common>
            varying vec2 bankPosition; varying float bankInset;
            uniform vec4 bankStart, bankEnd;
            uniform float bankFadeLength;
          `)
          .replace("#include <alphatest_fragment>",`
            float d0 = dot(bankPosition-bankStart.xy, bankStart.zw);
            float d1 = dot(bankPosition-bankEnd.xy, bankEnd.zw);
            diffuseColor.a *= smoothstep(1.0,bankFadeLength,d0) * smoothstep(1.0,bankFadeLength,d1);
            ${inland?"diffuseColor.a *= 1.0 - smoothstep(0.22, 0.99, bankInset);":""}
            #include <alphatest_fragment>
          `);
      };
      fade.materials.set(material,soft);
      return soft;
    }

    // The plan of the deck is derived from the surveyed OpenStreetMap centreline.
    const deckControl=[[-73.94,5.31,0],[-62.2,5.67,.33],[-51.4,6.01,.35],[-43.05,6.33,-.15],
      [-30.44,6.76,.09],[-20.93,7.04,.66],[-12.66,7.26,1.37],[-1.2,7.50,3.27],[9.06,7.58,5.13],
      [21.12,7.54,6.46],[30.30,7.40,6.77],[40.80,7.14,6.35],[53.35,6.88,4.84],[64.4,6.47,2.69],[73.94,6.10,0]];
    const deck=sample(deckControl,1.04);
    function deckAt(x){
      const i=deck.findIndex(r=>r.p.x>=x);
      if(i<=0) return deck[i===0?0:deck.length-1];
      const a=deck[i-1],b=deck[i],t=(x-a.p.x)/(b.p.x-a.p.x);
      return {p:a.p.clone().lerp(b.p,t),n:a.n.clone().lerp(b.n,t).normalize(),s:mix(a.s,b.s,t)};
    }
    function deckShell(group,rows,width,depth=1.31){
      strip(group,m.bridgePavers,rows,-width/2,width/2,.022);
      const ring=[[-width/2,0],[-width/2,-.42],[-width/2+.27,-depth],[width/2-.27,-depth],[width/2,-.42],[width/2,0]];
      for(let j=1;j<rows.length;j++){
        const a=rows[j-1],b=rows[j];
        for(let i=1;i<ring.length;i++){
          const [u,y]=ring[i-1],[v,z]=ring[i];
          quad(group,i===3?m.soffit:i===2||i===4?m.ribInner:m.fascia,
            sidePoint(a,u,y),sidePoint(b,u,y),sidePoint(b,v,z),sidePoint(a,v,z));
        }
      }
      for(const sign of [-1,1]){
        strip(group,m.coping,rows,sign*(width/2-.16),sign*(width/2+.025),.04);
        curb(group,m.fascia,rows,sign*width/2,-.11,.047);
      }
    }
    deckShell(bridge,deck,6.05);
    for(const xp of [-53.2,53.4]){
      const at=deckAt(xp), a=sidePoint(at,-2.99,.026),b=sidePoint(at,2.99,.026);
      rod(fittings,m.rubber,a,b,.067,cube,.043);
      for(const sign of [-1,1]){
        const c=sidePoint(at,sign*3.03,-.226);
        box(bridge,m.ribInner,c.x,c.y,c.z,.12,.53,.095);
      }
    }

    // Hewson and the engineering case study describe one 100 m main arch and 28 plate hangers.
    const xLeft=-50.6,xRight=49.4;
    const pLeft=sidePoint(deckAt(xLeft),-2.76,-.12);
    const pRight=sidePoint(deckAt(xRight),2.76,-.12);
    function chord(t){
      const p=pLeft.clone().lerp(pRight,t);
      p.y+=18*4*t*(1-t);
      return p;
    }
    const archSamples=Array.from({length:97},(_,i)=>{
      const q=i/96;
      const t=chord(Math.min(1,q+.003)).sub(chord(Math.max(0,q-.003))).normalize();
      const n=normal(t),b=n.clone().cross(t).normalize();
      const p=chord(q),w=.39+.14*(Math.abs(q-.5)*2)**2,h=.49+.17*(Math.abs(q-.5)*2)**2;
      return [[-w,-h],[w,-h],[w,h],[-w,h]].map(([u,v])=>p.clone().addScaledVector(n,u).addScaledVector(b,v));
    });
    for(let i=1;i<archSamples.length;i++) for(let j=0;j<4;j++){
      const a=archSamples[i-1],b=archSamples[i],k=(j+1)%4;
      quad(steel,j===0?m.ribInner:j===2?m.coping:m.rib,a[j],b[j],b[k],a[k]);
    }
    for(const end of [archSamples[0],archSamples.at(-1)]) quad(steel,m.fascia,...end);
    const hangerSets=[
      {side:-1, bottom:[-43.6,-37.8,-31.8,-25.6,-19.3,-13.1,-6.9,-.7,5.5,12.0,18.55,25.11,31.87,38.7], offset:1.58},
      {side:1, bottom:[-39.00,-32.86,-26.67,-20.51,-14.37,-8.12,-1.84,4.5,10.8,17.0,23.53,29.87,36.41,42.07], offset:-1.69}
    ];
    const hangers=named("twenty_eight_plate_hangers",steel);
    for(const {side,bottom,offset} of hangerSets) for(const x of bottom){
      const low=sidePoint(deckAt(x),side*2.71,.165);
      const q=(x+offset-xLeft)/(xRight-xLeft), top=yPlus(chord(q),-.38);
      rod(hangers,m.plate,low,top,.217,cube,.142);
      rod(hangers,m.ribInner,yPlus(low,-.09),yPlus(low,.49),.256,cube,.139);
    }
    // A splayed twin-leg pier sits under each end of the main span. There are no intermediate piers in the channel.
    for(const sign of [-1,1]){
      const seat=deckAt(sign*51.4), xb=seat.p.x+sign*3.3;
      const floorZ=seat.p.z;
      box(bridge,m.weathered,xb,.36,floorZ,5.20,1.46,7.70);
      box(bridge,m.concrete,xb,.98,floorZ,5.04,.54,7.41);
      for(const dir of [-1,1]){
        const bottom=V(xb+sign*.34,1.12,floorZ+dir*1.55);
        const top=sidePoint(seat,dir*2.01,-1.48);
        rod(bridge,m.concrete,bottom,top,1.54,cube,1.83);
        box(bridge,m.rubber,top.x,top.y+.26,top.z,1.29,.33,1.88);
      }
      box(bridge,m.concrete,seat.p.x,seat.p.y-1.56,seat.p.z,3.10,.45,5.83);
    }

    function bridgeRail(rows,width,withMesh=true){
      for(const sign of [-1,1]){
        const at=sign*(width/2-.13);
        for(const h of [.14,.54,.92,1.20]) edge(fittings,m.stainless,rows,at+sign*h*.16,h,h===1.2?.034:.020);
        const length=rows.at(-1).s;
        const posts=Math.max(2,Math.round(length/1.63));
        let index=0;
        for(let i=0;i<=posts;i++){
          const atS=length*i/posts;
          while(index+1<rows.length-1&&rows[index+1].s<atS) index++;
          const a=rows[index],b=rows[index+1],f=(atS-a.s)/(b.s-a.s);
          const row={p:a.p.clone().lerp(b.p,f),n:a.n.clone().lerp(b.n,f).normalize()};
          const foot=sidePoint(row,at,.035),knee=sidePoint(row,at+sign*.102,.59),top=sidePoint(row,at+sign*.185,1.209);
          rod(fittings,m.metalDark,foot,knee,.034,cube,.052);
          rod(fittings,m.stainless,knee,top,.035,cube,.055);
          box(fittings,m.stainless,foot.x,foot.y+.015,foot.z,.14,.034,.13);
        }
        if(withMesh) for(let i=1;i<rows.length;i++){
          const a=rows[i-1],b=rows[i],u=a.s*1.79,v=b.s*1.79;
          quad(fittings,m.wire,sidePoint(a,at+sign*.025,.164),sidePoint(b,at+sign*.025,.164),
            sidePoint(b,at+sign*.153,1.04),sidePoint(a,at+sign*.153,1.04),[[u,0],[v,0],[v,1.68],[u,1.68]]);
        }
      }
    }
    bridgeRail(deck,6.05);

    // The two abutments and the west viewing terrace use the real plan offsets.
    const westRamp=sample([[-125.4,2.42,31.6],[-114.7,3.01,26.2],[-108.03,3.44,21.41],[-99.0,4.12,12.1],
      [-90.2,4.73,3.19],[-86.55,4.98,-.41],[-83.97,5.12,-.88],[-73.94,5.31,0]],.79);
    const eastRamp=sample([[74.27,6.10,3.26],[74.89,5.71,10.52],[75.85,5.27,18.52],[77.91,4.38,32.57],
      [80.01,3.72,44.21],[84.32,2.42,64.01]],.82);
    deckShell(ramps,westRamp,5.37,.56);bridgeRail(westRamp,5.37);
    deckShell(ramps,eastRamp,3.44,.51);bridgeRail(eastRamp,3.44);
    for(const r of [westRamp,eastRamp]) for(let j=11;j<r.length-5;j+=13){
      const at=r[j],depth=at.p.y-2.40;
      if(depth>.55) box(ramps,m.concrete,at.p.x,2.40+depth*.5-.23,at.p.z,1.35,depth-.46,2.19);
    }
    const eastLanding=fill(ramps,m.plazaPavers,[[70.92,-3.19],[73.72,-3.17],[76.49,-3.66],
      [77.75,-1.51],[77.7,3.10],[76.15,4.83],[73.88,4.54],[71.54,2.28]],6.106);
    for(let i=0;i<eastLanding.length;i++){
      const a=eastLanding[i],b=eastLanding[(i+1)%eastLanding.length];
      quad(ramps,m.fascia,yPlus(a,-.4),yPlus(b,-.4),b,a);
    }
    function railing(group,rows,at,palette,omit=()=>false,postSpacing=()=>.15){
      for(let i=1;i<rows.length;i++){
        const a=rows[i-1],b=rows[i];
        if(omit(a)||omit(b)) continue;
        for(const y of [.10,.96,1.04]) rod(group,palette,sidePoint(a,at,y),sidePoint(b,at,y),y===1.04?.035:.019);
        const length=b.s-a.s, pairs=Math.max(1,Math.ceil(length/postSpacing(a)));
        for(let k=0;k<pairs;k++){
          const t=(k+.43)/pairs;
          const p=sidePoint(a,at).lerp(sidePoint(b,at),t);
          rod(group,m.railWhite,yPlus(p,.13),yPlus(p,.94),.013);
        }
        if(i%2===0||i===1){
          const a0=sidePoint(a,at);
          rod(group,palette,a0,yPlus(a0,1.10),.049);
          instance(group,palette,knob,yPlus(a0,1.119),V(.069,.061,.069));
        }
      }
    }
    function stairs(a,b,width,steps,greenLanding=false){
      const start=V(...a),end=V(...b),tangent=end.clone().sub(start);tangent.y=0;tangent.normalize();
      const n=normal(tangent),turn=Math.atan2(-tangent.z,tangent.x);
      const length=Math.hypot(end.x-start.x,end.z-start.z);
      const run=(length-1.21)/steps, mid=Math.floor(steps/2);
      const rise=(end.y-start.y)/steps;
      let s=0;
      for(let i=0;i<steps;i++){
        const widthOfStep=run+(i===mid?1.21:0);
        const y=start.y+rise*(i+.5),p=start.clone().addScaledVector(tangent,s+widthOfStep*.5);
        const thickness=Math.max(.22,y-Math.min(start.y,end.y)+.10);
        box(ramps,i===mid&&greenLanding?m.plazaPavers:m.concrete,p.x,y-thickness/2,p.z,widthOfStep+.008,thickness,width,turn);
        const cut=start.clone().addScaledVector(tangent,s+.058);
        box(fittings,m.soffit,cut.x,y+.009,cut.z,.063,.019,width-.10,turn);
        s+=widthOfStep;
      }
      for(const edge of [-width/2+.10,0,width/2-.10]){
        const a=start.clone().addScaledVector(n,edge),b=end.clone().addScaledVector(n,edge);
        rod(fittings,m.stainless,yPlus(a,1),yPlus(b,1),.041);
        rod(fittings,m.metalDark,yPlus(a,.51),yPlus(b,.51),.023);
        for(let k=0;k<=7;k++){
          const p=a.clone().lerp(b,k/7);
          rod(fittings,m.stainless,p,yPlus(p,1.01),.029);
        }
      }
    }
    stairs([73.66,6.10,-3.48],[72.82,2.43,-12.67],3.95,22,true);
    stairs([-79.81,4.92,-13.76],[-73.18,2.44,-13.58],3.07,15);
    const stairLanding=sample([[-86.57,4.98,-.45],[-83.85,4.96,-5.76],[-79.83,4.92,-13.76]],.88);
    deckShell(ramps,stairLanding,2.94,.43);bridgeRail(stairLanding,2.94);

    const plazaOutline=[[-88.05,11.61],[-79.66,12.26],[-69.1,13.22],[-64.55,13.72],[-61.2,12.98],
      [-58.55,11.16],[-56.99,8.71],[-56.11,4.51],[-55.94,.82],[-56.4,-4.84],[-57.41,-7.05],
      [-60.29,-8.31],[-64.15,-8.88],[-68.65,-10.79],[-73.05,-13.6],[-79.44,-12.44],[-83.89,-8.14],[-90.96,3.09]];
    const edgeOfTerrace=fill(terrace,m.plazaPavers,plazaOutline,2.45);
    for(let i=0;i<edgeOfTerrace.length;i++){
      const a=edgeOfTerrace[i],b=edgeOfTerrace[(i+1)%edgeOfTerrace.length];
      quad(terrace,m.weathered,yPlus(a,-2.40),yPlus(b,-2.40),a,b);
      if(i<14){
        rod(terrace,m.cap,a,b,.124);
        rod(terrace,m.cap,yPlus(a,.53),yPlus(b,.53),.126);
        quad(terrace,m.cap,a,b,yPlus(b,.53),yPlus(a,.53));
        rod(fittings,m.stainless,yPlus(a,1.064),yPlus(b,1.064),.035);
        rod(fittings,m.stainless,yPlus(a,.79),yPlus(b,.79),.020);
        const n=Math.ceil(a.distanceTo(b)/.74);
        for(let j=0;j<=n;j++){
          const p=a.clone().lerp(b,j/n);rod(fittings,m.stainless,yPlus(p,.54),yPlus(p,1.066),.024);
        }
      }
    }

    const westCoast=sample([[-63.8,2.42,-192],[-63.0,2.42,-157],[-62.5,2.42,-128],
      [-62.0,2.42,-103],[-61.6,2.42,-75],[-62.1,2.42,-55.5],[-64.7,2.42,-41],
      [-68.9,2.42,-27],[-73.6,2.42,-15],[-80.37,2.42,-3],[-87.5,2.42,7],[-97.2,2.42,16],[-108.6,2.42,25],
      [-122.17,2.42,33],[-142.35,2.42,43],[-175.0,2.42,59.9],[-207,2.42,76.2],[-227,2.42,86.8]],1.35);
    const eastCoast=sample([[56.5,2.37,-144],[57.49,2.37,-116],[58.39,2.37,-86],[59.3,2.37,-61],
      [60.2,2.37,-37],[60.9,2.37,-16.5],[60.56,2.37,3.0],
      [59.8,2.37,21],[60.9,2.37,39],[62.4,2.37,56],[65.9,2.37,74.5],
      [70.2,2.37,91],[78.5,2.37,110],[88.9,2.37,130],[97.66,2.37,144.8]],1.35);
    const banks=[
      {rows:westCoast,dir:1,walk:m.westPavers,fade:bankFade(westCoast,65),rockWidth:8.95,detail:[-105,44]},
      {rows:eastCoast,dir:-1,walk:m.eastPavers,fade:bankFade(eastCoast,57),rockWidth:9.9,detail:[-64,77]}
    ];
    for(const bank of banks){
      bank.walkways=named("bank_paving",prom);
      bank.landscape=named("bank_shore",scenery);
      bank.fittings=named("bank_fittings",fittings);
      for(const group of [bank.walkways,bank.landscape,bank.fittings]) group.userData.bankFade=bank.fade;
    }
    function revetment({rows,dir,rockWidth,landscape,detail}){
      // Each block sits on a layered shore profile rather than an upright wall.
      for(let j=1;j<rows.length;j++){
        const a=rows[j-1],b=rows[j];
        quad(landscape,m.rockBase,sidePoint(a,0,-.12),sidePoint(b,0,-.12),
          sidePoint(b,-dir*rockWidth,-2.52),sidePoint(a,-dir*rockWidth,-2.52));
      }
      const rocks=[0x9e9b90,0xb1a897,0xb9b3a3,0x8e8e82,0xa5a292,0x928978].map(c=>matte(c,{flatShading:true}));
      const forms=Array.from({length:4},(_,j)=>{
        const geom=new T.IcosahedronGeometry(1,j<3?1:0),a=geom.attributes.position;
        for(let i=0;i<a.count;i++){
          const x=a.getX(i),y=a.getY(i),z=a.getZ(i);
          const noise=1+.19*Math.sin(4.7*x+j)*Math.cos(5.2*z+2*y+j*1.7)+.09*Math.sin(7*y-6*z);
          a.setXYZ(i,x*noise,Math.max(-.60,y*noise),z*noise);
        }geom.computeVertexNormals();return geom;
      });
      for(let i=0;i<rows.length-1;i++){
        const row=rows[i];
        const detailed=row.p.z>=detail[0]&&row.p.z<=detail[1];
        for(let j=detailed?0:i%2;j<6;j+=detailed?1:2){
          const along=(j+.44+random()*.34)*rockWidth/6;
          const h=mix(-.36,-2.60,(j+.15)/6);
          const p=sidePoint(row,-dir*along,h+(random()-.5)*.49);
          p.lerp(sidePoint(rows[i+1],-dir*along,h),random()*.70);
          const scale=.57+random()*.56;
          const dimensions=V(scale*(.91+random()*.55),scale*(.55+random()*.44),scale*(.88+random()*.39));
          p.y=Math.min(p.y,2.32-dimensions.y*.88);
          const stone=rocks[Math.floor(random()*rocks.length)];
          instance(landscape,stone,forms[detailed?(j+i*3)%3:3],p,dimensions,random()*PI*2);
        }
      }
    }
    for(const bank of banks){
      const {rows,dir,walk,walkways,landscape,fittings,detail}=bank;
      revetment(bank);
      const period=dir===1?125:15.7;
      const start=rows.find(row=>row.p.z>=(dir===1?-103:-61)).s;
      strip(walkways,walk,rows,dir*.07,dir*7.12,.025,rows.at(-1).s/period,-start/period);
      strip(walkways,m.cap,rows,-dir*.16,dir*.165,.064);
      curb(walkways,m.weathered,rows,-dir*.16,-.31,.065);
      strip(landscape,m.lawn,rows,dir*7.12,dir*11.66,.023);
      strip(landscape,m.land,rows,dir*11.66,dir*39,.013);
      railing(fittings,rows,dir*.32,m.burgundy,r=>dir===1&&r.p.z>-15.95&&r.p.z<11.26,
        r=>r.p.z>=detail[0]&&r.p.z<=detail[1] ? .15 : .24);
    }
    // Inside the west curve the footway splits around a narrow planted island and reconnects to the deck.
    const branch=sample([[-66.34,2.46,-55.3],[-69.12,2.46,-36.6],[-73.21,2.46,-25.62],[-76.1,2.46,-18.72],
      [-79.68,2.46,-11.84],[-85.2,2.46,-4.72],[-93.35,2.46,3.83],[-105.71,2.46,15.66],[-117.68,2.46,23.7]],.86);
    strip(prom,m.westPavers,branch,-1.72,1.72,.022,.81);
    const landscapedIsland=[[-65.55,-37.25],[-68.7,-29.1],[-71.55,-22.2],[-75.85,-13.8],[-80.43,-5.9],
      [-85.42,.65],[-92.03,7.17],[-91.76,3.5],[-85.6,-2.3],[-79.75,-9.77],[-75.54,-17.82],[-70.44,-28.49]];
    const island=fill(scenery,m.lawn,landscapedIsland,2.537);
    for(let i=0;i<island.length;i++) rod(scenery,m.cap,island[i],island[(i+1)%island.length],.066,cube,.12);
    const westJoin=fill(prom,m.plazaPavers,[[-91.38,1.91],[-86.01,2.48],[-79.08,3.73],[-79.63,10.82],[-86.92,12.31],[-93.89,8.02]],2.472);
    rod(prom,m.cap,westJoin[2],westJoin[3],.074);
    const eastJoin=fill(prom,m.eastPavers,[[60.65,-14.2],[69.57,-17.21],[73.41,-15.64],[75.05,-11.05],
      [73.01,-6.70],[66.67,-3.5],[61.18,-6.66]],2.423);
    rod(prom,m.cap,eastJoin[1],eastJoin[2],.048);

    const westCycle=sample([[-73.8,2.448,-198],[-72.9,2.448,-155],[-72.1,2.448,-127],
      [-71.42,2.448,-102.94],[-70.81,2.448,-79.6],[-70.48,2.448,-65.42],[-72.07,2.448,-49.72],
      [-74.82,2.448,-37.67],[-79.02,2.448,-26.38],[-85.64,2.448,-13.87],[-93.11,2.448,-3.35],
      [-103.8,2.448,7.76],[-113.5,2.448,15.38],[-128.79,2.448,24.47],[-149.55,2.448,35.63],
      [-175.9,2.448,49.8],[-205,2.448,65.6],[-239,2.448,84.6]],.80);
    const eastCycle=sample([[66.5,2.399,-148],[68.59,2.399,-117],[71.53,2.399,-87],
      [73.85,2.399,-61.15],[76.3,2.399,-38.0],[78.86,2.399,-19.6],[79.63,2.399,-7.4],
      [81.67,2.399,17.39],[84.56,2.399,34.37],[87.02,2.399,48.21],[90.62,2.399,63.86],[92.40,2.399,70.83],
      [99.14,2.399,89.61],[111.05,2.399,111.96],[126.95,2.399,135.45],[136.4,2.399,149]],.80);
    function cycleway(rows,{walkways,fittings,fade}){
      strip(walkways,m.green,rows,-1.97,1.97,.028,rows.at(-1).s/8);
      for(const side of [-1,1]) strip(walkways,m.stripe,rows,side*1.785,side*1.829,.039);
      for(let j=2;j<rows.length-2;j+=6){
        strip(walkways,m.stripe,rows.slice(j,j+3),-.028,.028,.042);
      }
      function cycleSymbol(row,sign){
        const p=sidePoint(row,sign*.95,.046),t=V(row.n.z,0,-row.n.x).multiplyScalar(sign),n=row.n.clone().multiplyScalar(sign);
        const at=(x,z)=>p.clone().addScaledVector(t,x).addScaledVector(n,z);
        for(const x of [-.64,.36]){
          for(let i=0;i<13;i++){
            const a=i/13*2*PI,b=(i+1)/13*2*PI;
            rod(fittings,m.stripe,at(x+.285*Math.cos(a),.285*Math.sin(a)),at(x+.285*Math.cos(b),.285*Math.sin(b)),.016);
          }
        }
        for(const [a,b] of [[[-.64,0],[-.43,-.38]],[[-.43,-.38],[.11,-.38]],[[.11,-.38],[.36,0]],
          [[.36,0],[-.22,0]],[[-.22,0],[-.64,0]],[[-.22,0],[-.43,-.38]],[[.14,-.54],[.17,-.36]],
          [[.145,-.54],[.31,-.54]],[[-.57,-.40],[-.34,-.40]]]) rod(fittings,m.stripe,at(...a),at(...b),.019);
        const a=at(1.56,0),b=at(1.18,-.24),c=at(1.18,.24),d=at(.86,0);
        rod(fittings,m.stripe,b,a,.035);rod(fittings,m.stripe,a,c,.035);rod(fittings,m.stripe,d,a,.028);
      }
      for(let i=25;i<rows.length;i+=61){
        if(fade.opacity(rows[i].p)>.55) for(const sign of [-1,1]) cycleSymbol(rows[i],sign);
      }
    }
    cycleway(westCycle,banks[0]);cycleway(eastCycle,banks[1]);

    function lamp(p,height,direction,fittings){
      rod(fittings,m.stainless,p,yPlus(p,height),height<4?.044:.061);
      const a=yPlus(p,height),b=a.clone().addScaledVector(direction,.59);
      b.y+=.075;
      rod(fittings,m.stainless,a,b,.041);
      const c=b.clone().addScaledVector(direction,.14);
      box(fittings,m.metalDark,c.x,c.y,c.z,.31,.104,.25);
      box(fittings,m.whiteLamp,c.x,c.y-.058,c.z,.245,.024,.186);
    }
    const bankAt=x=>banks[x<0?0:1];
    for(const [x,z] of [[-71.6,-150],[-71,-126],[-71,-103],[-71,-81],[-70,-59],[-74,-36],[-82,-14],
      [-100,9],[-120,23],[-138,34],[-160,45],[-184,57],[-208,69],
      [65,-119],[66.7,-97],[68.7,-75],[70,-53],[72,-28],[73,-9],[77,20],[83,42],[88,63],[96,91],[105,112]]){
      lamp(V(x,2.47,z),4.67,V(x<0?1:-1,0,-.09).normalize(),bankAt(x).fittings);
    }
    for(const x of [-63,-37,-11,15,41,67]){
      const row=deckAt(x),p=sidePoint(row,2.78,.08);
      lamp(p,3.13,row.n.clone().multiplyScalar(-1),fittings);
    }
    const timberBench=(x,z,rot)=>{
      const {fittings}=bankAt(x);
      const dir=V(Math.cos(rot),0,-Math.sin(rot));
      const n=V(Math.sin(rot),0,Math.cos(rot));
      for(const s of [-1,1]){
        const p=V(x,2.64,z).addScaledVector(dir,s*.66);
        box(fittings,m.metalDark,p.x,p.y,p.z,.10,.40,.50,rot);
      }
      for(const d of [-.23,-.12,0,.12,.23]){
        const p=V(x,2.92,z).addScaledVector(n,d);
        box(fittings,m.wood,p.x,p.y,p.z,1.81,.08,.092,rot);
      }
    };
    for(const [x,z,theta] of [[-65.5,-84,1.53],[-65.65,-60,1.53],[-69.66,-33,1.26],[-64.11,7.02,1.51],
      [-104.33,18.71,2.35],[-121.5,28.38,2.61],[64.6,-36,1.48],[66.81,52,1.57]]) timberBench(x,z,theta);

    const leafColors=[0x556b42,0x476449,0x455e3c,0x687f4b,0x718453,0x54724b].map(c=>matte(c));
    const leafCluster=new T.IcosahedronGeometry(1,2);
    const shrubGeometry=new T.IcosahedronGeometry(1,1);
    function tree(x,z,h,r,canopy=leafCluster){
      const bank=bankAt(x),{landscape}=bank;
      const y=bank.rows[0].p.y+.025;
      rod(landscape,m.bark,V(x,y,z),V(x+.14,y+h*.63,z-.13),.14+r*.028);
      for(let i=0;i<7;i++){
        const a=i*2.399+random()*.27,radius=r*(.50+random()*.28),
          cx=x+Math.cos(a)*r*.57,cz=z+Math.sin(a)*r*.56,cy=y+h*(.53+random()*.31);
        rod(landscape,m.bark,V(x,y+h*.42,z),V(cx,cy,cz),.054);
        instance(landscape,leafColors[(i+Math.floor(random()*3))%6],canopy,V(cx,cy,cz),V(radius,radius*.73,radius*.91),a);
      }
      instance(landscape,leafColors[3],canopy,V(x,y+h*.87,z),V(r*.62,r*.43,r*.67),.1);
    }
    for(const [x,z,h,r] of [[-84.5,-92,6.1,2.7],[-82.1,-75,5.84,2.55],[-84.2,-56,5.72,2.25],[-85.3,-42,6.31,2.7],
      [-95.4,-27,5.92,2.70],[-98.4,-17,4.61,2.05],[-107.1,-2,6.62,3.15],[-119.2,9,5.85,2.57],[-131.5,16,5.55,2.91],
      [-144.4,26,6.65,2.78],[-148.9,28,5.41,2.36],[83,-53,5.53,2.19],[88,-39,5.06,2.57],
      [88.2,-20,6.4,2.7],[88.44,-3.6,5.4,2.5],[89.11,14.1,6.1,2.7],[90.32,32.5,5.66,2.31],[92.44,51.53,5.46,2.41],[95.5,66.25,5.85,2.6]]) tree(x,z,h,r);
    for(const {rows,dir,landscape,detail,fade} of banks){
      for(let i=8;i<rows.length-8;i+=11){
        const row=rows[i];
        if((row.p.z>=detail[0]&&row.p.z<=detail[1])||fade.opacity(row.p)<.15) continue;
        const p=sidePoint(row,dir*(20+random()*7));
        tree(p.x,p.z,4.9+random()*1.6,2.18+random()*.7,shrubGeometry);
      }
      for(let i=4;i<rows.length-4;i+=2){
        const at=rows[i];
        for(let k=0;k<4;k++){
          const p=sidePoint(at,dir*(13.9+3.35*random()),.27);
          const r=.31+random()*.67;
          p.x+=(random()-.5)*1.16;p.z+=(random()-.5)*2.1;
          instance(landscape,leafColors[(i+k)%6],shrubGeometry,p,V(r,r*.49,r*.77),random()*PI);
        }
      }
    }

    const waterMap=texture(576,576,(ctx,w,h)=>{
      const data=ctx.createImageData(w,h);
      const smooth=T.MathUtils.smoothstep;
      for(let y=0;y<h;y++) for(let x=0;x<w;x++){
        const u=x/w,v=y/h;
        const low=.63*Math.sin(u*26+v*32)*Math.cos(v*41-u*16)+.38*Math.sin(u*14-v*47);
        const ripple=(.55*Math.sin(u*442+v*455+6*Math.sin(u*52-v*49))+.43*Math.sin(v*661-u*195+10*Math.sin(v*61+u*43)));
        const alpha=255*smooth(Math.min(u,1-u),0,.14)*smooth(Math.min(v,1-v),0,.28);
        const n=(y*w+x)*4,grain=(random()-.5)*4;
        data.data[n]=26+low*5+ripple*2+grain;
        data.data[n+1]=74+low*9+ripple*3+grain;
        data.data[n+2]=82+low*10+ripple*3+grain;
        data.data[n+3]=alpha;
      }
      ctx.putImageData(data,0,0);
    });
    // Overlap the foot of both revetments, then feather the studio water into the backdrop.
    function shoreX(rows,z){
      const found=rows.findIndex(row=>row.p.z>=z);
      const i=found===-1?rows.length-1:Math.max(1,found);
      const a=rows[i-1].p,b=rows[i].p;
      return mix(a.x,b.x,(z-a.z)/(b.z-a.z));
    }
    const waterStart=-252,waterEnd=220;
    const channel=Array.from({length:60},(_,i)=>{
      const v=i/59,z=mix(waterStart,waterEnd,v);
      return [V(shoreX(westCoast,z)-24,.026,z),V(shoreX(eastCoast,z)+24,.026,z),v];
    });
    const waterMaterial=new T.MeshBasicMaterial({map:waterMap,side:T.DoubleSide,transparent:true,depthWrite:false});
    for(let i=1;i<channel.length;i++){
      const [a,b,u0]=channel[i-1],[c,d,u1]=channel[i];
      quad(water,waterMaterial,a,c,d,b,[[0,u0],[0,u1],[1,u1],[1,u0]]);
    }

    // Draw translucent ground bands before their road markings and objects.
    const shoreOrder=new Map([[m.rockBase,1],[m.land,1],[m.lawn,1],[m.westPavers,2],[m.eastPavers,2],
      [m.cap,2],[m.weathered,2],[m.green,3],[m.stripe,4]]);
    for(const [group,set] of faces) for(const [material,data] of set){
      const geometry=new T.BufferGeometry();
      geometry.setAttribute("position",new T.Float32BufferAttribute(data.pos,3));
      geometry.setAttribute("uv",new T.Float32BufferAttribute(data.uv,2));geometry.computeVertexNormals();
      const fade=group.userData.bankFade;
      const mesh=new T.Mesh(geometry,fade?feathered(material,fade):material);
      if(fade) mesh.renderOrder=shoreOrder.get(material)??2;
      if(fade&&group.parent===prom){
        mesh.raycast=function(raycaster,hits){
          const start=hits.length;
          T.Mesh.prototype.raycast.call(this,raycaster,hits);
          for(let i=hits.length-1;i>=start;i--){
            if(fade.opacity(root.worldToLocal(hits[i].point.clone()))<.25) hits.splice(i,1);
          }
        };
      }
      group.add(mesh);
    }
    for(const [group,set] of instances) for(const [material,items] of set) for(const [geometry,matrices] of items){
      const fade=group.userData.bankFade;
      const modeled=new T.InstancedMesh(geometry,fade?feathered(material,fade):material,matrices.length);
      if(fade) modeled.renderOrder=5;
      matrices.forEach((transform,i)=>modeled.setMatrixAt(i,transform));
      modeled.computeBoundingBox();modeled.computeBoundingSphere();group.add(modeled);
    }
    root.userData.setPreviewView=()=>{water.visible=true;};
    root.userData.detailViews={
      waterfront:{target:[-24,4.3,-16],theta:-.39,phi:.88,span:217,frameWidth:341,exposure:1.02},
      bridge:{target:[.5,8.75,1.2],theta:.16,phi:1.14,span:96,frameWidth:172,exposure:1.02},
      west:{target:[-76.7,2.72,-9.2],theta:1.0,phi:.87,span:71,frameWidth:104,exposure:1.05}
    };
    return root;
  };
})();
