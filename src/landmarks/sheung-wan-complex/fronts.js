// The lower storeys of the three street fronts, where the building steps in and out: the market gate on
// Bonham Strand, the stacked balconies on Queen's Road Central and the bands on Morrison Street.
// Heights are the real ones, passed through NE, SE or SW (see sheung-wan-complex.js).
(window.SHEUNG_WAN_COMPLEX??={}).fronts=ctx=>{
  const {map,M,NE,SE,SW,up,R,towers,quad,box,fbox,plate,beam,tube,outline,skin,ledge,cap,face,SPRING,picture,board,place,letter,white,print,lit}=ctx;
  const [east,north,south,west]=towers,tile=(c,round)=>round?M.white:M.beige;
  const strip=(f,g,u0,u1,y,d0,d1)=>fbox(f,g,M.lamp,u0,u1,y,y+.07,d0,d1);
  // A row of floodlights on brackets over a name board.
  const floods=(f,us,y,d)=>{for(const u of us){fbox(f,"signs_lights",M.grille,u-.02,u+.02,y,y+.95,d-.3,d-.26);fbox(f,"signs_lights",M.grille,u-.02,u+.02,y+.93,y+.97,d-.3,d+.55);fbox(f,"signs_lights",M.trim,u-.2,u+.2,y+.8,y+.92,d+.42,d+.68);}};
  // Handrail: posts and two bars between points at the walking surface.
  const handrail=(g,pts,h=.95,bars=[.5,1],m=M.steel,post=m)=>{for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],len=Math.hypot(b[0]-a[0],b[2]-a[2]),n=Math.max(1,Math.round(len/1.3)),lerp=t=>a.map((x,k)=>x+(b[k]-x)*t);
    for(const k of bars)if(!map||k===1||k===bars[0])tube(g,m,[a[0],a[1]+h*k,a[2]],[b[0],b[1]+h*k,b[2]],k===1?.026:.018,map?4:k===1?8:5);
    if(!map)for(let j=0;j<=n;j++){const p=lerp(j/n);if(post)tube(g,post,p,[p[0],p[1]+h,p[2]],.022,6);}}};
  // Canvas awning: a slope that sags a little between its arms, a hanging valance, closed cheeks.
  const awning=(g,f,m,u0,u1,y0,y1,d0,d1)=>{const F=face[f],n=map?1:Math.max(2,Math.round((u1-u0)/.8)),P=(i,t)=>{const u=u0+(u1-u0)*i/n;return F.at(u,y0+(y1-y0)*t-(i%2&&!map?.035*Math.sin(t*3.14):0),d0+(d1-d0)*t);},up=F.n.map(q=>q*.35);up[1]=1;
    for(let i=0;i<n;i++){for(const [a,b] of map?[[0,1]]:[[0,.5],[.5,1]])quad(g,m,P(i,a),P(i+1,a),P(i+1,b),P(i,b),up);const a=P(i,1),b=P(i+1,1),l=.22+(i%2)*.03;quad(g,m,a,b,[b[0],b[1]-l,b[2]],[a[0],a[1]-l,a[2]],F.n);}
    for(const [i,s] of [[0,-1],[n,1]]){const a=P(i,0),b=P(i,1);quad(g,m,a,b,[b[0],b[1]-.22,b[2]],null,F.r.map(q=>q*s));}};
  Object.assign(ctx,{handrail,awning});

  // ==== Bonham Strand (north-east): the market gate ====================================================
  {
    const g="gate",Y=NE,p=R(-10.5,10.5,-32.4,-26,2.1,"sw");
    const band=R(-10.7,10.75,-28.85,-24,2,"sw");
    skin(g,band,[20.4,22.9].map(up),()=>M.white);ledge(g,M.trim,band,up(22.6),up(23.1),.14);cap(g,M.soffit,band,up(20.4),0,true);cap(g,M.trim,band,up(23.1),.14);
    fbox("ne",g,M.dark,-11.7,11.7,Y(13),up(20.6),24,25.2);
    // Terrace behind the louvred screen.
    fbox("ne",g,M.inner,-10.4,10.4,Y(13),Y(13.3),24,32);
    const screen=[[-10.6,30.2],[-8.5,32.4],[8.5,32.4],[10.6,30.2]],F=face.ne,y0=Y(13.35),y1=up(17.2),n=map?12:23;
    for(let s=0;s<3;s++){const [a,b]=[screen[s],screen[s+1]];
      for(let i=0;i<n;i++){const y=y0+(i+.5)*(y1-y0)/n;beam(g,M.grille,F.at(a[0],y,a[1]),F.at(b[0],y,b[1]),.09,(y1-y0)/n*.44);}
      for(const y of [y0+.06,y1])beam(g,M.grille,F.at(a[0],y,a[1]),F.at(b[0],y,b[1]),.16,.14);}
    for(const u of [-10.6,-8.5,-6.05,-3.85,-1.6,.1,1.75,4,6.3,8.5,10.6]){const d=Math.abs(u)>9?30.2:32.4;fbox("ne",g,M.grille,u-.06,u+.06,y0,y1,d-.12,d+.06);}
    // Ducts and tanks standing behind the screen.
    for(const [u,w,h] of [[-8,2.2,2.3],[-4.6,2.8,1.8],[-.6,3.4,2.5],[3.6,2.6,1.9],[7.4,2.4,2.4]])fbox("ne",g,M.panel,u-w/2,u+w/2,Y(13.3),Y(13.3)+h,27,29.6);
    // The gate itself.
    const ys=[2.3,3,6.7,8.75,11.9,13.3].map(Y),open={f:"ne",u0:-4.85,u1:5.15,y0:Y(3),y1:Y(10.4),depth:.55,side:M.beige};
    skin(g,p,ys,tile,[open]);
    skin(g,p,[Y(13.3),Y(13.9)],tile,[],w=>w.f!=="ne");
    for(const s of [-1,1]){const a=s*8.4,b=s*7.7;quad(g,M.beige,F.at(a,Y(13.3),32.4),F.at(b,Y(13.3),32.4),F.at(a,Y(13.9),32.4),null,F.n);quad(g,M.beige,F.at(a,Y(13.9),32.4),F.at(b,Y(13.3),32.4),F.at(b,Y(13.3),30.6),F.at(a,Y(13.9),30.6),[s*.5,.8,0]);}
    for(const s of [-1,1])fbox("ne",g,M.white,s*8.4,s*10.2,Y(13.3),Y(13.88),28.4,30.7);
    ledge(g,M.trim,p,Y(1.75),Y(2.3),.14);
    skin(g,{...p,x0:p.x0+.1,x1:p.x1-.1,z0:p.z0+.1},[0,Y(1.75)],()=>M.brown);
    // Behind the opening: two floors of the market seen past the crossing escalators.
    const back=22.4,ceil=Y(10.4);
    fbox("ne",g,M.step,-10,10,Y(2.8),Y(3),back,31.9);fbox("ne",g,M.soffit,-10,10,ceil,ceil+.2,back,31.9);
    fbox("ne",g,M.beige,-10,10,Y(3),ceil,back-.2,back);for(const s of [-1,1])fbox("ne",g,M.beige,s*9.9,s*10,Y(3),ceil,back,31.8);
    fbox("ne",g,M.white,-9.9,9.9,Y(6),Y(6.45),back,27.4);fbox("ne",g,M.beige,-9.9,9.9,Y(6.45),Y(7.4),27.25,27.4);
    picture("ne",g,"upper",-9.8,9.8,Y(6.45),ceil-.05,back+.06,lit);picture("ne",g,"stalls",-9.8,9.8,Y(3),Y(5.95),back+.06,lit);
    for(let i=0;i<7;i++)fbox("ne",g,M.steel,-8.8+i*2.8,-6.9+i*2.8,Y(7.4),Y(7.4)+.06,27.2,27.45);
    for(let u=-6;u<7;u+=1.75){strip("ne",g,u,u+1.3,ceil-.57,26.42,26.58);strip("ne",g,u,u+1.3,Y(6)-.07,24.4,24.55);}
    // Tubes close behind the lintel, a pair turned here and there.
    for(let i=0;i<8;i++)strip("ne",g,-4.7+i*1.24,-3.75+i*1.24,ceil-.13,31.2,31.27);
    fbox("ne",g,M.soffit,-9.9,9.9,ceil-.5,ceil,26.3,26.7);
    // Escalators in grey metal: a level run at the top, then down across the opening.
    const bend=(q,r)=>{const o=[q[0]];for(let i=1;i<q.length-1;i++){const [p,c,n]=[q[i-1],q[i],q[i+1]],to=a=>{const l=Math.abs(a[0]-c[0]),k=Math.min(r/l,.48);return c.map((x,j)=>x+(a[j]-x)*k);},A=to(p),B=to(n),m=map?3:7;
      for(let j=0;j<=m;j++){const t=j/m;o.push(c.map((x,k)=>A[k]*(1-t)**2+x*2*t*(1-t)+B[k]*t*t));}}o.push(q.at(-1));return o;};
    const flight=(s,d)=>{const w=[d-.7,d+.7],q=bend([[-6.5,Y(6.1),Y(8.6)],[-2.9,Y(6.1),Y(8.6)],[3.2,Y(2.2),Y(4.7)],[5.2,Y(1.2),Y(3.4)]],.85);let run=0;
      for(let i=0;i<q.length-1;i++){const [u0,a0,b0]=q[i],[u1,a1,b1]=q[i+1],P=(u,y,e)=>F.at(s*u,y,e),l=Math.hypot(u1-u0,b1-b0),t=[run/3,(run+l)/3],uv=[[t[0],0],[t[1],0],[t[1],1],[t[0],1]];
        const slope=[(b1-b0)*s,(u1-u0)].map(x=>x/l);run+=l;
        for(const [e,m] of [[w[1],1],[w[0],-1]])quad(g,M.clad,P(u0,a0,e),P(u1,a1,e),P(u1,b1,e),P(u0,b0,e),[0,0,-m],uv);
        quad(g,M.clad,P(u0,a0,w[0]),P(u1,a1,w[0]),P(u1,a1,w[1]),P(u0,a0,w[1]),[slope[0]*-1,-slope[1],0],uv);
        const f=.95;quad(g,M.grille,P(u0,b0-f,w[0]),P(u1,b1-f,w[0]),P(u1,b1-f,w[1]),P(u0,b0-f,w[1]),[0,1,0]);
        for(const e of [w[1]-.05,w[0]+.05])beam(g,M.grille,P(u0,b0+.02,e),P(u1,b1+.02,e),.09,.07);
        // A dark line under the parapet, and the joints of the sheets.
        if(!map){beam(g,M.grille,P(u0,b0-.98,w[1]+.004),P(u1,b1-.98,w[1]+.004),.016,.016);const n=Math.max(1,Math.round(l/1.25));if(l>.5)for(let j=0;j<n;j++){const k=(j+.5)/n,u=u0+(u1-u0)*k,a=a0+(a1-a0)*k,b=b0+(b1-b0)*k;beam(g,M.grille,P(u,a,w[1]+.004),P(u,b,w[1]+.004),.016,.016);}}}};
    flight(1,30.7);flight(-1,28.9);
    // Rail along the foot of the opening.
    for(const y of [3.05,3.85])fbox("ne",g,M.panel,-4.85,5.15,Y(y),Y(y)+.06,32,32.06);
    for(let u=-4.8;u<5.1;u+=map?.6:.15)fbox("ne",g,M.panel,u-.014,u+.014,Y(3.05),Y(3.85),32.01,32.05);
    // Foot of the gate: dark vents under sloping metal hoods, low tiled walls before them.
    for(const [a,b] of [[-8,-3.6],[-1.8,3]]){fbox("ne",g,M.dark,a,b,.35,Y(1.1),32.3,32.34);const m=F;
      quad(g,M.clad,m.at(a,Y(1.62),32.36),m.at(b,Y(1.62),32.36),m.at(b,Y(1.05),32.95),m.at(a,Y(1.05),32.95),[0,.7,-.7]);quad(g,M.clad,m.at(a,Y(1.6),32.34),m.at(b,Y(1.6),32.34),m.at(b,Y(1.03),32.93),m.at(a,Y(1.03),32.93),[0,-.7,.7]);}
    fbox("ne",g,M.brown,-8.5,-1.8,0,.95,33.5,33.75);fbox("ne",g,M.coping,-8.55,-1.75,.95,1.02,33.45,33.8);
    for(const u of [-8.5,-1.95])fbox("ne",g,M.brown,u,u+.2,0,.95,32.3,33.5);
    fbox("ne",g,M.brown,4.5,8,0,1.52,33,33.25);fbox("ne",g,M.coping,4.45,8.05,1.52,1.59,32.95,33.3);for(const u of [4.5,7.8])fbox("ne",g,M.brown,u,u+.2,0,1.52,32.3,33);
    floods("ne",[-4.3,-1.5,1.6,4.6],up(17.35),32.2);
    // North tower: tiled plinth and its green service gates.
    skin("base",{...north.p,x0:north.p.x0+.05,x1:north.p.x1-.05,z0:north.p.z0+.05},[0,NE(3.4)],()=>M.brown,[{f:"ne",u0:14,u1:19.4,y0:0,y1:2.7,depth:.5,back:M.gate}]);
    skin("base",{...east.p,x0:east.p.x0+.05,x1:east.p.x1-.05,z0:east.p.z0+.05},[0,NE(3.4)],()=>M.brown);
  }

  // ==== Queen's Road Central (south-west): balconies one above the other ==================================
  {
    const g="terraces",Y=SW,S=face.sw;
    const eaves=R(-11,11,24,29.5,2,"ne"),town=R(-11,11,24,29.6,2,"ne"),food=R(-9.35,9.35,22,27.4,1.6,"ne");
    ledge(g,M.lattice,eaves,up(20.2),up(20.8),.1);cap(g,M.soffit,eaves,up(20.2),0,true);cap(g,M.lattice,eaves,up(20.8),.1);
    fbox("sw",g,M.dark,-11.2,11.2,up(18.2),up(20.4),24,25.4);
    skin(g,town,[15.4,16.1,18,18.7].map(Y),(c,round)=>round?M.white:M.beige);ledge(g,M.trim,town,Y(18.05),Y(18.7),.16,.3);ledge(g,M.trim,town,Y(15.4),Y(15.95),.14);
    cap(g,M.soffit,town,Y(15.4),0,true);cap(g,M.deck,town,Y(18.1));
    for(const u of [-7.6,-5,-2.5,0,2.5,5,7.6])fbox("sw",g,M.dark,u-.12,u+.12,up(18.7),up(20.2),26.6,26.85);
    floods("sw",[-7.8,-5.2,-2.6,0,2.6,5.2,7.8],up(18.7),29.2);
    // Cooked-food terrace: open to the street, lit from its ceiling.
    skin(g,food,[11,13.4].map(Y),(c,round)=>round?M.porchWhite:M.porch);cap(g,M.soffit,food,Y(11),0,true);cap(g,M.step,food,Y(13.05));ledge(g,M.trim,food,Y(13.25),Y(13.4),.05,.22);
    fbox("sw",g,M.soffit,-11.4,11.4,Y(11),Y(13.05),20.6,25);
    fbox("sw",g,M.brown,-11.4,11.4,Y(13.05),Y(15.4),20.6,21.2);fbox("sw",g,M.soffit,-11.4,11.4,Y(15.4),Y(15.4)+.2,20.6,24.1);
    for(const u of [-8.3,-4.6,4.6,8.3])fbox("sw",g,M.soffit,u-.4,u+.4,Y(13.05),Y(15.4),24.6,25.4);
    for(const [a,b] of [[-7.8,-5.2],[-3.6,3.6],[5.2,7.8]])fbox("sw",g,M.dark,a,b,Y(13.05),Y(14.9),21.2,21.25);
    for(let i=0;i<6;i++)strip("sw",g,-8.8+i*3.1,-7.6+i*3.1,Y(15.4)-.07,23.4,23.55);
    for(let i=0;i<5;i++)fbox("sw",g,M.lamp,-7.3+i*3.6,-7.2+i*3.6,Y(15.4)-.07,Y(15.4),25.6,27.2);
    for(const k of [.55,.95])for(const [a,b] of [[-7.7,-3.9],[3.7,7.7]])fbox("sw",g,M.steel,a,b,Y(13.4)+k-.55,Y(13.4)+k-.5,27,27.05);
    // Market porch: two piers and a lintel, the wide stair going up between them.
    const o={f:"sw",u0:-2.9,u1:2.8,y0:0,y1:Y(9.1),depth:5.2,side:M.beige},porch=R(-5.35,5.2,20.6,26.4,.01,"ne");
    skin(g,porch,[0,5.85,8.1,11].map((y,i)=>i?Y(y):0),()=>M.porch,[o]);
    // First-floor market on both sides: small rounded balconies, open above, lit inside.
    for(const [a,b,om] of [[-9.35,-5.35,"ne se"],[5.95,9.4,"ne nw"]]){
      const q=R(a,b,22,27.4,1.2,om),w=a<0?-11.4:5.2,e=a<0?-5.35:11.5;
      skin(g,q,[5.85,8.15].map(Y),tile);cap(g,M.soffit,q,Y(5.85),0,true);cap(g,M.coping,q,Y(8.15));
      fbox("sw",g,M.soffit,w,e,Y(5.7),Y(5.9),20.6,25);fbox("sw",g,M.beige,w,e,Y(5.9),Y(7.2),24.6,24.75);
      fbox("sw",g,M.beige,w,e,Y(5.9),Y(11),20.6,20.7);
      strip("sw",g,(a+b)/2-1.4,(a+b)/2+1.4,Y(11)-.07,24.4,24.55);strip("sw",g,(a+b)/2-1.2,(a+b)/2+1,Y(11)-.07,22.4,22.55);
      picture("sw",g,"upper",w+.3,e-.3,Y(6.2),Y(10.6),20.76,lit,a<0?[.02,.4]:[.5,.88]);
    }
    fbox("sw",g,M.beige,9.4,11.6,Y(5.85),Y(11),23.4,24);
    fbox("sw",g,M.beige,-11.5,-9.35,Y(5.85),Y(11),23.4,24);
    // Ground floor on both sides of the stair: the market itself, a few metres deep under warm tubes (2021-11, 2021-09).
    const low=Y(5.7),bay=(a,b,part)=>{fbox("sw",g,M.soffit,a,b,low-.12,low,21.3,26.3);picture("sw",g,"stalls",a,b,0,low-.1,21.36,lit,part);
      for(const [u,s] of [[a+.07,1],[b-.07,-1]]){const [c0,c1,c2]=ctx.uvOf("stalls"),k=c0[0]+(c1[0]-c0[0])*.4;quad(g,lit,S.at(u,0,21.3),S.at(u,0,26.3),S.at(u,low,26.3),S.at(u,low,21.3),[s,0,0],[c0,[k,c0[1]],[k,c2[1]],[c0[0],c2[1]]]);}
      for(const z of [22.4,23.9,25.4])for(let u=a+.5;u<b-1.3;u+=2.1)strip("sw",g,u,u+1.25,low-.42,z,z+.07);};
    bay(5.2,11.6,[0,.54]);bay(-11.5,-5.35,[.48,1]);
    fbox("sw",g,M.brown,5.2,9.6,2.42,Y(5.85),26.1,26.4);fbox("sw",g,M.brown,9.6,11.7,0,1.9,26.5,26.8);fbox("sw",g,M.coping,9.55,11.7,1.9,1.97,26.46,26.84);fbox("sw",g,M.brown,9.6,9.95,1.97,Y(5.85),26.1,26.4);
    fbox("sw",g,M.brown,-11.5,-9.4,0,Y(5.85),23.6,24.4);fbox("sw",g,M.brown,-9.4,-5.35,2.6,Y(5.85),26.1,26.4);
    quad(g,M.brown,S.at(-9.4,0,26.9),S.at(-5.7,0,26.9),S.at(-5.7,.55,26.9),S.at(-9.4,1.15,26.9),S.n);quad(g,M.coping,S.at(-9.4,1.15,26.7),S.at(-5.7,.55,26.7),S.at(-5.7,.55,26.92),S.at(-9.4,1.15,26.92),[.16,1,0]);quad(g,M.brown,S.at(-9.4,0,26.7),S.at(-5.7,0,26.7),S.at(-5.7,.55,26.7),S.at(-9.4,1.15,26.7),[0,0,-1]);
    handrail(g,[S.at(-7.1,0,27.05),S.at(-5.5,0,27.05)],1,[.2,.45,.7,1]);
    // Counters behind stacked boxes and crates.
    for(const [u,z,w,h,p] of [[6.3,24.6,1.5,.8,0],[8.3,24.9,1.6,.72,.3],[10.4,24.3,1.6,.85,.6],[7.2,22.7,2.2,1.5,.1],[10.2,22.6,2,1.3,.45],[-6.6,23.6,1.5,.8,.5],[-8.5,24.1,1.3,.8,.2],[-7.5,22.5,2.4,1.4,.35]]){fbox("sw",g,M.shelf,u-w/2,u+w/2,0,h,z-.4,z+.4);picture("sw",g,"front",u-w/2+.02,u+w/2-.02,.03,h-.02,z+.46,lit,[p,p+Math.min(.4,w*.17)]);}
    for(const [a,b] of [[-5.35,-2.95],[2.85,5.2]])for(const [h0,h1,z] of [[0,1.95,29],[2.02,2.9,28.2],[2.97,3.6,27.3]]){fbox("sw",g,M.brown,a,b,h0,h1,26.4,z);fbox("sw",g,M.coping,a-.03,b+.03,h1,h1+.07,26.4,z+.03);}
    board("sw","notes",3.15,4.95,.62,1.5,29.12,M.steel,.12);
    // Stair: two flights side by side, a double rail down the middle.
    const land=Y(5.6),n=20,z0=29.2,z1=23.4;for(let i=0;i<n;i++)box(g,M.step,-2.9,2.8,i*land/n,(i+1)*land/n,21,z0-i*(z0-z1)/n,"d");
    if(!map)for(let i=0;i<n;i++)box(g,M.grille,-2.88,2.78,(i+1)*land/n-.004,(i+1)*land/n+.006,z0-i*(z0-z1)/n-.05,z0-i*(z0-z1)/n+.004,"dnew");
    // String wall in the middle with a double brass rail, a single one half way up each flight, one on either wall.
    for(const [x,s] of [[-.16,-1],[.16,1]])quad(g,M.salmon,[x,0,z0+.12],[x,land,z1],[x,land+.18,z1],[x,.36,z0+.12],[s,0,0]);
    quad(g,M.salmon,[-.16,.36,z0+.12],[.16,.36,z0+.12],[.16,land+.18,z1],[-.16,land+.18,z1],[0,.8,.55]);box(g,M.salmon,-.16,.16,0,.36,z0+.1,z0+.13);
    for(const x of [-.12,.12])handrail(g,[[x,.4,z0],[x,land+.18,z1]],.8,[1],M.brass,M.steel);for(const x of [-1.5,1.45])handrail(g,[[x,.15,z0],[x,land,z1]],.95,[1],M.brass,M.steel);
    for(const x of [-2.82,2.72])handrail(g,[[x,.15,z0-.1],[x,land,z1]],.9,[1],M.brass,null);
    fbox("sw",g,M.soffit,-2.9,2.8,land,Y(9.1),21.1,21.2);for(const z of [22.6,24.6])strip("sw",g,-1.6,1.5,Y(9.1)-.07,z,z+.12);
    // Canopy before the porch.
    const cy=Y(7.4);box(g,M.canopyGlass,-3.4,3.7,cy+.09,cy+.12,26.4,29.9);
    for(const [a,b,c,d] of [[-3.42,3.72,29.8,29.92],[-3.42,-3.32,26.4,29.8],[3.62,3.72,26.4,29.8]])box(g,M.signbox,a,b,cy-.1,cy+.08,c,d);
    for(const z of [27.3,28.6])box(g,M.steel,-3.32,3.62,cy-.07,cy+.06,z-.035,z+.035);for(const x of [-1.6,.15,1.9])box(g,M.steel,x-.03,x+.03,cy-.06,cy+.06,26.4,29.8);
    for(const x of [-3.12,3.02])tube(g,M.steel,[x,1.95,28.75],[x,cy-.05,28.75],.085,10);for(const x of [-2.2,.15,2.5])for(const z of [27.3,28.6])box(g,M.steel,x-.09,x+.09,cy-.24,cy-.07,z-.09,z+.09);
    tube(g,M.white,[3.95,cy-.12,28.4],[3.95,cy-.12,26.55],.06,8);tube(g,M.white,[3.95,cy-.12,26.55],[3.95,3.67,26.55],.06,8);


    // ---- Civic Centre entrance in the west tower.
    const e="entrances",W=west.D;
    skin("base",{...west.p,x0:west.p.x0+.1,x1:west.p.x1-.1,z1:west.p.z1-.1},[0,Y(6.6)],()=>M.brown,[{f:"sw",u0:-24.2+.7,u1:-14.3,y0:0,y1:Y(6.25),depth:3.6,side:M.coping,sill:M.step}]);
    picture("sw",e,"foyer",-23.5,-14.3,.62,Y(6.25),W-3.55,lit);plate("sw",e,M.pane,-23.5,-14.3,.62,Y(6.25),W-1.08);
    ledge(e,M.signbox,R(-25.5,-11.5,16.7,29.6,2,"ne"),Y(6.6),Y(8.6),.12);
    fbox("sw",e,M.signbox,-24.3,-13.8,Y(6.95),Y(8.4),W,W+1);fbox("sw",e,M.clad,-24,-14.2,Y(6.28),Y(6.92),W-.1,W+.35);
    for(let i=0;i<9;i++){const u=-23.6+i*1.17;fbox("sw",e,M.grille,u-.03,u+.03,Y(8.4),Y(8.4)+.16,W+.8,W+.86);fbox("sw",e,M.grille,u-.16,u+.16,Y(8.4)+.02,Y(8.4)+.22,W+.95,W+1.2);}
    const pf=.62;fbox("sw",e,M.step,-23.6,-14.3,0,pf,W-3.5,W+1.4);fbox("sw",e,M.step,-24.6,-13.2,0,pf,W,W+1.4);for(let i=0;i<4;i++)fbox("sw",e,M.step,-23.7,-19.05,0,pf*(4-i)/4,W+1.4,W+1.4+.32*(i+.01)+.3);
    fbox("sw",e,M.polish,-24,-14.2,Y(6.2),Y(6.3),W+.02,W+.36);
    // Glazing: doors on the left, tall panes to the right, a dark transom.
    for(const u of [-23.5,-22.65,-21.8,-20.1,-18.6,-17.2,-15.7,-14.35])fbox("sw",e,M.frame,u-.04,u+.04,pf,Y(6.25),W-1.12,W-1.02);
    fbox("sw",e,M.frame,-23.5,-18.6,pf+2.42,pf+2.5,W-1.12,W-1);
    // Door pulls, notices on the panes, a counter within, the name lettered on the glass (2021-09).
    for(const u of [-22.76,-22.54,-20.9,-20.68])fbox("sw",e,M.steel,u-.02,u+.02,pf+.75,pf+1.75,W-1.02,W-.96);
    for(const [a,b,y,q,p] of [[-22.4,-21.95,1.35,.6,[.3,.51]],[-21.7,-21.1,1.3,.62,[.53,.75]],[-19.9,-18.75,1.25,.85,[.02,.29]]])picture("sw",e,"notes",a,b,pf+y,pf+y+q,W-1.04,print,p);
    fbox("sw",e,M.kerb,-20.6,-16,pf,pf+1.05,W-3.1,W-2.7);fbox("sw",e,M.yellow,-20.65,-15.95,pf+1.05,pf+1.12,W-3.12,W-2.66);
    for(let i=0;i<7;i++)for(const z of [1.7,2.6])fbox("sw",e,M.lamp,-22.9+i*1.3,-22.74+i*1.3,Y(6.25)-.03,Y(6.25)-.012,W-z-.08,W-z+.08);
    place("sw",white,"civicZh",-18.4,-15.9,pf+2.62,pf+2.86,W-1.03);place("sw",white,"civicEn",-18.4,-15.9,pf+2.42,pf+2.56,W-1.03);
    // Two boards on posts behind the ramp, and the steel show-case at the head of the steps.
    for(const [a,b,y0,y1,p] of [[-20.1,-18.4,1.25,2.05,[.02,.29]],[-18.1,-17.3,.8,1.35,[.3,.51]]]){for(const u of [a+.08,b-.08])fbox("sw",e,M.steel,u-.025,u+.025,pf,pf+y1,W+.62,W+.67);fbox("sw",e,M.steel,a-.03,b+.03,pf+y0-.03,pf+y1+.03,W+.67,W+.7);picture("sw",e,"notes",a,b,pf+y0,pf+y1,W+.76,print,p);}
    fbox("sw",e,M.steel,-24.55,-23.25,pf,pf+.18,W+.25,W+.75);fbox("sw",e,M.greyDark,-24.55,-23.25,pf+.18,pf+2.3,W+.25,W+.72);for(const u of [-24.55,-23.29])fbox("sw",e,M.steel,u,u+.04,pf+.18,pf+2.3,W+.72,W+.84);for(const y of [.18,1.26,2.24])fbox("sw",e,M.steel,-24.55,-23.25,pf+y,pf+y+.06,W+.72,W+.84);
    picture("sw",e,"notes",-24.48,-23.32,pf+1.4,pf+2.18,W+.78,print,[.53,1]);picture("sw",e,"dark",-24.48,-23.32,pf+.3,pf+1.2,W+.78);
    // Ramp with stainless rails along the front.
    const ra=[-19,-11.6];quad(e,M.step,S.at(ra[0],pf,W+1.4),S.at(ra[1],.02,W+1.4),S.at(ra[1],.02,W+2.7),S.at(ra[0],pf,W+2.7),[.08,1,0]);
    quad(e,M.step,S.at(ra[0],0,W+2.7),S.at(ra[1],0,W+2.7),S.at(ra[1],.02,W+2.7),S.at(ra[0],pf,W+2.7),[0,0,1]);
    for(const z of [W+1.45,W+2.65])handrail(e,[[ra[0],pf,z],[ra[1],.02,z]],.95,[.3,.55,.78,1]);handrail(e,[[-19,pf,W+1.45],[-19,pf,W+2.65]],.95,[.3,.55,.78,1]);handrail(e,[[-23.65,pf,W+1.4],[-23.65,.1,W+2.6]],.95,[.3,.55,.78,1]);
    // Air-conditioners and pipes in the open bay over the name board.
    for(const [u,w,h,q] of [[-17.9,.85,.62,1.35],[-16.7,1,1.45,0],[-14.95,1,1.62,0]])fbox("sw",e,M.white,u-w/2,u+w/2,Y(8.75)+q,Y(8.75)+q+h,W-1.7,W-1.2);
    fbox("sw",e,M.beige,-23.2,-21.5,Y(8.7),Y(10.9),W-1.9,W-1.75);fbox("sw",e,M.beige,-18.7,-14.2,Y(8.7),Y(10.9),W-2.3,W-2.15);fbox("sw",e,M.grille,-22.75,-21.95,Y(8.7),Y(8.7)+1.7,W-1.75,W-1.72);
    for(const y of [.12,1.05])fbox("sw",e,M.steel,-16.05,-15.5,Y(8.75)+y,Y(8.75)+y+.04,W-1.3,W-1.26);for(const u of [-16.03,-15.52])fbox("sw",e,M.steel,u-.02,u+.02,Y(8.75),Y(8.75)+1.09,W-1.3,W-1.26);
    for(const [u,y] of [[-17.2,2.2],[-16.95,2.3],[-15.35,2.2]])tube(e,M.trim,[u,Y(8.75)+.5,W-2.05],[u,Y(8.75)+y,W-2.05],.03,5);
    for(const [t,u] of [[west,-18.55],[south,18.6]])for(const [a,b] of t===west?[[8.7,10.9],[13.6,15.4]]:[[8.1,10.1],[13.3,15.05]])fbox("sw",e,M.steel,u-.06,u+.06,Y(a),Y(b),t.D-.4,t.D-.28);

    // ---- Sports Centre lobby under the south tower.
    const D=south.D,H=Y(5.9),lob={f:"sw",u0:13.55,u1:23.5,y0:0,y1:H-.35,depth:2.4,side:M.dark,back:M.dark,sill:M.step};
    skin("base",{...south.p,x0:south.p.x0+.1,x1:south.p.x1-.1,z1:south.p.z1-.1},[0,H],()=>M.brown,[lob,{f:"se",u0:-19.5,u1:-17.9,y0:0,y1:2.3,depth:1.3,side:M.dark,back:M.dark,sill:M.step}]);
    // Porch: timber-coloured bands with the address on them, then a glass door before a dark hall (2022-08, 2021-09).
    // The strip across the top is polished metal; what looks like a display in it is a sign across the road.
    picture("sw",e,"wood",13.55,19.5,0,Y(5),D-2.3,print);for(let y=.55;y<Y(5);y+=.55)fbox("sw",e,M.grille,13.55,19.5,y-.012,y+.012,D-2.3,D-2.285);
    fbox("sw",e,M.polishDark,13.6,23.45,Y(5),H-.36,D-.35,D-.1);
    for(const [k,y,h,w] of [["n345",1.72,.3,.6],["roadEn",1.5,.14,1.9],["roadZh",1.24,.18,1.7]])place("sw",letter,k,17-w/2,17+w/2,y,y+h,D-2.26);
    plate("sw",e,M.pane,19.5,23.4,.02,Y(5),D-1.5);for(const u of [19.5,20.8,22.1,23.4])fbox("sw",e,M.steel,u-.03,u+.03,0,Y(5),D-1.54,D-1.46);for(const u of [21.98,22.22])fbox("sw",e,M.steel,u-.015,u+.015,.8,1.7,D-1.46,D-1.4);
    picture("sw",e,"foyer",19.6,23.4,0,Y(5),D-2.3,print,[.6,1]);
    for(const u of [15,17,20.5,22.4])fbox("sw",e,M.lamp,u-.09,u+.09,H-.375,H-.36,D-1.6,D-1.42);
    // Small door in the tiled corner on Morrison Street, a short ramp along the wall before it.
    {const X=face.se;fbox("se",e,M.brown,-19.6,-15.2,0,.16,26.5,26.65);quad(e,M.step,X.at(-19.6,.15,25.4),X.at(-17.9,.15,25.4),X.at(-17.9,.15,26.5),X.at(-19.6,.15,26.5),[0,1,0]);quad(e,M.step,X.at(-17.9,.15,25.4),X.at(-15.2,.015,25.4),X.at(-15.2,.015,26.5),X.at(-17.9,.15,26.5),[0,1,0]);
      handrail(e,[X.at(-19.55,.16,26.57),X.at(-15.25,.16,26.57)],.95,[.15,.32,.49,.66,.83,1],M.copper);tube(e,M.steel,X.at(-20.6,2.75,25.46),X.at(-15.4,2.75,25.46),.03,6);}
    fbox("sw",e,M.plant,15.6,16.5,Y(8.9),Y(8.9)+.7,D-3.2,D-2.8);
  }

  // ==== Morrison Street (south-east): three name bands and the working entrances ===========================
  {
    const g="morrison",Y=SE,E=face.se,p=R(18,25.35,-14.3,13.6,1.5,"nw"),d=25.35;
    ledge(g,M.lattice,R(18,25.1,-14.3,13.6,1.5,"nw"),up(20.4),up(21),.25);cap(g,M.soffit,p,up(20.4),0,true);cap(g,M.lattice,p,up(21));
    skin("lattice",R(18,25.1,-14.3,13.6,1.5,"nw"),[21,22.4].map(up),()=>M.plaster);
    fbox("se",g,M.dark,-13.4,14.2,up(17.8),up(20.4),20,22.4);
    for(const u of [-9.4,-6.6,-1,4.6,7.4])fbox("se",g,M.dark,u-.15,u+.15,up(18.4),up(20.4),23.6,23.9);
    floods("se",[-8.1,-5.3,-2.5,.3,3.1,5.9,8.7],up(18.3),25);
    skin(g,p,[11.9,14.3,16.1,18.4].map(Y),tile,[
      {f:"se",u0:-4.6,u1:-.6,y0:Y(14.9),y1:Y(15.8),depth:.12,side:M.frame,back:M.grille},{f:"se",u0:1.1,u1:5.2,y0:Y(14.9),y1:Y(15.8),depth:.12,side:M.frame,back:M.grille},
      {f:"se",u0:10.4,u1:12.6,y0:Y(14.45),y1:Y(15.7),depth:.16,side:M.reveal,back:M.glass}]);
    for(const [a,b] of [[-4.6,-.6],[1.1,5.2]])for(let i=0;i<7;i++)fbox("se",g,M.louvre,a,b,Y(14.9)+.03+i*.13,Y(14.9)+.09+i*.13,d-.1,d-.02);
    for(const u of [10.4,11.5,12.6])fbox("se",g,M.frame,u-.03,u+.03,Y(14.45),Y(15.7),d-.15,d-.09);
    ledge(g,M.trim,p,Y(18.1),Y(18.5),.13,.25);ledge(g,M.trim,p,Y(16),Y(16.2),.09);cap(g,M.deck,p,Y(18.15));cap(g,M.soffit,p,Y(11.9),0,true);
    // The long open slot over the market band, with its beams and the air-conditioners hung in it.
    fbox("se",g,M.dark,-13.4,14.2,Y(10.4),Y(11.9),20,23.4);
    for(const u of [-11.5,-8.2,-3.2,1.5,6.6,11.9])fbox("se",g,M.beige,u-.3,u+.3,Y(10.4),Y(11.9),23.4,24.9);
    for(const u of [-9.9,-4.85,5,10])fbox("se",g,M.plant,u-.52,u+.52,Y(10.6),Y(10.6)+.78,24.6,25.5);
    skin(g,p,[7.4,8.95,10.5].map(Y),tile);cap(g,M.step,p,Y(10.5));ledge(g,M.trim,p,Y(6.75),Y(7.4),.18);cap(g,M.soffit,p,Y(6.8),0,true);
    // Brown tiled ground floor with its openings.
    const q=R(17,24.9,-14.2,13.6,1.4,"nw"),y=v=>Y(v);
    skin(g,q,[0,y(6.8)],()=>M.brown,[
      {f:"se",u0:-12,u1:-4.1,y0:0,y1:y(5.6),depth:1.2,side:M.brown,back:M.dark,sill:M.step},
      {f:"se",u0:-3.5,u1:6.3,y0:0,y1:y(5.7),depth:7,side:M.salmon,back:M.dark,sill:M.step},
      {f:"se",u0:10.3,u1:12.75,y0:0,y1:y(5.2),depth:5,side:M.salmon,back:M.dark}]);
    fbox("se",g,M.coping,-12.6,12.8,y(6.1),y(6.8),24.7,25.05);
    fbox("se",g,M.awning,-12.3,-3.95,y(5.65),y(6.15),24.8,25.7);
    // Refuse point: the shutter stops short of the ground; notices on both sides of it (2023-05).
    picture("se",g,"shutter",-11.9,-4.2,.42,y(5.6),23.85);fbox("se",g,M.steel,-11.95,-4.15,.36,.44,23.78,23.9);picture("se",g,"notes",-13.4,-12.25,1.1,2,24.95,print,[.3,.75]);
    // The wall between the refuse point and the car park turns inwards in one large tiled curve (2021-09-07).
    const bend=map?8:16,rb=4,q0=i=>{const a=i/bend*Math.PI/2,n=[Math.sin(a),Math.cos(a)];return {u:-3.5+rb*n[0],d:20.9+rb*n[1],n:E.at(n[0],0,n[1]),s:rb*a/1.92};};
    for(let i=0;i<bend;i++){const a=q0(i),b=q0(i+1),h=y(5.7);quad(g,M.brown,E.at(a.u,0,a.d),E.at(b.u,0,b.d),E.at(b.u,h,b.d),E.at(a.u,h,a.d),[a.n,b.n],[[a.s,0],[b.s,0],[b.s,h],[a.s,h]]);}
    fbox("se",g,M.salmon,-3.4,.5,0,y(5.7),18.3,20.85);
    // Hazard stripes the full height of both jambs, a round mirror on the curve, a grooved ramp down.
    picture("se",g,"hazard",.52,.95,0,y(5.55),20.98);{const [a,b,c2,d2]=ctx.uvOf("hazard"),x=6.27;quad(g,print,E.at(x,0,24.88),E.at(x,0,24.45),E.at(x,y(5.55),24.45),E.at(x,y(5.55),24.88),E.r.map(q=>-q),[a,b,c2,d2]);}
    fbox("se",g,M.brown,.5,.55,0,y(5.7),20.85,20.95);{const [a,b,c2,d2]=ctx.uvOf("ramp");for(let i=0;i<3;i++)quad(g,print,E.at(1,.07,24.9-i*2.3),E.at(6.25,.07,24.9-i*2.3),E.at(6.25,.07,22.6-i*2.3),E.at(1,.07,22.6-i*2.3),[0,1,0],[a,b,c2,d2]);}
    {const m=q0(bend*.42),C=E.at(m.u,2.35,m.d).map((v,j)=>v+m.n[j]*.26),k=map?8:18,rim=(q,r,back)=>{const a=q/k*6.2832,x=r*Math.cos(a);return [C[0]+m.n[2]*x-m.n[0]*back,C[1]+r*Math.sin(a),C[2]-m.n[0]*x-m.n[2]*back];},
      out=q=>{const a=q/k*6.2832;return [m.n[0]+m.n[2]*Math.cos(a)*.8,Math.sin(a)*.8,m.n[2]-m.n[0]*Math.cos(a)*.8].map(v=>v/1.28);};
      // Convex: the glass turns outwards towards its red rim.
      for(let i=0;i<k;i++){quad(g,M.polish,C,rim(i,.33,.1),rim(i+1,.33,.1),null,[m.n,out(i+.5)]);quad(g,M.red,rim(i,.33,.1),rim(i+1,.33,.1),rim(i+1,.38,.12),rim(i,.38,.12),m.n);}}
    fbox("se",g,M.steel,-.3,0,0,1.1,24.3,24.6);beam(g,M.white,E.at(0,.98,24.45),E.at(5.7,.98,24.45),.1,.1);beam(g,M.red,E.at(.4,.86,24.45),E.at(5.7,.86,24.45),.05,.05);
    {const [[a,b],,[c2,d2]]=ctx.uvOf("stop"),n=map?10:24,q=i=>[Math.cos(i/n*6.2832),Math.sin(i/n*6.2832)],P=([x,v])=>E.at(2.9+x*.29,.96+v*.29,24.54),t=([x,v])=>[(a+c2)/2+x*(c2-a)*.488,(b+d2)/2+v*(d2-b)*.488];for(let i=0;i<n;i++)quad(g,print,P([0,0]),P(q(i)),P(q(i+1)),null,E.n,[t([0,0]),t(q(i)),t(q(i+1))]);}
    // Lights far back in the car park.
    for(const [u,w] of [[1.6,.9],[4.1,1.2]])fbox("se",g,M.lamp,u,u+w,y(5.7)-1.1,y(5.7)-1.05,17.98,18.05);fbox("se",g,M.inner,1,6.2,.07,y(5.7)-1.5,17.9,17.96);
    fbox("se",g,M.brown,-1.9,-1,0,.85,24.2,24.85);fbox("se",g,M.coping,-1.95,-.95,.85,.91,24.15,24.9);
    for(const v of [21,23])strip("se",g,1.6,5.2,y(5.7)-.07,v,v+.12);
    for(const [a,b] of [[-3.4,-1.9],[6.4,10.2]])fbox("se",g,M.kerb,a,b,0,.18,24.92,25.12);
    // Attendant's kiosk: brown sill, window, white fascia.
    fbox("se",g,M.white,6.7,9.7,2.75,3.15,24.5,25.15);picture("se",g,"foyer",6.75,9.65,1.05,2.75,24.97,lit,[.22,.45]);plate("se",g,M.pane,6.75,9.65,1.05,2.75,25.05);fbox("se",g,M.brown,6.7,9.7,0,1.05,24.6,25.12);
    for(const u of [6.75,7.7,8.65,9.65])fbox("se",g,M.steel,u-.03,u+.03,1.05,2.75,25.02,25.08);
    // Steps up to the market.
    for(let i=0;i<9;i++){fbox("se",g,M.step,10.35,12.7,0,(i+1)*.17,20.1,24.8-i*.29);if(!map)fbox("se",g,M.steel,10.36,12.69,(i+1)*.17,(i+1)*.17+.008,24.74-i*.29,24.81-i*.29);}
    // Beyond the top step lies the market: a lit stall and a shutter under a yellow beam (2021-09).
    picture("se",g,"hall",10.32,12.73,1.53,y(5.2),20.06,lit);fbox("se",g,M.yellow,10.32,12.73,y(5.2)-.5,y(5.2)-.3,21.7,21.9);strip("se",g,10.8,12,y(5.2)-.09,21.1,21.2);
    handrail(g,[E.at(10.45,.1,24.8),E.at(10.45,1.55,22.3)]);handrail(g,[E.at(12.6,.1,24.8),E.at(12.6,1.55,22.3)]);strip("se",g,10.9,12.1,y(5.2)-.07,23.4,23.52);
  }
};
