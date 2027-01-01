// What one meets on foot: the forecourt on Harbour Road with its planters, pool and sculpture, letters, the doors of the
// two hotels, of the office tower and of the footbridge from Fleming Road, lamps under the decks. Letters: photographs of
// July 2020 to September 2026. Heights and depths inside the doors, and what stands along the court, are estimates.
Object.assign((window.CONVENTION_PLAZA=window.CONVENTION_PLAZA||{}).close=window.CONVENTION_PLAZA.close||{},{
street(K){
  const{T,hk,m,wall,flat,quad,B,post,box,tube,beam,body,mat,clad,plants:P}=K,pi=Math.PI;
  const slope=z=>1.6*Math.min(1,Math.max(0,(48.9-z)/16.9));
  const hei='"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif',hum='"Gill Sans","Gill Sans MT",Optima,Candara,sans-serif',roman='Georgia,"Times New Roman",serif',ming='"Noto Serif TC","Songti TC",PMingLiU,serif';
  const say=(text,font,weight,at,turn,height,width,colour="#3b3a3a",o={})=>K.letters({text,font,weight,at,turn,height,width,depth:.05,off:.04,colour,side:"#2b2a2a",...o});
  // ---- Harbour Road entrance: the name on the east wall, on the bowed beam, and on the low wall by the pavement ----
  const E=-pi/2;say("港灣道入口",hei,700,[26.7,14.3,43.6],E,.95,4.1);
  // The Centre's own mark over them (16 July 2021): two wings, four bars, two pairs of posts; as wide as the letters.
  {const shape=f=>{const s=new T.Shape();f(s);return s;},bar=(u0,u1,v0,v1)=>shape(s=>{s.moveTo(u0,v0);s.lineTo(u1,v0);s.lineTo(u1,v1);s.lineTo(u0,v1);s.closePath();}),parts=[
      shape(s=>{s.moveTo(0,-.006);s.bezierCurveTo(.10,.015,.19,.128,.31,.128);s.bezierCurveTo(.41,.128,.465,.07,.515,-.022);s.bezierCurveTo(.455,.045,.40,.078,.31,.078);s.bezierCurveTo(.20,.078,.11,.002,0,-.006);}),
      shape(s=>{s.moveTo(.50,-.035);s.bezierCurveTo(.545,.13,.63,.262,.745,.262);s.bezierCurveTo(.88,.262,.965,.15,1,.015);s.bezierCurveTo(.945,.13,.87,.198,.765,.198);s.bezierCurveTo(.66,.198,.58,.09,.50,-.035);}),
      ...[-.073,-.098,-.123,-.148].map(v=>bar(.1,.9,v,v+.010)),...[.16,.25,.77,.86].map(u=>bar(u,u+.014,-.147,-.065))];
    const W=4.1,g=new T.ExtrudeGeometry(parts,{depth:.07/W,bevelEnabled:false,curveSegments:16}),o=new T.Mesh(g,mat("#413d38",.45,.35));o.scale.setScalar(W);o.position.set(26.62,15.72,43.6-W/2);o.rotation.y=E;body.add(o);}
  say("Harbour",hum,600,[26.7,12.95,43.6],E,1,3.35);say("Road",hum,600,[26.7,11.45,43.6],E,1,2);say("Entrance",hum,600,[26.7,10,43.6],E,1,3.6);
  say("香港會議展覽中心",hei,500,[2.5,9.25,35.6],0,.5,4.5,"#e6e6e2",{spacing:.25,off:.14,side:"#8f8f8c"});say("Hong Kong Convention and Exhibition Centre",hum,500,[2.5,8.45,35.6],0,.5,6.9,"#e6e6e2",{off:.2,side:"#8f8f8c"});
  // Low wall with the hedge on it, east of the porch.
  P.shrubs([[34.6,3.05,47.7],[60.6,3.05,47.7]],{height:1.2,width:1.5,kind:"dark",seed:5});P.shrubs([[34.5,3,48.6],[60.7,3,48.6]],{height:.6,width:.8,kind:"green",seed:15});
  P.shrubs([[34.5,2.75,48.84],[60.7,2.75,48.84]],{height:.5,width:.42,kind:"dark",seed:60});
  P.shrubs([[-75.4,1.45,47.5],[-31.5,1.45,47.5]],{height:1,width:1.5,kind:"green",seed:16});P.shrubs([[-75.4,1.25,48.35],[-31.5,1.25,48.35]],{height:.6,width:.7,kind:"dark",seed:17});
  P.shrubs([[70.8,2.25,47.75],[77,2.25,47.75]],{height:.9,width:1.1,kind:"green",seed:6});say("Hong Kong Convention and Exhibition Centre",'"Avenir Next","Segoe UI","Helvetica Neue",Arial,sans-serif',300,[40.6,2.1,48.8],0,.42,10.2,"#4a4947",{depth:.02,spacing:.06,off:.02});
  // Planters step up along the east wall, others stand inside the west wall.
  for(let i=0;i<5;i++){const z1=48.2-2.55*i,z0=z1-2.5,y=slope(z0)+.75+.28*i,x0=24.1-Math.max(0,38.3-z0)*.83*.6;if(z0<35)break;B(m.band,x0,26.69,-.1,y,z0,z1);P.shrubs([[x0+1.1,y-.05,z0+.3],[x0+1.1,y-.05,z1-.3]],{height:.55,width:1.5,kind:"green",seed:20+i});}
  B(m.band,-20.69,-18.9,-.1,1.5,39,47.6);P.shrubs([[-19.8,1.45,39.5],[-19.8,1.45,47.2]],{height:.7,width:1.2,kind:"green",seed:30});
  // The island between the two drives: pool with the black arched sculpture in front, hedges in granite boxes behind it.
  const ring=(x,z,a,b,n=28)=>Array.from({length:n},(_,i)=>[x+a*Math.cos(i/n*2*pi),z+b*Math.sin(i/n*2*pi)]),pool=ring(4.6,44.2,6.1,3.5),water=mat("#8e9684",.05,.1,{transparent:true,opacity:.42,depthWrite:false}),bottom=mat("#8b8672",.9,0),film=mat("#3d4444",.06,.25),foam=mat("#cfd6d3",.5,0),bronze=mat("#676a6c",.46,.2),plinth=mat("#2b2c2d",.2,.15),edging=mat("#6b5138",.4,.2);
  {const y=slope(44)+.36,p=K.round(pool),q=K.round(ring(4.6,44.2,5.6,3.05)),w=slope(44)+.04;K.edges(pool,(a,b)=>wall(a,b,[[-.1,y,m.band]]));p.forEach((a,i)=>{const n=(i+1)%p.length,V=(e,h)=>[e[0],h,e[1]],uv=[a,p[n],q[n],q[i]].map(e=>[e[0],-e[1]]);quad(m.band,V(a,y),V(p[n],y),V(q[n],y),V(q[i],y),uv);quad(m.band,V(q[i],y),V(q[n],y),V(q[n],w),V(q[i],w));});flat(bottom,q,w);flat(water,q,slope(44)+.29);}
  const y0=slope(44)+.25;B(plinth,2.1,8,y0-.05,y0+.22,43.1,45.5);B(edging,2.04,8.06,y0+.22,y0+.285,43.04,45.56);flat(film,[[2.06,43.06],[8.04,43.06],[8.04,45.54],[2.06,45.54]],y0+.3);
  B(foam,2.15,7.95,y0-.01,y0+.006,45.5,45.56);
  // The sculpture (July 2021, sculp21), read off in metres from its own foot: a slab-sided leg .94 m wide turns over into a
  // low heavy arch; a round tube, cut off flat at its upper left end, runs down through the arch into a head that hangs out
  // over the plinth at the right; under the tube a flared foot. 4.5 m wide, 2.7 m high, opening 1.5 m.
  const loft=(k,stations,at,{round=false,R=32,sub=12}={})=>{const pos=[],idx=[],pts=[],N=stations.length;
    for(let i=0;i<N-1;i++)for(let q=0;q<sub;q++){const t=q/sub,g=j=>stations[Math.max(0,Math.min(N-1,j))],[p,u,r,s]=[g(i-1),g(i),g(i+1),g(i+2)];pts.push(u.map((v,c)=>.5*(2*v+(r[c]-p[c])*t+(2*p[c]-5*v+4*r[c]-s[c])*t*t+(3*v-p[c]-3*r[c]+s[c])*t*t*t)));}pts.push(stations[N-1]);
    const ring=(h,d)=>Array.from({length:R},(_,j)=>{const w=(j+.5)/R*2*pi,c=Math.cos(w),s=Math.sin(w);if(round)return[h*c,d*s];
      // Slab with narrow rounded edges: most points go to the four corners.
      const e=Math.min(.09,h*.45,d*.45),n=R/4,q=Math.floor(j/n),f=(j%n)/(n-1),a=(q+f)*pi/2,u=[1,-1,-1,1][q],v=[1,1,-1,-1][q];return[u*(h-e)+e*Math.cos(a),v*(d-e)+e*Math.sin(a)];});
    const n=pts.length,at3=(i,[u,v])=>{const[x,y]=pts[i],a=pts[Math.max(0,i-1)],b=pts[Math.min(n-1,i+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);return[at[0]+x-dy/l*u,at[1]+Math.max(0,y+dx/l*u),at[2]+v];};
    for(let i=0;i<n;i++)for(const p of ring(pts[i][2],pts[i][3]))pos.push(...at3(i,p));
    for(let i=0;i<n-1;i++)for(let j=0;j<R;j++){const a=i*R+j,b=i*R+(j+1)%R;idx.push(a,a+R,b,b,a+R,b+R);}
    // The ends are flat cuts with an edge of their own.
    for(const[i,flip]of[[0,0],[n-1,1]]){const c=pos.length/3;pos.push(...at3(i,[0,0]));for(const p of ring(pts[i][2],pts[i][3]))pos.push(...at3(i,p));for(let j=0;j<R;j++){const a=c+1+j,b=c+1+(j+1)%R;idx.push(c,...(flip?[b,a]:[a,b]));}}
    let vol=0;for(let i=0;i<idx.length;i+=3){const[a,b,c]=[0,1,2].map(j=>pos.slice(idx[i+j]*3,idx[i+j]*3+3).map((v,q)=>v-at[q]));vol+=a[0]*(b[1]*c[2]-b[2]*c[1])+a[1]*(b[2]*c[0]-b[0]*c[2])+a[2]*(b[0]*c[1]-b[1]*c[0]);}if(vol<0)idx.reverse();
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setIndex(idx);g.computeVertexNormals();const o=new T.Mesh(g,k);o.castShadow=o.receiveShadow=true;body.add(o);};
  const at=[5,y0+.3,44.3],patina=mat("#3f625b",.85,0);
  loft(bronze,[[-1.78,0,.47,.8],[-1.8,.6,.45,.8],[-1.81,1.15,.43,.82],[-1.66,1.68,.41,.85],[-1.25,2.1,.38,.87],[-.6,2.31,.35,.88],[.1,2.31,.36,.88],[.75,2.14,.4,.86],[1.35,1.8,.46,.82],[1.72,1.36,.5,.74],[1.82,.98,.42,.6],[1.8,.68,.25,.4]],at);
  loft(bronze,[[.5,1.44,.42,.62],[.8,1.25,.42,.63],[1.15,1.05,.43,.66],[1.5,.94,.38,.62],[1.74,.95,.26,.45]],at,{round:true});
  loft(bronze,[[.68,0,.63,.66],[.7,.14,.55,.58],[.74,.4,.47,.52],[.84,.75,.45,.52],[.98,1.02,.4,.5]],at,{round:true});
  loft(patina,[[-1.78,0,.485,.815],[-1.78,.05,.48,.81]],at);loft(patina,[[.68,0,.645,.675],[.68,.05,.62,.65]],at,{round:true});
  for(const[x0,x1,z0,z1,h]of[[-1.5,10.7,38.4,40.3,1],[-.4,9.6,36.4,38.2,1.35]]){const y=slope(z1)+h;B(m.band,x0,x1,-.1,y,z0,z1);P.shrubs([[x0+.5,y-.05,(z0+z1)/2],[x1-.5,y-.05,(z0+z1)/2]],{height:.75,width:1.35,kind:h>1.2?"dark":"green",seed:40+z0});}
  // In front of it (July 2021): crotons with long stiff leaves in green, red and yellow, and a bank of ferns before them.
  {const pos=[],col=[],idx=[],r=hk.rng(717),tones=[[.022,.075,.014],[.035,.11,.018],[.17,.018,.014],[.085,.012,.016],[.26,.17,.025],[.026,.09,.016],[.05,.016,.016]],vein=[.34,.17,.03];
    for(let i=0;i<96;i++){const x=.1+9.1*((i%48)+r()*.8)/48,z=47.74+.34*Math.floor(i/48)+r()*.14,y=slope(z)+.1,h=.3+.36*r(),n=15+Math.floor(r()*6),t0=Math.floor(r()*7);
      // Each leaf: five rows of edge, rib, edge along an arching line.
      for(let k=0;k<n;k++){const a=k*2.4+r(),rise=1.25-.95*(1-k/n)-.2*r(),l=.3+.13*r(),w=.05+.02*r(),c=Math.cos(a),s=Math.sin(a),q=tones[(t0+(r()<.6?0:Math.floor(r()*7)))%7],f=.75+.5*r(),first=pos.length/3;let out=.02,up=y+h*(.3+.7*k/n),t=rise;
        for(const[d,v]of[[0,.25],[.22,.8],[.28,1],[.28,.72],[.22,0]]){out+=Math.cos(t)*d*l;up+=Math.sin(t)*d*l;t-=.42;const e=v*w,lift=.3*e;
          for(const g of[-1,0,1]){pos.push(x+c*out-s*e*g,up+(g?lift:0),z+s*out+c*e*g);col.push(...q.map((b,j)=>(g?b:b*.55+vein[j]*.45)*f));}}
        for(let u=0;u<4;u++)for(let g=0;g<2;g++){const b=first+u*3+g;idx.push(b,b+1,b+3,b+1,b+4,b+3);}}}
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setAttribute("color",new T.Float32BufferAttribute(col,3));g.setIndex(idx);g.computeVertexNormals();const o=new T.Mesh(g,mat("#ffffff",.42,0,{vertexColors:true,side:T.DoubleSide}));o.castShadow=o.receiveShadow=true;body.add(o);
    const G=window.HK_PROPS.garden({group:body,seed:"convention-plaza"});for(let i=0;i<26;i++)G.fern(.1+.36*i,slope(48.5)+.24,48.42+.16*(i%2),.7,{fronds:12,seed:i});G.plant("pool");}
  B(m.band,-.2,9.4,-.1,slope(47.8)+.12,47.6,48.85);
  // Air outlets in the middle of the porch ceiling: sixteen round holes set as a diamond (2005, July 2021).
  for(let i=0;i<4;i++)for(let j=0;j<4;j++)tube(body,m.inlay,3+(i-j)*.56,22.875,39.6+(i+j-3)*.56,.2,.05,.2,16);
  // Court: glass doors to the hall at the far end, kerbs of the two drives, columns' bases.
  for(let x=-22;x<27;x+=3.05){B(m.chrome,x-.04,x+.04,1.6,4.6,-30.9,-30.8);B(m.chrome,x+1.35,x+1.39,2.3,3.5,-30.8,-30.72);}
  for(const[x0,x1]of[[-7.2,-7],[12.8,13],[-16.2,-16],[21,21.2]])B(m.concrete,x0,x1,1.6,1.74,-20,33);

  // ---- Doors: glass leaves with long steel handles ----
  const leaf=K.leaf=mat("#a8b5b0",.06,.1,{transparent:true,opacity:.24,depthWrite:false});
  const doors=(x,y,z,turn,width,height,n,pull=m.chrome)=>{const c=Math.cos(turn),s=Math.sin(turn),at=(u,v)=>[x+u*c+v*s,z-u*s+v*c];
    for(let i=0;i<n;i++){const u=(i+.5)*width/n-width/2,[a,b]=at(u,0);box(body,leaf,a,y+height/2,b,width/n-.03,height,.03,turn);const h=u+(i%2?-1:1)*(width/n/2-.14);for(const v of[.07,-.07]){const[p,q]=at(h,v);tube(body,pull,p,y+1.15,q,.024,1.25,.024,8);}}
    for(const e of[0,1]){const[a,b]=at(0,0);box(body,m.chrome,a,y+(e?height+.03:.03),b,width,.07,.09,turn);}};
  // Grand Hyatt: cream stone surround with a flat, splayed arch in the glass wall of the drive (2007; the arch is still seen from inside in May 2024).
  const cream=clad.tile(mat("#cfc4ae",.6,0,{emissive:"#b9a888",emissiveIntensity:.3}),{color:"#cfc4ae",grout:"#c3b8a2",size:[1200,1400],joint:4,vary:.02,gloss:.12,uv:true});
  {const n=36,prof=(w,h,rise)=>[[-w,0],...Array.from({length:n+1},(_,i)=>{const t=2*i/n-1;return[w*t,h+rise*(1-t*t)];}),[w,0]],O=prof(3.6,3.2,.72),F=prof(3.1,2.86,.66),I=prof(2.72,2.58,.55),at=([u,y],d)=>[-88.24-d,3.5+y,-16+u];
    // Outer side, face, and the reveal that splays inwards.
    const strip=(A,da,B,db,w)=>{let s=0;for(let i=0;i<A.length-1;i++){const l=Math.hypot(A[i+1][0]-A[i][0],A[i+1][1]-A[i][1]);quad(cream,at(A[i],da),at(A[i+1],da),at(B[i+1],db),at(B[i],db),[[s,0],[s+l,0],[s+l,w],[s,w]]);s+=l;}};
    strip(O,.8,O,0,.8);strip(F,.8,O,.8,.5);strip(I,.05,F,.8,.85);
    for(let i=1;i<O.length-2;i++){const[a,b]=[O[i],O[i+1]];if(Math.min(a[1],b[1])<3.75)quad(m.wood,at(a,.03),at(b,.03),at([b[0],Math.max(b[1],3.75)],.03),at([a[0],Math.max(a[1],3.75)],.03));}
    doors(-88.4,3.54,-16,-pi/2,5.4,2.45,4,m.brass);box(body,leaf,-88.4,6.4,-16,5,.7,.03,-pi/2);
    // Potted palms on both sides, timber beside the doors (2007; the lobby in May 2024).
    for(const e of[-1,1]){tube(body,m.marble,-90,3.9,-16+e*4.6,.42,.8,.32,16);P.palm(-90,4.25,-16+e*4.6,1.1,{kind:"fan",reach:1,seed:70+e});B(m.wood,-88.75,-88.55,3.5,7.2,-16+e*3.65,-16+e*5.1);box(body,m.gold,-88.85,5.6,-16+e*4.4,.1,.7,.2);}
    for(let u=-2.2;u<2.5;u+=1.1)box(body,m.lampR,-88.9,3.5+2.58+.55*(1-(u/2.72)**2)-.08,-16+u,.1,.05,.1);}
  // The drive before it: small setts laid in fans, warm grey (2007).
  {const fan=mat("#ffffff",.95,0,{map:hk.canvas(512,512,(c,w,h)=>{c.fillStyle="#786b58";c.fillRect(0,0,w,h);const rnd=hk.rng(88),R=128;for(let row=-1;row<10;row++)for(let col=-1;col<4;col++){const X=(col+(row%2?.5:0))*R*1,Y=row*R/2;for(let k=5;k>0;k--){const r=k*R/10;for(let a=-pi;a<.01;a+=pi/Math.max(4,k*5)){const v=128+Math.floor(rnd()*36);c.fillStyle="rgb("+v+","+(v-17)+","+(v-36)+")";c.save();c.translate(X+Math.cos(a)*r,Y+R/2+Math.sin(a)*r);c.rotate(a);c.fillRect(-5,-4.2,10,8.4);c.restore();}}}})});fan.map.wrapT=T.RepeatWrapping;K.shaded.push(fan);
    quad(fan,[-103.2,3.5,11.5],[-88.5,3.5,11.5],[-88.5,3.5,-30.5],[-103.2,3.5,-30.5],[[0,0],[7.35,0],[7.35,21],[0,21]],K.ground);}
  // Small table lamps along the foot of the glass, on both storeys (gh14).
  for(let z=-38;z<22;z+=2.3){if(z<-7&&Math.abs(z+16)>4.4)box(body,m.lampR,-87.6,4.5,z,.16,.22,.16);box(body,m.lampR,-92.7,13.1,z,.14,.18,.14);}
  // Its lobby: black marble, black columns, round carpet, a ring of light, the double stair (April and May 2024).
  const black=m.marble,carpet=mat("#a98f63",.95,0),blue=mat("#4e6470",.95,0),pink=mat("#c6a48c",.95,0),ivory=mat("#d8ccb5",.75,0,{emissive:"#a8906a",emissiveIntensity:.3}),disc=(k,r,y)=>{const o=new T.Mesh(new T.CircleGeometry(r,40),k);o.rotation.x=-pi/2;o.position.set(-82.6,y,-16);body.add(o);};K.lights.push([ivory,.3,.7]);K.lights.push([cream,.3,.45]);K.shaded.push(black,carpet,blue,pink,plinth,bronze,film,water,foam,edging);
  disc(carpet,3,3.62);disc(blue,2.5,3.625);disc(carpet,2.2,3.63);disc(pink,1.6,3.635);
  tube(body,black,-82.6,3.95,-16,.12,.7,.35,12);tube(body,black,-82.6,4.33,-16,.75,.06,.75,24);P.cover([[-83.1,-16.5],[-82.1,-16.5],[-82.1,-15.5],[-83.1,-15.5]],{y:4.4,height:.9,kind:"striped",tint:[1.9,1,1.5],seed:7});
  {const o=new T.Mesh(new T.TorusGeometry(2.5,.13,8,40),m.gold);o.rotation.x=pi/2;o.position.set(-82.6,9.95,-16);body.add(o);}
  for(const[x,z]of[[-86.2,-22],[-79.4,-22],[-86.2,-10],[-79.4,-10]])tube(body,black,x,7.07,z,.45,7,.45,20);
  wall([-77.7,-6],[-77.7,-40.2],[[3.6,10.5,ivory]],{flush:true});for(let i=0;i<9;i++)B(black,-77.8-.34*(9-i),-77.75,3.6+.17*i,3.6+.17*(i+1),-27.5-.12*(9-i),-23.5+.12*(9-i));B(m.brass,-80.2,-79.5,3.6,4.7,-12.6,-8.6);B(black,-80.3,-79.4,4.7,4.76,-12.7,-8.5);B(m.wood,-77.85,-77.72,3.6,10.4,-13.4,-7.8);B(m.brown,-77.9,-77.84,5.2,8,-12.4,-8.8);for(const z of[-12.9,-8.3]){B(m.brass,-78,-77.84,5.6,5.7,z-.05,z+.05);B(m.glow,-78.1,-77.9,5.7,6.1,z-.1,z+.1);}
  // Renaissance: a portal of silver ribs in the lobby glass, the name on the stone beam over it, three flagpoles (July 2021).
  {const x=105.2,z=-21.6;for(let i=0;i<23;i++){const y=.1+.17*i;if(y>3)B(m.chrome,x-.1,x+.42,y,y+.1,z-3.1,z+3.1);else for(const e of[-1,1])B(m.chrome,x-.1,x+.42,y,y+.1,z+e*2.65-.45,z+e*2.65+.45);}B(m.shade,x-.04,x+.3,.1,4,z-3.05,z-2.25);B(m.shade,x-.04,x+.3,.1,4,z+2.25,z+3.05);B(m.shade,x-.04,x+.3,3.05,4,z-3.05,z+3.05);doors(x-.05,.1,z,pi/2,4.4,2.9,4);
    B(m.brass,94,94.6,.1,1.25,-24,-19);for(let i=0;i<5;i++){B(m.brown,90.12,90.2,.9,3.5,-24.6+1.3*i,-23.6+1.3*i);B(m.glow,90.2,90.26,3.1,3.2,-24.4+1.3*i,-23.8+1.3*i);}for(const[x,z]of[[101.5,-24.2],[101.5,-19],[98,-24.2]]){tube(body,m.brass,x,.9,z,.03,1.5,.03,8);tube(body,m.glow,x,1.75,z,.2,.3,.13,12);}}
  say("R",roman,500,[107.9,5.72,-20.6],pi/2,.92,.92,"#33322f",{depth:.08,off:.06});say("RENAISSANCE",roman,500,[107.9,4.99,-20.6],pi/2,.34,3,"#33322f",{depth:.06});say("HARBOUR VIEW HOTEL HONG KONG",roman,500,[107.9,4.53,-20.6],pi/2,.23,4.5,"#33322f",{depth:.05});
  for(let z=-8;z>-46;z-=1.9)for(let x=91;x<107.5;x+=1.9)if((x>105.5||z<-26.6)&&x<107+Math.min(0,z+29.2)*.971)K.spot(x,4.18,z,.085,m.lampR);
  for(let z=28;z>-5;z-=2.4)for(const x of[103,105])K.spot(x,4.18,z,.085,m.lampR);
  for(const[x,z]of[[105.5,-38],[103.5,-42],[101,-45.5],[105.8,-42.5]])K.spot(x,15.68,z,.12);
  // Flag of the Region: on red a white bauhinia three fifths of the height across; five petals all curled the same way, in
  // each a red star and a red line that runs out to it (rf21, and the pattern in the Regional Flag Ordinance).
  const flag=hk.canvas(576,384,(c,w,h)=>{c.fillStyle="#c8152d";c.fillRect(0,0,w,h);c.fillStyle="#e9e6e0";c.fillRect(0,0,12,h);c.translate(w/2+6,h/2);const R=h*.3;c.scale(R,-R);
      for(let i=0;i<5;i++){c.save();c.rotate(-i*2*pi/5);c.fillStyle="#ffffff";c.beginPath();c.moveTo(0,.03);c.bezierCurveTo(-.10,.20,-.37,.34,-.36,.62);c.bezierCurveTo(-.35,.86,-.10,.98,.17,1);c.bezierCurveTo(.09,.93,.10,.86,.17,.76);c.bezierCurveTo(.30,.56,.17,.24,0,.03);c.fill();
        c.strokeStyle="#c8152d";c.lineWidth=.026;c.beginPath();c.moveTo(0,.06);c.bezierCurveTo(-.10,.20,-.16,.34,-.11,.50);c.stroke();
        c.fillStyle="#c8152d";c.beginPath();for(let k=0;k<10;k++){const a=pi/2+k*pi/5,q=k%2?.034:.088;c.lineTo(-.085+q*Math.cos(a),.615+q*Math.sin(a));}c.closePath();c.fill();c.restore();}}),red=mat("#ffffff",.85,0,{map:flag,emissive:"#ffffff",emissiveMap:flag,emissiveIntensity:.24,side:T.DoubleSide}),cloth=mat("#c8152d",.85,0,{emissive:"#c8152d",emissiveIntensity:.24,side:T.DoubleSide});K.lights.push([red,.24,.04],[cloth,.24,.04]); // daylight comes through the cloth
  // Three poles close together beside the big column, a large flag on the first.
  // Behind the first hangs a second red flag, lower on the third pole: what it shows is hidden in the photograph, so it stays plain.
  [-35.65,-36.2,-36.75].forEach((z,i)=>{const x=107.05;tube(body,m.white,x,7.1,z,.1,14.2,.06,12);tube(body,m.chrome,x,14.26,z,.2,.1,.14,16);if(i===1)return;const g=new T.PlaneGeometry(4.6,3.05,32,10),p=g.attributes.position;for(let j=0;j<p.count;j++){const u=p.getX(j)+2.3,v=p.getY(j),f=Math.min(1,u/.9);p.setXYZ(j,u*.94,v-u*(i?.34:.17)-.06*Math.sin(u*2.4)*f,f*(.2*Math.sin(u*2.9+v*.7)+.05*Math.sin(u*7+v*1.6)));}g.computeVertexNormals();const o=new T.Mesh(g,i?cloth:red);o.castShadow=true;o.position.set(x+.05,i?10.4:12.55,z);o.rotation.y=pi/2-.35;body.add(o);});
  {const box_=mat("#a29c88",.95,0);B(box_,107.5,108.4,.05,1.4,-35.4,-33.6);B(m.rail,108.4,108.42,.1,1.35,-34.52,-34.5);}
  B(mat("#1f5fae",.5,0),107.24,107.3,2.45,2.99,-34.5,-33.6);say("Private Road",hei,600,[107.3,2.83,-34.05],pi/2,.1,.68,"#f2f4f6",{depth:0,off:0});say("私家路",hei,700,[107.3,2.62,-34.05],pi/2,.13,.42,"#f2f4f6",{depth:0,off:0});
  // Office tower: the address on a round granite column beside the dark glass doors (July 2020).
  {const a=pi*.25,r=1.02,cx=92.14,cz=43.57;K.address={a,r,cx,cz};const at=y=>[cx+r*Math.sin(a),y,cz+r*Math.cos(a)];
    say("OFFICE TOWER",roman,400,at(2.5),a,.15,1.25,"#3a3d42",{off:.03,depth:.02,shade:0,spacing:.06});say("CONVENTION PLAZA",roman,400,at(2.27),a,.1,1.1,"#3a3d42",{off:.03,depth:.02,shade:0,spacing:.06});say("1 HARBOUR ROAD",roman,400,at(2.07),a,.1,1.02,"#3a3d42",{off:.03,depth:.02,shade:0,spacing:.06});say("會展廣場辦公大樓",ming,500,at(1.82),a,.16,1.25,"#3a3d42",{off:.03,depth:.02,shade:0,spacing:.06});say("港灣道1號",ming,700,at(1.56),a,.12,.6,"#3a3d42",{off:.03,depth:.02,shade:0,spacing:.06});}
  // ---- Where the footbridges arrive: glass doors under a brown sign (Fleming Road, July 2020 to September 2026), marble hall ----
  const hallway=(x0,x1,z0,z1,y,h)=>{flat(m.floor,[[x0,z0],[x1,z0],[x1,z1],[x0,z1]],y+.03);flat(m.ceiling,[[x0,z0],[x1,z0],[x1,z1],[x0,z1]],y+h-.05,{down:true});};
  {const x=[103.6,107.3],z=[18.8,24.5],y=7.5;flat(m.redfloor,[[x[0],z[0]],[x[1],z[0]],[x[1],z[1]],[x[0],z[1]]],y+.03);flat(m.beige,[[x[0],z[0]],[x[1],z[0]],[x[1],z[1]],[x[0],z[1]]],y+2.85,{down:true});
    wall([x[0],z[1]],[x[0],z[0]],[[y,y+2.9,m.beige]],{flush:true});wall([x[0],z[0]],[x[1],z[0]],[[y,y+2.9,m.wood]],{flush:true});wall([x[1],z[1]],[x[0],z[1]],[[y,y+2.9,m.wood]],{flush:true});
    // Lit posters on the back wall, a round-ended board on the right.
    for(const[a,b,k]of[[22.3,23.3,m.wood],[20.8,21.8,m.screen]]){B(m.leafdark,103.6,103.66,y+.65,y+2.25,a,b);B(k,103.66,103.71,y+1.15,y+2.15,a+.08,b-.08);B(m.cool,103.66,103.71,y+.75,y+1,a+.15,b-.15);}B(m.brown,103.6,103.66,y+.9,y+2.2,19.3,19.9);
    doors(107.35,y+.02,21.65,pi/2,5.6,2.38,6);for(const u of[19.5,21.6,23.7])for(const v of[104.6,106.2])K.spot(v,10.33,u,.1);}
  // The sign over them fills the opening (11 September 2026): what it says in the words of that day.
  const brown=mat("#4f4239",.5,0,{emissive:"#40352d",emissiveIntensity:.35}),paint=m.cool;B(brown,107.6,107.83,9.9,11.2,18.7,24.6);
  {const X=107.83,L=(text,font,y,z,h,w,weight=500)=>say(text,font,weight,[X,y,z],pi/2,h,w,"#f4efe6",{depth:.012,off:.004,light:"face"}),left=(text,font,y,z,h,w,o)=>L(text,font,y,z-w/2,h,w,o);
    const arrow=(y,z,s)=>{B(paint,X,X+.012,y-.012,y+.012,z-.13,z+.13);for(const e of[-1,1])beam(body,paint,[X+.006,y,z+s*.13],[X+.006,y+e*.08,z+s*.05],.012,.026);};
    L("Convention Plaza",hum,10.66,21.65,.17,1.3);L("會展廣場",hei,10.37,21.65,.2,1.1,700);for(const y of[10.87,10.16])B(paint,X,X+.01,y,y+.014,20.9,22.4);for(const z of[20.62,22.68])B(paint,X,X+.01,10,11.1,z-.007,z+.007);
    [["HKCEC","香港會議展覽中心",.4,1.02],["Convention Plaza Apartments","會景閣",1.04,.42],["Grand Hyatt Hong Kong","香港君悅酒店",.98,.74],["Wan Chai Station","灣仔站",.72,.4]].forEach(([a,b,w,v],i)=>{const y=11.06-.285*i;left(a,hum,y,23.86,.075,w);left(b,hei,y-.125,23.86,.105,v,600);arrow(y-.06,24.1,1);});
    left("Office Tower",hum,11.02,20.12,.085,.55);left("辦公大樓",hei,10.88,20.12,.11,.52,600);arrow(10.95,20.38,1);{const o=new T.Mesh(new T.CircleGeometry(.12,24),m.gold);o.position.set(X+.006,10.95,19.3);o.rotation.y=pi/2;body.add(o);}L("P",hum,10.95,19.3,.13,.09,700);
    left("Renaissance Harbour View Hotel",hum,10.38,20.12,.08,1.1);left("Hong Kong",hum,10.26,20.12,.08,.42);left("萬麗海景酒店",hei,10.12,20.12,.11,.76,600);arrow(10.28,20.38,-1);
    for(const z of[24.48,24.38,18.92,18.82])for(let i=0;i<9;i++)B(paint,X,X+.01,10.02+.13*i,10.055+.13*i,z-.018,z+.018);}
  hallway(78.34,86.16,42.3,46.68,6.1,3.33);wall([78.34,42.3],[86.16,42.3],[[6.1,9.42,m.beige]],{flush:true});wall([78.34,46.68],[78.34,42.3],[[6.1,9.42,m.wood]],{flush:true});wall([86.16,42.3],[86.16,46.68],[[6.1,9.42,m.wood]],{flush:true});for(const[u,k]of[[79.4,m.wood],[81.7,m.screen],[84,m.wood]]){B(m.leafdark,u,u+1.1,6.8,8.5,42.31,42.36);B(k,u+.08,u+1.02,7.3,8.42,42.36,42.41);}doors(82.25,6.13,46.5,0,7.3,2.55,6);for(let x=79.5;x<86;x+=2.1)K.spot(x,9.24,44.6,.1);
  // ---- Car park door on Harbour Road, lorry bays, lamps under the link and the western overhang ----
  for(const x of[64,66,68])K.spot(x,3.98,44,.14,m.cool);box(body,m.gold,65.85,3.6,46.4,6.4,.18,.1);B(m.concrete,65.7,66,0,.16,41.2,46.8);
  for(let z=-54;z>-150;z-=7.5)for(let x=-34;x<78;x+=9.3)if(z>-112||x<60)K.spot(x,8.55,z,.2,m.gold);
  for(let z=-40;z<22;z+=4.4)for(const x of[-97.5,-100.3])K.spot(x,19.08,z,.16);for(let z=-36;z<22;z+=3.4)K.spot(-90.6,10.56,z,.12);
}});
