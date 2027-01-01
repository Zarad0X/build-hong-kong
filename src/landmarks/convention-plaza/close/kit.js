// What only the close model needs: halls behind glass, lamps, rails, and the weather on the stone.
window.CONVENTION_PLAZA=window.CONVENTION_PLAZA||{};
Object.assign(window.CONVENTION_PLAZA.close=window.CONVENTION_PLAZA.close||{},{
kit(K){
  const{T,mat,wall,flat,quad,B,box,hk,body,m}=K;
  // [material, light by day, light by night]
  K.lights=[];
  const lit=(c,e,day,night,o={})=>{const k=mat(c,.8,0,{emissive:e,emissiveIntensity:day,...o});K.lights.push([k,day,night]);return k;};
  Object.assign(m,{
    inside:lit("#7d7262","#6b5b44",.14,.85),floor:lit("#6c6254","#54493a",.14,.6),ceiling:lit("#8c8578","#77694f",.16,.9),shade:lit("#3c3935","#302c26",.2,.6),
    gold:lit("#d9a653","#cf8f35",.65,1.3),spot:lit("#fff3da","#ffe3ae",1.1,1.7),cool:lit("#eef3f0","#dfeee8",.6,1.2),pale:lit("#aeaaa1","#6c675c",.16,.7),
    brass:mat("#a98441",.35,.6),chrome:mat("#b9bdbf",.25,.7),rail:mat("#4c5052",.5,.3),hedge:mat("#3f5a2c",1,0)
  });
  // Points of a line moved outwards (to the side a wall along it faces); negative: into the building.
  K.out=(pts,d)=>pts.map((b,i)=>{const a=pts[Math.max(0,i-1)],c=pts[Math.min(pts.length-1,i+1)],u=[b[0]-a[0],b[1]-a[1]],v=[c[0]-b[0],c[1]-b[1]],lu=Math.hypot(...u)||1,lv=Math.hypot(...v)||1;
    let n=i?[-u[1]/lu,u[0]/lu]:null,q=i<pts.length-1?[-v[1]/lv,v[0]/lv]:null;n??=q;q??=n;const k=d/Math.max(.4,1+n[0]*q[0]+n[1]*q[1]);return[b[0]+(n[0]+q[0])*k,b[1]+(n[1]+q[1])*k];});
  K.walk=(pts,step,start=step/2)=>{const o=[];let u=0,next=start;for(let i=1;i<pts.length;i++){const[a,b]=[pts[i-1],pts[i]],x=b[0]-a[0],z=b[1]-a[1],l=Math.hypot(x,z);for(;next<=u+l;next+=step){const f=(next-u)/l;o.push([a[0]+x*f,a[1]+z*f,-z/l,x/l,Math.atan2(-z,x)]);}u+=l;}return o;};
  K.spot=(x,y,z,r=.1,k=m.spot)=>box(body,k,x,y,z,r*2,.04,r*2);
  // Storeys behind a glass front: back wall `d` metres in, floors, ceilings with lamps, columns. The glass itself is drawn elsewhere.
  K.storeys=(pts,top,floors,{d=7,wallOf=m.inside,ceil=m.ceiling,ground=m.floor,step=3,rows=[1.4,3.6],posts=0,postAt=2.2,r=.4,lamp=m.spot,slab=.5,edge=m.pale,ends=true}={})=>{
    const face=K.out(pts,-.2),back=K.out(pts,-d),area=[...face,...[...back].reverse()],put=(a,b,k,p,q)=>wall(a,b,[[p,q,k]],{flush:true});
    for(let i=1;i<back.length;i++)put(back[i-1],back[i],wallOf,floors[0],top);
    if(ends){put(face[0],back[0],wallOf,floors[0],top);put(back[back.length-1],face[face.length-1],wallOf,floors[0],top);}
    [...floors,top].forEach((y,i)=>{const roof=i===floors.length;if(!roof)flat(ground,area,y+.02);
      if(i){flat(ceil,area,y-(roof?.02:slab),{down:true});if(!roof)for(let j=1;j<face.length;j++)put(face[j-1],face[j],edge,y-slab,y+.02);
        for(const e of rows)for(const[x,z]of K.walk(K.out(pts,-e),step))K.spot(x,y-(roof?.05:slab+.03),z,.11,lamp);}});
    if(posts)for(const[x,z]of K.walk(K.out(pts,-postAt),posts))K.post(m.column,x,floors[0],top,z,r);
  };
  K.escalator=(x,y,z,rise,turn,o={})=>{const e=window.HK_PROPS.escalator({hk,rise,flights:2,gap:.25,directions:["up","down"],balustrade:"glass",light:"skirt",...o});e.position.set(x,y,z);e.rotation.y=turn;body.add(e);return e;};
  const rail=window.HK_PROPS.railing({hk,seed:"convention-plaza"},K.detail);let rails=0;K.railing=o=>{rails++;return rail(o);};
  const letters=window.HK_PROPS.lettering({hk,seed:"convention-plaza"},K.detail);let lines=0;K.letters=o=>{lines++;return letters(o);};
  K.gather=()=>{if(rails)rail.finish(body);if(lines)letters.finish(body);};
},
finish(K){
  const{m,hk,root}=K,aged=window.HK_PROPS.weather({hk});
  aged(m.stone,"stone",{runs:.34,foot:.3,broad:.1});aged(m.frame,"stone",{runs:.3,foot:.3,broad:.1});aged(m.column,"stone",{runs:.1,foot:.25,broad:.06});aged(m.band,"stone",{runs:.2,foot:.2,broad:.08});
  aged(m.render,"stone",{runs:.34,foot:.1,broad:.08});aged(m.white,"paint",{runs:.3,broad:.06,top:.3});aged(m.concrete,"concrete",{runs:.4});aged(m.roof,"tile",{broad:.2,top:.5});aged(m.terrace,"tile",{broad:.16,top:.35});
  for(const k of[m.soffit,m.paving,m.road])aged(k,"shade");
  aged.finish(root);
  root.userData.setPreviewView=view=>{const night=view==="night";hk.strength.value=night?.14:1;K.rooms.night.value=night?1:0;for(const[k,a,b]of K.lights)k.emissiveIntensity=night?b:a;};
}});
