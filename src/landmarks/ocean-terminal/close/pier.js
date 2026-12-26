// Ocean Terminal close to: piles, quay, harbour, roof car park, sign frame and the spiral ramp.
window.oceanTerminalPier=(K,detail)=>{
  const {T,hk,S,m,X,B,L,Z,box,beam,tube,pier,ground,roof,frame,ramp,sea,plate,rounded,mat,pi}=K;
  const f4=S.floors[4],[px0,px1,pz0,pz1]=S.pier,timber=K.timber=mat("#54483c",.95,0),tarred=mat("#2f2c28",.95,0),yellow=mat("#d3b02a",.6,0),stripe=mat("#e8e6df",.7,0);
  // Smooth noise for the shaders; it stands before hkNoise, so it brings its own hash.
  const wave=`float otHash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
    float otWave(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(otHash(i),otHash(i+vec2(1.,0.)),f.x),mix(otHash(i+vec2(0.,1.)),otHash(i+vec2(1.,1.)),f.x),f.y);}`;
  // The south edge runs slightly askew: 41.7 m from the axis of the map outline at the tip, 39.4 m at the square.
  const south=x=>41.7-(x+212)*.00613,north=()=>pz0+.4;
  // Piles in rows 3.9 m apart, a cap over each row, and the dark timber fender.
  for(let x=px0+3;x<px1;x+=3.89)for(const z of[pz0+1.3,pz0+6,south(x)-6,south(x)-.9]){tube(pier,m.wet,x,S.sea/2-.75,z,.42,-S.sea+.4,.42,10);box(pier,m.wet,x,-1.25,z,1.3,.7,1.3);}
  for(let z=pz0+6;z<pz1;z+=4.6)for(const x of[px0+.9,px0+5])tube(pier,m.wet,x,S.sea/2-.75,z,.42,-S.sea+.4,.42,10);
  for(const z of[pz0+7.5,pz1-7.5])B(pier,m.void,px0+6,px1+14,S.sea,-1,z-.1,z+.1);
  B(pier,m.void,px0+6,px0+6.2,S.sea,-1,pz0+7.5,pz1-7.5);
  // Fender frame: a heavy beam at the height of a launch, posts to the water, dark gaps behind. Bare timber
  // stands in front of the eastern hundred metres only.
  for(const[edge,s]of[[south,1],[north,-1]]){
    const long=(g,k,a,b,y0,y1,d0,d1)=>K.slab(g,k,[[a,edge(a)+s*d0],[b,edge(b)+s*d0],[b,edge(b)+s*d1],[a,edge(a)+s*d1]],y0,y1-y0);
    long(pier,tarred,px0+3,62,-1.45,-1.15,-.1,.2);long(pier,timber,62,px1-1,-1.5,-1.05,.3,.62);long(ground,m.concrete,px0+3,px1-1,0,.18,-.5,-.2);
    for(let x=px0+4;x<px1;x+=3.89){
      const z=edge(x);
      if(x<62)B(pier,tarred,x-.3,x+.3,S.sea-.3,-.4,z-.05,z+s*.25);
      else{B(pier,timber,x-.2,x+.2,S.sea-.3,-.8,z+s*.25,z+s*.67);B(pier,tarred,x-.21,x+.21,S.sea-.3,-2.35,z+s*.24,z+s*.68);B(pier,m.wet,x-.45,x+.45,-1.9,-.9,z-s*.8,z+s*.05);}
      if(Math.round((x-px0)/3.89)%2)beam(pier,m.void,[x+.5,-.55,z+s*.2],[x+1.5,-1.7,z+s*.28],.24);
    }
    for(let x=px0+10;x<px1-6;x+=15.56){const z=edge(x)-s*1.1;tube(ground,m.shade,x,.25,z,.32,.5,.26,14);tube(ground,x<62?yellow:m.shade,x,.52,z,.42,.12,.4,14);}
  }
  // The tip: striped fenders, planters and hedges, steps down to the water.
  for(let z=pz0+4;z<pz1-4;z+=7)for(let j=0;j<6;j++)B(pier,j%2?m.black:stripe,px0-.12,px0+.1,-.5,-.12,z+j*.5,z+.5+j*.5);
  for(const z of[-24,-12,0,12,24,34])tube(ground,yellow,px0+1.4,.45,z,.4,.14,.38,14),tube(ground,m.shade,px0+1.4,.2,z,.3,.4,.26,14);
  B(ground,m.shade,px0+3.2,px0+3.8,0,.75,pz0+6,pz1-6);
  const spray=hk.rng("ocean-terminal-hedge"),green=window.HK_PROPS.grove({group:ground,seed:"ocean-terminal-hedge"},undefined);
  const hedge=(x0,x1,z0,z1,y0,y1,size=.3)=>{
    B(ground,m.leaf,x0+.08,x1-.08,y0,y1-.08,z0+.08,z1-.08);const n=Math.round(((x1-x0)*(z1-z0)+2*(y1-y0)*(x1-x0+z1-z0))*16);
    for(let i=0;i<n;i++){const w=[(x1-x0)*(z1-z0),(y1-y0)*(x1-x0),(y1-y0)*(x1-x0),(y1-y0)*(z1-z0),(y1-y0)*(z1-z0)];let r=spray()*w.reduce((a,b)=>a+b),k=0;while(r>w[k]&&k<4)r-=w[k++];
      const u=spray(),t=spray(),p=[[x0+(x1-x0)*u,y1,z0+(z1-z0)*t],[x0+(x1-x0)*u,y0+(y1-y0)*t,z0],[x0+(x1-x0)*u,y0+(y1-y0)*t,z1],[x0,y0+(y1-y0)*t,z0+(z1-z0)*u],[x1,y0+(y1-y0)*t,z0+(z1-z0)*u]][k],n2=[[0,1,0],[0,.2,-1],[0,.2,1],[-1,.2,0],[1,.2,0]][k],lit=.8+.35*spray();
      green.clip(new T.Vector3(...p),new T.Vector3(...n2).normalize(),size,[.5*lit,.7*lit,.3*lit],spray);}
  };
  hedge(-208,-206.2,25,37.5,0,2,.42);hedge(-208,-206.2,-31.5,-21,0,2,.42);
  green.cover([[px0+3.8,pz0+6],[px0+4.8,pz0+6],[px0+4.8,pz1-6],[px0+3.8,pz1-6]],{y:.6,height:.45,seed:5});
  B(ground,m.shade,px0+3.8,px0+4.8,0,.6,pz0+6,pz1-6);green.plant("ocean_terminal_tip");
  // Fence along the last hundred metres of the south quay.
  const post=mat("#8b8a80",.5,.4);
  for(let x=62;x<162;x+=1.9){const z=south(x)-.45;tube(ground,post,x,.6,z,.035,1.2,.035,8);for(let j=1;j<9;j++)B(ground,post,x+j*.21-.012,x+j*.21+.012,.18,.98,z-.01,z+.01);}
  for(const y of[1.18,1,.18])beam(ground,post,[62,y,south(62)-.45],[163,y,south(163)-.45],.05);

  // ---- Roof: bay lines, arrows, kerbed walk along the north edge, light masts.
  const paint=mat("#d9d8cf",.9,0);
  for(const[z0,z1]of[[-20,-15],[-4,1],[1,6],[24.4,28.4]])for(let x=-128;x<160;x+=2.55){if(z0>20&&x>150)continue;B(roof,paint,x-.05,x+.05,f4,f4+.012,z0,z1);}
  B(roof,paint,-128,160,f4,f4+.012,.95,1.05);
  for(let x=-120;x<150;x+=32)for(const[z,s]of[[-9.5,1],[10,-1]]){if(z>5&&x<20)continue;B(roof,paint,x-1.5,x+1.5,f4,f4+.012,z-.08,z+.08);for(const q of[-1,1])beam(roof,paint,[x+s*1.6,f4+.006,z],[x+s*.6,f4+.006,z+q*.6],.012,.18);}
  B(roof,m.paver,-137,150,f4,f4+.12,Z(-1,.6),Z(-1,-2.6));
  for(let x=-112;x<158;x+=27){tube(roof,m.steel,x,f4+4,-8.2,.09,8,.06,8);for(const s of[-1,1])box(roof,m.steel,x,f4+8,-8.2+s*.8,.35,.14,1.2);}
  // White plant room with the pixel anchor, about where the 2024 photographs show it.
  B(roof,m.wall,-101,-96.4,f4,f4+5.8,-13.2,-7.8);
const gold=mat("#dba63a",.7,0),px=.2,A=["......KKKKK......",".....KYYYYYK.....","....KYYYKYYYK....","....KYYYKYYYK....","....KYYYYYYYK....",".....KYYYYYK.....","......KYYYK......","......KYYYK......",".....KYYYYYK.....","....KYYYYYYYK....","....KYKYKYKYK....","...KYYYYYYYYYK...","...KKYKYKYKYKK...","..KYK.KYKYK.KYK..","KKKKK.KYKYK.KKKKK","KYYYK.KYKYK.KYYYK","KYYYYKKYKYKKYYYYK","KYKYYYKYKYKYYYKYK","KK.KYYYYKYYYYK.KK","....KYYYKYYYK....","....KKYYYYYKK....",".....KYYYYYK.....","......KYYYK......",".......KYK.......","........K........"];
  // Neighbouring cells of one colour are drawn as one strip.
  A.forEach((row,j)=>{for(const run of row.matchAll(/K+|Y+/g)){const a=run.index-8.5,b=a+run[0].length;B(roof,run[0][0]==="K"?m.black:gold,-101.05,-100.98,f4+5.35-(j+1)*px,f4+5.35-j*px,-10.5+a*px*1.25,-10.5+b*px*1.25);}});
  // Plant on the deck of the sign frame: chillers, ducts, pipes and their railing.
  for(let i=-2;i<8;i++){const x=X(i)+3.9;if(i%2===0)B(frame,m.shade,x-2.4,x+2.4,24.05,26,14,17.6),B(frame,m.louvre,x-2.2,x+2.2,24.4,25.7,17.55,17.7),B(frame,m.louvre,x-2.2,x+2.2,24.4,25.7,13.9,14.05);}
  K.pipeX??=new T.CylinderGeometry(1,1,1,10).rotateZ(pi/2);
  const pipe=mat("#cbc6b8",.7,.1),rust=mat("#8d6447",.95,0),lines=[[21.7,19.8,.36],[21.1,20.7,.3],[21.9,17.6,.42]];
  // Old white pipes below the beams, a rusty flange and a hanger at each bay.
  for(const[y,z,r]of lines){K.emit(frame,pipe,K.pipeX,(X(1)-43.5)/2,y,z,-43.5-X(1),r,r);for(let i=2;i<8;i++){K.emit(frame,rust,K.pipeX,X(i)+1.2,y,z,.14,r+.07,r+.07);B(frame,m.shade,X(i)+1.75,X(i)+1.83,y+r,23.2,z-.04,z+.04);}}
  for(let i=-2;i<=16;i++)for(const[y,z]of[[24.5,13.1],[27.6,16.3],[30.6,19.5],[30.3,22.4]])box(frame,rust,X(i),y-.09,z,.22,.1,.22);
  for(const y of[24.6,25.1])beam(frame,m.truss,[X(-2),y,12.1],[X(8),y,12.1],.05);
  // Bracing of the sign frame between the uprights.
  for(let i=-2;i<16;i++){
    const a=X(i),b=X(i+1),c=(a+b)/2;
    beam(frame,m.truss,[a,24.5,13],[c,27.6,16.3],.08);beam(frame,m.truss,[b,24.5,13],[c,27.6,16.3],.08);beam(frame,m.truss,[a,30.6,19.5],[c,27.6,16.3],.07);beam(frame,m.truss,[b,30.6,19.5],[c,27.6,16.3],.07);
    beam(frame,m.truss,[a,27.2,22.4],[a,27.6,16.3],.08);beam(frame,m.truss,[a,30.3,22.4],[a,30.6,19.5],.07);beam(frame,m.truss,[a,24.4,13],[a,24.4,22.4],.1);
  }
  for(const x of[-38.6,-30.4])for(const y of[25,26.6,28.3])for(const s of[-1,1])beam(roof,m.steel,[x-2.7,y,17+s*2.7],[x+2.7,y,17+s*2.7],.05);
  for(let i=0;i<=10;i++){const x=-43.5+i*3.92;beam(roof,m.steel,[x,24.2,22.2],[x,25.3,22.2],.05);}
  // Aerials and floodlights along the frame, cabinets below it (2024).
  for(let i=0;i<9;i++){const x=X(-1+i*2);tube(frame,m.shade,x,34.2,22.4,.05,1.8,.05,6);for(const e of[-.3,.3])B(frame,m.wall,x+e-.13,x+e+.13,33.6,35.2,22.15,22.35);if(i%2)B(frame,m.black,x-.4,x+.4,30.5,31,19.1,19.35);}
  for(const x of[-124,-120.6,-92,-88.6,-60]){B(roof,m.wall,x-1.4,x+1.4,f4,f4+2.6,8.6,10.2);B(roof,m.shade,x-1.2,x+1.2,f4+.3,f4+2.3,8.56,8.62);}
  // The big pipes turn down to the roof at both ends.
  for(const x of[X(1),-43.5])for(const[y,z,r]of lines){tube(frame,pipe,x,(y+f4)/2,z,r,y-f4+r,r,12);tube(frame,m.shade,x,f4+.2,z,r+.1,.12,r+.1,12);}
  beam(roof,m.steel,[-43.5,25.3,22.2],[-4.3,25.3,22.2],.05);
  for(let i=0;i<5;i++){const x=-40+i*7.8;B(roof,m.shade,x-.25,x+.25,f4+1,24.1,22.4,22.55);}

  // Red and white kerb blocks on the ramp, lane line, and the blue band inside its outer wall (2017).
  const C=[144.5,-57],turns=3,red=mat("#b9493f",.85,0),blue=mat("#3f7fb4",.7,0);
  for(let i=0;i<turns*80;i++){const t=(i+.5)/80,a=t*2*pi,y=t*f4/turns;
    box(ramp,i%2?red:stripe,C[0]+17.3*Math.cos(a),y+.1,C[1]+17.3*Math.sin(a),.28,.18,1.36,-a);box(ramp,i%2?red:stripe,C[0]+10.45*Math.cos(a),y+.1,C[1]+10.45*Math.sin(a),.28,.18,.82,-a);
    if(i%4===0)box(ramp,paint,C[0]+13.9*Math.cos(a),y+.05,C[1]+13.9*Math.sin(a),.1,.02,1,-a);
    if(t>2.4&&t<2.9)box(ramp,blue,C[0]+17.5*Math.cos(a),y+.62,C[1]+17.5*Math.sin(a),.06,.6,1.4,-a);}
  // Gateway Boulevard: double yellow lines, lane dashes and lamps with two pairs of globes (2024).
  for(const x of[167.7,167.95])B(ground,yellow,x-.05,x+.05,.02,.032,-78,-37);
  for(let z=-76;z<-38;z+=6)B(ground,paint,171.6,171.7,.02,.032,z,z+2);
  const globe=mat("#efe9d8",.4,0);
  for(const z of[-74,-52]){tube(ground,m.black,166.7,3.2,z,.1,6.4,.06,10);tube(ground,m.black,166.7,.4,z,.2,.8,.16,10);for(const[y,s]of[[6.3,.45],[5.3,-.45]])tube(ground,globe,166.7+s,y,z,.3,.24,.18,14),box(ground,m.black,166.7+s/2,y+.2,z,.6,.05,.05);}
  hk.shader(m.pink,"ocean-terminal-pink",`
    vec2 c=hkPos.xz/.3,f=abs(fract(c)-.5);outgoingLight*=(.9+.2*hkNoise(floor(c)+.5))*(1.-.35*max(smoothstep(.45,.5,f.x),smoothstep(.45,.5,f.y)));
  `);

 // Grooves across the lanes, and arrows on the straight and the top turn (2017).
  hk.shader(m.road,"ocean-terminal-ramp",`vec2 q=hkPos.xz-vec2(144.5,-57.);float s=q.y>0.?hkPos.z:atan(q.y,q.x)*13.9;
    float groove=smoothstep(.3,.5,abs(fract(s/.24)-.5));outgoingLight*=(1.-.2*groove)*(.9+.22*otWave(hkPos.xz*.8));`,{},wave);
  const arrow=(x,z,dx,dz,y)=>{const n=Math.hypot(dx,dz),u=dx/n,w=dz/n;beam(ramp,paint,[x-u*1.6,y,z-w*1.6],[x+u*.4,y,z+w*.4],.02,.16);K.face(ramp,paint,[x+u*1.7,y+.012,z+w*1.7],[x+u*.3-w*.5,y+.012,z+w*.3+u*.5],[x+u*.3-w*.5,y+.012,z+w*.3+u*.5],[x+u*.3+w*.5,y+.012,z+w*.3-u*.5]);};
  for(const z of[-30,-46]){arrow(156.4,z,0,-1,f4+.05);arrow(160.2,z,0,1,f4+.05);}
  for(let z=-52;z<-24;z+=4)B(ramp,paint,158.3,158.42,f4+.03,f4+.045,z,z+2);

  // ---- The square: grey granite in mixed slabs with a tan band every ten metres, railing along the water.
  hk.shader(m.plaza,"ocean-terminal-plaza",`
    vec2 q=hkPos.xz;float row=floor(q.x/.62);vec2 c=vec2(q.y/1.25+.5*mod(row,2.),q.x/.62);vec2 f=abs(fract(c)-.5);
    float n=hkNoise(floor(c)*3.7+.5),band=step(abs(mod(q.y-57.,9.8)-4.9),.3);
    vec3 tone=mix(vec3(.9+.2*n),vec3(1.55,1.22,.98),band);
    float grain=otWave(q*26.)*.5+hkNoise(floor(q*60.))*.25,stain=otWave(q*.45)*.6+otWave(q*1.7+3.)*.4;
    outgoingLight*=tone*(.86+.3*grain)*(.86+.26*stain)*(1.-.3*max(smoothstep(.485,.5,f.x),smoothstep(.47,.5,f.y)));
  `,{},wave);
  hk.shader(m.paver,"ocean-terminal-slate",`
    vec2 c=vec2(hkPos.x/1.2,hkPos.z/.8);
    vec2 w=hkPos.xz+hkNoise(floor(c)+3.)*30.;float streak=otWave(vec2(dot(w,vec2(.8,.6))*.6,dot(w,vec2(-.6,.8))*9.));outgoingLight+=vec3(.035)*smoothstep(.86,.95,streak)*step(.5,hkNoise(floor(c)+5.));c.x+=.5*mod(floor(c.y),2.);vec2 f=abs(fract(c)-.5);
    outgoingLight*=(.92+.14*hkNoise(floor(c)*2.3+.5))*(.88+.2*otWave(hkPos.xz*.5+hkPos.y)+.08*otWave(hkPos.xz*21.))*(1.-.28*max(smoothstep(.485,.5,f.x),smoothstep(.48,.5,f.y)));
  `,{},wave);
  for(let z=43;z<116;z+=1.55){box(ground,m.post,163.75,.6,z,.07,1.2,.07);}
  for(let z=54;z<117;z+=2.45)if(Math.abs((z-57)%9.8)>.3)for(const e of[-3,2.3])beam(ground,m.post,[167.2+Math.sign(e)*.9,4.5,z],[167.2+e,4.35+Math.abs(e)*.16,z],.06,.14);
  for(const y of[1.2,.12])beam(ground,m.post,[163.75,y,43],[163.75,y,115.6],.07);
  K.face(ground,m.clear,[163.75,.2,43],[163.75,.2,115.6],[163.75,1.1,115.6],[163.75,1.1,43]);
  B(ground,m.concrete,163.2,163.5,0,.12,41.4,117);

  // ---- Harbour, only in the viewer: the map has its own.
  if(detail===undefined){
    // The shopping podium across Gateway Boulevard, as plain volumes: a walk behind a white parapet.
    const podium=mat("#d4d2ca",.85,0);B(sea,podium,174.6,183,0,5.2,-78,-22.6);B(sea,m.paver,175,183,5.2,5.24,-78,-22.6);B(sea,podium,174.6,175,5.2,6,-78,-22.6);K.face(sea,m.clear,[174.8,6,-78],[174.8,6,-22.6],[174.8,6.7,-22.6],[174.8,6.7,-78]);
    for(let z=-76;z<-24;z+=5.2)B(sea,m.night,174.52,174.62,.6,3.6,z,z+4.4);
    // Star House closes the square on the east. Only its lower front stands here, to show where the square
    // ends; on the map the neighbouring block is already there. Hoardings are left blank.
    const pale=mat("#b9b5a9",.85,0),hoard=mat("#aaa7a1",.8,0);
    B(sea,pale,179.2,183,6.2,18,57.6,104);B(sea,m.black,179,183,3.5,6.2,57.6,104);B(sea,hoard,178.7,179,.1,3.3,57.8,103.8);B(sea,pale,179,183,0,3.5,57.6,104);
    for(let f=0;f<3;f++)for(let i=0;i<10;i++){const z=58.6+i*4.55,y=7.3+f*3.7;B(sea,m.night,179.1,179.25,y,y+2.4,z,z+3.9);B(sea,m.mullion,179.05,179.12,y,y+2.4,z+1.92,z+1.98);}
    for(let z=59;z<104;z+=4.2)B(sea,m.shade,178.55,178.75,0,3.5,z-.12,z+.12);
    hk.shader(m.water,"ocean-terminal-water",`
      vec2 q=hkPos.xz;q.x+=.6*q.y;float t=otWave(q*vec2(.07,.13))*.5+otWave(q*vec2(.3,.55)+7.)*.32+otWave(q*vec2(1.1,1.9))*.18;
      outgoingLight*=.84+.32*t;outgoingLight+=vec3(.02,.03,.03)*smoothstep(.6,.85,t);
      float r=length((hkPos.xz-vec2(-20.,5.))/vec2(330.,240.));diffuseColor.a=(1.-smoothstep(.72,1.,r))*(1.-smoothstep(164.,178.,hkPos.x));
    `,{},wave);
    m.water.transparent=true;
    const g=new T.Mesh(new T.PlaneGeometry(700,520).rotateX(-pi/2),m.water);g.position.set(-20,S.sea,5);sea.add(g);
  }
};
