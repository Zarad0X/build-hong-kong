// Local −X is liturgical west. The crossing is offset from the tower.
// Arch stones and infill share the same two-centre curve, including on
// the east tracery, so that their profiles agree at grazing angles.
window.buildStJohn=detail=>{
  const {far,hk,pi,glass,metal,mat,box,tube,beam,oval,face,slab,ring,edge,tree,body,roof,base,ground,done}=window.makeLandmarkParts("stjohn",detail);
  const render=mat(0xe1b77f),ashlar=mat(0xc8b398),stone=mat(0xe5d9c1),ivory=mat(0xf6ead5),plinth=mat(0x918576);
  const tiles=mat(0x3b544e),rib=mat(0x607269),lead=metal(0x626b67),iron=metal(0x3a403b);
  const dark=mat(0x251f22),wood=mat(0x65382a),shutter=mat(0x49342c),gold=metal(0xb58c46);
  const light=glass("lancet",0x263846,.21,28,2),ruby=mat(0x973d33),blue=mat(0x34597a);
  const lawn=mat(0x81934d),hedge=mat(0x436236),path=mat(0xb9ad9c);
  hk.masonry(path,.82,.5,1);hk.masonry(plinth,.91,.41,1);hk.masonry(ashlar,.69,.33,1);
  const seams=far?5:12;
  function circle(e,x,y,d,r,w,m,fill,count=far?12:28){
    const pt=a=>e.pt(x+r*Math.cos(a),y+r*Math.sin(a),d);
    for(let j=0;j<count;j++){
      const a=pt(2*pi*j/count),b=pt(2*pi*(j+1)/count);
      if(fill)face(body,fill,e.pt(x,y,d-.014),a,b);
      beam(body,m,a,b,w,w);
    }
  }
  function arch(e,x,sill,spring,r,d,m,width=.125,frame=stone){
    const {pt,panel:p}=e,h=spring-sill;
    if(m)p(body,m,x,sill+h/2,d,r*2,h,.07);
    for(const s of [-1,1]){
      p(body,frame,x+s*r,sill+h/2,d+.054,width,h,width*1.25);
      let last=pt(x+s*r,spring,d+.054);
      for(let i=1;i<=seams;i++){
        const a=i/seams*Math.acos(.36);
        const b=pt(x+s*r*(Math.cos(a)-.36)/.64,spring+r*Math.sin(a)/.64,d+.054);
        if(m)face(body,m,pt(x,spring,d),last,b);
        beam(body,frame,last,b,width,width*1.25);
        last=b;
      }
    }
  }
  function buttress(e,x,h,w=.72,depth=.62){
    const {panel:p,pt}=e;
    p(body,render,x,h/2,depth/2,w,h,depth);
    p(body,plinth,x,.59,depth/2,w+.18,1.1,depth+.2);
    for(const v of [1.21,h*.63,h-.24]){
      p(body,stone,x,v,depth/2,w+.17,.18,depth+.23);
      p(body,ashlar,x,v-.16,depth/2,w+.085,.13,depth+.16);
    }
    const top=pt(x,h+.64,.07);
    for(const s of [-1,1]){
      const a=pt(x+s*w*.64,h-.13,depth+.17);
      if(s===1)face(body,ivory,top,a,pt(x-s*w*.64,h-.13,depth+.17));
      face(body,stone,top,a,pt(x+s*w*.64,h-.13,0));
      beam(body,ivory,top,a,.074);
    }
  }
  function windowBay(e,x){
    const {panel:p}=e;
    arch(e,x,1.72,4.51,.79,.063,dark,.18);
    arch(e,x,1.74,4.49,.65,.131,shutter,.077,wood);
    p(base,stone,x,1.64,.18,1.91,.18,.48);
    p(base,wood,x,3.33,.211,.087,3.29,.1);
    if(far)return;
    for(let j=0;j<19;j++)p(base,wood,x,1.82+j*.141,.196,1.24,.069,.069);
    for(const a of [-1,1]){
      p(base,ashlar,x+a*.81,4.46,.18,.34,.13,.34);
      for(let k=0;k<2;k++)p(base,iron,x+a*.45,2.28+k*1.64,.246,.38,.048,.06);
    }
    arch(e,x-.296,4.52,4.54,.263,.214,light,.045);
    arch(e,x+.296,4.52,4.54,.263,.214,light,.045);
  }
  function cross(e,x,y,d,h,w,m,g){
    const {panel:p}=e;
    p(g,m,x,y+h/2,d,w,h,w);
    p(g,m,x,y+h*.68,d,h*.61,w,w);
    for(const k of [-1,1])p(g,m,x+k*h*.305,y+h*.68,d,w*.78,1.54*w,w*1.36);
    p(g,m,x,y+h,d,1.48*w,w*.68,w*1.23);
  }
  // Twin pitched roofs. Construct in the same frame for nave and transepts.
  function pitch(e,a,b,y,h,ends){
    const {pt,w,panel:p}=e;
    for(const s of [-1,1]){
      const t=s*b,u=s*a;
      face(roof,tiles,pt(-w/2,y,t),pt(w/2,y,t),pt(w/2,y+h,u),pt(-w/2,y+h,u));
      p(roof,lead,0,y,t,w,.19,.16);
      const n=Math.ceil(w/(far?.88:.22));
      for(let i=0;i<=n;i++){
        const x=w*(i/n-.5);
        beam(roof,rib,pt(x,y,t),pt(x,y+h,u),far?.052:.035);
      }
      if(!far)for(let i=1;i<13;i++)p(roof,rib,0,y+i*h/13,t+(u-t)*i/13,w,.028,.04);
      for(const k of ends){
        const x=k*w/2;
        face(body,render,pt(x,y,t),pt(x,y,u),pt(x,y+h,u));
        beam(roof,ivory,pt(x,y+.03,t),pt(x,y+h+.12,u),.26);
        beam(roof,ashlar,pt(x,y-.24,t),pt(x,y+h-.15,u),.15);
      }
    }
    if(a===0)p(roof,rib,0,y+h,0,w,.18,.25);
  }
  // Stone base and raised central vessel over the two lower aisles.
  const z0=1.9;
  for(const [x,z,w,d,h] of [[2,z0,45.1,8.43,12.13],[2,z0,45.1,16.13,6.56],[.86,-.13,14.73,28.48,12.13]]){
    box(body,render,x,h/2,z,w,h,d);
    box(body,plinth,x,.51,z,w+.16,.91,d+.16);
    for(const a of [1.02,h-.26,h-.53])box(body,stone,x,a,z,w+.34,.18,d+.34);
  }
  // Keep the valleys open where the crossing cuts into the pitched roof.
  const ridge=15.12;
  for(const [a,b] of [[-20.8,-6.49],[8.21,24.6]]){
    const e=edge([a,z0],[b,z0]),n=b<0?5:6;
    pitch(e,0,4.46,12.11,3.01,[b<0?-1:1]);
    pitch(e,4.19,8.38,6.53,2.08,[-1,1]);
    for(const s of [-1,1]){
      const side=(d)=>edge([s===1?a:b,z0+s*d],[s===1?b:a,z0+s*d]);
      const low=side(8.097),high=side(4.242),bay=e.w/n;
      for(let j=0;j<n;j++){
        const x=(j+.5)*bay-e.w/2;
        windowBay(low,x);
        arch(high,x,9.12,9.4,.788,.068,light,.154,ivory);
        high.panel(body,stone,x,9.045,.098,1.91,.145,.28);
        high.panel(body,ashlar,x-bay/2,10.29,.055,.108,3.45,.17);
        if(!far){
          high.panel(body,ivory,x,9.55,.179,.063,.84,.07);
          for(const k of [-1,1])arch(high,x+k*.31,9.21,9.34,.296,.15,dark,.057);
        }
      }
      for(let j=0;j<=n;j++){
        const x=j*bay-e.w/2;
        buttress(low,x,6.5,.51,.54);
        if(j%3===0)low.panel(base,lead,x+.39,3.29,.12,.082,6.46,.12);
      }
    }
  }
  const tran=edge([.86,-14.46],[.86,14.21]);
  pitch(tran,0,7.55,12.11,3.01,[-1,1]);
  // Roof intersections taper into diagonal valleys on the crossing roof.
  for(const x of [-6.51,8.23]){
    const u=x<0?-1:1;
    for(const s of [-1,1]){
      const a=[x,12.11,z0+s*4.45],b=[x,ridge,z0],c=[.86,ridge,z0];
      face(roof,tiles,a,b,c);
      beam(roof,lead,a,c,.12);beam(roof,rib,b,c,.18);
      if(!far)for(let i=1;i<28;i++){
        const k=i/28,v=x-u*7.37*k;
        beam(roof,rib,[v,ridge,z0],[v,12.11+3.01*k,z0+s*4.45*(1-k)],.036);
      }
    }
  }
  for(const s of [-1,1]){
    const z=s<0?-14.48:14.25,e=edge([.86-s*7.4,z],[.86+s*7.4,z]);
    for(const k of [-1,0,1]){
      const x=2.24*k,y=k?7.74:8.57;
      arch(e,x,2.03,y,.91,.105,dark,.205,ivory);
      arch(e,x,2.1,y,.753,.17,light,.082,ashlar);
      e.panel(body,stone,x,1.96,.155,2.13,.23,.56);
      if(!far){
        for(let i=1;i<8;i++)e.panel(body,iron,x,2+i*.724,.234,1.43,.039,.086);
        e.panel(body,iron,x,5.34,.237,.057,6.32,.093);
      }
    }
    for(const k of [-1,1]){
      buttress(e,k*4.37,11.16,.76,.85);buttress(e,k*7,9.93,.68,.92);
      const z1=z0+s*(s<0?12.4:10.47);
      const win=edge([.86+7.39*k,z1+2*k],[.86+7.39*k,z1-2*k]);
      arch(win,0,2.02,7.34,.87,.086,light,.16);
    }
    circle(e,0,12.01,.134,.91,.177,stone,dark);
    if(!far)for(let i=0;i<8;i++){
      const a=pi*i/4;
      circle(e,.49*Math.cos(a),12.01+.49*Math.sin(a),.217,.203,.054,ivory,light,10);
    }
    cross(e,0,15.15,.01,1.35,.153,ivory,roof);
  }
  const east=edge([24.61,10],[24.61,-6.2]);
  arch(east,0,2.87,8.34,2.84,.16,dark,.32,ivory);
  arch(east,0,2.91,8.34,2.57,.28,light,.13,ashlar);
  for(let i=-2;i<=2;i++){
    const y=8.44-Math.abs(i)*.37;
    arch(east,i*.986,2.91,y,.483,.36,dark,.117);
    if(!far)for(let k=0;k<13;k++){
      east.panel(body,[blue,light,ruby,light][(k+i+4)%4],i*.986,3.12+k*.35,.444,.78,.31,.04);
      east.panel(body,iron,i*.986,3.12+k*.35,.475,.033,.33,.05);
    }
  }
  for(const s of [-1,1]){
    buttress(east,s*3.83,11.24,.83,.86);buttress(east,s*7.67,6.47,.57,.68);
    windowBay(east,5.78*s);circle(east,s*.98,9.42,.41,.51,.117,stone,blue);
  }
  circle(east,0,10.68,.41,.63,.15,stone,dark);
  for(const s of [-1,1])for(const t of [-1,1])circle(east,.237*s,10.68+.237*t,.48,.226,.072,ivory,ruby);
  east.panel(body,stone,0,2.77,.39,6.52,.31,.61);
  cross(east,0,15.16,.03,1.22,.14,stone,roof);
  // Square west tower with paired belfry openings and corner pinnacles.
  const tx=-24.42;
  box(body,render,tx,13.45,z0,7.66,26.9,7.66);
  for(const h of [.9,6.3,9.11,15.94,20.22,25.86,26.23,26.81]){
    box(body,stone,tx,h,z0,8.12,.21,8.12);
    box(body,ashlar,tx,h-.204,z0,7.91,.16,7.91);
  }
  const tower=[[tx-3.86,z0-3.86],[tx-3.86,z0+3.86],[tx+3.86,z0+3.86],[tx+3.86,z0-3.86]];
  ring(tower,(e,i)=>{
    const {panel:p,pt}=e;
    if(i!==2){
      arch(e,0,.12,3.84,2.35,.072,dark,.27,stone);
      arch(e,0,.12,3.84,2.12,.208,wood,.17,ashlar);
      arch(e,0,.12,3.84,1.95,.347,shutter,.112,ivory);
      for(const k of [-1,1]){
        p(base,wood,k*.959,2.08,.456,1.88,3.92,.088);
        p(base,gold,k*.19,1.51,.569,.072,.48,.083);
        p(base,stone,k*2.34,3.83,.246,.53,.26,.63);
        if(!far)for(let n=0;n<8;n++)p(base,shutter,k*(.12+n*.234),2.09,.519,.019,3.91,.061);
      }
      // Concentric archivolts with alternating radial joints, paired
      // colonnettes, straps, door studs and carved stops.
      if(!far){
        arch(e,0,.14,3.84,2.58,.029,null,.118,ashlar);
        for(const k of [-1,1]){
          for(const r of [2.12,2.34,2.56]){
            tube(base,stone,...pt(k*r,2.01,.31),.121,3.62);
            for(const h of [.28,.57,3.71,3.91])tube(base,ivory,...pt(k*r,h,.31),.17,.133);
          }
          for(let j=1;j<11;j++){
            const a=j*Math.acos(.36)/11;
            const at=r=>pt(k*r*(Math.cos(a)-.36)/.64,3.84+r*Math.sin(a)/.64,.265);
            beam(base,ashlar,at(2.19),at(2.46),.022);
          }
          for(const h of [.73,2.7,3.69]){
            p(base,iron,k*1.36,h,.573,1.06,.086,.06);
            for(let j=0;j<5;j++)oval(base,gold,...pt(k*(1+j*.19),h,.606),.032,.032,.032);
          }
          for(let j=0;j<7;j++){
            const a=(j+.5)*Math.acos(.36)/7;
            beam(base,wood,pt(0,4.03,.505),pt(k*1.89*(Math.cos(a)-.36)/.64,3.84+1.89*Math.sin(a)/.64,.51),.054);
          }
          for(let j=0;j<3;j++)circle(e,k*(1.71+j*.36),8.17,.111,.112,.048,stone,ashlar,8);
        }
        p(base,stone,0,.15,.53,4.39,.18,1.14);
        p(base,wood,0,4.06,.525,3.83,.21,.16);
      }
      if(!far&&i===0)hk.lettering(body,"V R   1847",4.37,.65,...pt(0,8.13,.152),e.r,"#725343");
    }
    for(const k of [-1,1]){
      arch(e,1.09*k,10.06,13.63,.796,.131,light,.212,ivory);
      arch(e,1.13*k,20.96,23.71,.92,.142,dark,.239,stone);
      p(body,stone,k*1.09,10,.24,2.19,.18,.53);
      p(body,stone,k*1.13,20.87,.21,2.26,.28,.61);
      for(let j=0;j<5;j++)p(body,stone,k*1.13+(j-2)*.37,21.23,.37,.084,.68,.19);
      p(body,ivory,k*1.13,21.56,.41,2.02,.086,.23);
      if(!far){
        for(let j=0;j<14;j++)p(body,shutter,k*1.13,21.22+.191*j,.225,1.62,.079,.102);
        for(const t of [-1,1])p(body,ashlar,k*1.09+t*.62,12.12,.211,.063,4.1,.09);
      }
    }
    circle(e,0,18.11,.29,1.11,.23,stone,light);
    if(!far){
      circle(e,0,18.11,.39,.87,.079,iron);
      for(let k=0;k<8;k++)p(body,stone,-2.8+k*.8,25.52,.21,.38,.54,.39);
      for(let k=0;k<11;k++)p(body,ivory,-2.65+k*.53,8.77,.154,.23,.28,.31);
    }
    p(roof,ashlar,0,27.15,0,7.8,.69,.54);
    for(let j=0;j<6;j++){
      const x=(j-2.5)*1.19;
      p(roof,ashlar,x,27.79,0,.7,.61,.56);p(roof,stone,x,28.1,0,.83,.115,.67);
    }
  });
  for(const [x,z] of tower){
    box(body,render,x,13.08,z,1.31,26.16,1.31);
    for(const h of [.81,1.33,6.22,6.58,13.23,13.51,13.81,20.11,26.33])box(body,stone,x,h,z,1.53,.2,1.53);
    box(roof,ashlar,x,27.04,z,1.11,1.72,1.11);
    tube(roof,stone,x,29.21,z,.77,2.79,.081,8);oval(roof,stone,x,30.77,z,.17,.21,.17);
    if(!far)for(let j=0;j<5;j++)tube(roof,ivory,x,28.15+.49*j,z,.79-j*.134,.116,.74-j*.134,8);
  }
  // Octagonal stair turret in the angle between the aisle and belfry.
  tube(body,render,-21.51,7.76,-3.75,1.33,15.52,1.33,8);
  for(const h of [.73,6.41,15.24])tube(body,stone,-21.51,h,-3.75,1.46,.31,1.46,8);
  for(let i=0;i<8;i++)box(roof,stone,-21.51+1.18*Math.cos(i*pi/4),15.77,-3.75+1.18*Math.sin(i*pi/4),.55,.62,.42,-i*pi/4);
  for(let j=0;j<4;j++)box(body,dark,-21.51,3.71+j*3.19,-5.08,.171,.93,.08);
  // Churchyard. Deliberately keep a corridor open from the west door.
  box(ground,path,-.45,-.08,-.51,84.1,.36,62.4);
  for(const [x,z,w,d] of [[-34.99,-12.74,13.82,19.43],[-14.93,-17.83,13.46,11.68],[32.11,3.96,15,19.41],[7.1,24.1,23.75,9.4],[-1.31,-26.18,75,5.71]]){
    box(ground,lawn,x,.15,z,w,.14,d);
    box(ground,hedge,x,.47,z-d/2,w,.69,.73);
    for(const s of [-1,1])box(ground,plinth,x+s*w/2,.21,z,.183,.22,d);
    box(ground,ashlar,x,.21,z+d/2,w,.21,.18);
    if(!far)for(let j=0;j<w;j++)oval(ground,hedge,x-w/2+.41+j,.77,z-d/2,.68,.28,.48);
  }
  const memorial=edge([-37,-9],[-31,-9]);
  for(let i=0;i<3;i++)tube(ground,ashlar,-34,.4+i*.46,-9,2.05-i*.45,.5,2.05-i*.45,8);
  cross(memorial,0,1.52,0,4.36,.41,stone,ground);
  circle(memorial,0,4.49,0,.895,.214,stone);
  // Lower surrounding buildings are massing studies, subordinate to the nave.
  function neighbour(outline,h){
    slab(ground,stone,outline,.12,h);slab(ground,tiles,outline,h+.13,.33);
    ring(outline,({w,panel:p})=>{
      const n=Math.floor(w/2.42);
      for(let j=0;j<n;j++)for(let k=0;k<h/3.6;k++){
        const x=w*((j+.5)/n-.5);
        p(ground,light,x,k*3.39+2.08,.093,1.46,2,.16);
        p(ground,ashlar,x,k*3.39+.99,.17,1.72,.21,.39);
        if(!far)p(ground,ivory,x,k*3.39+2.1,.194,.089,2,.12);
      }
    });
  }
  neighbour([[11,-30.8],[10.7,-22.1],[25.5,-21.7],[25.3,-11.6],[28.1,-11.5],[28.1,-8.8],[38.4,-8.5],[39,-31.5]],10.7);
  neighbour([[-18.7,29.9],[-18.7,26.8],[-7.8,26.8],[-7.8,23.3],[-16.8,23.3],[-16.8,20.4],[-25,20.4],[-25,17.1],[-31.3,17.1],[-31.3,14],[-40.8,14],[-40.8,29.9]],6.89);
  for(const [x,z,h] of [[-39,-18,12],[-39,-5,8],[-36,11,12],[-28,-22,10],[-17,-23,11],[-8,-25,9],[8.42,-26,10.8],[37,10,14],[32,-5,10],[11,24,13],[-4,25,11],[23,22,9],[-16,14,7],[-27,12,8]])tree(ground,x,.21,z,h);
  // Churchyard gate, shaded benches, granite edging and a tree-lined walk.
  for(let i=0;i<25;i++){
    const x=-41.2+i*3.42;
    if(i===7||i===8||i>14)continue;
    box(ground,ashlar,x,.61,-30.72,3.46,.97,.54);
    box(ground,stone,x,1.13,-30.72,3.46,.14,.67);
    box(ground,plinth,x,1.62,-30.72,.17,1.07,.19);
    for(const y of [1.42,2.12])box(ground,iron,x+1.71,y,-30.72,3.44,.062,.064);
    if(!far)for(let j=0;j<18;j++)box(ground,iron,x+j*.19,1.74,-30.72,.037,1.06,.041);
  }
  for(const [x,z] of [[-26,-13],[-15,-11],[12,17],[20,17],[-8,-21]]){
    for(const y of [.56,.91,1.09])box(ground,wood,x,y,z+(y>.7?.33:0),2.24,.131,y>.7?.084:.61);
    for(const k of [-1,1])box(ground,iron,x+k*.83,.65,z+.21,.094,.97,.16);
  }
  const seed=hk.rng(1849);
  for(const [x,z] of [[-36,-4],[-32,-4],[-11,-14],[-27,-19],[28,6],[14,21],[-38,10],[37,7],[7,-20]]){
    for(let k=0;k<13;k++){
      const a=k*2.4,r=Math.sqrt(k)*.44;
      const u=x+r*Math.sin(a),v=z+r*Math.cos(a);
      tube(ground,k%4?hedge:lawn,u,.6,v,.62,.5+seed()*.41,.42,7);
      if(!far)for(let j=0;j<3;j++){
        const t=seed()*pi*2;
        beam(ground,hedge,[u,.54,v],[u+.52*Math.cos(t),1.08+.36*seed(),v+.52*Math.sin(t)],.093);
      }
    }
  }
  for(const [x,z,w,d] of [[0,2,61,24],[-24,2,15,14],[1,0,24,40]])hk.contact(ground,x,.135,z,w,d,.58);
  return done({
    orbit:{target:[-1,9,0],theta:-2.54,phi:1.17,span:56,frameWidth:85},
    porch:{target:[-27.6,5,1.91],theta:-1.87,phi:1.81,distance:12,fieldOfView:56},
    belfry:{target:[-24.4,23.06,1.9],theta:-2.27,phi:1.58,distance:19,fieldOfView:54},
    lancets:{target:[-13.82,5.1,-5.63],theta:-2.71,phi:1.79,distance:11,fieldOfView:59},
    transept:{target:[.84,7.03,-13.91],theta:3.11,phi:1.74,distance:17,fieldOfView:54},
    east:{target:[24.19,7.13,1.78],theta:1.37,phi:1.78,distance:17,fieldOfView:58},
    cross:{target:[-33,3.6,-8.11],theta:-2.96,phi:1.54,distance:9.61,fieldOfView:54},
    roofs:{target:[-1,7,1],theta:-3.04,phi:.38,span:70,frameWidth:86}
  });
};
