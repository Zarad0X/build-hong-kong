// Close map and model viewer share the same mouldings, finishes and planting.
window.stJohnDetails=(kit,palette)=>{
  const {T,hk,pi,mat,metal,emit,box,tube,beam,face,slab,ring,edge,body,base,roof,ground}=kit;
  const {render,ashlar,stone,ivory,plinth,lead,iron,dark,wood,shutter,gold,arch,circle}=palette;
  const portal=window.stJohnPortal(T),hood=window.stJohnHood(T),east=window.stJohnEast(T);
  const spire=window.stJohnSpire(T),cross=window.stJohnCross(T);
  const shade=mat(0x7b644a),bell=mat(0x364b40),bronze=metal(0x67472e),oak=mat(0x824833);
  const black=mat(0x100f13),pewter=mat(0x505456),granite=mat(0xb4a597);
  const panes=[0x24323b,0x1f2a32,0x2b383d,0x333539,0x433437,0x4c483e].map(c=>mat(c,.34,.19));
  const amber=mat(0xf1c47a,.4,0,{emissive:0xf3983c,emissiveIntensity:.68});
  const seed=hk.rng(1847),signs=[-1,1];
  // Metre-scale aggregate and slow rain stains, stable in both map and local coordinates.
  const noise=`float hkNoise(vec2 p);
  float grain(vec2 p){
    vec2 i=floor(p),a=fract(p);a=a*a*(3.-2.*a);
    return mix(mix(hkNoise(i),hkNoise(i+vec2(1,0)),a.x),
               mix(hkNoise(i+vec2(0,1)),hkNoise(i+1.),a.x),a.y)-.5;
  }`;
  for(const m of [render,ivory,stone,granite]){
    hk.shader(m,"stjohn-lime",`
      vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);
      float grit=grain(q*87.)*.32+grain(q*22.)*.135+grain(q*3.1)*.083;
      float stain=.5+grain(q*vec2(4.,.4))+.3*grain(q*vec2(17.,.62));
      float damp=exp(-max(q.y-.75,0.)*1.35);
      float band=min(abs(q.y-6.12),min(abs(q.y-11.7),abs(q.y-25.76)));
      outgoingLight*=1.+grit-.072*stain-.25*damp*stain-.23*exp(-band*4.)*stain;
    `,{},noise);
  }
  for(const m of [wood,shutter,oak,bell])hk.shader(m,"stjohn-teak",`
    vec2 q=vec2(hkPos.x+hkPos.z,hkPos.y);
    outgoingLight*=.96+.28*grain(vec2(q.x*104.+sin(q.y*5.),q.y*3.))+.13*grain(q*36.);
  `,{},noise);

  hk.shader(palette.tiles,"stjohn-tile",`
    vec2 q=hkPos.xz;
    outgoingLight*=.92+.13*grain(q*18.)+.11*grain(q*.91)+.14*grain(vec2(q.x+q.y,hkPos.y*8.));
  `,{},noise);
  hk.shader(palette.lawn,"stjohn-grass",`
    vec2 q=hkPos.xz;
    outgoingLight*=.81+.15*grain(q*.46)+.21*grain(q*8.)+.49*grain(q*70.);
  `,{},noise);

  // Keep the arch radius intact when extending the jamb below the springing.
  function surround(e,x,sill,spring,r,d=.123){
    const foot=spring-3*r;
    emit(body,ivory,hood,...e.pt(x,foot,d),r,r,r,e.r);
    if(foot>sill)for(const s of signs){
      e.panel(body,stone,x+s*r,(sill+foot)/2,d+.04,.29*r,foot-sill,.205*r);
      for(const a of [.906,1.125])tube(body,ivory,...e.pt(x+s*r*a,(sill+foot)/2,d+.121*r),.064*r,foot-sill,undefined,8);
    }
    e.panel(body,shade,x,sill-.164,d-.04,r*2.34,.105,.26);
    e.panel(body,stone,x,sill-.073,d,r*2.46,.17,.49);
    e.panel(body,ivory,x,sill,d+.04,r*2.44,.05,.5);
  }
  function foils(e,x,y,r,d){
    for(let j=0;j<3;j++){
      const a=2*pi*j/3;
      circle(e,x+.48*r*Math.sin(a),y+.48*r*Math.cos(a),d,r*.405,.066*r,stone,panes[0],12);
    }
  }
  function glassGrid(e,x,b,t,r,d,n,rows){
    const p=e.panel,w=2*r/n,h=(t-b)/rows;
    for(let i=0;i<n;i++){
      const u=x-r+w*(i+.5);
      for(let j=0;j<rows;j++){
        const v=b+h*(j+.5);
        p(body,panes[Math.floor(seed()**1.7*6)],u,v,d,w-.018,h-.018,.026);
        const a=w*.485,c=h*.484;
        for(const s of signs)for(const k of signs)
          beam(body,pewter,e.pt(u+a*s,v,d+.019),e.pt(u,v+k*c,d+.019),.012);
      }
    }
    for(let j=0;j<=rows;j+=3)p(body,iron,x,b+h*j,d+.034,r*2,.047,.042);
    for(let i=1;i<n;i++)p(body,iron,x-r+w*i,(b+t)/2,d+.042,.029,t-b,.04);
  }
  function lancet(e,x,b,t,r){
    arch(e,x,b,t,r,.049,black,.17,ashlar);
    glassGrid(e,x,b+.04,t,r*.877,.104,5,Math.round((t-b)*2.8));
    surround(e,x,b,t,r);
    foils(e,x,t+.418*r,.689*r,.171);
    e.panel(body,stone,x,(b+t)/2,.167,.078,t-b,.112);
    for(const s of signs)arch(e,x+s*r*.406,t-.12,t,.396*r,.145,null,.069,stone);
  }
  function eastWindow(e){
    arch(e,0,2.89,8.22,2.74,.054,black,.14,ashlar);
    emit(body,ivory,east,...e.pt(0,0,.173),1,1,1,e.r);
    for(let i=-2;i<=2;i++){
      const x=i*1.016,t=8.26-Math.abs(i)*.2;
      glassGrid(e,x,2.93,t,.461,.119,3,16);
      arch(e,x,t-.01,t,.439,.147,panes[2],.03,iron);
    }
    for(let j=0;j<24;j++){
      const a=j*pi/12,b=(j+1)*pi/12;
      const pt=t=>e.pt(1.22*Math.cos(t),10.233+1.22*Math.sin(t),.133);
      face(body,panes[j%5],e.pt(0,10.233,.133),pt(a),pt(b));
    }
    for(const [y,w,d] of [[2.59,5.78,.32],[2.72,6.04,.52],[2.865,6.18,.69]])
      e.panel(body,y===2.59?ashlar:stone,0,y,d/2,w,.15,d);
  }
  function clerestory(e,x,w){
    arch(e,x,8.95,9.66,.893,.066,black,.19,ivory);
    foils(e,x,9.789,.751,.186);
    for(const s of signs){
      arch(e,x+s*.342,9.01,9.51,.347,.209,panes[2],.067,stone);
      for(let i=0;i<4;i++)e.panel(body,bell,x+s*.34,9.071+i*.118,.272,.54,.064,.069);
    }
    const p=e.panel;
    p(body,stone,x,8.944,.161,2.15,.207,.41);
    p(body,ashlar,x,8.79,.087,1.94,.131,.29);
    p(body,render,x-w/2,10.13,.091,.263,3.19,.25);
    for(const y of [9.53,11.21,11.47])p(body,stone,x-w/2,y,.163,.362,.155,.351);
  }
  // Open leaves turn around a real vertical hinge axis, clear of the buttresses.
  function leaf(e,x,d,s,angle,w,b,t,louvres){
    const at=u=>{const [a,,c]=e.pt(x+s*u*Math.cos(angle),0,d+u*Math.sin(angle));return [a,c]};
    const f=s>0?edge(at(0),at(w)):edge(at(w),at(0)),p=f.panel,h=t-b;
    p(base,shutter,0,b+h/2,0,w,h,.086);
    for(const side of signs){
      for(const u of signs)p(base,wood,u*(w/2-.049),b+h/2,side*.053,.087,h,.046);
      for(const k of [.025,.51,.975])p(base,wood,0,b+h*k,side*.054,w,.093,.044);
      if(louvres){
        for(let j=1;j<22;j++){
          const y=b+h*j/22;
          face(base,j%4?wood:oak,f.pt(-w*.4,y,side*.056),f.pt(w*.4,y,side*.056),
            f.pt(w*.4,y-.106,side*.112),f.pt(-w*.4,y-.106,side*.112));
        }
      }else for(let j=0;j<5;j++)p(base,j%2?oak:wood,(j-2)*w*.142,b+h/2,side*.045,w*.136,h-.22,.021);
      for(const k of [.18,.81]){
        p(base,iron,-s*w*.202,b+h*k,side*.093,w*.59,.063,.03);
        for(let j=0;j<3;j++)p(base,bronze,-s*w*(j*.16+.032),b+h*k,side*.118,.037,.038,.031);
      }
      p(base,gold,s*w*.347,b+h*.434,side*.111,.04,.261,.063);
    }
  }
  function bay(e,x,door){
    const b=door?.63:1.55,t=4.38,r=.843;
    arch(e,x,b,t,r,.043,black,.2,ashlar);
    surround(e,x,b,t,r,.127);
    if(door){
      for(let j=0;j<4;j++)e.panel(base,granite,x,.166+j*.133,.63-j*.138,2.31,.135,1.32-j*.275);
      for(const s of signs)leaf(e,x+s*.022,.116,s,0,.726,b,t,false);
    }else{
      glassGrid(e,x,b,t,.706,.098,4,8);
      for(const s of signs)leaf(e,x+s*.726,.34,s,1.21+seed()*.52,.713,b+.048,t-.036,true);
    }
    e.panel(body,wood,x,t,.176,1.474,.146,.129);
    for(const s of signs)arch(e,x+s*.331,t+.042,t+.113,.313,.135,panes[1],.066,wood);
    circle(e,x,t+.636,.184,.177,.042,oak,panes[3],12);
  }
  function buttress(e,x,h,w,d){
    const p=e.panel,pt=e.pt;
    p(body,render,x,h/2,d/2,w,h,d);
    p(body,plinth,x,.579,d*.61,w+.147,1.04,d*1.26);
    // The low aisle buttresses terminate in little pitched stone caps.
    if(h<7){
      const u=w*.692,v=d+.18,cap=(u,y,z)=>pt(x+u,y,z);
      for(const s of signs){
        face(body,stone,cap(s*u,h,v),cap(0,h+.78,v),cap(0,h+.78,0),cap(s*u,h,0));
        face(body,render,cap(s*u,h,v),cap(0,h+.78,v),cap(0,h,v));
        beam(body,ivory,cap(s*u,h-.021,v),cap(0,h+.801,v),.09,.115);
        beam(body,ashlar,cap(s*u*.679,h,v+.01),cap(0,h+.546,v+.01),.038);
      }
      p(body,stone,x,h-.072,v/2,w+.231,.177,v+.036);
    }
    for(const [y,a,b] of [[1.12,.93,.35],[h*.553,.99,.674],[h-.24,.65,.76]]){
      const near=d*a*1.61,back=y>h-.3?.026:d*.99;
      p(body,stone,x,y-.106,near/2,w+.157,.212,near+.054);
      p(body,ivory,x,y,near/2,w+.193,.066,near+.084);
      for(const s of signs){
        const side=(v,z)=>pt(x+s*(w*.5+.065),v,z);
        face(body,stone,side(y,near),side(y,0),side(y+b,0),side(y+b,back));
        beam(body,ivory,side(y,near),side(y+b,back),.069);
      }
      face(body,ivory,pt(x-w*.5-.073,y,near),pt(x+w*.5+.073,y,near),
        pt(x+w*.5+.073,y+b,back),pt(x-w*.5-.073,y+b,back));
    }
  }
  function drain(e,x){
    const pt=e.pt;
    tube(base,lead,...pt(x,3.15,.16),.067,6.03,undefined,10);
    for(const y of [.6,2.42,4.49,5.91])tube(base,iron,...pt(x,y,.16),.089,.08,undefined,10);
    beam(base,lead,pt(x,6.09,.16),pt(x,6.54,.312),.134);
    beam(base,lead,pt(x,.27,.16),pt(x,.146,.42),.127);
  }

  function opening(e){
    const {pt,panel:p}=e;
    emit(base,ivory,portal,...pt(0,.58,0),1,1,1,e.r);
    for(const s of signs){
      const a=2.07;
      p(body,render,s*(a+3.86)/2,3.84,-.31,3.86-a,6.56,.62);
      p(body,granite,s*2.95,.55,-.267,1.66,.94,.62);
      p(body,stone,s*2.91,3.76,-.18,1.83,.172,.636);
      let u=s*a,v=3.79;
      for(let i=1;i<=32;i++){
        const t=Math.acos(.36)*i/32,x=s*a*(Math.cos(t)-.36)/.64,y=3.79+a*Math.sin(t)/.64;
        for(const d of [0,-.611])face(body,render,pt(u,v,d),pt(x,y,d),pt(x,7.13,d),pt(u,7.13,d));
        face(body,stone,pt(u,v,0),pt(x,y,0),pt(x,y,-.611),pt(u,v,-.611));
        u=x;v=y;
      }
    }
    for(let k=0;k<3;k++)p(base,granite,0,.18+k*.16,.487-k*.165,4.91,.16,1.032-k*.33);
  }
  function innerDoor(e){
    const p=e.panel,pt=e.pt;
    p(base,stone,0,3.84,0,7.51,6.6,.21);
    arch(e,0,.58,3.91,1.485,.176,black,.236,ivory);
    arch(e,0,3.84,3.92,1.322,.227,wood,.097,ashlar);
    for(let i=-9;i<=9;i++){
      const x=i*.132,h=2.041*Math.sqrt(1-(.36+Math.abs(x)*.49)**2);
      p(base,i%3?wood:oak,x,3.91+h/2,.298,.122,h,.064);
    }
    p(base,bronze,0,3.9,.367,2.816,.124,.156);
    for(const s of signs){
      leaf(e,s*1.368,.331,s,1.286,1.27,.601,3.864,false);
      tube(base,ivory,...pt(s*1.62,2.27,.156),.115,3.32);
      // Small pools of warm light visible in the otherwise unmodelled nave.
      for(let j=0;j<4;j++){
        const x=s*(.584+.169*j);
        p(base,oak,x,2.09,.244,.044,1.193+j*.283,.082);
        p(base,amber,x,2.741+j*.142,.263,.072,.094,.032);
      }
      p(base,ashlar,s*1.911,1.87,.173,.48,.582,.106);
      p(base,ivory,s*1.911,1.87,.236,.403,.523,.042);
      for(let j=0;j<5;j++)p(base,shade,s*1.911,1.98-j*.051,.266,.24,.011,.022);
    }
    for(let j=-2;j<=2;j++){
      const x=j*.171;
      arch(e,x,2.127,2.87-.106*Math.abs(j),.072,.25,panes[j+2],.018,gold);
      p(base,bell,x,2.5,.323,.107,.493,.024);
    }
    p(base,wood,0,1.986,.303,1.223,.21,.056);
    p(base,gold,0,2.378,.357,.032,.451,.045);
    p(base,gold,0,2.474,.357,.246,.043,.045);
  }
  function porch(tx,z){
    box(base,granite,tx,.328,z,7.74,.49,7.74);
    box(base,stone,tx,.575,z,6.54,.02,6.54);
    for(let i=-8;i<=8;i++){
      for(let j=-8;j<=8;j++)box(base,iron,tx+i*.358,.59,z+j*.358,.082,.014,.082,pi/4);
      for(const r of [0,pi/2])box(base,ashlar,tx+(r?i*.358:0),.588,z+(r?0:i*.358),6.35,.01,.012,r);
    }
    for(const s of signs){
      box(base,bronze,tx+s*3.046,.596,z,.038,.024,6.14);
      box(base,bronze,tx,.596,z+s*3.046,6.14,.024,.038);
    }
    innerDoor(edge([tx+3.69,z-3.78],[tx+3.69,z+3.78]));
    box(body,stone,tx,7.102,z,6.63,.149,6.58);
    for(let i=-2;i<=2;i++)box(body,ivory,tx+i*1.45,6.98,z,.16,.136,6.59);
    tube(base,bronze,tx,5.52,z,.021,3.02,undefined,8);
    for(const [y,r,t,h,m] of [[3.39,.061,.276,.145,bronze],[3.65,.23,.23,.39,amber],
      [3.866,.304,.277,.066,bronze],[4,.284,.084,.212,bronze],[4.146,.082,.024,.14,gold]]){
      tube(base,m,tx,y,z,r,h,t,8);
    }
    for(let i=0;i<8;i++)tube(base,bronze,tx+.231*Math.cos(i*pi/4),3.654,z+.231*Math.sin(i*pi/4),.022,.448,undefined,6);
    for(const s of signs){
      garden.palm(tx-4.63,z+s*2.774);
      hk.contact(ground,tx-4.63,.124,z+s*2.774,1.61,1.574,.81);
    }
    hk.contact(base,tx,.617,z,9.31,8.97,.9);
    hk.contact(ground,tx-3.86,.121,z,6.27,12.89,.72);
  }
  function corbels(e,y){
    for(let j=0;j<11;j++){
      const x=(j-5)*.574;
      for(const s of signs){
        const a=e.pt(x+s*.286,y-.325,.162),b=e.pt(x+s*.216,y-.119,.162);
        beam(body,stone,a,b,.095,.215);beam(body,stone,b,e.pt(x,y-.021,.162),.097,.228);
        e.panel(body,ivory,x+s*.287,y-.329,.158,.137,.124,.24);
      }
    }
  }
  function towerFace(e,i){
    const {pt,panel:p}=e;
    if(i!==2){
      opening(e);
      corbels(e,9.006);
      for(const s of signs){
        arch(e,s*1.798,7.762,7.869,.216,.121,shade,.074,stone);
        foils(e,s*1.798,7.918,.228,.214);
        p(body,ivory,s*1.798,7.692,.173,.649,.081,.27);
      }
      // Heraldry sits above the apex on each open face.
      {
        for(const s of signs)face(body,shade,pt(0,7.354,.135),pt(s*.478,7.752,.135),pt(s*.51,8.369,.135),pt(0,8.31,.135));
        for(const s of signs){
          beam(body,stone,pt(s*.514,8.378,.152),pt(s*.478,7.752,.152),.088);
          beam(body,stone,pt(s*.478,7.752,.152),pt(0,7.354,.152),.088);
        }
        if(i===0){
          hk.lettering(body,"V R",3.487,.456,...pt(0,8.072,.191),e.r,"#fff4da");
          hk.lettering(body,"1847",2.331,.231,...pt(0,7.742,.191),e.r,"#fff4da");
        }else{
          foils(e,0,8.013,.304,.174);
        }
      }
      for(const s of signs){
        const x=s*1.029;
        arch(e,x,9.674,13.831,.759,.05,black,.174,stone);
        surround(e,x,9.674,13.831,.759);
        for(const k of signs)p(body,ivory,x+k*.456,11.906,.158,.197,4.43,.229);
        for(let j=0;j<8;j++)p(body,panes[j%4],x,9.993+j*.498,.128,.666,.461,.053);
        for(const y of [11.68,13.65])arch(e,x,y-.33,y,.301,.193,panes[0],.044,iron);
        foils(e,x,14.109,.506,.183);
      }
    }
    circle(e,0,17.931,.121,1.129,.252,stone,black,44);
    circle(e,0,17.931,.261,.947,.079,bronze,panes[0],40);
    circle(e,0,17.931,.318,.318,.037,pewter,null,24);
    for(let j=0;j<16;j++){
      const a=j*pi/8;
      beam(body,pewter,pt(0,17.931,.334),pt(.944*Math.cos(a),17.931+.944*Math.sin(a),.334),.048);
    }
    for(const s of signs){
      let prev=pt(s*1.583,18.356,.288);
      for(let j=1;j<=15;j++){
        const a=j*pi/30,next=pt(s*1.583*Math.cos(a),18.356+1.171*Math.sin(a),.288);
        beam(body,stone,prev,next,.169,.386);prev=next;
      }
      p(body,stone,s*2.375,18.336,.17,1.674,.194,.524);
      const x=s*1.139;
      arch(e,x,20.689,23.63,.944,.057,black,.154,ashlar);
      surround(e,x,20.689,23.63,.944);
      for(let j=0;j<20;j++){
        const y=20.82+j*.156;
        p(body,bell,x,y,.145,1.584,.116,.129);
        p(body,iron,x,y-.048,.206,1.594,.032,.073);
      }
      for(const k of signs){
        p(body,ivory,x+k*.662,22.46,.278,.083,3.49,.176);
        arch(e,x+k*.343,23.846,23.953,.343,.208,bell,.081,stone);
      }
      foils(e,x,24.464,.423,.231);
      p(body,wood,x,22.254,.206,.063,3.131,.105);
      for(const y of [21.335,22.89])p(body,bell,x,y,.232,1.433,.064,.089);
    }
    corbels(e,25.751);
    p(roof,render,0,27.017,-.029,7.788,.888,.55);
    p(roof,stone,0,27.463,-.035,7.824,.131,.66);
    for(let j=0;j<6;j++){
      const x=(j-2.5)*1.122;
      p(roof,render,x,27.795,0,.659,.606,.576);
      p(roof,ivory,x,28.087,0,.778,.136,.701);
      p(roof,stone,x,27.961,0,.704,.092,.636);
    }
  }
  function tower(outline,tx,z){
    box(body,render,tx,17,z,7.66,19.8,7.66);
    box(roof,lead,tx,26.915,z,7.44,.058,7.44);
    for(const h of [7.238,9.144,15.94,20.22,25.86,26.23,26.72]){
      box(body,stone,tx,h,z,8.12,.178,8.12);
      box(body,ashlar,tx,h-.15,z,7.91,.124,7.91);
      box(body,ivory,tx,h+.104,z,8.22,.052,8.22);
    }
    ring(outline,towerFace);
    porch(tx,z);
    for(const [x,v] of outline){
      const sx=Math.sign(x-tx),sz=Math.sign(v-z);
      box(body,render,x,13.55,v,1.243,27.09,1.243);
      for(const h of [.81,1.33,6.22,6.58,13.23,13.51,13.81,20.11,26.33,26.72,27.391]){
        box(body,stone,x,h,v,1.49,.171,1.49);
        box(body,ashlar,x,h-.131,v,1.371,.083,1.371);
      }
      box(body,granite,x,.448,v,1.412,.74,1.412);
      box(roof,render,x,27.109,v,1.27,.829,1.27);
      for(const [a,b] of [[sx,0],[0,sz]]){
        const e=edge([x+a*.612-b,v+b*.612+a],[x+a*.612+b,v+b*.612-a]);
        for(const k of signs){
          face(body,render,e.pt(0,25.06,.031),e.pt(k*.63,24.107,.031),e.pt(0,24.107,.031));
          beam(body,stone,e.pt(0,25.06,.084),e.pt(k*.698,24.041,.084),.137,.224);
        }
      }
      emit(roof,ivory,spire,x,27.52,v,1,1,1,0);
    }
  }
  function turret(){
    const a=-21.51,b=-3.75;
    for(let j=0;j<8;j++){
      const t=(j+.5)*pi/4,x=a+1.237*Math.cos(t),z=b+1.237*Math.sin(t);
      const e=edge([x-Math.sin(t),z+Math.cos(t)],[x+Math.sin(t),z-Math.cos(t)]);
      if(j===4){
        arch(e,0,.291,1.966,.431,.021,wood,.083,ivory);
        for(let i=-3;i<=3;i++)e.panel(base,shutter,i*.099,1.166,.068,.014,1.684,.037);
        for(const y of [.557,1.651])e.panel(base,iron,0,y,.099,.647,.067,.057);
        e.panel(base,granite,0,.221,.131,1.025,.202,.404);
      }
      for(let k=0;k<4;k++)if((j+k)%2)arch(e,0,3.362+k*2.917,4.327+k*2.917,.095,.021,black,.035,ashlar);
    }
  }
  const garden=window.stJohnGarden(kit,palette,{cross,granite,bronze,seed,signs});
  return {buttress,bay,clerestory,drain,lancet,eastWindow,tower,turret,...garden};
};
