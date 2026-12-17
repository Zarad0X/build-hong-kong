// Regent Hong Kong, post-2023 exterior. Origin on the folded room block.
// The three upper outlines follow the mapped 13, 15 and 17-storey parts.
window.buildRegent=function(detail){
  const {T,root,pi,v,body,frame,base:b,far,studio,hk,m,rand,put,line,quad,slab,edges,rail,tree,shrub,sweep,ellipse,car,material,finish}=kowloonParts(detail,"regent");
  const droplet=new T.IcosahedronGeometry(1,0),palm=material("#738c42");
  const enamel=material("#e4e1db",.47),coal=material("#3c3638",.42),bronze=material("#70543b",.43),
    granite=material("#80756c"),mirror=material("#27232d",.23),amber=material("#7e5941",.28),
    glazed=material("#709f9a",.24,{transparent:true,opacity:.54,depthWrite:false}),cream=material("#e8dfce"),
    red=material("#a55f4b"),gold=material("#c6923d",.34,{metalness:.49}),sun=material("#f9ca75",.34,{emissive:0xffac48,emissiveIntensity:.45}),
    spray=material("#e8f8fb",.23,{transparent:true,opacity:.78,depthWrite:false}),blue=material("#3fa3af",.26);
  hk.glass("rooms",mirror,.24,62,1.66);hk.glass("restaurant",glazed,.5,15,1.38);hk.glass("lit",amber,.23,61,1.68);
  hk.masonry(red,.225,.106,1);hk.masonry(granite,1.04,.62,2);hk.masonry(enamel,1.68,1.42,2);
  for(const mat of [bronze,coal,gold])hk.satin(mat,.53);
  const foot=[[-65.6,22.4],[-20.9,21.9],[67.5,20.7],[67.2,-44.8],[31.3,-44.8],[23.1,-53],[-3,-53],[-3,-59],[-63,-59],[-66.5,-43]];
  slab(m.pale,foot,-2.33,.31,cream);
  const lower=[[-64,20.29],[65.21,18.69],[65.21,-42.8],[30,-42.8],[22,-50.6],[-3,-50.6],[-3,-58],[-62.8,-58],[-64,-43]];
  const roof=[[-64,19.85],[65,18.63],[65,-42.9],[30,-42.9],[22,-50.75],[-3,-50.75],[-3,-22.54],[-62.7,-22.54],[-64,-22.65]];
  slab(granite,lower,4.41,5.18,coal);
  slab(m.pale,roof,13.02,14.16,granite);
  function lobby(f,w,low,h,clear){
    const n=Math.ceil(w/1.92);
    f.box(clear?glazed:m.glass,w/2,low+h/2,-.1,w,h,.16);
    for(let i=0;i<=n;i++){
      f.box(clear?m.silver:bronze,i*w/n,low+h/2,.043,.069,h,.14);
      if(!far&&i%3===1){
        const x=i*w/n;
        f.cyl(cream,x,low+h/2,-2.31,.377,h);
        f.cyl(m.glow,x,low+h-.2,-1.58,.28,.08);
        f.box(bronze,x,low+.44,-1.56,1.63,.79,.67);
        f.box(m.pale,x,low+.867,-1.56,1.75,.09,.73);
      }
    }
    for(const y of [.21,h-.16])f.box(bronze,w/2,low+y,0,w,.156,.163);
    if(clear){
      f.box(m.warm,w/2,low+h/2,-4.8,w,h,.36);
      f.box(granite,w/2,low+h-.48,.11,w,.94,.35);
      f.box(granite,w/2,low+.42,.11,w,.85,.35);
      f.box(glazed,w/2,14.74,-.22,w,1.27,.078);
      f.box(m.silver,w/2,15.38,-.22,w,.065,.073);
    }
  }
  edges(lower,(f,w,i)=>{
    lobby(f,w,.33,4.13,false);
    if(i===0||i===1||i===8){
      rail(f,w/2,.32,1.82,w,bronze);
      if(!far)for(let j=1;j<w-.6;j+=2.36){
        f.box(sun,j,4.32,.17,1.39,.047,.196);
        f.box(m.iron,j,.59,.8,1.92,.59,.77);
        shrub(f,j,.96,.81,.98,.33,.47);
      }
    }else f.box(granite,w*.5,2.32,-.35,w,4.19,.57);
  });
  edges(roof,(f,w,i)=>{
    if(i===0||i===1||i===8)lobby(f,w,5.16,7.91,true);
    else f.box(granite,w/2,9.1,-.24,w,7.91,.48);
    if(i===0||i===8){
      const start=i===0?85:22,len=i===0?44:20;
      f.box(granite,start+len/2,9.05,.3,len,8.15,.48);
      if(i===8){
        f.label("REGENT",31.24,9.43,.61,11.24,2.57,"#ffcf74","Georgia");
        for(const y of [7.25,11.44])for(let j=0;j<16;j++)f.box(coal,38.93,y+.12*j,.562,4.43,.089,.148);
      }else{
        for(let x=87;x<127;x+=3.6){
          f.box(coal,x,9.4,.57,3.14,1.46,.2);
          for(let j=0;j<9;j++)f.box(m.silver,x,8.73+.157*j,.697,3.14,.045,.078);
        }
      }
    }
  });
  // Every return has a continuous recessed window band between two enamel lips.
  const full=[[-18.1,17.7],[54.1,17.7],[63.16,8.7],[63.16,-2.9],[8.5,-2.9],[-8.3,-19.8],[-63.2,-19.8],[-63.2,-7.6],[-55,.7],[-35,.7]];
  const middle=[[-18.1,17.7],[36,17.7],[45.1,8.7],[45.1,-2.9],...full.slice(4)];
  const crown=[[-18.1,17.7],[18,17.7],[27,8.7],[27,-2.9],[8.5,-2.9],[-8.3,-19.8],[-45,-19.8],[-45,.7],[-35,.7]];
  const level=3.486,origin=14.25;
  const rise=n=>origin+level*n;
  for(const [poly,start,count] of [[full,0,10],[middle,10,2],[crown,12,2]]){
    slab(m.pale,poly,rise(start+count)-.09,rise(start+count)+.18,coal);
    edges(poly,(f,w,i)=>{
      const n=Math.ceil(w/1.78),pitch=w/n;
      f.box(coal,w/2,rise(start+count*.5),-.68,w,level*count,1.06);
      for(let j=start;j<start+count;j++){
        const y=rise(j);
        f.box(mirror,w*.5,y+1.21,-.105,w,2.43,.169);
        f.box(enamel,w*.5,y+2.796,.046,w+.26,1.38,.369);
        f.box(coal,w*.5,y+2.063,.071,w+.26,.112,.36);
        if(!far){
          f.box(m.silver,w*.5,y+3.451,.24,w+.223,.071,.072);
          f.box(bronze,w*.5,y+.183,-.014,w,.08,.13);
          f.box(m.pale,w*.5,y+2.169,.245,w+.21,.072,.126);
        }
        for(let a=0;a<n;a++){
          const x=(a+.5)*pitch,choice=rand();
          if(!far||a%2===0)f.box(coal,x-pitch/2,y+1.059,.029,.063,2.119,.146);
          if(!far&&choice>.55){
            f.box(choice>.894?amber:m.glass,x,y+1.12,.002,pitch-.1,1.965,.035);
            if(choice>.78){
              const k=.16+rand()*.39;
              f.box(m.warm,x-(pitch-k)/2+.068,y+1.12,.031,k,1.91,.034);
              for(let j=0;j<3;j++)f.box(bronze,x-pitch/2+.08+k*j/3,y+1.11,.068,.022,1.86,.03);
            }
          }
        }
      }
      f.box(enamel,w/2,rise(start+count)+.32,.11,w+.226,.49,.33);
      if(!far&&i<=2)rail(f,w/2,rise(start+count)+.31,-.37,w);
    });
  }
  // Accessible terrace and screened roof plant.
  for(const [x,z,y,w,d] of [[-54,-10,rise(12),14,11],[36,4,rise(10),10,12],[54,4,rise(10),11,9],[-24,-11,rise(14),24,11],[4,7,rise(14),25,12]]){
    if(x===36)continue;
    const f=b.sub(x,z,0,y);
    f.box(granite,0,1.39,0,w,2.36,d);f.box(m.pale,0,2.6,0,w+.42,.24,d+.32);
    for(let i=1;i<w-1;i+=2.94){
      f.box(m.iron,i-w/2,1.23,d*.5,2.58,1.78,.18);
      if(!far)for(let j=0;j<11;j++)f.box(m.silver,i-w/2,.48+j*.144,d*.5+.12,2.54,.052,.066);
      f.cyl(m.iron,i-w/2,2.83,0,1.23,.33);
      if(!far)for(let j=-5;j<=5;j++)f.box(m.silver,i-w/2,3.04,j*.19,2.42,.056,.069);
    }
  }
  for(const [x,z,w,d,y] of [[-44,9,30,12,14.19],[-28,15,13,6,14.19],[34,7,9,12,rise(12)+.23]]){
    b.box(m.green,x,y,z,w,.12,d);
    if(!far)for(let i=0;i<w-.2;i++)shrub(b,x-w/2+i+.42,y+.29,z+d/2-.21,.57,.42,.46);
  }
  // Pool deck behind the bedrooms. The irregular basin follows way 184733408.
  const pool=[[7,-45.9],[1.3,-45.9],[-2.3,-42.8],[-2,-32.9],[1.7,-29.2],[4.9,-29.3],[6.8,-27.4],[11.9,-27.7],[15.7,-31.7],[15.6,-36.9]];
  slab(blue,pool,14.17,14.29);
  edges(pool,(f,w)=>f.box(cream,w/2,14.29,0,w+.22,.21,.32));
  const foam=material("#81cac9");
  if(!far){
    for(let i=0;i<289;i++){
      const x=.41+rand()*13.1,z=-30-rand()*14.94;
      if(z<-44+Math.max(x-7,0)||z>-33+Math.min(3,x*.81))continue;
      b.box(foam,x,14.297,z,.095+rand()*.83,.012,.077,rand()*.49);
    }
    for(const x of [2.8,3.44]){
      b.cyl(m.silver,x,14.69,-45.6,.036,1.28);
      b.cyl(m.silver,x,14.81,-46.4,.036,.96);
      b.beam(m.silver,[x,15.28,-46.4],[x,15.28,-45.6],.039);
    }
    for(let i=0;i<56;i++)b.box(m.shade,17.18,14.189,-42+i*.303,1.62,.054,.048);
  }
  for(let j=0;j<3;j++){
    b.box(cream,34+6.51*j,14.25,-10.8,6.4,.46,8.85);
    b.box(blue,34+6.51*j,14.48,-10.8,5.71,.1,8.32);
  }
  for(let j=0;j<12;j++){
    const f=j<7?frame(1.1+j*1.91,-25.61,.22):frame(19,-30-(j-7)*2.1,-pi*.5);
    f.box(bronze,0,14.52,0,.95,.21,2.19);
    f.box(cream,0,14.69,0,.91,.19,2.11);
    f.beam(cream,[-.001,14.74,.32],[-.001,15.29,1.13],.81,.13);
    for(let x of [-.37,.37])f.box(coal,x,14.34,0,.085,.37,1.57);
  }
  for(let x=0;x<51;x+=4.4)shrub(b,x,14.88,Math.min(-43.75,-52+x*.23),2.38,.81,.92);
  for(let j=0;j<4;j++){
    const x=26+j*8.61;
    tree(b,x,14.19,-34,5.4);
    b.cyl(m.pale,x,15.45,-26,.056,2.53);
    put(new T.ConeGeometry(1.87,.72,10),cream,v(x,17,-26),v(1,1,1));
  }
  // North approach. Arrival level is one storey above the promenade.
  const entry=frame(-31.8,-21.67,pi,body,5.18);
  const court=[[-62.6,-58],[-3.5,-58],[-3.5,-21.2],[-62.6,-21.2]];
  slab(red,court,5.181,5.242);
  const canopy=[[-45,-22.8],[-45,-25.5],[-48.6,-29.1],[-48.6,-34.1],[-45,-37.7],[-18.6,-37.9],[-15,-34.3],[-15,-29.3],[-18.4,-25.8],[-18.5,-22.8]];
  slab(enamel,canopy,11.68,12.56,cream);
  edges(canopy,(f,w)=>{
    f.box(m.iron,w/2,11.76,0,w,.127,.087);
    if(!far)for(let i=0;i<w;i+=1.49)f.box(m.silver,i,12.18,0,.023,.778,.064);
  });
  entry.box(granite,0,4.53,.24,61.22,9.04,1.86);
  entry.box(m.glass,0,3.38,1.21,23.99,6.71,.21);
  for(let i=-8;i<=8;i++)entry.box(bronze,i*1.47,3.23,1.41,.099,6.46,.15);
  for(let y of [.21,3.62,4.18,6.17])entry.box(bronze,0,y,1.41,23.95,.107,.16);
  for(let s of [-1,1]){
    for(let i=0;i<2;i++){
      const x=s*(3.1+i*1.68);
      entry.box(bronze,x,2.01,1.63,1.62,3.95,.39);
      entry.box(m.warm,x,1.98,1.85,1.44,3.64,.081);
      entry.box(gold,x-s*.58,1.67,1.951,.079,1.16,.13);
      if(!far)for(let k=-5;k<=5;k++)entry.box(bronze,x+k*.114,2.08,1.897,.029,3.47,.041);
    }
    for(let u of [4.6,13.21]){
      entry.cyl(cream,s*u,3.312,12.11,.459,6.51);
      entry.cyl(m.iron,s*u,.274,12.11,.475,.441);
    }
    entry.box(granite,14.47*s,2.83,2.67,5.24,5.52,3.97);
    entry.box(coal,14.47*s,2.95,4.68,5.15,4.84,.12);
    entry.label("REGENT",14.47*s,3.38,4.772,4.43,1.13,"#ffe7b1","Georgia");
    entry.label("H O N G   K O N G",14.47*s,2.59,4.772,2.74,.371,"#ffdfac");
    for(const u of [9.1,19.01,23.01]){
      entry.cyl(m.iron,s*u,.73,5.82,.547,1.41);
      shrub(entry,s*u,1.91,5.82,1.018,1.31,1.18);
    }
    for(let j=0;j<3;j++){
      const x=s*(22.1+j*2.44);
      entry.cyl(m.silver,x,4.63,26,.059,9.28);
      entry.box(cream,x-.49,8.05,26,.99,1.94,.056);
      entry.sub(x-.49,26,-.14).label("R",0,8.12,.07,.72,1.09,"#735b37","Georgia");
    }
  }
  for(let i=-3;i<=3;i++)for(let j=0;j<3;j++){
    const x=i*4.04,z=6.42+j*3.93;
    entry.cyl(bronze,x,6.484,z,1.29,.15);
    entry.cyl(sun,x,6.39,z,1.18,.072);
    if(!far)entry.cyl(cream,x,6.36,z,1.029,.019);
  }
  car(-20.3,-31.1,.17,m.iron,5.24);car(-52,-38,-1.82,m.silver,5.24);
  // Circular bronze rim, curved water jets and pebble-set drive.
  const hz=25.9;
  for(const [r,y,h,mat] of [[5.3,.137,.19,coal],[5.14,.32,.41,gold],[4.78,.54,.09,blue],[1.03,.69,.38,bronze]]){
    slab(mat,ellipse(entry,0,hz,r,r,76),5.18+y-h/2,5.18+y+h/2);
  }
  if(!far)for(let i=0;i<17;i++){
    const r=5.54+i*.384,segments=42+i*2;
    for(let k=0;k<segments;k++){
      const a=2*pi*k/segments;
      entry.box(i%3?bronze:m.granite,r*Math.sin(a),.079,hz+r*Math.cos(a),r*pi*2/segments,.022,.021,a);
    }
  }
  for(let i=0;i<(far?13:43);i++){
    const a=i*2.4,r=1.91+rand()*1.63,H=2.83+1.11*rand();
    const jet=t=>entry.at(Math.cos(a)*(.48+t*r),.54+H*t*(4-4*t),hz+Math.sin(a)*(.48+t*r));
    for(let j=0;j<12;j++){
      line(spray,jet(j/12),jet((j+1)/12),.042+j*.002);
      if(!far)put(droplet,spray,jet((j+rand())/12).add(v(rand()*.31,rand()*.48,rand()*.32)),v(.033,.069,.03));
    }
    entry.cyl(sun,r*Math.sin(a),.61,hz+r*Math.cos(a),.097,.069);
  }
  // Palm-fringed bridge, tapering down to Salisbury Road.
  const start=-56,end=-126,at=(z)=>5.19*(z-end)/(start-end),cx=-37.7;
  const pavement=[v(cx-10,.02,end),v(cx+10,.02,end),v(cx+10,5.25,start),v(cx-10,5.25,start)];
  quad(red,...pavement);
  for(let s of [-1,1]){
    const x=cx+10*s;
    quad(granite,v(x,.01,end),v(x,.01,start),v(x,5.23,start),v(x,.02,end));
    b.beam(cream,[x,.32,end],[x,5.52,start],.54,.48);
    b.beam(m.silver,[x,.99,end],[x,6.19,start],.061);
    for(let i=0;i<32;i++){
      const z=start+(end-start)*i/32;
      b.cyl(m.silver,x,at(z)+.62,z,.031,.682);
    }
    for(let i=0;i<8;i++){
      const z=-63-i*7.91,y=at(z)+.16,f=b.sub(x-s*1.51,z,0,y);
      const H=8.36+rand()*2.27;
      f.box(m.granite,0,.17,0,2.3,.45,7.84);
      for(let k=-3;k<=3;k++)shrub(f,0,.75,k,1.03,.63,.81);
      f.cyl(m.bark,0,H/2,0,.189,H);
      if(!far)for(let k=0;k<24;k++)f.cyl(granite,0,H*.04*k,0,.203,.031);
      for(let k=0;k<15;k++){
        const a=k*2.4,r=2.89+rand()*1.13,up=1.18+rand()*2.33;
        const sp=f.sub(0,0,a),pt=(u,t)=>sp.at(u,H+t*up-3.18*t*t,r*t);
        for(let j=0;j<7;j++){
          const t=j/7,t2=(j+1)/7;
          const span=t=>.44*Math.sin(t*pi)+.034;
          for(const s of [-1,1]){
            const edge=t=>pt(s*span(t),t).add(v(0,-span(t)*.48,0));
            quad(k%3?m.green:palm,pt(0,t),pt(0,t2),edge(t2),edge(t));
            if(!far&&j%2)line(palm,pt(0,t),edge(t2),.026);
          }
        }
      }
    }
  }
  const water=studio?window.taiOReflectiveWater(T,root,-2.48,275,162,{center:[0,41],landFade:true}):null;
  if(water)water.surface.renderOrder=99;
  root.userData.detailViews={
    palms:{target:[-35.6,10,-48],theta:-3.10,phi:1.614,distance:42,fieldOfView:48},
    harbour:{target:[0,26,1],theta:-.676,phi:1.341,span:104,frameWidth:173},
    ribbon:{target:[-15,37,17.7],theta:-.74,phi:1.835,distance:29,fieldOfView:46},
    lobby:{target:[-32,9.66,-24],theta:2.87,phi:1.704,distance:12.27,fieldOfView:51},
    fountain:{target:[-31.8,11.9,-36],theta:-3.062,phi:1.696,distance:29,fieldOfView:54},
    terrace:{target:[-61,8.1,1],theta:-1.123,phi:1.67,distance:34.33,fieldOfView:47},
    pool:{target:[7,15,-36],theta:2.32,phi:1.026,distance:27.39,fieldOfView:55},
    roof:{target:[0,26,-22],theta:2.75,phi:.654,span:172,frameWidth:214},
    night:{target:[-31.8,14.7,-29],theta:-2.95,phi:1.773,distance:34,fieldOfView:51,lightScale:[.26,.19,.24]}
  };
  const result=finish(),set=root.userData.setPreviewView;
  result.userData.setPreviewView=key=>{
    set(key);const night=key==="night";water?.setLevel(-2.48,night);
    amber.emissive.setHex(night?0xf39b4a:0);sun.emissiveIntensity=night?3.4:.45;
    spray.emissive.setHex(night?0xffb354:0);gold.emissive.setHex(night?0xa36427:0);
  };
  return result;
};
