// Gloucester Road: the wall with struts, the frame and terrace above it, the court in the notch with the main doors, and the
// name on the wall. Sizes read on walls laid flat from the photographs of 2015-12, 2019-03 and 2022-12.
(()=>{
  const S=window.HKAPA=window.HKAPA||{};
  S.front=K=>{
    const{G:{wing:g},m,bar,quad,sheet,wall,picture,on,pipe,letters,paper}=K,C=m.concrete;
    // Terraces: a thin white rail on the parapet, drooping vents, the yellow ladder in its white hoop at the east end.
    for(const[a,b]of[[[-6.7,44.84],[40.2,44.84]],[[-19.64,-11.8],[-19.64,29.5]],[[-2.5,40.35],[-6.8,44.7]]]){const q=on(a,b),l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.round(l/1.55);pipe(g,m.rail,[q(0,28.95),q(l,28.95)],.022);for(let i=0;i<=n;i++)K.beam(g,m.rail,q(l*i/n,28.7),q(l*i/n,28.95),.03);}
    for(const x of[5.1,7.7])pipe(g,m.frame,[[x,27.7,43.4],[x,30.4,43.4],[x+.12,30.8,43.4],[x+.45,31,43.4],[x+.8,30.85,43.4],[x+.9,30.45,43.4]],.07);
    {const x=39.2,z=40.9;for(const s of[-.25,.25])K.beam(g,m.yellow,[x+s,27.7,z],[x+s,33.4,z],.05);for(let y=28;y<33.3;y+=.3)K.beam(g,m.yellow,[x-.25,y,z],[x+.25,y,z],.03);
      for(const y of[29.9,30.5,31.1]){const p=[];for(let i=0;i<=10;i++){const a=i/10*Math.PI;p.push([x+.75*Math.cos(a),y,z+.1+.95*Math.sin(a)]);}pipe(g,m.rail,p,.03);}for(let i=1;i<10;i+=2){const a=i/10*Math.PI;K.beam(g,m.rail,[x+.75*Math.cos(a),29.9,z+.1+.95*Math.sin(a)],[x+.75*Math.cos(a),31.1,z+.1+.95*Math.sin(a)],.03);}}
    pipe(g,m.frame,[[-2.6,36.1,17.6],[-2.6,39.6,17.6]],.035);
    // Gutter heads and two louvres high on the recessed wall of the notch.
    {const q=on([-4.8,34.3],[2.5,41.7]);for(const u of[3.2,6.6])quad(g,m.louvre,q(u,31.1,.02),q(u+.75,31.1,.02),q(u+.75,31.7,.02),q(u,31.7,.02));for(const u of[.35,9.6])K.beam(g,m.brown,q(u,27.8,.1),q(u,33,.1),.11);}
    // Posters: one on the east pier and one on the prow as in 2019-03, one beside the notch as in 2022-12, the banner on the canopy.
    const frame=(a,b,y0,y1)=>{const q=on(a,b),l=Math.hypot(b[0]-a[0],b[1]-a[1]);for(const y of[y0,y1])bar(g,m.black,q(-.05,y,.05),q(l+.05,y,.05),.1,.07);for(const u of[0,l])K.beam(g,m.black,q(u,y0,.05),q(u,y1,.05),.07,.1);};
    for(const[i,a,b,y0,y1]of[[0,[-6.05,45],[2.45,45],17,28.4],[1,[44.75,44.98],[52.9,44.92],22.4,33.8],[2,[73.03,46.28],[79.45,52.73],13.7,25.9]]){picture(g,paper(i),a,b,y0,y1,.085);frame(a,b,y0,y1);}

    // --- the court ---
    const F=on([-15.4,40.6],[-8.5,44.1]),fl=Math.hypot(6.9,3.5);                       // white fascia of the canopy
    quad(g,m.board,F(0,3.25,.06),F(fl,3.25,.06),F(fl,4.72,.06),F(0,4.72,.06));bar(g,m.rail,F(0,4.72,.03),F(fl,4.72,.03),.3,.06);bar(g,m.rail,F(0,3.25,.03),F(fl,3.25,.03),.3,.06);
    picture(g,paper(3),F(1.55,0).filter((_,i)=>i!==1),F(7.2,0).filter((_,i)=>i!==1),3.3,4.66,.09);
    const D=on([-8.6,33.8],[-2.2,40.2]);
    // Glazed doors in dark frames (2022-12): fixed pane, two pairs, fixed pane; the window to the right stands behind a planter.
    const us=[1.05,2.2,4,6,6.95];for(const u of us)K.beam(g,m.black,D(u,.5,-.12),D(u,3.1,-.12),.08,.1);bar(g,m.black,D(1.05,3.05,-.12),D(8.85,3.05,-.12),.1,.1);bar(g,m.black,D(1.05,.54,-.12),D(2.2,.54,-.12),.08,.08);bar(g,m.black,D(6,.54,-.12),D(8.85,.54,-.12),.08,.08);
    for(const u of[7.02,8.83])K.beam(g,m.black,D(u,.5,-.12),D(u,3.1,-.12),.06,.1);
    const leaf=(a,b,y0=.56,y1=3)=>{quad(g,m.clear,[a[0],y0,a[2]],[b[0],y0,b[2]],[b[0],y1,b[2]],[a[0],y1,a[2]]);for(const y of[y0+.05,y1-.04])bar(g,m.black,[a[0],y,a[2]],[b[0],y,b[2]],.05,.09);for(const p of[a,b])K.beam(g,m.black,[p[0],y0,p[2]],[p[0],y1,p[2]],.05);},grip=(u,d)=>{for(const s of[-.05,.05])pipe(g,m.steel,[D(u,1.15,d+s),D(u,2,d+s)],.016);};
    leaf(D(1.05,0,-.12),D(2.2,0,-.12));leaf(D(6,0,-.12),D(6.95,0,-.12));leaf(D(7.02,0,-.12),D(8.83,0,-.12));leaf(D(2.24,0,-.12),D(3.09,0,-.12));leaf(D(3.96,0,-.12),D(3.9,0,-.97));leaf(D(4.04,0,-.12),D(4.98,0,-.12));leaf(D(5.96,0,-.12),D(5.02,0,-.12));
    for(const u of[2.98,4.88,5.12])grip(u,-.12);for(const[u,y]of[[1.45,2.35],[2.6,2.1],[5.5,2.1]])quad(g,m.rail,D(u,y,-.09),D(u+.3,y,-.09),D(u+.3,y+.4,-.09),D(u,y+.4,-.09));
    K.block(g,C,[D(7,0,.05),D(8.9,0,.05),D(8.9,0,1.25),D(7,0,1.25)].map(p=>[p[0],p[2]]),.5,1.45,{deck:1.36,roof:m.soil,rim:.12});
    K.grow.shrubs([D(7.35,1.36,.65),D(8.55,1.36,.65)],{height:.75,width:.9,kind:"light",seed:5});
    // The lobby behind: lay-out not photographed from outside (inferred); tiled walls, a slatted ceiling and lamps as in the hall (2019-09).
    const room=(u0,u1,d0,d1,y,Y,open=[])=>{const c=[D(u0,0,-d0),D(u1,0,-d0),D(u1,0,-d1),D(u0,0,-d1)].map(p=>[p[0],p[2]]);sheet(g,m.pave,c,y);sheet(g,m.slats,c,Y,true);for(const[i,[a,b]]of[[c[1],c[2]],[c[2],c[3]],[c[3],c[0]]].entries())if(!open.includes(i))wall(g,m.plain,b,a,y,Y,[]);};
    room(0,9,-.1,7,.5,3.25,[1]);room(-2,2.2,7,18.5,.5,3.25,[1]);{const a=D(2.2,0,-7),b=D(9,0,-7),c=D(0,0,-7),d=D(-2,0,-7);wall(g,m.plain,[a[0],a[2]],[b[0],b[2]],.5,3.25,[]);}
    for(let u=1;u<9;u+=1.9)for(const d of[1.6,3.5,5.4])K.tube(g,m.lamp,...D(u,3.23,-d),.1,.03,.1,10);for(let d=8;d<18;d+=2.2)K.tube(g,m.lamp,...D(.1,3.23,-d),.1,.03,.1,10);
    K.picture(g,K.paper(5,"box"),[D(3,0,-6.9)[0],D(3,0,-6.9)[2]],[D(6.4,0,-6.9)[0],D(6.4,0,-6.9)[2]],1.2,2.6,.06);
    for(const u of[4.2,6.6]){K.beam(g,m.steel,D(u,.5,-3),D(u,1.45,-3),.05);}pipe(g,m.steel,[D(4.2,1.4,-3),D(6.6,1.4,-3)],.03);

    // --- names, with no emblem: lettering on the wall right of the court (2022-12, 2.0 to 3.4 m up) ---
    const say=(text,x,y,h,w,font,colour,z=45,turn=0,o={})=>letters({text,font,weight:600,at:[x,y,z],height:h,width:w,depth:.03,off:.01,colour,side:"#4b3a34",turn,...o}),EN="'Gill Sans','Gill Sans MT',Calibri,'Trebuchet MS',sans-serif",ZH="'Songti TC','PMingLiU','Noto Serif TC',serif",BR="'Kaiti TC',STKaiti,'BiauKai','DFKai-SB',KaiTi,serif";
    say("演",-6.53,3.13,.56,.48,BR,"#3a3d42",45);say("藝",-6.17,2.79,.52,.46,BR,"#3a3d42",45);
    say("The Hong Kong Academy",-5.0,3.3,.2,1.95,EN,"#5c5148");say("for",-5.0,3.06,.15,null,EN,"#5c5148");say("Performing Arts",-5.0,2.87,.2,1.25,EN,"#5c5148");say("香港演藝學院",-5.0,2.6,.2,1.55,ZH,"#5c5148");
  };
})();
