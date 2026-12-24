// Lui Seng Chun, close range: the roof herb garden, after the views of September 2021.
window.luiSengChunRoof=L=>{
  const {kit,m,Y,xz,turn,wall,flat,ROOF}=L,{T,box,tube,beam,slab,roof,hk,emit}=kit,P=q=>q.map(p=>xz(...p));
  const y=Y.r-.16,room=([u0,u1,v0,v1])=>[wall([u0,v0],[u1,v0]),wall([u1,v0],[u1,v1]),wall([u1,v1],[u0,v1]),wall([u0,v1],[u0,v0])];
  const rect=([u0,u1,v0,v1],o=0)=>[[u0-o,v0+o],[u1+o,v0+o],[u1+o,v1-o],[u0-o,v1-o]];
  // Stairhouse: painted walls, thin eave, brown louvre and door, the garden's plate.
  slab(roof,m.cream,P(rect(ROOF.stair)),y,2.36);slab(roof,m.trim,P(rect(ROOF.stair,.22)),y+2.36,.16);
  const s=room(ROOF.stair);
  s[1].box(roof,m.timber,.75,1.65,y,y+2.05,0,.04);for(let i=0;i<9;i++)s[3].box(roof,m.timber,.7,1.7,y+.9+i*.12,y+.97+i*.12,0,.05);s[3].box(roof,m.timber,.64,1.76,y+.84,y+2.02,0,.03);
  // The board as the photograph shows it: 園圃 whole, of the character before them only the right edge.
  s[0].quad(roof,L.sheet(1050,680,(c,W,H)=>{c.fillStyle="#5f605d";c.fillRect(0,0,W,H);c.strokeStyle="#c9c6bd";c.lineWidth=9;c.beginPath();c.moveTo(0,38);c.lineTo(W-42,38);c.lineTo(W-42,H-46);c.lineTo(0,H-46);c.stroke();
    c.fillStyle="#dedbd2";c.textAlign="center";c.textBaseline="middle";c.font='700 296px "PingFang TC","Noto Sans CJK TC",sans-serif';[["圃",778],["園",346],["藥",-84]].forEach(([k,x])=>c.fillText(k,x,262));c.font='500 132px "Helvetica Neue",Arial,sans-serif';c.textAlign="right";c.fillText("HERBS GARDEN",W-100,532,W-90);},{metal:.2}),.86,1.42,y+1.22,y+1.58,.03);
  s[0].box(roof,m.iron,2.2,2.42,y+1.75,y+1.92,0,.18);
  // Louvred plant yard and the raised slatted enclosure over the rear gallery.
  function louvres(r,y0,h,n){
    for(const w of room(r)){
      for(const q of[0,w.w/2-.03,w.w-.06])w.box(roof,m.steel,q,q+.06,y0,y0+h,-.06,.02);
      for(let i=0;i<n;i++){const a=y0+.06+(h-.1)*i/n;w.box(roof,m.steel,.03,w.w-.03,a,a+(h/n)*.62,-.05,-.012);}
      w.box(roof,m.steel,0,w.w,y0+h-.05,y0+h,-.08,.04);
    }
  }
  louvres(ROOF.louvre,y,1.72,12);for(let i=0;i<3;i++){const a=ROOF.louvre[0]+.35+i*1.6,q=[a,a+1.25,-1.35,-2.95],[x,z]=xz(a+.62,-2.15);slab(roof,m.fin,P(rect(q)),y+.12,1.1);slab(roof,m.steel,P(rect(q,.03)),y+1.2,.04);tube(roof,m.iron,x,y+1.27,z,.46,.07,.46,28);tube(roof,m.grey,x,y+1.315,z,.12,.03,.12,16);for(let k=0;k<4;k++){const t=k*Math.PI/4;beam(roof,m.grey,[x-Math.cos(t)*.46,y+1.32,z-Math.sin(t)*.46],[x+Math.cos(t)*.46,y+1.32,z+Math.sin(t)*.46],.014);}}
  const E=ROOF.plant,b=Y.r+1.28;slab(roof,m.steel,P(rect(E)),b,.16);louvres(E,b+.12,.92,14);
  for(const w of room(E)){w.box(roof,m.steel,0,w.w,b+1.98,b+2.04,-.05,.0);for(let i=0;i<=5;i++)w.box(roof,m.steel,w.w*i/5-.02,w.w*i/5+.02,b+1,b+2.0,-.05,.0);for(let i=0;i<6;i++)w.box(roof,m.steel,0,w.w,b+1.14+i*.14,b+1.16+i*.14,-.03,-.015);}
  // On the Lai Chi Kok Road side the first field is louvred down to the roof; the floor of the cage shows as a dark line.
  {const w=room(E)[0];w.box(roof,m.steel,0,w.w,b+1.42,b+1.52,-.06,.02);for(const q of[0,1.02])w.box(roof,m.steel,q,q+.07,y,b+2.04,-.05,.03);for(let i=0;i<26;i++){const a=y+.1+i*.128;w.box(roof,m.steel,.06,1.03,a,a+.075,-.04,.0);}}
  slab(roof,m.fin,P([[E[0]+.4,E[2]-.4],[E[1]-1.3,E[2]-.4],[E[1]-1.3,E[3]+1.4],[E[0]+.4,E[3]+1.4]]),y,b-y+.02);
  for(const[u,v]of[[E[0]+.1,E[3]+.1],[E[1]-.1,E[3]+.1],[E[1]-.1,E[2]-.1]]){const[x,z]=xz(u,v);box(roof,m.steel,x,(y+b)/2,z,.12,b-y,.12,turn(1,0));}
  // Chimney with three flues over the kitchen wing.
  {const c=[.45,1.65,-8.5,-9.05];slab(roof,m.cream,P(rect(c)),y,1.55);slab(roof,m.trim,P(rect(c,.09)),y+1.55,.10);
    for(const u of[.45,.80,1.15,1.50])slab(roof,m.cream,P(rect([u,u+.15,-8.5,-9.05])),y+1.64,.36);slab(roof,m.dark,P(rect([.6,1.5,-8.7,-8.85])),y+1.6,.38);slab(roof,m.trim,P(rect(c,.12)),y+2.0,.13);slab(roof,m.cream,P(rect(c,.02)),y+2.13,.14);}
  // Steel rail along the walk.
  const rail=(a,z)=>{const w=wall(a,z),n=Math.ceil(w.w/1.5);for(const h of[1.02,.55])w.box(roof,m.grey,0,w.w,y+h,y+h+.05,-.025,.025);for(let i=0;i<=n;i++)w.box(roof,m.grey,w.w*i/n-.025,w.w*i/n+.025,y,y+1.05,-.02,.02);};
  rail([5.4,-3.52],[12.4,-3.52]);
  // Pots close together along both sides of the walk and round its end: clay and glazed, each with another plant.
  const pots=[["clay",0xa85536],["clay-red",0xb8452c],["clay-pale",0xb98a6a],["jar",0x3f2f28],["jar-black",0x232323]].map(([key,hex],i)=>{const x=new T.MeshStandardMaterial({color:hex,roughness:i>2?.45:.9});L.shade(x,"pot-"+key,"outgoingLight*=.72+.42*hsValue(hkPos.xz*13.+hkPos.y*9.);outgoingLight=mix(outgoingLight,vec3(.10,.10,.09),.35*smoothstep(.55,.8,hsValue(hkPos.xy*7.+hkPos.z*11.)));");return x;}),
    soil=new T.MeshStandardMaterial({color:0x35291f,roughness:1}),blossom=new T.MeshStandardMaterial({color:0xd43a86,roughness:.7,side:T.DoubleSide}),yellow=new T.MeshStandardMaterial({color:0xd8b63a,roughness:.7,side:T.DoubleSide});
  L.shade(blossom,"blossom","outgoingLight*=.75+.6*hsValue(hkPos.xz*40.+hkPos.y*31.);");
  const plants=window.HK_PROPS.garden({group:roof,seed:"lui-seng-chun-roof"}),r=hk.rng(1931),V=(a,b,c)=>new T.Vector3(a,b,c);
  const petal=new T.CircleGeometry(.019,5),spots=[];
  // Along the stairhouse wall, along the rail and beyond it, round the far end behind the pediment, by the plant yard.
  for(let i=0;i<13;i++)spots.push([6.9+i*.40+r()*.12,-5.44-r()*.10]);for(let i=0;i<15;i++)spots.push([6.4+i*.43+r()*.14,-3.72+r()*.08]);for(let i=0;i<9;i++)spots.push([6.6+i*.66+r()*.2,-3.36+r()*.04]);
  for(let i=0;i<8;i++)spots.push([13.0+i*.26,-1.6-i*.12+r()*.2]);for(let i=0;i<11;i++){const a=-1.35+i*.27;spots.push([13.2+2.55*Math.cos(a),-4.4+3.1*Math.sin(a)]);}
  for(let i=0;i<7;i++)spots.push([14.4-i*.42,-8.05-i*.10]);spots.push([11.75,-6.0],[11.8,-6.6],[11.75,-7.2],[11.8,-7.8],[6.7,-6.6],[6.6,-7.4],[7.0,-8.2]);
  spots.forEach(([u,v],i)=>{
    const[x,z]=xz(u,v),k=.13+r()*.09,h=.20+r()*.20,mt=pots[[0,3,1,0,4,2,0,3][i%8]],top=y+h;tube(roof,mt,x,y+h/2,z,k*(.70+.25*(i%3===1)),h,k,18);tube(roof,mt,x,top-.02,z,k*1.08,.05,k*1.08,18);tube(roof,soil,x,top-.005,z,k*.9,.03,k*.9,12);
    if(i===5||i===17||i===30){ // Bougainvillea: a loose bush covered in pink.
      plants.clump(x,top-.02,z,"box",.7,{count:6,seed:i});for(let j=0;j<240;j++){const a=r()*7,q=.42*Math.sqrt(r()),e=.25+r()*.62;emit(roof,blossom,petal,x+Math.cos(a)*q,top+e,z+Math.sin(a)*q,1,1,1,new T.Quaternion().setFromEuler(new T.Euler(r()*6,r()*6,0)));}return;}
    const kind=(i*7+(i>28?1:0))%10;
    if(kind<1&&u<13)plants.broadleaf(x,top-.02,z,.75+r()*.45,{kind:"olive",spread:.42+r()*.15,base:.4,seed:i});
    else if(kind<3)plants.fern(x,top-.03,z,.35+r()*.2,{fronds:9,seed:i});
    else if(kind<6)plants.clump(x,top-.03,z,"lance",.6+r()*.35,{count:6,seed:i});
    else if(kind<8)plants.clump(x,top-.03,z,"box",.35+r()*.35,{count:7,seed:i});
    else plants.clump(x,top-.03,z,kind===8?"big":"grass",.40+r()*.3,{count:5,seed:i});
    if(i%9===4)for(let j=0;j<40;j++){const a=r()*7,q=.2*r();emit(roof,yellow,petal,x+Math.cos(a)*q,top+.2+r()*.3,z+Math.sin(a)*q,.7,.7,.7,new T.Quaternion().setFromEuler(new T.Euler(r()*6,r()*6,0)));}
  });
  // Climber up the far half of the stairhouse wall and over its eave.
  {const w=s[0];for(const q of[1.62,1.95,2.32,2.6])plants.limb([V(...w.pt(q,y,.06)),V(...w.pt(q+.10,y+1.0,.05)),V(...w.pt(q-.06,y+1.8,.07)),V(...w.pt(q+.12,y+2.42,.16))],.014,.006,5,[.42,.36,.28]);
    const a=w.pt(0,0,0),b=w.pt(0,0,1),n=V(b[0]-a[0],0,b[2]-a[2]);
    for(let i=0;i<620;i++){const h=2.55*Math.pow(r(),.62),q=1.45+1.4*r()+.35*(h/2.5),edge=hk.rng(Math.floor(q*7)+3)();if(h<.5+.9*edge&&r()<.75)continue;plants.clip(V(...w.pt(Math.min(q,w.w+.05),y+h,.05+.16*r()+(h>2.25?.18:0))),n.clone().add(V(r()-.5,r()*.7-.2,r()-.5)).normalize(),.17+.13*r(),.5+.5*r(),r,0);}}
  plants.plant("roof");
  return{};
};
