// Former Supreme Court, now the Court of Final Appeal. Local +Z looks
// over Statue Square. See studio/landmarks/cfa.md for the survey and estimates.
window.buildCfa=detail=>{
  const kit=window.makeLandmarkParts("cfa",detail);
  const {T,hk,far,pi,mat,metal,glass,box,tube,beam,face,slab,ring,tree,body,base,roof,ground,done}=kit;
  const stone=mat(0xc4b6a5),ash=mat(0xab9f8e),trim=mat(0xe1d4bf),shade=mat(0x827464);
  const wall=mat(0x968877),slate=mat(0x4b4743),ridge=mat(0x635950),iron=metal(0x4f4c43);
  const pane=glass("sash",0x25383b,.18,17,1.2),teak=mat(0x4c3022),bronze=metal(0x6f6250);
  const paving=mat(0xa39d93),road=mat(0x666768);
  hk.masonry(stone,1.58,.62,1);hk.masonry(wall,1.31,.63,1);hk.masonry(paving,1.04,.69);
  // Colonnades, uninterrupted lower openings, a walkable upper verandah.
  box(base,paving,0,.26,0,70.6,.48,38.5);
  box(body,wall,0,7.75,0,63.8,14.6,31.4);
  box(body,ash,0,7.14,0,68.4,.46,36.4);
  const rect=[[-34.2,18.2],[34.2,18.2],[34.2,-18.2],[-34.2,-18.2]];
  const count=far?8:24;
  function baluster(x,y,z){
    tube(body,trim,x,y+.38,z,.098,.58,.064,8);
    tube(body,trim,x,y+.24,z,.095,.23,.145,8);
    tube(body,trim,x,y+.08,z,.158,.16,.15,8);
  }
  ring(rect,({w,panel:p,pt},side)=>{
    const n=side%2?8:15,pitch=w/n;
    for(let j=0;j<=n;j++){
      const u=j*pitch-w/2;
      if(j<n){
        const [x,,z]=pt(u,0,.14);
        p(base,ash,u,.67,.14,1.87,.38,1.82);
        tube(base,trim,x,1,z,.92,.29,.76);
        tube(body,stone,x,7.29,z,.757,12.32,.578,far?10:28);
        if(!far){
          for(let i=1;i<11;i++)tube(body,ash,x,1.1+i*1.12,z,.765-i*.016,.032,.763-i*.016);
          tube(body,trim,x,13.31,z,.62,.15,.67);
          tube(body,ash,x,13.48,z,.69,.18,.79);
        }
        p(body,trim,u,13.91,.14,1.68,.3,1.66);
        p(body,stone,u,13.68,.14,1.39,.25,1.4);
        if(!far&&side%2===0)for(const sign of [-1,1]){
          const a=u+sign*.57;
          for(let l=0;l<17;l++){
            const roll=k=>{
              const t=k*.48,r=.245-k*.012;
              return pt(a+sign*r*Math.sin(t),13.59+r*Math.cos(t),.916);
            };
            beam(body,trim,roll(l),roll(l+1),.075,.091);
          }
        }
      }
      if(j===n)continue;
      const mid=u+pitch/2,rad=pitch*.363;
      // Voussoirs are wedge solids. The spring line leaves the bottom open.
      p(body,stone,u,3.54,-.85,pitch-2*rad,6.12,.89);
      p(body,ash,mid,6.64,-.88,pitch,.73,.93);
      const sample=(t,r,offset)=>pt(mid+r*Math.cos(t),4.29+r*Math.sin(t),offset);
      for(let l=0;l<count;l++){
        const t0=pi*l/count,t1=pi*(l+1)/count;
        const a=sample(t0,rad,-.394),b=sample(t1,rad,-.394);
        const c=sample(t0,rad,-1.315),d=sample(t1,rad,-1.315);
        face(body,shade,a,b,d,c);
        face(body,stone,a,b,[b[0],6.41,b[2]],[a[0],6.41,a[2]]);
        face(body,stone,c,d,[d[0],6.41,d[2]],[c[0],6.41,c[2]]);
        if(!far){
          const off=l===11||l===12?-.29:-.35;
          face(body,l%2?ash:stone,sample(t0+.003,rad,off),sample(t1-.003,rad,off),
            sample(t1-.003,rad+.44,off),sample(t0+.003,rad+.44,off));
        }
      }
      p(body,trim,mid,7.33,-.86,pitch,.27,1.32);
      p(body,trim,mid,8.23,-.86,pitch,.21,.58);
      if(!far)for(let k=0;k<10;k++){
        const [x,,z]=pt(u+pitch*(k+.5)/10,0,-.86);baluster(x,7.44,z);
      }else p(body,stone,mid,7.76,-.86,pitch,.74,.18);
      for(const y of [2.61,9.91]){
        const off=side%2?-2.32:-2.51;
        if(j===0||j===n-1)continue;
        p(body,teak,mid,y,off,2.12,4.26,.34);
        p(body,pane,mid,y+.12,off+.19,1.75,3.75,.13);
        if(!far){
          for(const dx of [-.88,0,.88])p(body,teak,mid+dx,y,off+.28,.083,4.17,.1);
          for(let k=-2;k<=2;k++)p(body,teak,mid,y+k*.76,off+.29,1.86,.061,.09);
          p(body,trim,mid,y+2.19,off+.18,2.35,.23,.48);
        }
      }
    }
    for(const [y,h,d,m] of [[14.2,.38,1.96,trim],[14.95,1.14,1.79,stone],[15.67,.23,2.15,ash],[15.91,.27,2.36,trim],[16.13,.18,2.64,stone],[16.62,.88,.69,ash],[17.12,.17,.95,trim]]){
      p(body,m,0,y,0,w+d,h,d);
    }
    if(!far)for(let k=0;k<n;k++){
      const u=(k+.5)*pitch-w/2;
      p(body,shade,u,16.64,.36,pitch-.46,.66,.09);
      for(let j=-4;j<=4;j++)p(body,trim,u+j*.445,16.64,.47,.14,.7,.2);
      for(let j=-4;j<=4;j++)p(body,trim,u+j*.49,15.48,1.02,.23,.3,.23);
    }
  });
  for(const x of [-34.2,34.2])for(const z of [-18.2,18.2])box(body,stone,x,3.55,z,1.56,6.1,1.57);
  for(let j=0;j<3;j++)box(base,ash,0,.09+j*.15,19.92-j*.29,42,.17,1.01);
  // Western pediment and tympanum. The sculpture is a silhouette study.
  const tip=[0,21.92,19.76];
  face(roof,stone,[-12.35,16.1,19.76],[12.35,16.1,19.76],tip);
  box(roof,trim,0,16.32,19.58,25.1,.33,.92);
  const relief=mat(0xcebeaa);
  // Small carved forms share a low-order rounded profile in all views.
  const sphere=new T.SphereGeometry(1,far?7:16,far?5:10);
  function carving(x,y,z,w,h,d,m=relief){
    const o=new T.Mesh(sphere,m);
    o.scale.set(w,h,d);o.position.set(x,y,z);roof.add(o);
  }
  for(const sign of [-1,1]){
    const end=[sign*12.65,16.13,19.76];
    face(roof,ridge,tip,end,[end[0],16.13,8],[0,21.92,8]);
    beam(roof,trim,end,tip,.59,.7);
    beam(roof,ash,[sign*11.5,16.18,20],[0,21.48,20],.19,.21);
    carving(sign*2.82,18.83,19.98,.23,.27,.21);
    carving(sign*2.88,18.25,19.94,.33,.47,.23);
    carving(sign*3.37,17.87,19.91,.64,.25,.24);
    beam(roof,relief,[sign*3.01,18.47,19.92],[sign*3.72,17.67,20.03],.18);
    beam(roof,trim,[sign*2.61,18.45,20.02],[sign*1.73,18.65,20.05],.17);
    for(let j=0;j<9;j++){
      carving(sign*(3.28+j*.32),17.57-j*.113,19.86,.4,.42-j*.028,.22);
      carving(sign*(.88+.09*Math.cos(j)),18.65+j*.126,19.99,.25,.16,.19);
    }
  }
  for(let j=0;j<24;j++){
    const arc=(k,r)=>[r*Math.cos(k*pi/24),16.41+r*Math.sin(k*pi/24),20.03];
    face(roof,pane,[0,16.41,20.03],arc(j,1.72),arc(j+1,1.72));
    beam(roof,trim,arc(j,1.81),arc(j+1,1.81),.2);
    if(j%4===0)beam(roof,iron,[0,16.41,20.1],arc(j,1.66),.063);
  }
  carving(0,19.19,20,.64,.74,.23);
  for(const s of [-1,1]){
    beam(roof,trim,[0,18.48,20.2],[s*.55,18.86,20.2],.073);
    beam(roof,trim,[s*.55,18.86,20.2],[s*.55,19.74,20.2],.073);
    carving(s*.27,20.09,19.92,.23,.23,.22);
    carving(s*1.14,19.9,19.91,.24,.28,.22);
  }
  box(roof,trim,0,19.25,20.22,1.05,.08,.08);box(roof,trim,0,19.22,20.22,.08,1.04,.08);
  box(roof,stone,0,22.08,19.61,1.54,.68,1.33);
  tube(roof,trim,0,23.16,19.61,.48,1.54,.21);
  tube(roof,trim,.025,24.09,19.61,.21,.64,.345);
  tube(roof,trim,0,24.52,19.61,.169,.31,.15);
  carving(0,24.83,19.61,.178,.24,.186,trim);
  carving(0,24.9,19.53,.195,.213,.171,ash);
  carving(0,24.8,19.8,.036,.05,.054,trim);
  carving(0,24.68,19.72,.091,.05,.069,trim);
  for(let l=0;l<9;l++){
    const angle=3.14*l/8;
    carving(.19*Math.cos(angle),24.89+.187*Math.sin(angle),19.58,.067,.084,.099,relief);
  }
  for(const s of [-1,1]){
    carving(s*.43,24.06,19.67,.148,.187,.152,trim);
    carving(s*.738,24.06+s*.13,19.98,.083,.099,.089,trim);
  }
  box(roof,trim,0,24.87,19.74,.39,.09,.123);
  for(let j=0;j<12;j++){
    const a=j*pi/6;
    beam(roof,relief,[.44*Math.cos(a),22.54,19.61+.44*Math.sin(a)],[.19*Math.cos(a+.43),23.93,19.61+.19*Math.sin(a+.43)],.11);
  }
  for(const s of [-1,1]){
    beam(roof,trim,[s*.22,24.29,19.61],[s*.43,23.97,19.71],.21);
    beam(roof,trim,[s*.43,23.97,19.71],[s*.73,24.06+s*.13,19.97],.17);
  }
  beam(roof,ash,[-.74,24,19.97],[-.9,22.54,20.08],.084);
  box(roof,ash,-.75,23.88,19.97,.39,.06,.079);
  box(roof,bronze,.78,23.96,20.05,.84,.038,.039);
  for(const s of [-1,1]){
    const x=.78+s*.39;
    for(const j of [-1,1])beam(roof,bronze,[x,23.96,20.05],[x+j*.15,23.53,20.05],.017);
    tube(roof,bronze,x,23.51,20.05,.094,.061,.168);
  }
  // Paired hipped roofs with modelled rolls, ridge caps and chimneys.
  for(const s of [-1,1]){
    const x=s*23.3;
    box(roof,wall,x,17.39,0,18.75,2.84,31.6);
    const poly=[[x-10,16.5],[x+10,16.5],[x+10,-16.5],[x-10,-16.5]];
    ring(poly,({pt,panel,w},i)=>{
      const a=pt(-w/2,18.77),b=pt(w/2,18.77),r=i%2?6.5:0;
      const c=pt(r,23.36,-10),d=pt(-r,23.36,-10);
      face(roof,slate,a,b,c,d);
      beam(roof,ash,a,d,.26);beam(roof,ash,b,c,.26);
      panel(roof,shade,0,18.62,0,w,.33,.44);
      if(!far)for(let t=-w/2+.12;t<w/2;t+=.315){
        const f=Math.min(1,(w/2-Math.abs(t))/10);
        beam(roof,ridge,pt(t,18.81),pt(t,18.81+f*4.59,-f*10),.113);
      }
    });
    box(roof,ash,x,23.38,0,.4,.38,13.1);
    for(const z of [-6.6,6.6]){
      box(roof,stone,x,23.73,z,1.63,1.78,1.1);box(roof,trim,x,24.62,z,1.97,.21,1.39);
      if(!far)box(roof,shade,x,24.32,z,1.29,.24,1.11);
    }
  }
  box(roof,ash,0,15.7,0,69,.66,37);
  box(roof,stone,0,17.88,0,23.3,4.04,23.3);
  box(roof,trim,0,20,0,23.88,.44,23.88);
  for(const x of [-10.8,10.8])for(const z of [-10.8,10.8]){
    box(roof,ash,x,20.65,z,1.69,1.16,1.69);
    tube(roof,stone,x,21.84,z,.83,1.68,.17,4);
    tube(roof,trim,x,22.83,z,.28,.38,.23);
  }
  tube(roof,ash,0,22.21,0,7.51,4.48,7.51,56);
  for(let j=0;j<24;j++){
    const a=j*pi/12,x=8.88*Math.cos(a),z=8.88*Math.sin(a);
    tube(roof,trim,x,22.29,z,.32,3.95,.27);
    tube(roof,stone,x,24.17,z,.46,.31,.46);
    box(roof,pane,x*.847,22.3,z*.847,1.17,2.48,.14,pi/2-a);
  }
  tube(roof,trim,0,24.54,0,9.67,.63,9.56,64);
  const dome=mat(0x645f56),ribs=mat(0x91897e);
  const meridian=(a,t)=>[9.23*Math.cos(a)*Math.cos(t),24.81+7.71*Math.sin(t),9.23*Math.sin(a)*Math.cos(t)];
  const segments=far?32:80,layers=far?9:20;
  for(let i=0;i<segments;i++)for(let j=0;j<layers;j++){
    const a=i*2*pi/segments,b=(i+1)*2*pi/segments,t=j*1.43/layers,u=(j+1)*1.43/layers;
    const q=meridian(a,t),r=meridian(b,t),s=meridian(b,u),d=meridian(a,u);
    face(roof,dome,q,r,s,d);
    if(!far){
      beam(roof,ribs,q,r,.036);
      if(!(i%2))beam(roof,ribs,q,d,.086);
    }
  }
  tube(roof,stone,0,32.63,0,1.55,.61,1.43);
  tube(roof,shade,0,33.66,0,1,1.6,1);
  for(let j=0;j<10;j++)tube(roof,trim,1.19*Math.cos(j*pi/5),33.65,1.19*Math.sin(j*pi/5),.14,1.51);
  tube(roof,trim,0,34.57,0,1.5,.35,1.29);tube(roof,bronze,0,35.12,0,.84,.78,.38);
  tube(roof,bronze,0,35.71,0,.13,.54);box(roof,bronze,0,35.82,0,.49,.087,.087);
  box(ground,paving,0,-.1,2,75,.27,51);
  box(ground,road,0,-.09,-27.45,76,.2,7.2,-.012);
  box(ground,road,42.56,-.09,9,10,.2,32);
  for(const x of [45.38,46.48])box(ground,iron,x,.038,9,.086,.04,32);
  for(const x of [-29,-20,18,29])tree(ground,x,.06,24,8.1+Math.abs(x)*.053);
  // Keep the standalone court unchanged. Only the close atlas needs an
  // extra copy of the square. The district builds it in its own frame.
  if(hk.atlas){
    const square=new T.Group();
    square.name="cfa_square";ground.add(square);
    const spec=window.HK_LANDMARKS.find(p=>p.id==="cfa");
    const [lon,lat]=window.centralSite.coordinates;
    square.rotation.y=spec.heading*Math.PI/180;
    square.position.set((lon-spec.coordinates[0])*111319.49*Math.cos(lat*Math.PI/180),.17,
      (spec.coordinates[1]-lat)*111319.49).applyQuaternion(square.quaternion);
    window.buildStatueSquare({...kit,ground:square},true);
  }
  return done({
    orbit:{target:[0,13,1],theta:.39,phi:1.22,span:53,frameWidth:98},
    west:{target:[0,12,17],theta:.02,phi:1.54,span:31,frameWidth:53},
    arcade:{target:[0,4.7,16],theta:1.19,phi:1.6,distance:18,fieldOfView:49,mobile:{distance:20}},
    capital:{target:[3,12,18.3],theta:.55,phi:1.72,distance:12,fieldOfView:47,mobile:{distance:16}},
    justice:{target:[0,23.2,19.8],theta:-.46,phi:1.64,distance:7.3,fieldOfView:47,mobile:{distance:9.3}},
    dome:{target:[0,27.1,0],theta:.7,phi:1.21,span:24,frameWidth:33},
    tiles:{target:[21,18,0],theta:1.02,phi:.72,span:37,frameWidth:47},
    east:{target:[0,13,0],theta:3.48,phi:1.27,span:53,frameWidth:99},
    street:{target:[-20,8,12],theta:-.87,phi:1.62,distance:37,fieldOfView:51}
  });
};
