// The academy from the pavement and indoors: what is added close by, the weathering, the rooms behind the glass and the lamps.
// front.js Gloucester Road and the way in; hall.js the drive and the atrium; north.js the annex; yard.js garden, drum and roofs.
(()=>{
  const S=window.HKAPA=window.HKAPA||{};
  S.near=(P,m)=>{
    const{T,hk,root,mat}=P,R=window.HK_PROPS,rooms=R.rooms({hk,seed:"hkapa"}),L=[],glow=(c,e,day,night,x={})=>{const k=mat(c,.6,0,{emissive:e,emissiveIntensity:day,...x});L.push([k,day,night]);return k;};
    // Practice rooms and studios on Gloucester Road: dull tan curtains, half of them drawn, a few lamps (2022-12); offices in the annex, blinds and lit ceilings (2022-11).
    rooms(m.glass,"office",{lit:.06,power:.07,lamp:[1,.82,.58],hang:[.22,.1,.12,.3],cloth:["#6d5f43","#5c5140","#4a463d","#7b7059"],slats:.2,depth:5,mirror:.03,cell:[4.8,2.95]});
    rooms(m.pane,"office",{lit:.3,hang:[.04,.12,.4,.1],cloth:["#b9ab92","#a89c86","#8b8a84","#c7bda9"],slats:.35,depth:4.5,mirror:.05,cell:[2.2,2.4]});
    rooms(m.bay,"hall",{lit:.5,depth:6,mirror:.05,cell:[5.5,5.6]});rooms(m.curtain,"hall",{lit:.35,depth:6,mirror:.05,cell:[2.9,5]});
    for(const k of[m.atrium]){k.transparent=true;k.opacity=.66;k.depthWrite=false;k.side=T.DoubleSide;}
    Object.assign(m,{
      indoor:mat("#b1aca2",.93,0),shade:mat("#7f786f",.93,0),void:mat("#3a322b",.5,.05),sign:mat("#b7a564",.7,0),olive:mat("#454a30",.95,0),front:mat("#14171a",.18,.1),cheek:mat("#cfcbc0",.85,0),tint:mat("#33383b",.08,.1,{transparent:true,opacity:.74,depthWrite:false,side:T.DoubleSide}),fascia:mat("#77756f",.5,.2),riser:mat("#6d5f92",.95,0),spot:glow("#ffd9a0","#ffc070",1.6,2.4),
      steel:mat("#b4b0a6",.4,.08),rail:mat("#dad6ca",.6,0),yellow:mat("#c9a437",.6,.1),pipe:mat("#c9c8c3",.34,.5),ring:mat("#8f8f8a",.5,.3),grp:mat("#9a9d98",.55,.05),lime:mat("#a9bd2e",.9,0),signboard:mat("#dcdcd8",.7,0),board:mat("#cbc8c2",.5,.04),boardEdge:mat("#8d8b84",.5,.3),brown:mat("#8a8378",.6,.1),
      red:mat("#8a5348",.5,.2),ink:mat("#2b313c",.5,.2),emblem:mat("#86594f",.5,.1),clear:mat("#1c2326",.08,.1,{transparent:true,opacity:.42,depthWrite:false,side:T.DoubleSide}),wallpaint:mat("#cfc9ba",.85,0),
      purple:mat("#5a4a80",.95,0),green:mat("#7d8f58",.95,0),leaf:mat("#5a6142",.95,0),pot:mat("#8d4650",.7,0),tub:mat("#a8765a",.85,0),stage:mat("#4f7a3a",.95,0),wood:mat("#a9702c",.8,0),bloom:mat("#a97f86",.95,0),door:mat("#22262b",.6,.1),seat:mat("#4b4f57",.8,0),
      lamp:glow("#fff3d6","#ffe9c0",1.1,2.6),warm:glow("#d8c9a4","#ffdca0",.28,1.1),box:glow("#ffffff","#ffffff",.55,1),amber:glow("#ffffff","#ffffff",.5,1)
    });
    S.skin(hk,m.shade,"tile");S.skin(hk,m.indoor,"tile");
    m.block=mat("#c9cbc6",.25,.05);S.skin(hk,m.block,"glass",{joint:.012,pitch:.2});m.floor=mat("#8a847a",.9,0);
    L.push([m.slats,.5,.35]);
    m.plaque=mat("#ffffff",.6,.05,{map:S.stone(hk)});
    const posters=S.art(hk),paper=(i,k)=>{const x=posters[i];if(k){m[k].map=x;m[k].emissiveMap=x;return m[k];}return mat("#ffffff",.75,0,{map:x});};
    return{
      build(K){Object.assign(K,{paper,letters:R.lettering({hk,seed:"hkapa"}),rail:R.railing({hk,seed:"hkapa"}),grow:R.grove({group:K.G.garden,seed:"hkapa"},undefined)});
        // A picture on a wall: left and right end as [x, z] seen from in front, drawn `off` metres out.
        K.picture=(g,k,a,b,y0,y1,off=.03,uv=[0,0,1,1])=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/l*off,(b[0]-a[0])/l*off],q=new T.BufferGeometry(),A=[a[0]+n[0],a[1]+n[1]],B=[b[0]+n[0],b[1]+n[1]],[s,t,u,v]=uv;
          q.setAttribute("position",new T.Float32BufferAttribute([A[0],y0,A[1],B[0],y0,B[1],B[0],y1,B[1],A[0],y1,A[1]],3));q.setAttribute("uv",new T.Float32BufferAttribute([s,t,u,t,u,v,s,v],2));q.setIndex([0,1,2,0,2,3]);q.computeVertexNormals();const o=new T.Mesh(q,k);o.castShadow=o.receiveShadow=true;g.add(o);};
        // A point on a wall line: u metres along, v up, d out.
        K.on=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),r=[(b[0]-a[0])/l,(b[1]-a[1])/l];return(u,y,d=0)=>[a[0]+r[0]*u-r[1]*d,y,a[1]+r[1]*u+r[0]*d];};
        // A round bar along points, and a solid box standing on a wall line.
        K.pipe=(g,k,pts,r,n=8)=>{for(let i=1;i<pts.length;i++){const[a,b]=[new T.Vector3(...pts[i-1]),new T.Vector3(...pts[i])],d=b.clone().sub(a);P.emit(g,k,K.rod??=new T.CylinderGeometry(1,1,1,n,1,true),...a.clone().add(b).multiplyScalar(.5).toArray(),r,d.length()+r*.6,r,new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize()));}};
        S.front(K);S.drive(K);S.hall(K);S.north(K);S.yard(K);},
      finish(K){
        const{G}=K;K.grow.plant("hkapa");K.letters.finish(G.wing);K.rail.finish(G.garden);
        const aged=R.weather({hk,seed:"hkapa"});
        aged(m.concrete,"concrete",{runs:.42,foot:.25,broad:.05,patch:0,grain:.15,top:.4});aged(m.plain,"concrete",{runs:.3,foot:.2,broad:.05,patch:0,top:.4});aged(m.shade,"concrete",{runs:.2,foot:0,broad:.06,patch:0,top:0});aged(m.fresh,"concrete",{runs:.2,foot:0,broad:.05,patch:0,top:.3});
        aged(m.annex,"concrete",{runs:.16,foot:.15,broad:.05,patch:0,top:.4});aged(m.grid,"concrete",{runs:.15,foot:0,broad:.06,patch:0});
        for(const k of[m.pale,m.grey,m.dull,m.tan])aged(k,"concrete",{runs:0,foot:0,broad:.16,patch:0,top:.3});for(const k of[m.sheet,m.strip])aged(k,"concrete",{runs:0,foot:0,broad:.08,patch:0,top:.2});aged(m.coat,"plaster",{runs:.3,foot:.15,broad:.05,patch:0});aged(m.white,"paint",{runs:.2});aged(m.step,"concrete",{runs:.3,foot:.3});
        for(const k of[m.pave,m.plaque,m.floor,m.signboard,m.lime,m.wallpaint,m.purple,m.green,m.stage,m.wood,m.olive,m.void,m.cheek,m.riser])aged(k,"shade",{hold:.9});
        // The walls of the drive keep clear of the shade cast by its ceiling (a ground far below them): its lamps light them.
        aged(m.under,"concrete",{hold:.92,ground:-100,runs:.15,foot:0,broad:.06,patch:0,top:0});
        aged(m.terrace,"shade",{hold:.9,ground:-100});aged(m.panel,"shade",{hold:.9,ground:-100});aged(m.indoor,"concrete",{runs:.3,foot:.2,broad:.05,patch:0,top:.4});   // open ground: the cast shadow alone
        // Small metal and paint: no dirt, only the evened daylight, or they would look blue beside the walls.
        for(const k of[m.steel,m.rail,m.pipe,m.ring,m.grp,m.mull,m.bars,m.space,m.seam,m.dark,m.board,m.boardEdge,m.brown,m.black,m.stripe,m.frame,m.soil,m.leaf,m.pot,m.tub,m.door,m.ink,m.emblem,m.plant,m.fascia])aged(k,"paint",{hold:.92,runs:.05,foot:0,broad:.03,patch:0,top:.1});
        aged.finish(root);rooms.finish(root);
        root.userData.setPreviewView=v=>{const dark=v==="night";hk.strength.value=dark?.14:1;rooms.night.value=dark?1:0;for(const[k,a,b]of L)k.emissiveIntensity=dark?b:a;};root.userData.setPreviewView("orbit");
      }};
  };
  // The plaque of 2018 (photograph of 2022-11-15): pale speckled granite, its lines no more than rows of shallow strokes that spell nothing,
  // since they name persons: even lines on the left, upright ones on the right.
  S.stone=hk=>{const r=hk.rng(2018);return hk.canvas(768,380,(c,W,H)=>{c.fillStyle="#a3a3a1";c.fillRect(0,0,W,H);for(let i=0;i<26000;i++){const v=r();c.fillStyle=v<.45?"rgba(70,72,74,.55)":v<.8?"rgba(226,226,222,.6)":"rgba(128,128,126,.6)";c.fillRect(W*r(),H*r(),1+1.6*r(),1+1.6*r());}
    const cut=(x,y,w,h)=>{c.fillStyle="rgba(58,58,58,.62)";c.fillRect(x,y,w,h);c.fillStyle="rgba(240,240,236,.35)";c.fillRect(x,y+h,w,1);};
    for(const[y,w]of[[38,.22],[62,.42],[78,.14],[94,.36],[110,.24],[142,.05],[166,.32],[182,.16],[198,.36],[230,.34],[258,.38],[274,.46],[302,.2]]){let x=W*.3-W*w/2;while(x<W*.3+W*w/2){const d=5+15*r();cut(x,y,d,3);x+=d+4;}}
    for(const[x,n]of[[.66,9],[.70,12],[.735,12],[.77,10],[.805,6],[.84,13],[.90,13]])for(let i=0;i<n;i++){const y=34+i*19;for(const o of[0,4,8])cut(W*x+(o?1:0),y+o,8+4*r(),1.6);cut(W*x+4,y,1.8,10);}});};
  // Placeholders of our own for the posters, which change with every programme; three designs, no title, no name.
  //   0 folds of a curtain, a pool of light and ribbons turning in it;  1 keys and rings of sound;  2 steps, a moon and figures of triangles
  S.art=hk=>{const r=hk.rng(1984),sheet=(w,h,top,low,ink,n)=>hk.canvas(w,h,(c,W,H)=>{const g=c.createLinearGradient(0,0,W*.2,H);g.addColorStop(0,top);g.addColorStop(1,low);c.fillStyle=g;c.fillRect(0,0,W,H);
      for(let x=0;x<W;){const d=W*(.02+.035*r())*(W>H*2?.5:1),f=c.createLinearGradient(x,0,x+d,0);f.addColorStop(0,"rgba(0,0,0,.34)");f.addColorStop(.55,"rgba(255,255,255,.10)");f.addColorStop(1,"rgba(0,0,0,.28)");c.fillStyle=f;c.fillRect(x,0,d+1,H*(.9+.1*r()));x+=d;}
      for(let k=0;k<n;k++){const x=W*(k+.5)/n,y=H*.56,R=Math.min(W/n,H)*.46,p=c.createRadialGradient(x,y,R*.05,x,y,R*1.5);p.addColorStop(0,"rgba(255,246,220,.85)");p.addColorStop(.35,"rgba(255,226,170,.34)");p.addColorStop(1,"rgba(255,226,170,0)");c.fillStyle=p;c.fillRect(x-R*1.6,0,R*3.2,H);
        for(let i=0;i<26;i++){const t=i/26,a=1.1*k+t*2.6;c.strokeStyle=ink[(k+(i>>3))%ink.length];c.globalAlpha=.25+.6*t;c.lineWidth=R*(.012+.05*t*(1-t));c.beginPath();
          c.moveTo(x+R*Math.cos(a+2.2)*.9,y+R*(.95-.25*t));c.bezierCurveTo(x+R*Math.cos(a)*1.3,y+R*(.5-t),x-R*Math.sin(a*1.3)*1.2,y-R*(.1+.5*t),x+R*Math.sin(a+.8)*.8,y-R*(.95+.15*Math.sin(a*3)));c.stroke();}c.globalAlpha=1;}
    });
    const poly=(c,k,...p)=>{c.fillStyle=k;c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill();};
    const sound=hk.canvas(384,540,(c,W,H)=>{c.fillStyle="#b9812f";c.fillRect(0,0,W,H);for(let i=13;i>0;i--){c.fillStyle=["#8a4a26","#d6b06a","#5a2a22","#b9812f"][i%4];c.beginPath();c.arc(W*.66,H*.30,i*23,0,7);c.fill();}
      c.save();c.translate(0,H*.62);c.rotate(-.16);c.fillStyle="#2a1d1e";c.fillRect(-40,-8,W+120,H);for(let i=0;i<14;i++){c.fillStyle="#b9a98c";c.fillRect(-30+i*35,0,32,H*.34);}for(let i=0;i<14;i++)if(![2,6,9,13].includes(i)){c.fillStyle="#1d1a1c";c.fillRect(-8+i*35,0,20,H*.20);}c.restore();poly(c,"#7c2f2a",[0,H],[W,H*.86],[W,H]);});
    const steps=hk.canvas(384,510,(c,W,H)=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,"#141b52");g.addColorStop(1,"#5a3aa0");c.fillStyle=g;c.fillRect(0,0,W,H);c.fillStyle="#f4efd8";c.beginPath();c.arc(W*.30,H*.22,58,0,7);c.fill();c.fillStyle="#1b2260";c.beginPath();c.arc(W*.37,H*.19,52,0,7);c.fill();
      for(let i=0;i<9;i++){const y=H-i*34;c.fillStyle=i%2?"#2b2f7c":"#5b62b4";c.globalAlpha=.9;c.fillRect(W*.06*i,y-34,W,34);}c.globalAlpha=1;
      for(const[x,y,s,k]of[[.47,.46,1,"#f06a5a"],[.64,.36,.9,"#f2c14e"],[.81,.27,.8,"#f4efd8"]]){const X=W*x,Y=H*y,q=70*s;c.fillStyle=k;c.beginPath();c.arc(X,Y-q*.35,q*.2,0,7);c.fill();poly(c,k,[X,Y-q*.1],[X+q*.45,Y+q*.95],[X-q*.45,Y+q*.95]);poly(c,k,[X-q*.05,Y+q*.1],[X+q*.9,Y-q*.5],[X+q*.1,Y+q*.35]);poly(c,k,[X,Y+q*.1],[X-q*.8,Y+q*.05],[X-q*.1,Y+q*.3]);}});
    return[sheet(384,512,"#3b1830","#a82c46",["#f6dfb4","#e9b84e","#d4566a"],1),sound,steps,
      sheet(640,176,"#2c9480","#4fae98",["#fbf7e8","#c8557f","#154d44"],3),sheet(768,160,"#3a2210","#8b4a16",["#ffd68a","#f0a04a","#fff3d2"],6),sheet(512,256,"#c9d8ea","#476fa8",["#ffffff","#b83a44","#22305f"],3),sheet(256,512,"#4b2a86","#2a1248",["#e0417f","#f28ab0","#8f6ae0"],1)];};
})();
