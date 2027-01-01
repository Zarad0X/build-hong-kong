// The academy from the pavement and indoors: what is added close by, the weathering, the rooms behind the glass and the lamps.
// front.js Gloucester Road and the way in; hall.js the drive and the atrium; north.js the annex; yard.js garden, drum and roofs.
(()=>{
  const S=window.HKAPA=window.HKAPA||{};
  S.near=(P,m)=>{
    const{T,hk,root,mat}=P,R=window.HK_PROPS,rooms=R.rooms({hk,seed:"hkapa"}),L=[],glow=(c,e,day,night,x={})=>{const k=mat(c,.6,0,{emissive:e,emissiveIntensity:day,...x});L.push([k,day,night]);return k;};
    // Practice rooms and studios on Gloucester Road: dull tan curtains, half of them drawn, a few lamps (2022-12); offices in the annex, blinds and lit ceilings (2022-11).
    rooms(m.glass,"office",{lit:.02,power:.3,lamp:[1,.82,.58],hang:[.14,.04,.06,.2],cloth:["#4a4130","#3f382d","#38352f","#544c3c"],slats:.2,depth:5,mirror:.03,cell:[4.8,2.95]});
    rooms(m.pane,"office",{lit:.3,hang:[.04,.12,.4,.1],cloth:["#b9ab92","#a89c86","#8b8a84","#c7bda9"],slats:.35,depth:4.5,mirror:.05,cell:[2.2,2.4]});
    rooms(m.bay,"hall",{lit:.5,depth:6,mirror:.05,cell:[5.5,5.6]});rooms(m.curtain,"hall",{lit:.9,power:.3,fill:.7,glass:[.74,.90,.84],depth:9,mirror:.03,cell:[2.9,5]});
    for(const k of[m.atrium]){k.transparent=true;k.opacity=.66;k.depthWrite=false;k.side=T.DoubleSide;}
    Object.assign(m,{
      indoor:mat("#b1aca2",.93,0),shade:mat("#7f786f",.93,0),void:mat("#3a322b",.5,.05),sign:mat("#b7a564",.7,0),olive:mat("#454a30",.95,0),front:mat("#14171a",.18,.1),cheek:mat("#cfcbc0",.85,0),tint:mat("#33383b",.08,.1,{transparent:true,opacity:.58,depthWrite:false,side:T.DoubleSide}),fascia:mat("#77756f",.5,.2),riser:mat("#6d5f92",.95,0),spot:glow("#a8641c","#ff9a33",1.15,2),
      steel:mat("#b4b0a6",.4,.08),rail:mat("#dad6ca",.6,0),yellow:mat("#c9a437",.6,.1),pipe:mat("#c9c8c3",.34,.5),ring:mat("#8f8f8a",.5,.3),grp:mat("#9a9d98",.55,.05),lime:mat("#a9bd2e",.9,0),signboard:mat("#dcdcd8",.7,0),board:mat("#cbc8c2",.5,.04),boardEdge:mat("#8d8b84",.5,.3),brown:mat("#8a8378",.6,.1),
      red:mat("#8a5348",.5,.2),ink:mat("#2b313c",.5,.2),emblem:mat("#86594f",.5,.1),clear:mat("#1c2326",.08,.1,{transparent:true,opacity:.28,depthWrite:false,side:T.DoubleSide}),wallpaint:mat("#cfc9ba",.85,0),leafdoor:mat("#93846f",.6,0),
      purple:mat("#5a4a80",.95,0),green:mat("#7d8f58",.95,0),leaf:mat("#5a6142",.95,0),pot:mat("#8d4650",.7,0),tub:mat("#a8765a",.85,0),stage:mat("#4f7a3a",.95,0),wood:mat("#a9702c",.8,0),bloom:mat("#a97f86",.95,0),door:mat("#22262b",.6,.1),seat:mat("#4b4f57",.8,0),
      lamp:glow("#fff3d6","#ffe9c0",1.1,2.6),warm:glow("#d8c9a4","#ffdca0",.28,1.1),box:glow("#ffffff","#ffffff",.55,1),amber:glow("#ffffff","#ffffff",.5,1)
    });
    S.skin(hk,m.shade,"tile");S.skin(hk,m.indoor,"tile");
    m.block=mat("#c9cbc6",.25,.05);S.skin(hk,m.block,"glass",{joint:.012,pitch:.2});m.floor=mat("#8a847a",.9,0);
    L.push([m.slats,.5,.35]);
    m.plaque=mat("#ffffff",.6,.05,{map:S.stone(hk)});m.brushed=mat("#ffffff",.42,.12,{map:S.brushed(hk)});
    {const[lower,upper]=S.behind(hk);m.foyer=mat("#ffffff",.5,0,{map:lower,emissive:"#ffffff",emissiveMap:lower,emissiveIntensity:.5});m.upper=mat("#ffffff",.6,0,{map:upper,emissive:"#ffffff",emissiveMap:upper,emissiveIntensity:.6});}
    S.sign_=(w,h,draw)=>mat("#ffffff",.7,0,{map:hk.canvas(w,h,draw)});
    R.street({hk}).steel(m.pipe,{tint:[.86,.86,.84],blur:.13,wave:.02,grain:.3,key:"hkapa-lagging-"});
    const posters=S.art(hk),paper=(i,k)=>{const x=posters[i];if(k){m[k].map=x;m[k].emissiveMap=x;return m[k];}return mat("#ffffff",.75,0,{map:x});};
    return{
      build(K){Object.assign(K,{paper,letters:R.lettering({hk,seed:"hkapa"}),rail:R.railing({hk,seed:"hkapa"}),grow:R.grove({group:K.G.garden,seed:"hkapa"},undefined)});
        // A picture on a wall: left and right end as [x, z] seen from in front, drawn `off` metres out.
        K.picture=(g,k,a,b,y0,y1,off=.03,uv=[0,0,1,1])=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/l*off,(b[0]-a[0])/l*off],q=new T.BufferGeometry(),A=[a[0]+n[0],a[1]+n[1]],B=[b[0]+n[0],b[1]+n[1]],[s,t,u,v]=uv;
          q.setAttribute("position",new T.Float32BufferAttribute([A[0],y0,A[1],B[0],y0,B[1],B[0],y1,B[1],A[0],y1,A[1]],3));q.setAttribute("uv",new T.Float32BufferAttribute([s,t,u,t,u,v,s,v],2));q.setIndex([0,1,2,0,2,3]);q.computeVertexNormals();const o=new T.Mesh(q,k);o.castShadow=o.receiveShadow=true;g.add(o);};
        // A point on a wall line: u metres along, v up, d out.
        K.on=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),r=[(b[0]-a[0])/l,(b[1]-a[1])/l];return(u,y,d=0)=>[a[0]+r[0]*u-r[1]*d,y,a[1]+r[1]*u+r[0]*d];};
        // A round bar along points, and a solid box standing on a wall line.
        // A doorway set back D metres in a wall line f: sides, ceiling with a lamp, and a pair of doors with a glazed strip and bars, in a frame.
        K.nook=(g,f,u0,u1,y0,y1,D,{side=m.indoor,leaf=m.leafdoor}={})=>{const{quad,bar}=K,two=(k,...p)=>{quad(g,k,...p);quad(g,k,...[...p].reverse());},w=u1-u0,H=Math.min(y1,y0+2.35),n=Math.max(1,Math.round(w/1)),e=w/n;
          for(const u of[u0,u1])two(side,f(u,y0,0),f(u,y0,-D),f(u,y1,-D),f(u,y1,0));two(side,f(u0,y1,0),f(u1,y1,0),f(u1,y1,-D),f(u0,y1,-D));two(side,f(u0,H,-D),f(u1,H,-D),f(u1,y1,-D),f(u0,y1,-D));two(m.pave,f(u0,y0+.03,.02),f(u1,y0+.03,.02),f(u1,y0+.03,-D),f(u0,y0+.03,-D));
          const l=f((u0+u1)/2,y1-.03,-D*.5);K.tube(g,m.lamp,l[0],l[1],l[2],.11,.05,.11,12);
          for(let i=0;i<n;i++){const a=u0+e*i+.05,b=a+e-.1,c=i%2?a+.16:b-.16;bar(g,leaf,f(a,(y0+H)/2,-D+.04),f(b,(y0+H)/2,-D+.04),.06,H-y0);quad(g,m.pane,...[[c-.07,y0+1],[c+.07,y0+1],[c+.07,y0+1.95],[c-.07,y0+1.95]].map(([u,y])=>f(u,y,-D+.1)));pipe_(g,f(c+(i%2?.16:-.16),y0+.85,-D+.13),f(c+(i%2?.16:-.16),y0+1.35,-D+.13));}
          for(let i=0;i<=n;i++)K.beam(g,m.frame,f(u0+e*i,y0,-D+.05),f(u0+e*i,H,-D+.05),.08,.1);bar(g,m.frame,f(u0,H,-D+.05),f(u1,H,-D+.05),.12,.08);};
        const pipe_=(g,a,b)=>K.pipe(g,m.steel,[a,b],.018);
        K.pipe=(g,k,pts,r,n=8)=>{for(let i=1;i<pts.length;i++){const[a,b]=[new T.Vector3(...pts[i-1]),new T.Vector3(...pts[i])],d=b.clone().sub(a);P.emit(g,k,K.rod??=new T.CylinderGeometry(1,1,1,n,1,true),...a.clone().add(b).multiplyScalar(.5).toArray(),r,d.length()+r*.6,r,new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize()));}};
        S.front(K);S.drive(K);S.hall(K);S.north(K);S.yard(K);},
      finish(K){
        const{G}=K;K.grow.plant("hkapa");K.letters.finish(G.wing);K.rail.finish(G.garden);
        const aged=R.weather({hk,seed:"hkapa"});
        aged(m.concrete,"concrete",{runs:.42,foot:.25,broad:.05,patch:0,grain:.15,top:.4});aged(m.plain,"concrete",{runs:.3,foot:.2,broad:.05,patch:0,top:.4});aged(m.shade,"concrete",{runs:.2,foot:0,broad:.06,patch:0,top:0});aged(m.fresh,"concrete",{runs:.2,foot:0,broad:.05,patch:0,top:.3});
        aged(m.annex,"concrete",{runs:.16,foot:.15,broad:.05,patch:0,top:.4});aged(m.grid,"concrete",{runs:.15,foot:0,broad:.06,patch:0});
        for(const k of[m.pale,m.grey,m.dull,m.tan])aged(k,"concrete",{runs:0,foot:0,broad:.16,patch:0,top:.3});for(const k of[m.sheet,m.strip])aged(k,"concrete",{runs:0,foot:0,broad:.08,patch:0,top:.2});aged(m.coat,"plaster",{runs:.3,foot:.15,broad:.05,patch:0});aged(m.white,"paint",{runs:.2});aged(m.step,"concrete",{runs:.3,foot:.3});
        for(const k of[m.pave,m.plaque,m.brushed,m.floor,m.signboard,m.lime,m.wallpaint,m.purple,m.green,m.stage,m.wood,m.olive,m.void,m.cheek,m.riser,m.leafdoor])aged(k,"shade",{hold:.9});
        // The walls of the drive keep clear of the shade cast by its ceiling (a ground far below them): its lamps light them.
        aged(m.under,"concrete",{hold:.92,ground:-100,runs:.15,foot:0,broad:.06,patch:0,top:0});
        aged(m.terrace,"shade",{hold:.9,ground:-100});aged(m.panel,"shade",{hold:.9,ground:-100});aged(m.indoor,"concrete",{runs:.3,foot:.2,broad:.05,patch:0,top:.4});   // open ground: the cast shadow alone
        // Small metal and paint: no dirt, only the evened daylight, or they would look blue beside the walls.
        for(const k of[m.steel,m.rail,m.ring,m.grp,m.mull,m.bars,m.space,m.seam,m.dark,m.board,m.boardEdge,m.brown,m.black,m.stripe,m.frame,m.soil,m.leaf,m.pot,m.tub,m.door,m.ink,m.emblem,m.plant,m.fascia])aged(k,"paint",{hold:.92,runs:.05,foot:0,broad:.03,patch:0,top:.1});
        aged.finish(root);rooms.finish(root);
        root.userData.setPreviewView=v=>{const dark=v==="night";hk.strength.value=dark?.14:1;rooms.night.value=dark?1:0;for(const[k,a,b]of L)k.emissiveIntensity=dark?b:a;};root.userData.setPreviewView("orbit");
      }};
  };
  // Face of the name board (2022-11-15): brushed silver sheet in three parts, hairline seams, faint upright runs of rain.
  S.brushed=hk=>{const r=hk.rng(12);return hk.canvas(1086,336,(c,W,H)=>{c.fillStyle="#b6b5b3";c.fillRect(0,0,W,H);for(let x=0;x<W;x++){const v=r();c.fillStyle=v<.5?`rgba(120,122,126,${.16*r()})`:`rgba(232,233,236,${.22*r()})`;c.fillRect(x,0,1,H);}
    for(let i=0;i<90;i++){const x=W*r(),l=H*(.2+.8*r()),q=c.createLinearGradient(0,0,0,l);q.addColorStop(0,`rgba(${r()<.6?"104,104,106":"238,238,240"},.20)`);q.addColorStop(1,"rgba(150,150,152,0)");c.fillStyle=q;c.fillRect(x,0,1+4*r(),l);}
    const q=c.createLinearGradient(0,0,0,H);q.addColorStop(0,"rgba(90,91,94,.16)");q.addColorStop(.5,"rgba(255,255,255,.05)");q.addColorStop(1,"rgba(255,255,255,.14)");c.fillStyle=q;c.fillRect(0,0,W,H);c.fillStyle="rgba(92,93,96,.5)";for(const s of[.30,.698])c.fillRect(W*s,0,1.5,H);});};
  // What stands behind the galleries of the hall (2019-09-21), 11.6 m to a picture: dark glass with door frames, notice boards and small posters
  // in the dusk; on the upper floors a brown wall under a row of warm lamps. Words on them cannot be read and are strokes.
  S.behind=hk=>{const r=hk.rng(921),tile=t=>{t.wrapS=window.THREE.RepeatWrapping;t.needsUpdate=true;return t;},base=(c,W,H,a,b)=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,W,H);};
    const glow=(c,x,y,R,k,a)=>{const g=c.createRadialGradient(x,y,1,x,y,R);g.addColorStop(0,`rgba(${k},${a})`);g.addColorStop(1,`rgba(${k},0)`);c.fillStyle=g;c.fillRect(x-R,y-R,2*R,2*R);},frame=(c,x,y,w,h,k)=>{c.strokeStyle=k;c.lineWidth=5;c.strokeRect(x,y,w,h);};
    const lower=hk.canvas(1024,256,(c,W,H)=>{base(c,W,H,"#17161a","#2b2729");for(let i=0;i<4;i++){const x=i*256;c.fillStyle=["#25211f","#1b1d22","#2d2622","#1e1b20"][i];c.fillRect(x+14,20,228,236);glow(c,x+70+90*r(),60,70,"255,196,120",.22);glow(c,x+190,40,34,"255,214,150",.35);
        c.fillStyle="#3a3431";c.fillRect(x+14,150,228,106);c.fillStyle="#141317";for(let k=0;k<5;k++)c.fillRect(x+24+44*r()+k*36,140-20*r(),16,116);
        if(i%2===0){frame(c,x+60,48,70,208,"#5d564f");frame(c,x+130,48,70,208,"#5d564f");c.fillStyle="#a39b8c";c.fillRect(x+122,140,3,46);c.fillRect(x+135,140,3,46);}else{c.fillStyle="#8f8d89";for(let a=0;a<4;a++)for(let b=0;b<2;b++)c.fillRect(x+40+20*a,112+30*b,17,26);c.fillStyle="#7a2030";c.fillRect(x+160,92,52,32);c.fillStyle="#c9b0a6";c.fillRect(x+166,98,18,18);}
        c.fillStyle="#4b4540";c.fillRect(x,0,12,H);}c.fillStyle="#4b4540";c.fillRect(0,0,W,16);});
    const upper=hk.canvas(1024,256,(c,W,H)=>{base(c,W,H,"#2a1c12","#17110e");for(let i=0;i<4;i++){const x=i*256;c.fillStyle="#1a1512";c.fillRect(x+150,70,84,186);frame(c,x+150,70,84,186,"#473524");c.fillStyle="#2f2218";c.fillRect(x+20,90,100,120);}
      for(let i=0;i<10;i++){const x=51+102.4*i;c.fillStyle="rgba(255,160,70,.13)";c.beginPath();c.moveTo(x-8,0);c.lineTo(x+8,0);c.lineTo(x+52,190);c.lineTo(x-52,190);c.fill();glow(c,x,14,62,"255,160,70",.62);glow(c,x,6,15,"255,226,170",.95);}});
    return[tile(lower),tile(upper)];};
  // The plaque of 2018 (photograph of 2022-11-15): pale speckled granite, its lines no more than rows of shallow strokes that spell nothing,
  // since they name persons: even lines on the left, upright ones on the right.
  S.stone=hk=>{const r=hk.rng(2018);return hk.canvas(768,380,(c,W,H)=>{c.fillStyle="#a8a8a6";c.fillRect(0,0,W,H);for(let i=0;i<26000;i++){const v=r();c.fillStyle=v<.45?"rgba(52,54,56,.62)":v<.8?"rgba(240,240,236,.75)":"rgba(128,128,126,.6)";c.fillRect(W*r(),H*r(),1+1.6*r(),1+1.6*r());}
    const cut=(x,y,w,h)=>{c.fillStyle="rgba(20,20,22,.93)";c.fillRect(x,y,w,h+1);c.fillStyle="rgba(240,240,236,.35)";c.fillRect(x,y+h,w,1);};
    for(const[y,w]of[[38,.22],[62,.42],[78,.14],[94,.36],[110,.24],[142,.05],[166,.32],[182,.16],[198,.36],[230,.34],[258,.38],[274,.46],[302,.2]]){let x=W*.3-W*w/2;while(x<W*.3+W*w/2){const d=5+15*r();cut(x,y,d,3);x+=d+4;}}
    for(const[x,n]of[[.66,9],[.70,12],[.735,12],[.77,10],[.805,6],[.84,13],[.90,13]])for(let i=0;i<n;i++){const y=34+i*19;for(const o of[0,4,8])cut(W*x+(o?1:0),y+o,9+4*r(),1.6);cut(W*x+4,y,2.2,11);}});};
  // Placeholders of our own for the posters, which change with every programme: no title, no name; where a poster has its words, rows of strokes.
  //   0 folds of a curtain, a pool of light and ribbons turning in it;  1 a low sun over a fold of dark red cloth, gold above and near black below as on the east pier in 2019-03;  2 three figures on a stage in violet light
  S.art=hk=>{const r=hk.rng(1984),sheet=(w,h,top,low,ink,n)=>hk.canvas(w,h,(c,W,H)=>{const g=c.createLinearGradient(0,0,W*.2,H);g.addColorStop(0,top);g.addColorStop(1,low);c.fillStyle=g;c.fillRect(0,0,W,H);
      for(let x=0;x<W;){const d=W*(.02+.035*r())*(W>H*2?.5:1),f=c.createLinearGradient(x,0,x+d,0);f.addColorStop(0,"rgba(0,0,0,.34)");f.addColorStop(.55,"rgba(255,255,255,.10)");f.addColorStop(1,"rgba(0,0,0,.28)");c.fillStyle=f;c.fillRect(x,0,d+1,H*(.9+.1*r()));x+=d;}
      for(let k=0;k<n;k++){const x=W*(k+.5)/n,y=H*.56,R=Math.min(W/n,H)*.46,p=c.createRadialGradient(x,y,R*.05,x,y,R*1.5);p.addColorStop(0,"rgba(255,246,220,.85)");p.addColorStop(.35,"rgba(255,226,170,.34)");p.addColorStop(1,"rgba(255,226,170,0)");c.fillStyle=p;c.fillRect(x-R*1.6,0,R*3.2,H);
        for(let i=0;i<26;i++){const t=i/26,a=1.1*k+t*2.6;c.strokeStyle=ink[(k+(i>>3))%ink.length];c.globalAlpha=.25+.6*t;c.lineWidth=R*(.012+.05*t*(1-t));c.beginPath();
          c.moveTo(x+R*Math.cos(a+2.2)*.9,y+R*(.95-.25*t));c.bezierCurveTo(x+R*Math.cos(a)*1.3,y+R*(.5-t),x-R*Math.sin(a*1.3)*1.2,y-R*(.1+.5*t),x+R*Math.sin(a+.8)*.8,y-R*(.95+.15*Math.sin(a*3)));c.stroke();}c.globalAlpha=1;}
    });
    const words=(c,x,y,w,ink,n)=>{c.fillStyle=ink;for(let i=0;i<n;i++){let u=x;const big=i<2,s=big?15:4,end=x+w*(big?.85-.2*i:.5+.5*r());while(u<end){const d=(big?16:5)+(big?18:12)*r();c.fillRect(u,y,Math.min(d,end-u),s);u+=d+(big?8:4);}y+=big?25:10;}};
    const play=hk.canvas(384,512,(c,W,H)=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,"#15123a");g.addColorStop(.55,"#3d2f7c");g.addColorStop(1,"#0d0b22");c.fillStyle=g;c.fillRect(0,0,W,H);
      for(const[x,a,k]of[[.2,.30,"190,170,255"],[.5,.42,"255,225,190"],[.8,.30,"150,180,255"]]){const q=c.createLinearGradient(0,0,0,H*.72);q.addColorStop(0,`rgba(${k},${a+.2})`);q.addColorStop(1,`rgba(${k},.04)`);c.fillStyle=q;c.beginPath();c.moveTo(W*x-5,0);c.lineTo(W*x+5,0);c.lineTo(W*x+78,H*.7);c.lineTo(W*x-78,H*.7);c.fill();}
      c.fillStyle="rgba(255,226,190,.35)";c.beginPath();c.ellipse(W*.5,H*.7,W*.44,H*.045,0,0,7);c.fill();
      for(const[x,s,t]of[[.5,1.15,.12],[.26,.9,-.2],[.75,.92,.25]]){const X=W*x,Y=H*.69,q=118*s;c.save();c.translate(X,Y);c.fillStyle="#0c0a18";c.beginPath();c.ellipse(t*q*.5,-q*1.18,q*.10,q*.13,0,0,7);c.fill();c.beginPath();c.moveTo(-q*.1,-q*1.02);c.quadraticCurveTo(-q*.16,-q*.5,-q*.42,0);c.lineTo(q*.42,0);c.quadraticCurveTo(q*.14,-q*.5,q*.12,-q*1.02);c.fill();c.strokeStyle="#0c0a18";c.lineWidth=q*.07;c.lineCap="round";c.beginPath();c.moveTo(0,-q*.95);c.quadraticCurveTo(-q*.4,-q*(1+t),-q*.52,-q*(1.35+t));c.moveTo(0,-q*.95);c.quadraticCurveTo(q*.42,-q*(.8-t),q*.58,-q*(1.05+t));c.stroke();c.restore();}
      words(c,W*.1,H*.79,W*.8,"rgba(236,226,250,.82)",6);});
    const curtain=sheet(384,512,"#1f0d1a","#6d2232",["#e6cf9f","#c99a45","#a8485a"],1),cx=curtain.image.getContext("2d");{const q=cx.createLinearGradient(0,380,0,512);q.addColorStop(0,"rgba(14,6,12,0)");q.addColorStop(.4,"rgba(14,6,12,.85)");cx.fillStyle=q;cx.fillRect(0,380,384,132);words(cx,36,424,310,"rgba(240,222,190,.82)",5);}curtain.needsUpdate=true;
    const dusk=()=>hk.canvas(384,537,(c,W,H)=>{const g=c.createLinearGradient(0,0,W*.12,H);for(const[t,k]of[[0,"#d3bb6a"],[.2,"#d79a44"],[.34,"#a8683c"],[.47,"#4f3a33"],[.62,"#2f292c"],[1,"#242024"]])g.addColorStop(t,k);c.fillStyle=g;c.fillRect(0,0,W,H);
      const X=W*.76,Y=H*.17,p=c.createRadialGradient(X,Y,20,X,Y,190);p.addColorStop(0,"rgba(255,226,160,.9)");p.addColorStop(1,"rgba(255,200,110,0)");c.fillStyle=p;c.fillRect(0,0,W,H*.6);c.fillStyle="#e2a983";c.beginPath();c.arc(X,Y,66,0,7);c.fill();
      for(let i=0;i<9;i++){const t=i/9,f=c.createLinearGradient(W*(.45+.5*t),0,W*(.62+.5*t),0);f.addColorStop(0,"#5f2320");f.addColorStop(.5,"#8a3a2e");f.addColorStop(1,"#3a1a1c");c.fillStyle=f;c.beginPath();c.moveTo(W*(.58+.5*t),H*(.34-.05*Math.sin(t*3.1)));c.bezierCurveTo(W*(.50+.55*t),H*.46,W*(.42+.6*t),H*.58,W*(.46+.6*t),H*.95);c.lineTo(W*1.05,H*.95);c.lineTo(W*1.05,H*.3);c.fill();}
      const q=c.createLinearGradient(0,H*.48,0,H*.86);q.addColorStop(0,"rgba(34,30,34,0)");q.addColorStop(1,"rgba(34,30,34,.95)");c.fillStyle=q;c.fillRect(0,H*.48,W,H*.52);
      words(c,W*.07,H*.05,W*.42,"#57431f",7);const row=(y,h,w,k)=>{c.fillStyle=k;for(let u=W*.05;u<W*w;){const d=h*(.45+.5*r());c.fillRect(u,y,d,h);u+=d+h*.2;}};
      row(H*.39,26,.68,"#ece6d8");row(H*.455,22,.70,"#dcc83c");row(H*.505,32,.93,"#dcc83c");words(c,W*.06,H*.60,W*.56,"rgba(232,228,222,.85)",6);for(let i=0;i<8;i++){c.fillStyle="rgba(232,228,222,.8)";let u=W*.06;while(u<W*(.3+.12*(i%3))){const d=5+12*r();c.fillRect(u,H*(.755+.018*i),d,4);u+=d+4;}}
      c.fillStyle="#d8d5cf";for(const x of[.14,.38,.62])c.fillRect(W*x,H*.935,W*.19,H*.042);});
    const all=[curtain,null,play,
      sheet(640,176,"#2c9480","#4fae98",["#fbf7e8","#c8557f","#154d44"],3),sheet(768,160,"#3a2210","#8b4a16",["#ffd68a","#f0a04a","#fff3d2"],6),sheet(512,256,"#c9d8ea","#476fa8",["#ffffff","#b83a44","#22305f"],3),sheet(256,512,"#4b2a86","#2a1248",["#e0417f","#f28ab0","#8f6ae0"],1)];all[1]=dusk();return all;};
})();
