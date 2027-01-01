// Kimpton Tsim Sha Tsui, near: the covered drive with its lamps, doors and lobby, flags and plates, the pool deck on the
// roof, louvres and lamps of the open floors. Things stand where the photographs of June 2026 and of the opening show them.
window.KimptonClose=k=>{
  const {T,hk,bayDay,root,rooms,std,lit,face,block,strip,band,wall,flat,beam,drum,ring,M,P,low,body,podium,roof,ground,SOFFIT,HALL,DRIVE,BAYS,CLUBS,COLS,CYL,POOL2,YP,G,GT,DECK,PARAPET,PAV}=k;
  const lamp=lit("#ffb45e",1),glow=lit("#ffcf94",.55),hide=std("#6e5646",.7),iron=std("#1b1c1e",.45,.4),brass=std("#b08a4a",.35,.7),red=low.tile(std("#6b1a16",.35),{color:"#6b1a16",grout:"#2c0d0b",size:[230,80],joint:6,bond:.5,vary:.12,gloss:.4,uv:true});
  const pane=std("#1a2326",.06,.1,{transparent:true,opacity:.6,depthWrite:false,side:T.DoubleSide}),floor=low.tile(std("#4a4846",.5),{color:"#4a4846",grout:"#3b3a38",size:[900,900],joint:4,bond:0,vary:.06,gloss:.25,uv:true}),setts=low.tile(std("#545351",.92),{color:"#545351",grout:"#383736",size:[400,200],joint:8,bond:.5,vary:.1,gloss:.04,uv:true});
  const disc=(g,m,x,y,z,r,up=true,n=12)=>{const q=Array.from({length:n},(_,i)=>[x+r*Math.cos(i/n*6.2832),y,z+r*Math.sin(i/n*6.2832)]);face(g,m,up?q.reverse():q);};
  const upright=(g,m,x,y,z,r,n=16)=>face(g,m,Array.from({length:n},(_,i)=>[x+r*Math.cos(i/n*6.2832),y+r*Math.sin(i/n*6.2832),z]));

  // ---- ceiling of the drive: small warm lamps in rows that run back from the road (street photograph, June 2026)
  const inside=(x,z)=>{let c=false;for(let i=0,j=DRIVE.length-1;i<DRIVE.length;j=i++){const [a,b]=DRIVE[i],[d,e]=DRIVE[j];if((b>z)!==(e>z)&&x<(d-a)*(z-b)/(e-b)+a)c=!c;}return c;},clear=(x,z)=>[[-.3,-.3],[.3,-.3],[-.3,.3],[.3,.3]].every(([a,b])=>inside(x+a,z+b));
  for(let x=-22.8;x<15.4;x+=1.9)for(let z=3.8;z<24;z+=.75)if(clear(x,z)&&!(x>HALL[0][0]-.2&&x<HALL[2][0]+.2&&z>9.8&&z<16.6))disc(podium,lamp,x,SOFFIT-.085,z,.04,false,6);
  flat(ground,setts,[[-23.6,9.9],[-23.6,24.3],[-10.5,24.9],[7,25.6],[15.8,25.9],[15.8,3.2],[-3.9,3.2],[-3.9,9.9]],.08);

  // ---- the lobby: a glazed room between the two lanes, doors to the south, walls of rough granite with round lamps, a pier of dark red tiles
  const [[x0,z0],[,z1],[x1]]=HALL;
  flat(podium,floor,HALL,.08);flat(podium,M.cream,HALL,SOFFIT-.35,false);strip(podium,iron,HALL,SOFFIT-.4,SOFFIT-.07,{closed:true});
  const walls=[[[x0,z0],[x0,z1]],[[x0,z1],[x1,z1]],[[x1,z1],[x1,z0]],[[x1,z0],[x0,z0]]];
  for(const [i,[p,q]] of walls.entries()){const w=wall(p,q),n=Math.round(w.L/1.45);w.pane(podium,pane,0,w.L,.1,SOFFIT-.4);
    for(let j=0;j<=n;j++){const t=j/n*w.L;w.bar(podium,iron,Math.max(0,t-.035),Math.min(w.L,t+.035),0,SOFFIT-.4,-.06,.06);}
    w.bar(podium,iron,0,w.L,0,.14,-.05,.05);w.bar(podium,iron,0,w.L,2.55,2.63,-.05,.05);
    if(i===1)for(const t of [6.4,7.85])for(const s of [-.09,.09])w.bar(podium,brass,t+s-.012,t+s+.012,.9,1.5,.06,.11);}
  {const [cx,cz,r]=[-7.2,16.3,1.35];strip(podium,pane,ring(cx,cz,r,28),.1,2.6,{closed:true});drum(podium,iron,cx,cz,r+.06,2.6,2.85,28);for(let i=0;i<4;i++){const a=i*1.5708+.5;beam(podium,iron,[cx,.1,cz],[cx,2.6,cz],.06);wall([cx,cz],[cx+r*Math.cos(a),cz+r*Math.sin(a)]).pane(podium,pane,0,r,.1,2.6);beam(podium,iron,[cx+r*Math.cos(a),.1,cz+r*Math.sin(a)],[cx+r*Math.cos(a),2.6,cz+r*Math.sin(a)],.05);}}
  block(podium,M.inner,-11.4,-10.1,.08,SOFFIT-.35,10.6,14.6);for(const y of [1.55,2.25,2.95])upright(podium,glow,-10.75,y,14.63,.17);beam(podium,iron,[-10.75,1.2,14.65],[-10.75,3.3,14.65],.02);
  block(podium,red,-3.6,-2.9,.08,SOFFIT-.35,11.2,15.2);block(podium,M.wood,2.6,6.4,.08,1.16,11.6,12.4);block(podium,M.cream,2.5,6.5,1.16,1.22,11.5,12.5);block(podium,red,2.2,7,.08,SOFFIT-.35,10.35,10.55);
  for(const [x,z] of [[-9.6,12.6],[-6,12.2],[.2,13.4],[4.4,13.6]]){drum(podium,glow,x,z,.32,3.5,3.85,16);beam(podium,brass,[x,3.85,z],[x,SOFFIT-.35,z],.02);}
  for(const [x,z] of [[-8.9,12],[-7.4,11.6],[-.4,12]]){block(podium,hide,x-.45,x+.45,.08,.5,z-.4,z+.4);block(podium,hide,x-.45,x+.45,.5,.95,z-.4,z-.25);}

  // ---- seen through the drive (street photograph, June 2026): the foot of the core in light granite, an opening, and a wall facing south with a
  // planted panel. Solved with the camera of that photograph and the height of the courses, about a metre; the rise of the yard, some
  // 1.4 m, is left out because the map is flat. The top of the stone and the dark window are cut off by the ceiling in the picture.
  {const F=[[-8.12,-16]];for(let i=0;i<=10;i++){const a=i/10*1.5708;F.push([-5.2-2.92*Math.cos(a),-7.8+2.92*Math.sin(a)]);}F.push([-4,-4.88]);let u=1.65;
    for(let i=0;i<F.length-1;i++){const w=wall(F[i],F[i+1]);w.pane(podium,M.stone,0,w.L,0,8.2,0,[u,u+w.L,-.66,7.54]);u+=w.L;}
    const D=[[-8.12,-11],...F.slice(1,9)];for(let i=0;i<D.length-1;i++){const w=wall(D[i],D[i+1]);w.pane(podium,M.side,0,w.L,5.55,7,.03);w.bar(podium,M.pale,0,w.L,5.47,5.55,0,.08);}
    wall([-8.12,-20],[-8.12,-16]).pane(podium,M.stone,0,4,4.05,6.9,0,[1.65,5.65,3.39,6.24]);face(podium,M.black,[[-8.12,4.05,-20],[-4,4.05,-20],[-4,4.05,-16],[-8.12,4.05,-16]]);flat(podium,M.cap,[[-8.12,-20.5],[-4,-20.5],[-4,-16],[-8.12,-16]],6.9);
    block(podium,M.stone,-12.2,-4,0,6.6,-20.5,-20);block(podium,M.cap,-12.25,-8.05,6.6,6.92,-20.55,-19.9,"");
    for(const [a,b] of [[5.15,5.8],[2.05,2.5]])block(podium,M.louvre,-8.95,-8.3,a,b,-20,-19.97,"b");}
  const g=P.grove({group:ground,seed:"kimpton-near"},k.detail);
  let n=0;const rnd=()=>{n=(n*16807+12345)%2147483647;return n/2147483647;};n=77;
  for(const [a,b,c,d,z,m] of [[-12.15,-9.05,2.5,6.45,-19.86,1500]]){block(podium,M.ivy,a,b,c,d,z-.12,z);for(let i=0;i<m;i++){const s=.3+rnd()*.42;g.clip(new T.Vector3(a+rnd()*(b-a),c+rnd()*(d-c),z+.02+rnd()*.12),new T.Vector3((rnd()-.5)*.8,(rnd()-.3)*.7,1).normalize(),.4,[s,s*1.02,s*.85],rnd);}}
  for(const [x,z] of [[-19.8,17.2],[-18.3,17.6]]){drum(podium,iron,x,z,.32,.05,.75,18,.42);g.shrubs([[x-.12,.75,z],[x+.12,.75,z]],{height:.95,width:.8,kind:"green",seed:Math.round(x+40)});}
  // on the garden side: clipped shrubs and seats of the terrace
  for(const [x,z] of [[23.6,18],[23.2,13.4],[23.9,10.4]]){drum(podium,M.white,x,z,.4,GT+.68,GT+.73,18);beam(podium,iron,[x,GT,z],[x,GT+.7,z],.06);for(const s of [-1,1])block(podium,M.wood,x+s*.8-.22,x+s*.8+.22,GT,GT+.45,z-.22,z+.22);}
  g.plant("near");

  // the plate of The Mariners: a round badge over two lines, the lower one not readable
  {const ring=(r0,r1)=>{for(let i=0;i<24;i++){const a=i/24*6.2832,b=(i+1)/24*6.2832,p=(t,r)=>[-2.78+r*Math.cos(t),4.44+r*Math.sin(t),24.722];face(podium,M.white,[p(a,r0),p(a,r1),p(b,r1),p(b,r0)]);}};ring(.1,.125);ring(0,.045);block(podium,M.white,-2.98,-2.58,3.97,3.985,24.715,24.722);}
  // ---- pillar signs, the two round traffic plates, flags
  for(const [y,c] of [[2.55,"#a8231f"],[2.05,"#1f4f9a"]]){upright(podium,std(c,.6),-9.2,y,23.93,.21,20);upright(podium,std(y>2.3?"#efece6":"#2a5fae",.6),-9.2,y,23.935,.15,20);}
  const flags=hk.canvas(512,128,(c,w,h)=>{
    c.fillStyle="#17181a";c.fillRect(0,0,128,h);c.fillStyle="#8d8c88";for(const [x,y,u,v] of [[30,46,66,5],[38,58,50,4],[46,68,34,4]])c.fillRect(x,y,u,v);c.fillStyle="#c8102e";c.fillRect(128,0,128,h);c.fillStyle="#d8201c";c.fillRect(256,0,128,h);c.fillStyle="#1c2f5e";c.fillRect(384,0,128,h);
    c.fillStyle="#fff";for(let i=0;i<5;i++){c.save();c.translate(192,64);c.rotate(i*1.2566);c.beginPath();c.ellipse(2,-19,8,15,.35,0,6.3);c.fill();c.restore();}
    const star=(x,y,r,t)=>{c.beginPath();for(let i=0;i<10;i++){const a=t+i*.62832,q=i%2?r*.4:r;c.lineTo(x+q*Math.sin(a),y-q*Math.cos(a));}c.fill();};c.fillStyle="#ffde00";star(277,32,15,0);for(const [x,y,t] of [[299,12,.4],[308,24,.1],[308,40,.5],[299,51,.2]])star(x,y,5,t);});
  const cloth=std("#ffffff",.85,0,{map:flags,side:T.DoubleSide});
  [[-.7,7.4],[.9,7.4],[2.5,7.84],[4.25,7.5]].forEach(([x,h],i)=>{
    drum(podium,iron,x,25.1,.055,0,h,10,.035);drum(podium,iron,x,25.1,.16,0,.12,14);for(const [y,r] of [[h,.05],[h+.05,.1],[h+.13,.08]])drum(podium,iron,x,25.1,r,y,y+.07,10,r*.8);
    // hanging in folds, as in the photograph
    const N=9,at=(s,v)=>[x+.05+s*.62+.05*Math.sin(v*4),h-.35-v*1.1-s*.95*(1-v*.25),25.1+.1*Math.sin(s*9+i)*(.4+v)];
    for(let a=0;a<N;a++)for(let b=0;b<4;b++){const S=[a/N,(a+1)/N],V=[b/4,(b+1)/4],uv=(s,v)=>[(i+s*.98+.01)/4,1-v];face(podium,cloth,[at(S[0],V[1]),at(S[1],V[1]),at(S[1],V[0]),at(S[0],V[0])],[uv(S[0],V[1]),uv(S[1],V[1]),uv(S[1],V[0]),uv(S[0],V[0])]);}
  });

  // ---- open floors: lamps in the ceiling, slatted screens at the back
  for(const [a,b,z] of BAYS.slice(1))for(let x=a+.8;x<Math.min(b,11.8);x+=1.9)for(const d of [1.1,2.6])disc(body,lamp,x,41.28,z-d,.07,false,8);
  for(let y=63.05;y<64.4;y+=.17)block(body,M.pale,-13.3,11.8,y,y+.05,17.3,17.36,"b");for(let y=135;y<135.9;y+=.17)block(body,M.line,-13.3,11.8,y,y+.05,17.3,17.36,"b");

  // ---- roof: the pool with its checked steps, loungers and blue scalloped parasols along it, bar terrace, doors, shower, towels
  const Y=DECK,W=std("#efe8da",.85),R=std("#a5402c",.8),brown=std("#7a3f35",.7),blue=std("#2b6da3",.8,0,{side:T.DoubleSide}),pale=std("#dfe9ee",.8,0,{side:T.DoubleSide}),straw=std("#dcc79a",.9,0,{side:T.DoubleSide});
  for(let i=0;i<3;i++)block(roof,M.check,-3,-2.55+i*.42,Y+.2,Y+.62-i*.13,14.05,16.7,"u");
  const parasol=(x,z,r,A,B,h=2.55)=>{const n=16;beam(roof,B===straw?straw:brown,[x,Y,z],[x,Y+h+.1,z],.07);for(let i=0;i<n;i++){const a=i/n*6.2832,b=(i+1)/n*6.2832,p=(t,s,y)=>[x+s*Math.cos(t),y,z+s*Math.sin(t)],m=i%2?A:B;face(roof,m,[p(b,r,Y+h-.28),p(a,r,Y+h-.28),[x,Y+h+.12,z]]);const c=(a+b)/2;face(roof,A,[p(b,r,Y+h-.28),p(b,r,Y+h-.46),p(c,r,Y+h-.56),p(a,r,Y+h-.46),p(a,r,Y+h-.28)]);}};
  for(let i=0;i<8;i++){const x=.2+i*1.72,z=12.75-(x>7?0:Math.max(0,(3.2-Math.abs(x-4.2))*.0));if(Math.hypot(x-4.2,12.4-8.2)<3.4)continue;
    block(roof,R,x-.36,x+.36,Y+.2,Y+.28,12.1,13.8);block(roof,W,x-.33,x+.33,Y+.28,Y+.38,12.6,13.78);beam(roof,W,[x,Y+.36,12.62],[x,Y+.95,12.02],.66,.1);block(roof,R,x-.2,x+.2,Y+.39,Y+.5,12.75,12.95);for(const [a,b] of [[-.3,12.3],[.3,12.3],[-.3,13.7],[.3,13.7]])block(roof,R,x+a-.03,x+a+.03,Y,Y+.2,b-.03,b+.03,"tu");}
  for(const x of [1.05,4.5,7.95,11.4])parasol(x,12.6,1.35,blue,blue);parasol(-3.9,17.1,1.25,straw,straw,2.7);
  beam(roof,brass,[-2.2,Y+.5,14.4],[-2.6,Y+1.35,14.4],.045);beam(roof,brass,[-2.6,Y+1.35,14.4],[-3.5,Y+1.2,14.4],.045);beam(roof,brass,[-3.5,Y+1.2,14.4],[-3.6,Y,14.4],.045);
  // bar terrace on the dark floor: tables and chairs
  {for(const [x,z] of [[-5.4,11],[-3.4,11.9],[-3.2,10.2],[-1.1,11.3]]){drum(roof,W,x,z,.38,Y+.7,Y+.74,14);beam(roof,iron,[x,Y,z],[x,Y+.7,z],.06);for(const s of [-1,1]){block(roof,iron,x+s*.75-.22,x+s*.75+.22,Y+.4,Y+.46,z-.22,z+.22);block(roof,iron,x+s*.95-.03,x+s*.95+.03,Y+.46,Y+.85,z-.22,z+.22);for(const u of [-.18,.18])block(roof,iron,x+s*.75+u-.02,x+s*.75+u+.02,Y,Y+.4,z-.02,z+.02,"tu");}}}
  // openings of the pavilion under the drum: doors round the nose, a long window and a door on the east side
  for(let i=6;i<PAV.length-14;i+=4){const a=PAV[i],b=PAV[i+4];if(!b)break;const w=wall(a,b);w.pane(roof,M.drumDark,.06,w.L-.06,Y+.05,Y+3,.05);w.frame(roof,iron,0,w.L,Y,Y+3.05,.07,0,.1);}
  {const w=wall([7.4,7.4],[7.4,-9.6]);w.pane(roof,M.drumDark,7.4,15.6,Y+.9,Y+3.3,.03);for(let t=7.4;t<=15.61;t+=1.17)w.bar(roof,iron,t-.03,t+.03,Y+.85,Y+3.35,0,.07);w.bar(roof,iron,7.4,15.6,Y+3.3,Y+3.38,0,.07);w.bar(roof,iron,7.4,15.6,Y+.82,Y+.9,0,.07);w.pane(roof,iron,16,16.9,Y,Y+2.4,.03);w.pane(roof,M.drumDark,5.4,6,Y+.8,Y+2.9,.03);w.frame(roof,iron,5.35,6.05,Y+.75,Y+2.95,.05,0,.06);
    // shower and the cabinet for towels
    beam(roof,brown,[8.2,Y,4.6],[8.2,Y+2.4,4.6],.08);beam(roof,brown,[8.2,Y+2.4,4.6],[8.9,Y+2.6,4.6],.07);drum(roof,brown,8.95,4.6,.42,Y+2.2,Y+2.5,18,.1);
    block(roof,brown,7.45,8.05,Y,Y+1.9,5.4,6.9);for(let i=0;i<3;i++)for(let j=0;j<2;j++)block(roof,R,8.05,8.09,Y+.95+i*.31,Y+1.16+i*.31,5.52+j*.7,6.1+j*.7,"w");}

  // ---- night: windows of the rooms, lamps, and a wash of light on the base
  const wash=std("#000000",1,0,{emissive:"#ffbf7d",emissiveIntensity:0,transparent:true,opacity:0,depthWrite:false});
  for(const [a,b,z] of [[-23.7,-17.7,19.02],[-3.8,6.9,24.67],[-10.7,-4,23.92]])face(podium,wash,[[a,15.1,z],[b,15.1,z],[b,17.4,z],[a,17.4,z]]);
  const lights=[[lamp,.9,2.4],[glow,.55,1.7]];
  root.userData.setPreviewView=view=>{const night=view==="night";rooms.night.value=night?1:0;hk.strength.value=night?.13:1;bayDay.value=night?.018:1;for(const [m,a,b] of lights)m.emissiveIntensity=night?b:a;wash.emissiveIntensity=night?1.3:0;wash.opacity=night?.5:0;};
  root.userData.afterFinish=()=>{
    rooms.finish(root);const aged=P.weather({hk});
    aged(M.stone,"stone",{runs:.12,foot:.12,broad:.06,patch:0,salt:0});aged(M.core,"concrete",{runs:.25,broad:.1,foot:0,patch:0});aged(M.darkstone,"stone",{runs:.2,foot:.2,broad:.08,patch:0,salt:0});aged(M.check,"concrete",{runs:0,broad:.05,patch:0,foot:0});aged(M.deck,"concrete",{runs:0,broad:.08,patch:0,foot:0});aged(M.west,"paint",{runs:.12,broad:.05});
    aged(M.panel,"concrete",{runs:.25,broad:.12,foot:0,patch:0,salt:0});
    aged(M.plaster,"stone",{runs:.2,foot:.3,broad:.04,patch:0,salt:0});for(const m of [setts,floor,red,iron,M.black])aged(m,"shade");
    aged.finish(root);
  };
};
