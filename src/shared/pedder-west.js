// The street follows the long axis of the block. +u runs towards Des Voeux
// Road, +v faces the Landmark. Distances in metres from Exchange Square.
window.buildPedderWest=(k,local,m)=>{
  const {far,hk,ground:g,mat,edge,tube,beam,tree,gallery}=k;
  const {stone,white,trim,iron,grey,green,navy,yellow,red}=m;
  const a=37.4*Math.PI/180,c=Math.cos(a),s=Math.sin(a);
  const point=(u,v)=>local([u*c+v*s,v*c-u*s]);
  const {pt,panel,r}=edge(point(-1,0),point(1,0));
  const p=(material,...args)=>panel(g,material,...args);
  const rod=(mat,x,y,z,...args)=>tube(g,mat,...pt(x,y,z),...args);
  const line=(mat,a,b,w,d)=>beam(g,mat,pt(...a),pt(...b),w,d);
  const sign=(text,w,h,x,y,z,angle=0,color="#fffbed")=>{
    if(far)return;
    const label=hk.lettering(g,text,w,h,...pt(x,y,z),r+angle,color,"Arial");
    // The stock nameplate canvas is wide. Crop the blank margins on
    // short route numbers so that the numerals fill the destination box.
    const width=Math.min(1,Array.from(text).reduce((n,t)=>n+(t.charCodeAt(0)>255?.085:.055),.036));
    const map=label.material.map=label.material.map.clone();
    map.repeat.x=width;map.offset.x=(1-width)/2;
  };
  const pair=[-1,1],half=Math.PI/2;
  const tar=mat(0x686664),kerb=mat(0xaba69c),tyre=mat(0x202328),black=mat(0x182125);
  const jade=far?green:mat(0x265657),lamp=mat(0xffebbb),silver=mat(0xd8d7d3),gold=mat(0xf9b631);
  const glass=mat(0x233f49,.22,.27),paint=mat(0xbe2e2a),slate=mat(0x9f9589);
  // Central Tower is represented only by the receiving podium. The stub
  // on the other side returns to The Landmark around the corner.
  p(grey,-290.89,9.88,178.17,29.87,20.11,40.21);
  for(const h of [4.62,9.43,14.43,19.67]){
    p(iron,-290.89,h,178.17,30.22,.64,40.49);
    p(trim,-290.89,h+.32,178.17,30.33,.12,40.55);
  }
  for(let i=0;i<21;i++){
    p(trim,-275.91,10,158.53+i*1.95,.41,19.61,.138);
    if(i<15)p(trim,-276.29-i*2.051,10,157.92,.156,19.61,.489);
  }
  sign("CENTRAL TOWER",6.7,.52,-275.69,4.62,174.47,half);
  for(const [x,z,u,v] of [[-275.85,195.42,-257.42,195.61],[-218.18,215.29,-219.55,210.05]]){
    const b=point(x,z),e=point(u,v),{w,panel:q}=edge(b,e);
    gallery(g,b,e,6.05,4.1,jade,green,grey);
    for(const k of pair){
      q(g,iron,k*(w/2-.33),7.48,0,.32,4.31,4.51);
      q(g,jade,k*(w/2-.28),7.48,0,.48,4.27,4.44);
      q(g,green,0,5.63,k*2.13,w+.61,.621,.173);
      if(!far){
        q(g,lamp,0,5.238,k*1.63,w,.042,.099);
        q(g,white,0,5.817,k*2.227,w,.035,.032);
        for(let i=0;i<w/3;i++)q(g,jade,i*3-w/2,7.51,k*2.14,.164,3.93,.159);
      }
    }
  }
  // Keep the bridges, both bus silhouettes and curb alignments even when
  // another landmark has priority in the close exterior cache.
  if(far){
    p(iron,-208.41,-.175,157.41,103.72,.39,16.21);
    p(iron,-266.04,-.168,154.49,18.62,.391,124.36);
    for(const v of [147.25,167.05])p(stone,-205,-.091,v,106,.39,3.51);
    for(let j=0;j<14;j++)p(yellow,-254.64,.056,149.99+j*1.147,4.112,.022,.489);
    for(const [u,l,h,color] of [[-203.13,11.97,4.34,yellow],[-181.75,10.64,3.076,white]]){
      p(color,u,h*.5+.185,151.19,l,h-.37,2.45);
      p(navy,u,.62,151.19,l+.07,.543,2.508);
      for(const y of h>4?[1.72,3.46]:[1.83])p(iron,u,y,151.19,l+.04,1.23,2.504);
    }
    return;
  }
  // The roadbed replaces the generic centreline, keeping tactile paving,
  // thresholds and crossing ramps above the surrounding ground.
  p(tar,-208.41,-.175,157.41,103.72,.39,16.21);
  p(tar,-266.04,-.168,154.49,18.62,.391,124.36);
  p(kerb,-255.97,-.071,121.13,5.63,.388,49.11);
  p(kerb,-257.93,-.076,189.75,4.34,.39,44.04);
  p(kerb,-215,-.111,119.69,5.42,.418,51.86);
  p(slate,-204.91,-.087,147.25,107.15,.388,4.56);
  p(slate,-205.09,-.082,167.05,107.51,.38,3.43);
  for(const v of [149.42,165.43]){
    const j=v<153?1:-1;
    p(stone,-205,.032,v,106.56,.209,.257);
    for(const d of [.304,.556])p(yellow,-205,.042,v+j*d,96.27,.025,.098);
    for(let i=0;i<51;i++){
      const x=-253.55+i*1.964;
      p(iron,x,.141,v,.023,.017,.25);
      p(kerb,x,.135,v-j*1.621,.021,.017,2.93);
      if(i%4===0){
        p(iron,x,.043,v+j*.321,.847,.032,.339);
        for(let n=-5;n<=5;n++)p(black,x+n*.072,.061,v+j*.321,.036,.021,.275);
      }
    }
  }
  for(const z of [152.79,155.96,159.14,162.32]){
    for(let i=0;i<15;i++)p(white,-249.45+i*6.44,.04,z,2.028,.021,.123);
  }
  for(const u of [-271,-266.4,-261.8]){
    for(let v=105;v<213;v+=6.34)if(v<145||v>170)p(white,u,.053,v,.137,.019,2.542);
  }
  for(let j=0;j<14;j++)p(yellow,-254.64,.056,149.99+j*1.147,4.112,.022,.489);
  for(let j=0;j<13;j++)p(yellow,-274.14+j*1.187,.059,166.78,.51,.024,3.744);
  for(const v of [149.59,163.99])p(yellow,-266.1,.065,v,17.633,.023,.134);
  for(const u of [-274.907,-257.293])p(yellow,u,.065,156.79,.134,.023,14.5);
  for(const t of pair)for(let i=-3;i<=3;i++){
    const x1=Math.max(-8.79,i*4.1-7.2),x2=Math.min(8.79,i*4.1+7.2);
    line(yellow,[-266.1+x1,.066,156.79+t*(x1-i*4.1)],[-266.1+x2,.066,156.79+t*(x2-i*4.1)],.113,.023);
  }
  for(const [x,v,t] of [[-251.94,148.84,1],[-257.29,165.97,-1],[-275.62,164.71,1]]){
    rod(iron,x,2.18,v,.083,4.28,.079,12);
    p(black,x,3.529,v,.443,1.31,.517);
    p(yellow,x,1.311,v,.208,.39,.242);
    for(let i=0;i<3;i++){
      p(black,x,3.249+i*.37,v+t*.329,.409,.05,.313);
      p([green,yellow,red][i],x,3.11+i*.37,v+t*.274,.19,.21,.047);
    }
  }
  for(const u of [-248,-232.88,-210.59,-180.43,-160.97]){
    const z=u===-210.59?148.97:166.13,j=z<150?1:-1;
    rod(iron,u,3.849,z,.089,7.51,.052,12);
    line(iron,[u,7.451,z],[u,8.061,z+j*1.71],.113);
    p(iron,u,8.062,z+j*2.02,.431,.145,1.184);
    p(lamp,u,7.969,z+j*2.052,.383,.046,.975);
    if(u===-248||u===-210.59){
      p(white,u,3.259,z,2.932,.535,.104);
      for(const t of pair)sign("畢打街  Pedder Street",2.824,.347,u,3.271,z+t*.059,t===1?0:Math.PI,"#192636");
    }
  }
  for(const u of [-239,-216,-189,-173]){
    p(iron,u,.119,166.891,1.496,.072,1.376);
    const [x,z]=point(u,166.891);tree(g,x,.14,z,5.58+Math.cos(u));
  }
  for(const [u,v,len] of [[-245,148.99,11],[-233.01,148.99,6],[-207,166,7],[-179,166,12],[-228,166,14]]){
    for(const h of [.392,1.149])p(iron,u,h,v,len,.058,.07);
    for(let j=0;j<=len*4;j++)p(iron,u-len/2+j/4,.684,v,j%6?.034:.082,j%6?.759:1.108,.058);
  }
  for(const [i,u] of [-197.92,-192.72,-186.8].entries()){
    const v=149.037;
    rod(red,u,1.922,v,.051,3.612,.049,12);
    rod(iron,u,.379,v,.125,.524,.104,12);
    p(white,u,1.76,v,.594,1.164,.107);
    p(navy,u,3.061,v,.803,1.18,.112);
    p(gold,u,3.519,v,.816,.284,.117);
    for(const t of pair){
      const a=t>0?0:Math.PI;
      sign("城巴 CITYBUS",.742,.169,u,3.526,v+t*.067,a,"#172c56");
      sign(["6   6X","15   15C","11   13"][i],.743,.281,u,3.177,v+t*.064,a);
      sign(["12A   66","5X  720A","中環 站"][i],.739,.198,u,2.839,v+t*.065,a);
      for(let j=0;j<12;j++)p(j%4===0?red:iron,u,1.31+j*.081,v+t*.059,.48,j%4===0?.055:.013,.013);
    }
  }
  // Painted stop boxes and route name on the road surface.
  for(const [u,label] of [[-212.1,"BUS  STOP"],[-191.26,"巴 士 站"]]){
    const text=hk.lettering(g,label,4.58,1.303,...pt(u,.049,151.35),r,"#fff2cc","Arial");
    text.rotateX(-half);
  }
  for(let i=0;i<21;i++)p(white,-214+i*1.961,.049,152.896,1.257,.025,.147);
  for(const j of pair){
    const x=-266.04+8.569*j;
    p(kerb,x,.015,190.772,1.724,.238,41.76);
    p(yellow,x-j*1.16,.062,190.778,.085,.022,41.48);
    for(const z of [175.4,186.9,204.88]){
      rod(iron,x,3.482,z,.077,6.82,.062,12);
      line(iron,[x,6.832,z],[x-j*1.46,7.302,z],.079);
      p(lamp,x-j*1.71,7.301,z,.931,.132,.377);
      for(const y of [.293,1.176])p(iron,x,y,z,.063,.063,7.882);
      for(let i=-12;i<=12;i++)p(iron,x,.737,z+i*.327,.07,.89,.045);
    }
  }
  const args={g,p,pt,r,pair,sign,line,half,tyre,black,gold,glass,paint,lamp,silver,...m};
  pedderVehicles(k,args);
  pedderWalkers(k,args);
};

// Curbside stops are on the left of the traffic. Use the same axle profile
// on the short single-decker, the three-axle bus and the taxi queue.
function pedderVehicles(k,m){
  const {T,emit,mat}=k;
  const {g,p,pt,r,pair,sign,line,half,tyre,black,gold,glass,paint,lamp,silver,navy,white,green,iron}=m;
  const orange=mat(0xe7762f),sky=mat(0x44616c,.23,.15),cream=mat(0xf6f0dc);
  const wheel=new T.CylinderGeometry(1,1,1,24).rotateX(half);
  function axle(x,z,w,h){
    for(const t of pair){
      const centre=z+t*(w-.076);
      const disc=(m,d,radius,len)=>emit(g,m,wheel,...pt(x,h+.028,centre+d*t),radius,len,radius,r);
      disc(tyre,0,h,.253);disc(silver,.135,h*.624,.041);
      disc(iron,.163,h*.469,.031);disc(silver,.186,h*.221,.033);
      for(let j=0;j<8;j++){
        const a=j*Math.PI/4;
        p(black,x+h*.523*Math.cos(a),h+.029+h*.523*Math.sin(a),centre+t*.159,h*.12,h*.12,.019);
      }
    }
  }
  for(const [u,z,single] of [[-203.13,151.19,false],[-181.75,151.18,true]]){
    const l=single?5.32:5.985,f=u+l,b=u-l,h=single?3.076:4.34,w=1.227;
    const paintwork=single?cream:gold,skirt=single?orange:navy;
    const route=single?"15C":"6X",dest=single?"山頂纜車":"赤柱村";
    const levels=single?[[1.087,2.617]]:[[1.059,2.384],[2.839,4.043]];
    const shadow=k.hk.contact(g,...pt(u,.072,z),l*3.17,4.98,.91);
    shadow.rotation.y=r;
    p(tyre,u,.345,z,2*l-.35,.288,2.26);
    p(paintwork,u,h/2+.17,z,2*l,h-.413,2*w);
    p(skirt,u,.538,z,2*l+.04,.416,2*w+.037);
    p(single?green:paint,u,.791,z,2*l+.054,.117,2*w+.054);
    p(cream,u,h-.05,z,2*l-.19,.19,2.294);
    p(silver,b+3.74,h+.116,z,4.1,.216,1.69);
    for(let i=0;i<11;i++)p(iron,b+2.252+i*.28,h+.231,z,.143,.023,1.116);
    for(const [y1,y2] of levels){
      const y=(y1+y2)*.5,ht=y2-y1;
      for(const t of pair){
        const d=z+t*(w+.02);
        p(black,u,y,d,2*l-.053,ht,.047);
        p(black,u+l*t,y,z,.12,ht,2.39);
        p(glass,u+(l+.066)*t,y,z,.019,ht-.147,2.251);
        p(iron,u+(l+.082)*t,y,z,.036,ht-.075,.056);
        for(let i=0;i<8;i++){
          const x=b+(i+.5)*l/4;
          p(i%3?glass:sky,x,y,d+t*.029,l/4-.077,ht-.141,.021);
          p(black,x,y2-.257,d+t*.043,l/4-.06,.044,.024);
          p(gold,x-.287,y,d+t*.044,.027,ht-.183,.021);
          for(const j of [-.263,.283])p(navy,x+j,y1+.162,d+t*.048,.256,.209,.031);
          if((i+Math.round(y)+t)%3===0)p(tyre,x+.087,y1+.371,d+t*.049,.16,.218,.033);
        }
        p(silver,u,y1+.096,d+t*.073,l*2-.146,.026,.023);
      }
    }
    for(const x of [f-2.451,b+2.112,...single?[]:[b+3.573]])axle(x,z,w+.069,.468);
    p(black,f+.051,2.329,z,.146,.521,2.319);
    sign(dest,1.313,.263,f+.134,2.417,z+.399,half,"#ffad26");
    sign(single?"PEAK TRAM":"STANLEY VILLAGE",1.328,.135,f+.134,2.195,z+.399,half,"#ffad26");
    sign(route,.774,.435,f+.135,2.337,z-.699,half,"#ffad26");
    p(black,b-.041,2.29,z,.126,.483,1.758);
    sign(route,.887,.408,b-.111,2.29,z,-half,"#ffad26");
    for(const t of pair){
      p(lamp,f+.062,.677,z+t*.935,.102,.203,.49);
      p(paint,b-.038,.758,z+t*1.016,.091,.44,.218);
      line(iron,[f-.265,2.62,z+t*w],[f+.134,2.384,z+t*1.477],.05);
      p(black,f+.137,2.168,z+t*1.479,.177,.468,.158);
      line(tyre,[f+.109,1.16,z+t*.849],[f+.108,1.501,z+t*.246],.032);
      p(black,u+2.638,2.126,z+t*1.317,1.19,.368,.042);
      sign(route,.811,.287,u+2.638,2.133,z+t*1.344,t===1?0:Math.PI,"#ffb638");
      sign(single?"新巴   FIRST BUS":"城巴  CITYBUS",2.394,.314,u+1.549,2.622,z+t*1.274,t===1?0:Math.PI,"#162d54");
      p(t>0?cream:gold,u+t*(l+.082),.517,z,.023,.184,.575);
    }
    // Three grille slots and a bumper below the two windscreen wipers.
    for(let j=0;j<3;j++)p(iron,f+.067,.829+j*.067,z,.067,.029,1.32);
    p(silver,f+.072,.411,z,.078,.052,2.269);
    for(const x of [f-.781,u-.447]){
      p(black,x,1.382,z-1.307,1.31,2.13,.061);
      for(const t of pair)p(sky,x+t*.309,1.535,z-1.353,.534,1.608,.036);
      p(gold,x,.399,z-1.356,1.19,.076,.041);
    }
    for(let j=0;j<6;j++){
      p(iron,b-.066,1.088+j*.159,z,.077,.058,1.924);
      p(black,b+.872,.462+j*.071,z+1.268,1.549,.037,.022);
    }
  }
  for(const [x,z] of [[-198.17,164.02],[-204.46,163.91],[-240.12,154.386],[-181.4,160.52]]){
    const shadow=k.hk.contact(g,...pt(x,.069,z),7.11,3.244,.94);
    shadow.rotation.y=r;
    p(paint,x,.653,z,4.579,.664,1.787);
    p(iron,x,.414,z,4.633,.157,1.828);
    p(glass,x-.119,1.122,z,2.59,.577,1.635);
    p(silver,x-.143,1.437,z,2.447,.123,1.637);
    p(cream,x-.081,1.594,z,.307,.239,.649);
    sign("TAXI",.604,.184,x+.082,1.599,z,half,"#ae2126");
    for(const t of pair){
      axle(x+1.446*t,z,.872,.322);
      p(black,x-.078,1.143,z+t*.822,.123,.536,.054);
      p(white,x,1.007,z+t*.898,4.078,.033,.066);
      sign("的士 TAXI",.716,.186,x+.574,.794,z+t*.901,t===1?0:Math.PI);
      p(lamp,x+2.304,.722,z+t*.642,.052,.211,.406);
      p(paint,x-2.306,.776,z+t*.629,.068,.207,.49);
      p(black,x+.96,1.054,z+t*.947,.169,.147,.188);
      p(silver,x+.174,.864,z+t*.909,.173,.048,.027);
      for(const j of pair)line(silver,[x+j*1.521-.12,.98,z+t*.789],[x+j*1.137-.12,1.417,z+t*.78],.074);
    }
    p(tyre,x+2.301,.719,z,.053,.244,.799);
    p(gold,x-2.302,.586,z,.056,.169,.502);
  }
}

// A small articulated figure, facing local +Z. Hold the planted foot at
// paving level, counter-swing the shoulders and give the queues shorter steps.
function pedderWalkers(k,m){
  const {T,mat,emit,box,beam}=k;
  const {g,pt,r,white,black,gold,navy,silver,paint,pair,half}=m;
  const skin=[0xdca980,0xbb8061,0xe4bd9d].map(c=>mat(c));
  const shirts=[white,navy,mat(0x96c3c9),mat(0xb98473),silver,mat(0x838668),black,mat(0xa396ad)];
  const trousers=[navy,black,mat(0xbda789),mat(0x56575a)];
  const leather=mat(0x714638),hair=mat(0x342b27);
  const head=new T.SphereGeometry(1,9,7),coat=new T.CylinderGeometry(1,.79,1,9);
  const hem=new T.CylinderGeometry(.74,1,1,9);
  let seed=163;
  function rand(){seed=seed*16807%2147483647;return seed/2147483647}
  let i=0;
  function walker(x,z,theta,waiting=false,y=.138){
    k.hk.contact(g,...pt(x,y+.012,z),.935,.673,.76);
    i++;
    const h=.91+rand()*.163,tone=skin[i%3],top=shirts[(i*3+Math.floor(rand()*4))%8];
    const legs=trousers[i%4],skirt=i%5===3,step=(waiting?.024:.112+rand()*.137)*(i%2?1:-1);
    const dir=r+theta,oblique=Math.cos(theta),side=Math.sin(theta);
    const at=(u,v,d)=>pt(x+h*(oblique*u+side*d),y+v*h,z+h*(oblique*d-side*u));
    const shape=(m,geo,u,v,d,w,l,b)=>emit(g,m,geo,...at(u,v,d),w*h,l*h,b*h,dir);
    const block=(m,u,v,d,w,l,b)=>box(g,m,...at(u,v,d),w*h,l*h,b*h,dir);
    shape(top,coat,0,1.158,.023,.215,.577,.133);
    shape(legs,hem,0,skirt?.794:.894,0,skirt?.236:.19,skirt?.407:.178,.14);
    shape(tone,coat,0,1.466,.031,.063,.135,.063);
    shape(tone,head,0,1.608,.052,.108,.137,.112);
    for(const side of pair){
      shape(tone,head,.104*side,1.582,.037,.018,.03,.018);
      block(hair,.042*side,1.613,.155,.014,.01,.014);
      if(i%3===1)block(black,.086*side,1.328,.141,.029,.218,.019);
    }
    shape(tone,head,0,1.587,.158,.015,.022,.019);
    block(leather,0,1.551,.149,.036,.009,.012);
    if(i%5===1)block(black,0,1.617,.147,.182,.036,.02);
    if(i%3===2)block(silver,0,1.566,.149,.159,.081,.041);
    shape(i%3?black:hair,head,0,1.672,.019,.118,.103,.123);
    if(skirt||i%7===2)shape(hair,head,0,1.522,-.041,.123,.178,.093);
    if(i%7===0)shape(gold,head,0,1.704,.032,.127,.078,.132);
    if(i%7===0)block(gold,0,1.698,.151,.211,.021,.132);
    if(i%4===0)block(white,0,1.366,.159,.054,.149,.015);
    for(const s of pair){
      const stride=step*s;
      const knee=at(.104*s,.478,Math.abs(step)*.27+stride*.5);
      beam(g,legs,at(.094*s,.885,0),knee,.129*h,.149*h);
      beam(g,skirt?tone:legs,knee,at(.116*s,.083,stride),.096*h,.108*h);
      block(i%3?black:white,.116*s,.061,stride+.057,.123,.109,.234);
      const reading=waiting&&i%4===0&&s<0;
      const elbow=at(.238*s,1.134,-stride*.62-.032);
      const hand=reading?at(-.094,1.252,.312):at(.228*s,.92,.087-stride);
      if(reading)block(black,-.094,1.297,.328,.093,.161,.023);
      beam(g,top,at(.174*s,1.392,.031),elbow,.114*h,.11*h);
      beam(g,i%3?tone:top,elbow,hand,.077*h,.08*h);
      emit(g,tone,head,...hand,.045,.077,.041,dir);
      if(s===1&&i%3===0){
        const d=.086-stride;
        block(i%2?leather:white,.251,.637,d,.135,.316,.344);
        for(const t of pair)beam(g,leather,hand,at(.246,.781,d+.094*t),.023);
      }
    }
    if(i%4===1){
      block(i%3?navy:paint,0,1.192,-.16,.346,.392,.172);
      block(black,0,1.135,-.251,.283,.104,.027);
    }
  }
  for(const u of [-198.51,-193.37,-187.28]){
    for(let j=0;j<5;j++)walker(u-j*.881,148.45-rand()*.44,.73+rand()*.96,true);
  }
  for(const [z,start,n] of [[146.55,-252,31],[166.6,-251,23]]){
    for(let j=0;j<n;j++){
      const x=start+(j+.5*rand())*86/n;
      if(z>160&&[-239,-216,-189,-173].some(u=>Math.abs(x-u)<.95))continue;
      walker(x,z+rand()*.68-.312,(j%3?half:-half)+rand()*.42-.21);
    }
  }
  for(let j=0;j<9;j++)walker(-255.63+(j%3)*1.04,149.88+j*1.694,j%2?.12:3.08,false,.068);
  for(let j=0;j<9;j++)walker(-258.82+rand()*.95,101.74+j*4.37,j%2?0:3.13);
  for(let j=0;j<12;j++)walker(j%2?-259.37:-274.06,170.34+j*3.523,j%4>1?0:3.17,false,.14);
  for(let j=0;j<5;j++)walker(-215.74+rand()*1.32,121+j*4.94,j%2?3.39:.147);
}
