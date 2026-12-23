// Lui Seng Chun, close range: the roof herb garden, after the views of September 2021.
window.luiSengChunRoof=L=>{
  const {kit,m,Y,xz,turn,wall,flat,ROOF}=L,{T,box,tube,beam,slab,roof,hk}=kit,P=q=>q.map(p=>xz(...p));
  const y=Y.r-.16,room=([u0,u1,v0,v1])=>[wall([u0,v0],[u1,v0]),wall([u1,v0],[u1,v1]),wall([u1,v1],[u0,v1]),wall([u0,v1],[u0,v0])];
  const rect=([u0,u1,v0,v1],o=0)=>[[u0-o,v0+o],[u1+o,v0+o],[u1+o,v1-o],[u0-o,v1-o]];
  // Stairhouse: painted walls, thin eave, brown louvre and door, the garden's plate.
  slab(roof,m.cream,P(rect(ROOF.stair)),y,2.36);slab(roof,m.trim,P(rect(ROOF.stair,.22)),y+2.36,.16);
  const s=room(ROOF.stair);
  s[1].box(roof,m.timber,.75,1.65,y,y+2.05,0,.04);for(let i=0;i<9;i++)s[3].box(roof,m.timber,.7,1.7,y+.9+i*.12,y+.97+i*.12,0,.05);s[3].box(roof,m.timber,.64,1.76,y+.84,y+2.02,0,.03);
  s[0].quad(roof,L.sheet(1024,340,(c,W,H)=>{c.fillStyle="#6b6a66";c.fillRect(0,0,W,H);c.strokeStyle="#c9c6bd";c.lineWidth=8;c.strokeRect(12,12,W-24,H-24);c.fillStyle="#e6e3da";c.textAlign="center";c.font='700 100px "PingFang TC","Noto Sans CJK TC",sans-serif';c.fillText("園 圃",W*.74,150);c.font='600 58px "Helvetica Neue",Arial,sans-serif';c.fillText("HERBS GARDEN",W*.66,260);},{metal:.2}),.35,1.45,y+1.22,y+1.58,.03);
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
  slab(roof,m.fin,P([[E[0]+.4,E[2]-.4],[E[1]-1.3,E[2]-.4],[E[1]-1.3,E[3]+1.4],[E[0]+.4,E[3]+1.4]]),y,b-y+.02);
  for(const[u,v]of[[E[0]+.1,E[3]+.1],[E[1]-.1,E[3]+.1],[E[1]-.1,E[2]-.1]]){const[x,z]=xz(u,v);box(roof,m.steel,x,(y+b)/2,z,.12,b-y,.12,turn(1,0));}
  // Chimney with three flues over the kitchen wing.
  {const c=[.45,1.65,-8.5,-9.05];slab(roof,m.cream,P(rect(c)),y,1.55);slab(roof,m.trim,P(rect(c,.09)),y+1.55,.10);
    for(const u of[.45,.80,1.15,1.50])slab(roof,m.cream,P(rect([u,u+.15,-8.5,-9.05])),y+1.64,.36);slab(roof,m.dark,P(rect([.6,1.5,-8.7,-8.85])),y+1.6,.38);slab(roof,m.trim,P(rect(c,.12)),y+2.0,.13);slab(roof,m.cream,P(rect(c,.02)),y+2.13,.14);}
  // Steel rail along the walk.
  const rail=(a,z)=>{const w=wall(a,z),n=Math.ceil(w.w/1.5);for(const h of[1.02,.55])w.box(roof,m.grey,0,w.w,y+h,y+h+.05,-.025,.025);for(let i=0;i<=n;i++)w.box(roof,m.grey,w.w*i/n-.025,w.w*i/n+.025,y,y+1.05,-.02,.02);};
  rail([5.4,-3.75],[12.4,-3.75]);
  // Pots: clay and glazed, with herbs, small shrubs and a citrus tree.
  const clay=new T.MeshStandardMaterial({color:0xa85536,roughness:.9}),jar=new T.MeshStandardMaterial({color:0x3f2f28,roughness:.45}),soil=new T.MeshStandardMaterial({color:0x35291f,roughness:1});
  L.shade(clay,"clay","outgoingLight*=.78+.35*hsValue(hkPos.xz*13.+hkPos.y*9.);");L.shade(jar,"jar","outgoingLight*=.7+.6*hsValue(hkPos.xy*9.+hkPos.z*5.);");
  const plants=window.HK_PROPS.garden({group:roof,seed:"lui-seng-chun-roof"}),r=hk.rng(1931);
  const spots=[];for(let i=0;i<9;i++)spots.push([6.2+i*.66,-4.15-r()*.12]);for(let i=0;i<5;i++)spots.push([8.3+i*.72,-4.72]);
  spots.push([13.1,-3.4],[13.5,-2.2],[14.9,-1.9],[15.9,-2.9],[16.2,-5.6],[15.2,-6.9],[13.9,-7.6],[12.5,-8.6],[12.0,-7.6],[12.0,-6.6],[6.6,-6.6],[6.0,-5.4]);
  spots.forEach(([u,v],i)=>{
    const[x,z]=xz(u,v),k=.15+r()*.08,h=.26+r()*.16,mt=i%4===3?jar:clay;tube(roof,mt,x,y+h/2,z,k*.72,h,k,18);tube(roof,mt,x,y+h-.02,z,k*1.08,.05,k*1.08,18);tube(roof,soil,x,y+h-.005,z,k*.9,.03,k*.9,12);
    if(i%5===4)plants.broadleaf(x,y+h-.02,z,1.5+r()*.5,{kind:"olive",spread:.95,base:.3,seed:i});
    else if(i%3===0)plants.fern(x,y+h-.03,z,.45,{fronds:9,seed:i});
    else plants.clump(x,y+h-.03,z,["box","lance","big","grass"][i%4],.45+r()*.3,{count:4,seed:i});
  });
  plants.plant("roof");
  return{};
};
