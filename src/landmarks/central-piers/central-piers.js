// 中環一至六號碼頭 · Central Piers 1 to 6
//
// Metres, y = 0 is the promenade; the harbour lies 3 m lower. +X is east, +Z is south, to the shore.
// Plans: OpenStreetMap. Bays, roofs, canopies and trees were measured on a photograph of July 2010
// whose camera was solved from 17 mapped corners (about 1 m off at Piers 4-6, 3-6 m at the far piers).
// Every pier has its own frame: x across, z from the seaward end to the shore.
//
// Shared by all models. What only shows close to: close/.
window.CENTRAL_PIERS={
  sea:-3,
  // turn, seaward middle [x, z] and length of each pier
  frame:{1:[-.2422,-231.4,-111,69],2:[-.2531,-124.9,-86.4,77.8],3:[-.2524,-30.6,-59.1,77.4],4:[-.2551,64.3,-34.3,77.8],5:[-.2953,162.5,-6.5,77.9],6:[-.3403,258.3,25.1,78.5]},
  // The three alike: storeys, length of glass, bays and which bay is the opening for the gangway.
  alike:{under:3,sill:4.5,head:6.8,top:9.6,half:13.2,
    4:{glass:10.7,bay:5.2,bays:10,gap:[4],cut:-1,roof:"white"},5:{glass:8.5,bay:5,bays:12,gap:[2],low:[8],cut:1,roof:"bare"},6:{glass:8.5,bay:4.79,bays:12,gap:[5],cut:-1,roof:"white"}},
  walk:[[301.4,150.6],[269.7,138.7],[259.9,134.9],[240.7,127.7],[224.8,119.3],[178.7,103.6],[133.6,88.2],[115.4,86],[84.9,77.1],[39.9,64],[19.4,57.9],[-8.2,50.1]],
  west:[[-72,34],[-135.1,17.4],[-150.3,13.3],[-193.3,1.4]],
  // Ferries alongside, as photographed: pier, side, metres from the sea end to the middle of the boat, model, name.
  // The map draws its sea level with the street, so there the boats float at that height; the viewer has the real drop.
  // Bows point to the shore. Pier 2: 2019. Pier 3: 2026. Pier 4: 2026. Pier 5: 2024 (west) and 2022 (east).
  boats:[[2,1,38,"lamma",["SEA SUPERB","海永"],.6],[3,1,41,"bay",["DiscoveryBay 3"],.35],[4,-1,33,"lamma",["SEA STAR","海鈴"],.5],[5,-1,37,"triple",["XIN FEI","新飛"],.6],[5,1,40,"swift",["FIRST FERRY XI","新輝拾壹"],.45]],
  // Trees on the promenade: x, z, height, spread. From the 2010 photograph; most are still there in 2026.
  trees:[[41,66,9,13],[52,54,9,12],[69,60,10,14],[84,61,10,14],[78,72,9,12],[105,70,9,12],[106,79.5,8,10],[119,83,8,11],[62,49,8,10],[95,80,9,11],[152,93,8,10],[176,103,8,11],[204,113,8,11],[153,84,10,14],[163,79,9,12],[171,91,10,14],[186,92,10,13],[196,98,10,14],[208,99,10,13],[230,120,8,10],[254,122,9,13],[164,104,8,10],[132,96,8,10],[0,36,8,11],[10,38,8,11],[20,41,8,10],[-27,23,8,10],[31,43,7.5,12],[-38,29.5,9.4,13],[-48,27,7.4,12],[-57,24.5,9,13],[-67,22,7.6,12],[-77,19.5,9.6,13],[-88,16.5,7.8,12],[-18,30,9.2,13],[-9,33,7.4,12],[5,42,9,13],[16,46,7.4,12],[27,49,9.4,13],[-43,35,7,11],[-62,30,7,11],[-83,25,7,11],[-33,30,8,12],[-14,36,8.4,11],[-4,30,8,11],[14,37,8.6,12],[24,45,8,12],[36,48,8.6,12],[-71,29,8,11],[-125,36,8.6,11],[-141,29,7.4,11],[-157,28,8.4,12],[-173,22,7.6,11],[-110,31,7.6,11],[-103,28,8,10],[-88,31,8,10],[-172,1,8,10],[-183,-3,8,10],[-118,35,8,11],[-133,32,8.5,11],[-149,29,8,11],[-165,25,8.5,11],[-181,21,8,11]],
  verge:[[49,83,7,8],[61,75,7,9],[75,79,7,8],[102,98,7,9],[140,111,8,10],[104,88,7,8],[140,100,7,9],[181,116,7,8],[193,129,8,10],[232,145,7,8]]
};
window.buildCentralPiers=detail=>{
  const P=window.makeLandmarkParts("central-piers",detail),{T,hk,root,far,pi,mat,box,beam,tube,face,slab}=P;
  const S=window.CENTRAL_PIERS,{body,base,roof,ground}=P;
  const part=name=>{const g=new T.Group();g.name="central-piers_"+name;root.add(g);return g;};
  const deck=part("deck"),canopy=part("canopy"),bridge=part("bridgehead"),green=part("green"),sea=part("sea");
  const two={side:T.DoubleSide};
  const pane=(color,low,high,share,extra={})=>{const k=mat(color,.2,.15,{...two,...extra});hk.sky(k,{low,high,share,vary:.18,pitch:1.5,floor:.95});return k;};
  const m={
    white:mat("#dfe0dc",.7,.03),panel:mat("#e6e8e5",.62,.03),rim:mat("#e6e7e3",.6,.05),edge:mat("#cbccc4",.85,0),roof:mat("#e1e2de",.85,0),bare:mat("#8b877a",.96,0),
    slab:mat("#a9a9a2",.9,0),deck:mat("#74726b",.95,0),shade:mat("#2c3233",.95,0),void:mat("#1c2224",1,0),dim:mat("#55564f",.95,0),shop:mat("#b59b74",.6,0,{emissive:"#c08a45",emissiveIntensity:.55}),floor:mat("#8a7552",.62,0),lamp:mat("#ffffff",.5,0,{emissive:"#fff6e0",emissiveIntensity:1.4}),
    glass:pane("#1f443d","#23463f","#8fb0a4",.62),seaGlass:pane("#2f3d43","#2b3a42","#8d9ea4",.5),lobby:pane("#22423f","#1f3b39","#7d9c98",.55),
    tile:mat("#83938b",.72,.02),tileDark:mat("#7f8a80",.75,.02),tileWhite:mat("#e4e5df",.7,.02),metalRoof:mat("#c6cbcb",.42,.3),louvre:mat("#8f9696",.6,.25),
    taupe:mat("#8f8986",.8,.02),brightEdge:mat("#d3d7d6",.35,.35),stoneFrame:mat("#b8ab98",.85,.02),paleBrick:mat("#c9c1b2",.88,.02),brown:mat("#8b7f6c",.75,.05),tent:mat("#eeeae0",.8,0,two),creamPaint:mat("#e9e0d0",.7,.02,{emissive:"#6e6250",emissiveIntensity:.4}),pergola:mat("#d9dad2",.7,.05),greenGlass:mat("#4fae92",.15,.05,{...two,transparent:true,opacity:.55}),lattice:mat("#e4e2da",.55,.15,two),
    concrete:mat("#8f8c83",.95,0),mint:mat("#9dbfa8",.85,0),sheet:mat("#e6e8e6",.5,.08,{...two,emissive:"#8f9290",emissiveIntensity:.2}),skylight:pane("#4a6f70","#3f6264","#a8c6c4",.6),
    teal:mat("#2c8a88",.55,.12),pink:mat("#dc8f94",.6,.08),leafPost:mat("#a3c39a",.6,.08),grey:mat("#8d979b",.5,.3),steel:mat("#b9bdbc",.45,.4),
    mesh:mat("#a3a8a6",.55,.3),core:mat("#6f716b",.9,0),window:mat("#2b3233",.25,.1),inner:mat("#4f4740",.9,0),grass:mat("#58703a",1,0),soil:mat("#8f8a7c",1,0),wet:mat("#3d3b36",.95,0),water:mat("#2c474a",.62,.05)
  };
  // A pier's own frame, so walls can be given as plain numbers.
  const frame=n=>{
    const [r,ox,oz,L]=S.frame[n],c=Math.cos(r),s=Math.sin(r),at=(x,z)=>[ox+x*c+z*s,oz-x*s+z*c],p=(x,y,z)=>{const q=at(x,z);return[q[0],y,q[1]];};
    return {n,r,L,at,p,
      loc:(x,z)=>[(x-ox)*c-(z-oz)*s,(x-ox)*s+(z-oz)*c],
      B:(g,k,x0,x1,y0,y1,z0,z1)=>box(g,k,...p((x0+x1)/2,(y0+y1)/2,(z0+z1)/2),Math.abs(x1-x0),Math.abs(y1-y0),Math.abs(z1-z0),r),
      tube:(g,k,x,y0,y1,z,a,top=a,n)=>tube(g,k,...p(x,(y0+y1)/2,z),a,y1-y0,top,n),
      beam:(g,k,a,b,w,d=w)=>beam(g,k,p(...a),p(...b),w,d),
      face:(g,k,...q)=>face(g,k,...q.map(v=>p(...v))),
      slab:(g,k,poly,y,h)=>slab(g,k,poly.map(([x,z])=>at(x,z)),y,h)};
  };
  const K={...P,S,m,part,deck,canopy,bridge,green,sea,frame,two,piers:{},posts:[]};

  // ======== Piers 4, 5 and 6: one design ========
  const A=S.alike;
  for(const n of[4,5,6]){
    const F=K.piers[n]=frame(n),o=A[n],{B}=F,h=A.half,L=F.L,g0=o.glass,g1=g0+o.bay*o.bays,c=o.cut,bare=o.roof==="bare";
    const plan=[[-h+1.4,0],[h-1.4,0],[h,1.4],[h,c>0?71.1:L],[c>0?6.4:-6.4,L],...(c>0?[[-h,L]]:[[-h,71.1]]),[-h,1.4]].filter((q,i,all)=>i<4||all.indexOf(q)===i);
    F.slab(deck,m.deck,plan,-.9,1);
    // Dark hall behind open sides; its lit middle is shops and turnstiles.
    B(body,m.core,-5.4,5.4,.1,A.under,g0+6,L-18);for(const s of[-1,1])B(body,m.shop,s*4.95,s*8.4,.1,A.under,L-18,L-1);if(far)B(base,m.floor,-4.95,4.95,.1,.13,L-18,L);B(base,m.white,-4.95,4.95,2.9,3,L-18,L);B(body,m.core,-6.2,6.2,A.sill-1.1,A.head,g0+8,L-9);B(body,m.window,-6.26,6.26,A.sill+.1,A.head-.5,g0+9,L-10);
    B(body,m.slab,-h+.3,h-.3,A.under,A.under+.4,g0,L-1);
    F.slab(body,bare?m.bare:m.roof,plan.map(([x,z])=>[x*.985,L/2+(z-L/2)*.995]),A.head,A.top-A.head-.12);
    for(const s of[-1,1]){
      const X=(a,b)=>[s*(h-a),s*(h-b)],z1=s===c?71.1:L;
      B(body,m.panel,...X(0,.25),A.head,A.top-.5,g0,z1);B(body,m.rim,...X(-.26,.35),A.top-.55,A.top+.1,1.4,z1);
      for(let i=0;i<=o.bays;i++){
        const z=g0+i*o.bay;
        for(const[y0,y1]of[[.1,A.under],[A.sill,A.head]])F.tube(body,m.white,s*(h-.55),y0,y1,z,.36);
        if(i===o.bays)continue;
        if(o.gap.includes(i)){B(body,m.void,...X(6.2,6.4),.1,A.head,z+.1,z+o.bay-.1);for(const e of[z+.16,z+o.bay-.16])B(body,m.core,...X(1.2,6.2),A.under,A.head,e-.12,e+.12);continue;}
        B(body,m.panel,...X(0,.22),A.under+.25,A.sill,z-.36,z+o.bay+.36);B(body,m.edge,...X(-.12,.5),A.under+.02,A.under+.27,z-.36,z+o.bay+.36);
      }
      B(body,m.panel,...X(0,.22),A.under+.25,A.sill,g1,z1);B(body,m.edge,...X(-.12,.5),A.under+.02,A.under+.27,g1,z1);
      // Covered stairs come down along the last bay; close to, close/street.js builds them step by step.
      if(!far)continue;
      const x0=s*(h+.1),x1=s*(h+2.5);
      F.face(base,m.sheet,[x0,7,g1+.6],[x1,7,g1+.6],[x1,3.7,g1+8.4],[x0,3.7,g1+8.4]);
      F.face(base,m.slab,[x0,4.4,g1+1],[x1,4.4,g1+1],[x1,.3,g1+8.4],[x0,.3,g1+8.4]);
      F.face(base,m.white,[x1,5.5,g1+1],[x1,1.4,g1+8.4],[x1,.3,g1+8.4],[x1,4.3,g1+1]);
      for(const[z,y]of[[g1+.8,6.9],[g1+4.5,5.3],[g1+8.2,3.8]])F.beam(base,m.white,[x1,0,z],[x1,y,z],.18);
    }
    // The seaward end is glass from the deck to the roof.
    const nose=[[-h,g0],[-h,1.4],[-h+1.4,0],[h-1.4,0],[h,1.4],[h,g0]];
    nose.slice(1).forEach((b,i)=>{const a=nose[i];
      F.face(body,m.glass,[a[0],.3,a[1]],[b[0],.3,b[1]],[b[0],8.9,b[1]],[a[0],8.9,a[1]]);
      F.beam(body,m.rim,[a[0],9.25,a[1]],[b[0],9.25,b[1]],.8,.5);F.beam(body,m.slab,[a[0],.13,a[1]],[b[0],.13,b[1]],.3,.5);
    });
    // Shore end: ground floor and gallery open in the middle, perforated screens around.
    const e=L-.25;
    B(base,m.mesh,-c*4.9,-c*(h+.04),.1,A.top+.9,e-.2,e+.29);B(base,m.mesh,c*4.9,c*6.4,.1,A.top+.9,e-.2,e+.2);
    B(base,m.mesh,-4.9,4.9,A.head-.07,A.top+.9,e-.2,e+.2);B(base,m.core,-4.9,4.9,A.sill-.3,A.head,L-9,L-8.8);for(const x of[-2.4,2.4])for(let z=L-16;z<L-3;z+=3.6)B(base,m.lamp,x-.09,x+.09,2.86,2.9,z,z+2.2);
    F.face(base,m.mesh,[c*6.4,.1,L],[c*h,.1,71.1],[c*h,A.top+.9,71.1],[c*6.4,A.top+.9,L]);
    // Roof: stair hut, lift hut, cooling posts and vents, where the photograph has them.
    if(!bare)B(roof,m.roof,5.6,12,A.top-.1,A.top+2,69.5,76.6);
    if(bare){B(roof,m.concrete,-1,3,A.top-.1,A.top+1.5,36,39.4);B(roof,m.concrete,1.5,4.5,A.top-.1,A.top+1.3,41,44.5);}
    else B(roof,m.roof,-7,-1,A.top-.1,A.top+1.6,n===6?23:30,n===6?29.5:36);
    const px=bare?9:-7,pz=n===4?13.5:8.2;
    B(roof,m.rim,px-.9,px+.9,A.top-.1,A.top+2.3,pz-1,pz+1);B(roof,m.rim,px-1.4,px+1.4,A.top+2.3,A.top+2.55,pz-1.5,pz+1.5);
    const vents={4:[[6,46],[7,38],[2,48],[4,57],[-3,20],[5,24]],5:[[6,68],[5,58],[6,54],[-6,20],[2,24],[4,30],[-5,60]],6:[[9,66],[9,56],[10,51],[10,44],[10,36],[-1,50],[0,41],[1,30],[2,26],[9,25],[9,30],[-6,60],[-5,55]]}[n];
    for(const[x,z]of vents)F.tube(roof,bare?m.concrete:m.rim,x,A.top-.15,A.top+.85,z,.42,.42,far?8:18);
  }

  // ======== Pier 3: Discovery Bay ========
  {
    const F=K.piers[3]=frame(3),{B}=F,h=13.45,L=F.L,g=12.5,U=[3.4,4.8,7.2,9.6];
    const plan=[[-h+1.9,0],[h-1.9,0],[h,1.9],[h,73.5],[9.6,L],[-9.5,L],[-h,73.6],[-h,1.9]];
    F.slab(deck,m.deck,plan,-.9,1);
    B(body,m.dim,-9,9,.1,U[0],g+2,70);B(body,m.inner,-10,10,U[1]-1,U[2],g+4,70);B(body,m.slab,-h+.3,h-.3,U[0],U[0]+.4,g,73);
    F.slab(body,m.concrete,plan.map(([x,z])=>[x*.985,L/2+(z-L/2)*.995]),U[2],U[3]-U[2]-.1);
    for(const s of[-1,1]){
      const X=(a,b)=>[s*(h-a),s*(h-b)];
      B(body,m.taupe,...X(-.09,.3),U[2]-.06,U[3]+.05,4.4,73.4);
      for(const[z0,z1]of[[g,30.4],[36,73.4]])B(body,m.taupe,...X(0,.25),U[0],U[1],z0,z1);
      B(body,m.void,...X(5,5.2),.1,U[2],30.4,36);
      for(let z=g;z<=72;z+=5.9)for(const[y0,y1]of[[.1,U[0]],[U[1],U[2]]])if(Math.abs(z-33.2)>2.2)B(body,m.taupe,...X(.2,1),y0,y1,z-.4,z+.4);
    }
    // Glass corner blocks, taller panes set back between them.
    const wrap=(pts,y0,y1)=>pts.slice(1).forEach((b,i)=>F.face(body,m.glass,[pts[i][0],y0,pts[i][1]],[b[0],y0,b[1]],[b[0],y1,b[1]],[pts[i][0],y1,pts[i][1]]));
    for(const s of[-1,1])wrap([[s*h,g],[s*h,1.9],[s*(h-1.9),0],[s*5.2,0],[s*5.2,1.6]],1,s*0+(9.4));
    wrap([[-5.2,.1],[5.2,.1]],.4,9.4);
    B(body,m.white,-h+1,h-1,.1,1,.1,.4);B(body,m.white,-.3,.3,.4,8,-.05,.3);
    F.slab(roof,m.concrete,[[-h+1.9,.05],[h-1.9,.05],[h-.05,1.9],[h-.05,g],[-h+.05,g],[-h+.05,1.9]],9.3,.25);
    F.face(base,m.taupe,[h,U[2],73.5],[9.6,U[2],L],[9.6,U[3],L],[h,U[3],73.5]);F.face(base,m.taupe,[-h,U[2],73.6],[-9.5,U[2],L],[-9.5,U[3],L],[-h,U[3],73.6]);
    B(base,m.taupe,-9.5,9.6,U[2]-1.2,U[3],L-.3,L);B(base,m.void,-9,9,.1,U[2]-1.2,L-6,L-5.8);
    for(const x of[-6,0,6])F.tube(base,m.brown,x,.1,U[2]-1.2,L-1.2,.55);
    // Roof garden, sign box, tents, plant room and the lattice sail with its masts.
    const top=U[3]-.1;
    F.slab(roof,m.grass,[[-9,45],[4,43],[8,49],[7,58],[-3,63],[-9,58]],top,.25);
    // Sign box over the gangway: a pale frame round a field of upright ribs. South of it a brick wall one storey high
    // with palms behind, north of it a low white house with a walk on its roof (November 2026).
    B(roof,m.stoneFrame,h-1.7,h+.02,U[2],U[3]+3.2,29.6,36.8);B(roof,m.brown,h,h+.15,U[2]+.25,U[3]+2.95,30.1,36.3);
    B(roof,m.paleBrick,h-2.2,h-1.8,top,top+1.7,36.8,62);B(roof,m.paleBrick,h-8,h-2,top,top+.9,37,62);
    B(roof,m.white,3,h-1.7,top,top+2.75,14.6,26.4);B(roof,m.white,-6,3,top,top+2.4,8,24);B(roof,m.paleBrick,h-2.4,h-1.9,top,top+1.5,26.4,29.6);
    // Tent roofs: four bent sheets that run up to a small ring.
    const tents=[[8.3,29.6,2.7],[8.6,34.6,2.8],[8.6,39.4,2.9],[1.6,29,3.2]];
    for(const[x,z,q]of tents){const y=top+2.9,at=(t,a)=>{const k=1-t,e=Math.max(Math.abs(Math.cos(a)),Math.abs(Math.sin(a))),w=.12+(q-.12)*k,round=1/(e*(1-t*.9)+t*.9);return[x+w*round*Math.cos(a),y+2.5*Math.pow(t,2.1),z+w*round*Math.sin(a)];},N=far?8:24,M=far?2:6;
      for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a0=(i+.5)/N*2*pi+(far?pi/8:0),a1=(i+1.5)/N*2*pi+(far?pi/8:0);F.face(roof,m.tent,at(j/M,a0),at(j/M,a1),at((j+1)/M,a1),at((j+1)/M,a0));}
      if(!far){F.tube(roof,m.rim,x,y+2.42,y+2.6,z,.16);for(const[i,k]of[[-1,-1],[1,-1],[1,1],[-1,1]]){F.tube(roof,m.rim,x+i*(q-.15),top,y,z+k*(q-.15),.09);F.beam(roof,m.rim,[x+i*q,y,z-q],[x+i*q,y,z+q],.11);F.beam(roof,m.rim,[x-q,y,z+k*q],[x+q,y,z+k*q],.11);}}}
    // The sail: a slatted slope towards the land, slatted ends, and a frame of round tubes on its harbour side.
    const w=9.4,ridge=17.4,foot=11.2,zr=4.6,zf=14.5,zb=1.3,R1=far?.2:.17,rod=(a,b,r=R1)=>F.beam(roof,m.rim,a,b,r*1.8);
    const pipe=far?rod:(a,b,r=R1)=>{const p=new T.Vector3(...F.p(...a)),q=new T.Vector3(...F.p(...b)),d=q.clone().sub(p),l=d.length();P.emit(roof,m.rim,K.pipe??=new T.CylinderGeometry(1,1,1,10),...p.add(q).multiplyScalar(.5).toArray(),r,l,r,new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.normalize()));};
    F.face(roof,m.lattice,[-w,ridge,zr],[w,ridge,zr],[w,foot,zf],[-w,foot,zf]);F.face(roof,m.lattice,[-w,ridge,zr],[w,ridge,zr],[w,foot,zr],[-w,foot,zr]);
    pipe([-w,ridge,zr],[w,ridge,zr],.2);pipe([-w,foot,zf],[w,foot,zf],.16);pipe([-w,foot,zb],[w,foot,zb],.14);pipe([-w,ridge-1,zb],[w,ridge-1,zb],.16);
    for(const s of[-1,1]){const x=s*w;
      F.face(roof,m.lattice,[x,ridge,zr],[x,foot,zr],[x,foot,zf]);
      pipe([x,ridge,zr],[x,foot,zf],.2);pipe([x,foot-.1,zb],[x,foot-.1,zf],.18);pipe([x,top,zr],[x,ridge,zr],.19);pipe([x,ridge,zr],[x,ridge-1,zb],.17);pipe([x,top,zb],[x,s>0?23.6:22.2,zb],.21);
      if(far)continue;
      // Braced bay between the two uprights, short struts under the foot.
      for(let i=0;i<4;i++){const y0=foot+i*1.5,y1=y0+1.5;pipe([x,y0,zb],[x,y0,zr],.12);pipe([x,i%2?y1:y0,zb],[x,i%2?y0:y1,zr],.1);}
      for(let i=1;i<6;i++){const t=i/6,z=zr+(zf-zr)*t,y=ridge-(ridge-foot)*t;pipe([x+s*.07,foot,z],[x+s*.07,y,z],.07);pipe([x+s*.07,foot,z],[x+s*.07,ridge-(ridge-foot)*(t-1/6),z-(zf-zr)/6],.06);}for(const y of[12.7,14.2,15.7])pipe([x+s*.07,y,zr],[x+s*.07,y,zr+(zf-zr)*(ridge-y)/(ridge-foot)],.07);
      for(let z=zr;z<zf-.5;z+=2.4){pipe([x,foot,z],[x,top,z+1.2],.11);pipe([x,top,z+1.2],[x,foot,z+2.4],.11);}
      for(let i=1;i<4;i++){const t=i/4;pipe([x-s*.05,foot,zr+(zf-zr)*t],[x-s*.05,ridge-(ridge-foot)*t,zr+(zf-zr)*t],.06);}
      pipe([x,ridge-.6,zb],[x-s*0,ridge+2.1,zb+0],.1);pipe([x-s*2.4,ridge-1,zb],[x,ridge+1.9,zb],.1);
    }
    // Boom: two chords that part in the middle, laced, on three masts; the middle mast is a pair of posts with an aerial.
    {const A=-w-2.6,Z=w+3.4,up=x=>19.0+(x-A)/(Z-A)*2.6,low=x=>up(x)-1.25*Math.max(0,1-Math.abs(x+.5)/8.6);
      pipe([A,up(A),zb],[Z,up(Z),zb],.17);const xs=Array.from({length:15},(_,i)=>-w+.3+i*(2*w-.6)/14);xs.slice(1).forEach((x,i)=>{pipe([xs[i],low(xs[i]),zb],[x,low(x),zb],.13);if(!far){pipe([x,low(x),zb],[x,up(x),zb],.06);pipe([xs[i],i%2?low(xs[i]):up(xs[i]),zb],[x,i%2?up(x):low(x),zb],.06);}});
      for(const x of[-.75,.75]){pipe([x,top,zb],[x,21.6,zb],.17);pipe([x,21.6,zb],[.75,24,zb],.13);}pipe([.75,21.6,zb],[.75,27,zb],.12);
      if(!far){for(let y=12;y<21.5;y+=1.6){pipe([-.75,y,zb],[.75,y+1.6,zb],.07);pipe([-.75,y,zb],[.75,y,zb],.07);}for(const y of[24.6,25,25.4,25.8])F.tube(roof,m.rim,.75,y,y+.12,zb,.3);for(const x of[-w,w])F.tube(roof,m.rim,x,x>0?23:21.6,x>0?24.4:23,zb,.1);}}
  }

  // ======== Pier 2: Park Island, green-grey tile with a round glass restaurant on top ========
  {
    const F=K.piers[2]=frame(2),{B}=F,h=12.3,L=F.L,z0=3.4,U=[3.6,4.7,7.6,10.4];
    const plan=[[-h,3.5],[h,3.4],[h,L],[-h,L]];
    F.slab(deck,m.deck,plan,-.9,1);
    B(body,m.dim,-7,7,.1,U[0],14,L-8);B(body,m.core,-7.4,7.4,U[1]-1,U[2],12,L-9);B(body,m.slab,-h+.3,h-.3,U[0],U[0]+.4,z0+5,L-1);
    B(body,m.concrete,-h+.2,h-.2,U[2],U[3]-.4,z0+8,L-.2);for(const s of[-1,1])B(body,m.concrete,s*5.7,s*(h-.2),U[3]-.6,U[3]-.4,z0+3.6,z0+8);
    for(const s of[-1,1]){
      const X=(a,b)=>[s*(h-a),s*(h-b)];
      B(body,m.tile,...X(0,.35),U[2],U[3],z0+3.4,L);B(body,m.tileWhite,...X(-.08,.3),U[2]-.12,U[2]+.08,z0+3,L);B(body,m.tileWhite,...X(-.06,.4),U[3],U[3]+.15,z0+3.4,L);
      // The end wall leans back towards the shore.
      F.face(body,m.tile,[s*h,.1,z0],[s*h,.1,z0+6.8],[s*h,U[2],z0+6.8],[s*h,U[2],z0+2.4]);F.face(body,m.tile,[s*h,U[2],z0+2.4],[s*h,U[2],z0+3.4],[s*h,U[3],z0+3.4]);
      // Narrow tiled fins, two storeys, with the white band of the gallery between them.
      const bays=[[z0+6.8,10,2.85],[z0+41.5,8,2.87]];
      for(const[a,n,b]of bays){for(let i=0;i<=n;i++)B(body,m.tile,...X(0,.8),.1,U[2],a+i*b-.38,a+i*b+.38);B(body,m.tileWhite,...X(.25,.5),U[0]-.05,U[1],a,a+n*b);}
      B(body,m.tileWhite,...X(-.5,1.6),.1,U[3]+1.6,z0+35.6,z0+36.8);B(body,m.tileWhite,...X(-.5,1.6),.1,U[3]+1.6,z0+40.2,z0+41.4);B(body,m.tileWhite,...X(-.5,1.6),U[2]+.6,U[3]+1.6,z0+35.6,z0+41.4);
      B(body,m.void,...X(4.8,5),.1,U[2]+.6,z0+36.6,z0+40.4);
      // Measured on the photograph of 2017 against the spacing of the fins: 3.2 m of closed wall, a balcony of 5.2 m, a corner post.
      if(s<0){for(let i=1;i<=3;i++)B(body,m.tile,...X(0,.8),.1,U[2],z0+41.5+(8+i)*2.87-.38,z0+41.5+(8+i)*2.87+.38);B(body,m.tileWhite,...X(.25,.5),U[0]-.05,U[1],67.5,76.25);}
      if(s>0){B(body,m.tile,...X(0,.35),.1,U[2],67.5,71.06);B(body,m.tileWhite,...X(-.55,-.25),-1.2,U[1],71.06,76.25);B(body,m.tileWhite,...X(-.55,.3),U[0]-.1,U[0]+.1,71.06,76.25);for(const e of[71.2,76.1])B(body,m.tileWhite,...X(-.5,.3),-1.2,U[1],e-.14,e+.14);}
      B(body,m.tile,...X(0,.35),.1,U[2],76.25,L);
      for(const[a,b]of s>0?[[67.5,71.06],[z0+2.4,z0+6.8],[76.25,L]]:[[z0+2.4,z0+6.8],[76.25,L]])for(const y of[.35,U[0],5.65])B(body,m.tileWhite,...X(-.025,.1),y-.09,y+.09,a,b);
    }
    for(const z of[z0+36.4,z0+38.5,z0+40.6])B(roof,m.tileWhite,-h,h,U[3]+1.2,U[3]+1.5,z-.25,z+.25);
    // Sea front: two leaning glass towers, a balcony between them and the cone that carries the restaurant.
    for(const s of[-1,1]){
      const a=s*h,b=s*5.6;
      F.face(body,m.tile,[a,.1,z0],[b,.1,z0],[b,U[3],z0+3.4],[a,U[3],z0+3.4]);F.face(body,m.tile,[b,.1,z0],[b,.1,z0+8],[b,U[3],z0+8],[b,U[3],z0+3.4]);
      const q=(x,y)=>[x,y,z0+3.4*(y-.1)/(U[3]-.1)-.12];
      for(const[y0,y1]of[[.8,3.3],[4.1,9]])F.face(body,m.seaGlass,q(a-s*1.2,y0),q(b+s*.9,y0),q(b+s*.9,y1),q(a-s*1.2,y1));
      for(const x of[a,b])F.beam(body,m.tileWhite,q(x-s*(x===a?.09:-.09),.1),q(x-s*(x===a?.09:-.09),U[3]),.18,.06);for(const y of[.35,U[0],5.65,U[2],9.6])for(const[u,v]of[[a,a-s*1.15],[b,b+s*.85]])F.beam(body,m.tileWhite,q(u,y),q(v,y),.05,.16);B(body,m.tileWhite,a,b,U[3],U[3]+.15,z0+3.25,z0+3.6);
    }
    B(body,m.tile,-5.6,5.6,.1,U[3],z0+7.6,z0+8);B(body,m.seaGlass,-5.4,5.4,.9,3.1,z0+7.5,z0+7.6);for(const s of[-1,1])B(body,m.seaGlass,s*2.7,s*5.5,4.2,7.5,z0+7.5,z0+7.6);
    B(body,m.tileWhite,-5.55,5.55,U[0]-.5,U[0]+.4,z0+2.4,z0+7.55);B(body,m.tileWhite,-5.6,5.6,.1,.9,z0+.3,z0+.6);B(body,m.tileWhite,-5.6,5.6,U[2]-.08,U[2]+.08,z0+7.54,z0+7.6);B(body,m.tileWhite,-5.6,5.6,U[3],U[3]+.15,z0+7.5,z0+8);
    const[cx,cz]=F.loc(-128.7,-68.7),N=far?28:72,ring=(k,y,sx=0)=>Array.from({length:N},(_,i)=>{const t=i/N*2*pi;return[cx+11.9*k*Math.cos(t),y,cz+sx+13.4*k*Math.sin(t)];});
    const band=(g,k,a,b)=>a.forEach((_,i)=>{const j=(i+1)%N;F.face(g,k,a[i],a[j],b[j],b[i]);});
    band(roof,m.tile,ring(.74,U[3]-.6),ring(.82,U[3]+1.2));band(roof,m.louvre,ring(.82,U[3]+1.2),ring(.88,U[3]+2.7));band(roof,m.metalRoof,ring(.88,U[3]+2.7),ring(1,U[3]+2.75,-1.3));
    band(roof,m.brightEdge,ring(1,U[3]+2.75,-1.3),ring(1.03,U[3]+3.05,-1.4));band(roof,m.brightEdge,ring(1.03,U[3]+3.05,-1.4),ring(1,U[3]+3.4,-1.2));band(roof,m.metalRoof,ring(1,U[3]+3.4,-1.2),ring(.55,U[3]+4));
    ring(.55,U[3]+4).forEach((a,i,all)=>F.face(roof,m.metalRoof,a,all[(i+1)%N],[cx,U[3]+4.25,cz]));
    // The drum runs down in one skewed cone to a narrow foot on the balcony (long-lens views of 2012 and from the east).
    const us=Array.from({length:13},(_,i)=>i/6-1),tip=us.map(u=>[cx+3*u,U[3]+1.2,cz-13.4*.822*Math.sqrt(1-Math.pow(3*u/(11.9*.82),2))]),foot=us.map(u=>[.3+1.7*u,U[0]+.4,z0+5.9+.5*u*u]);
    us.slice(1).forEach((_,i)=>F.face(body,m.tile,tip[i],tip[i+1],foot[i+1],foot[i]));for(const i of[0,12])F.face(body,m.tile,tip[i],foot[i],[foot[i][0],U[0]+.4,z0+7.7],[tip[i][0],U[3]+1.2,z0+7.7]);
    F.slab(body,m.tile,[[-5.6,z0+4.7],[5.6,z0+4.7],[5.6,z0+7.8],[-5.6,z0+7.8]].map(([x,z])=>[x,z+1.9]),U[3]-.62,.03);
    const on=(u,y,d=.05)=>{const t=(y-U[0]-.4)/(U[3]+.8-U[0]),z=u*u;return[(.3+1.7*u)*(1-t)+(cx+3*u)*t,y,(z0+5.9+.5*z)*(1-t)+(cz-13.4*.822*Math.sqrt(1-Math.pow(3*u/(11.9*.82),2)))*t-d];};
    for(const y of[U[2],U[3]+.05])us.slice(1).forEach((u,i)=>F.beam(body,m.tileWhite,on(us[i],y,.02),on(u,y,.02),.05,.16));
    F.face(body,m.seaGlass,on(-.72,4.75),on(-.08,4.75),on(-.08,7.35),on(-.72,7.35));if(!far){for(const y of[4.75,5.7,7.35])F.beam(body,m.steel,on(-.72,y,.08),on(-.08,y,.08),.07);for(const u of[-.72,-.4,-.08])F.beam(body,m.steel,on(u,4.75,.08),on(u,7.35,.08),.07);}
    if(!far)for(let i=0;i<18;i++){const t=(i+.5)/18*2*pi,q=(k,y,a=t,d=0)=>[cx+11.9*k*Math.cos(a),y,cz+13.4*k*Math.sin(a)+d],low=q(.835,U[3]+1.1);F.beam(roof,m.steel,low,q(.95,U[3]+2.8,t,-1.25),.15);F.beam(roof,m.steel,low,q(.95,U[3]+2.8,t+.19,-1.25),.12);}
    // Roof garden, trellis and the two stair towers.
    F.slab(roof,m.grass,[[-9.5,45],[9.5,45],[9.5,L-4],[-9.5,L-4]],U[3]-.45,.2);
    for(const s of[-1,1]){B(roof,m.tile,s*3.6,s*8.8,U[3]-.4,14.8,56.4,62.4);for(const y of[12.2,14.79])B(roof,m.tileWhite,s*3.57,s*8.83,y,y+.13,56.37,62.43);}
    // Pergola along both edges: posts, two pairs of rails, rafters to an inner row and sheets of green glass between them.
    for(const s of[-1,1]){const x0=s*11,x1=s*9,z0=46,n=10,d=2.98;
      for(const[x,y]of[[x0,12.35],[x0,11.95],[x1,12.75],[x0+s*.62,12.42]])B(roof,m.pergola,x-.07,x+.07,y,y+.2,z0-.6,z0+n*d+.6);
      for(let i=0;i<=n;i++){const z=z0+i*d;B(roof,m.pergola,x0-.17,x0+.17,U[3]-.3,12.6,z-.17,z+.17);if(far)continue;F.tube(roof,m.pergola,x1,U[3]-.3,12.8,z,.12);F.beam(roof,m.pergola,[x0+s*.7,12.5,z],[x1-s*.4,12.95,z],.12,.2);
        if(i<n){F.beam(roof,m.pergola,[x0+s*.6,12.5,z+d/2],[x1,12.9,z+d/2],.07,.12);if(i>0&&i<n-1)F.face(roof,m.greenGlass,[x0-s*.5,12.58,z+.12],[x0-s*.5,12.58,z+d-.12],[x1+s*.1,12.9,z+d-.12],[x1+s*.1,12.9,z+.12]);}}}
    // Shore end: open two storeys high under a tiled parapet, a stair at the west corner.
    B(base,m.tile,-h+.03,h-.03,U[2]-.05,U[3]-.03,L-.35,L+.03);B(base,m.void,-h+.5,h-.5,.1,U[2],L-9,L-8.8);
    for(const x of[-11.7,-5,1.6,11.7])B(base,m.tile,x-.55,x+.55,.1,U[2],L-1.2,L-.1);B(base,m.tile,-h,h,U[0]-.2,U[1],L-.5,L);
  }

  // ======== Pier 1: Government Pier. Seen from the south-east only ========
  {
    const F=K.piers[1]=frame(1),{B}=F,L=69.1,e=24.4,y=[6.4,7.9,9.5,10.2,12.4];
    const wall=[[e,0],[e,69.2],[-24.4,68.4],[11.8,6.6],[15.8,6.7],[15.7,0]],shrink=d=>{const c=[14,42];return wall.map(([x,z])=>{const l=Math.hypot(x-c[0],z-c[1]);return[x+(c[0]-x)*d/l,z+(c[1]-z)*d/l];});};
    F.slab(deck,m.deck,wall,-.9,1);F.slab(body,m.void,shrink(1.2),.1,y[0]);F.slab(body,m.glass,shrink(.35),y[0],y[1]-y[0]);F.slab(body,m.white,wall,y[1],y[2]-y[1]);
    F.slab(body,m.glass,shrink(.35),y[2],y[3]-y[2]);F.slab(body,m.white,wall,y[3],y[4]-y[3]-.25);F.slab(roof,m.mint,shrink(.5),y[4]-.25,.12);
    for(let z=.5;z<69;z+=6.85)B(body,m.shade,e-.9,e-.2,.1,y[0],z-.35,z+.35);for(let x=-22;x<24;x+=6.6)B(body,m.shade,x-.35,x+.35,.1,y[0],67.6,68.3);
    B(roof,m.concrete,4,15,y[4]-.2,15,17,55);B(roof,m.concrete,8,18,y[4]-.2,15.8,58,65.5);
    // The glazed look-out at the sea end widens upwards.
    const low=[[16.2,.2],[e-.2,.2],[e-.2,10],[16.2,10]],high=[[15,-1.4],[e+1.2,-1.4],[e+1.2,10.6],[15,10.6]];
    low.forEach((a,i)=>{const j=(i+1)%4;F.face(body,m.glass,[a[0],y[2],a[1]],[low[j][0],y[2],low[j][1]],[high[j][0],15.4,high[j][1]],[high[i][0],15.4,high[i][1]]);});
    F.slab(roof,m.white,high,15.4,1.1);F.tube(roof,m.white,17,16.3,27,8,.28,.12);
  }

  // ======== Canopies ========
  const gable=(g,a,b,half,eave,ridge)=>{
    const dx=b[0]-a[0],dz=b[1]-a[1],l=Math.hypot(dx,dz),nx=-dz/l*half,nz=dx/l*half;
    for(const s of[-1,1])face(g,m.sheet,[a[0]+s*nx,eave,a[1]+s*nz],[b[0]+s*nx,eave,b[1]+s*nz],[b[0],ridge,b[1]],[a[0],ridge,a[1]]);
    for(const q of[a,b])face(g,m.sheet,[q[0]-nx,eave,q[1]-nz],[q[0]+nx,eave,q[1]+nz],[q[0],ridge,q[1]]);
  };
  const paint=x=>x<130?m.teal:x<215?m.pink:m.leafPost;
  S.walk.slice(1).forEach((b,i)=>{
    const a=S.walk[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(l/6)),nx=-(b[1]-a[1])/l,nz=(b[0]-a[0])/l;
    gable(canopy,a,b,2.7,3.9,5.2);
    for(let j=0;j<=n;j++){const x=a[0]+(b[0]-a[0])*j/n,z=a[1]+(b[1]-a[1])*j/n,k=paint(x);
      for(const s of[-1,1])box(canopy,k,x+s*nx*2.2,1.95,z+s*nz*2.2,.24,3.9,.24,Math.atan2(nx,nz));
      if(!far)beam(canopy,k,[x-nx*2.3,3.85,z-nz*2.3],[x+nx*2.3,3.85,z+nz*2.3],.2);}
    if(!far)for(const s of[-1,1])beam(canopy,paint((a[0]+b[0])/2),[a[0]+s*nx*2.2,3.85,a[1]+s*nz*2.2],[b[0]+s*nx*2.2,3.85,b[1]+s*nz*2.2],.2);
  });
  for(const n of[4,5,6]){
    const F=K.piers[n],k=n===4?m.teal:n===5?m.pink:m.leafPost;
    for(let i=0;i<3;i++){const z=F.L+1+i*6.7,q=(x,d)=>F.at(x,z+d);
      if(n===4&&i===0){for(const[d,y]of[[.2,4.75],[.2,5.3],[6.5,4.75],[6.5,5.3]])F.B(canopy,k,-6.6,6.6,y,y+.24,z+d-.12,z+d+.12);for(const x of[-6.4,-3.2,0,3.2,6.4]){F.B(canopy,k,x-.12,x+.12,5.3,5.54,z+.2,z+6.5);for(const d of[.2,6.5])F.B(canopy,k,x-.15,x+.15,4.2,5.5,z+d-.15,z+d+.15);}}else gable(canopy,q(-6.6,3.35),q(6.6,3.35),3.35,4.3,5.9);
      [-6.4,-3.2,0,3.2,6.4].forEach((x,j)=>{const own=i>0||n===4||j%2===0?k:m.creamPaint;for(const d of i===2?[.2,6.5]:[.2]){F.B(canopy,own,x-.15,x+.15,.0,4.3,z+d-.15,z+d+.15);if(!far&&n>4&&own===k){const p=F.at(x,z+d);K.posts.push([p[0],p[1],.3,F.r,n===5]);}}if(!far&&(n>4||i>0))F.B(canopy,own,x-.1,x+.1,4.1,4.35,z,z+6.7);});
      if(!far&&(n>4||i>0))for(const d of[.2,6.5])F.B(canopy,k,-6.4,6.4,4.1,4.35,z+d-.1,z+d+.1);
    }
  }
  // West of the bridgehead the covered way is a flat glass roof on single round posts.
  S.west.slice(1).forEach((b,i)=>{
    const a=S.west[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),r=Math.atan2(-(b[1]-a[1]),b[0]-a[0]),n=Math.max(1,Math.round(l/7));
    box(canopy,m.skylight,(a[0]+b[0])/2,3.75,(a[1]+b[1])/2,l,.08,3.6,r);
    for(let j=0;j<=n;j++){const x=a[0]+(b[0]-a[0])*j/n,z=a[1]+(b[1]-a[1])*j/n;tube(canopy,m.rim,x,1.85,z,.17,3.7);}
  });

  // ======== The bridgehead: footbridge from ifc to the roof of Pier 3 ========
  {
    const a=[-71.3,32.8],b=[18.8,55.7-.0],r=-Math.atan2(b[1]-a[1],b[0]-a[0]),c=Math.cos(r),s=Math.sin(r),l=Math.hypot(b[0]-a[0],b[1]-a[1]);
    const at=(u,v)=>[a[0]+u*c+v*s,a[1]-u*s+v*c],B=(k,u0,u1,y0,y1,v0,v1)=>{const q=at((u0+u1)/2,(v0+v1)/2);box(bridge,k,q[0],(y0+y1)/2,q[1],u1-u0,y1-y0,v1-v0,r);};
    // u runs east along the platform, v from the harbour side to the road.
    const q0=35,W=16.3;
    B(m.concrete,0,q0,9,10.2,0,7.2);B(m.concrete,q0,l,9,10.2,0,W);
    // On the map the footbridge from ifc arrives here (src/districts/ground/walkways.js), so the parapet is open for it.
    const mouth=detail?.startsWith?.("map")?[[q0,61.4,W-.3,W],[69.4,l,W-.3,W]]:[[q0,l,W-.3,W]];
    for(const[u0,u1,v0,v1]of[...mouth,[l-.3,l,0,W],[0,q0,6.9,7.2],[26,l,0,.3]])B(m.concrete,u0,u1,10.2,11.4,v0,v1);
    const slope=(v0,y0,v1,y1,k)=>{const p=[[-1,v0,y0],[l+3,v0,y0],[l+3,v1,y1],[-1,v1,y1]];for(const d of[0,-.35])face(bridge,k,...p.map(([u,v,y])=>{const q=at(u,v);return[q[0],y+d,q[1]];}));const e=([u,v,y])=>{const q=at(u,v);return[q[0],y-.17,q[1]];};p.forEach((_,i)=>beam(bridge,m.rim,e(p[i]),e(p[(i+1)%4]),.4,.25));};
    slope(-1,14,6.6,13.2,m.sheet);slope(6.6,13.2,9.2,13.2,m.skylight);slope(9.2,13.2,W+1,14,m.sheet);
    for(let u=3;u<l;u+=10.6)for(const v of[3,W-3.4]){if(u<q0&&v>7)continue;const q=at(u,v);tube(bridge,m.white,q[0],6.7,q[1],.42,13.2);}
    const F=K.piers[3],M=F.B;
    M(bridge,m.concrete,-6,6,9,9.75,F.L-1,F.L+17);for(const x of[-6,6])M(bridge,m.concrete,x-.15,x+.15,9.75,10.9,F.L-1,F.L+17);
    M(bridge,m.sheet,-11,-5,14.1,14.4,F.L+1,F.L+15);M(bridge,m.sheet,5,11,14.1,14.4,F.L+1,F.L+15);M(bridge,m.skylight,-5,5,14.05,14.3,F.L+1,F.L+15);
    for(const x of[-9,9])for(const z of[F.L+3,F.L+13])F.tube(bridge,m.white,x,.0,14.1,z,.36);
  }

  // ======== Trees and planters ========
  const grow=window.HK_PROPS.grove({group:green,seed:"central-piers"},detail);
  [...S.trees,...S.verge].forEach(([x,z,h,w],i)=>h>=9?grow.tree(x,0,z,h,{kind:"veteran",spread:w*.95,seed:i,tint:[2.7,2.3,2.0]}):grow.tree(x,0,z,h,{kind:"camphor",spread:w,seed:i,tint:[.98,.92,.9]}));
  {
    const F=K.piers[2],p=(x,z)=>F.p(x,10.45,z),line=(x,a,b)=>[p(x,a),p(x,(a+b)/2),p(x,b)];
    for(const x of[-11.7,11.7]){grow.shrubs(line(x,9,38),{height:1.15,width:1.7,tint:[.62,.5,.68],seed:x>0?3:4});grow.shrubs(line(x,46,76),{height:1.15,width:1.7,tint:[.62,.5,.68],seed:x>0?5:6});}
    // Pier 3: a row of palms of different heights behind the wall beside the sign, low red and green plants under them.
    const D=K.piers[3];[[10.2,37.9,4],[9,38.9,5],[10.1,40.4,3.3],[8.6,41.6,4.3],[10,43.2,2.5],[8.8,45,3.2],[10,47.6,2]].forEach(([x,z,h],i)=>grow.palm(...D.p(x,10.3,z),h,{kind:"date",reach:1.7,tint:[.82,.7,.72],seed:i}));
    if(!far){grow.shrubs([D.p(10.9,11.15,37.4),D.p(10.9,11.15,48),D.p(10.9,11.15,61)],{height:.8,width:1,tint:[.75,.7,.75],seed:21});grow.shrubs([D.p(11.1,11.3,41),D.p(11.1,11.3,46)],{height:.7,width:.9,kind:"purple",seed:22});}
  }
  K.grow=grow;

  // ======== Ferries ========
  const berth=part("ferries"),half={2:12.3,3:13.45,4:13.2,5:13.2};
  S.boats.forEach(([n,side,z,model,name,dirt],i)=>{
    const boat=window.HK_PROPS.ferry({model,name,dirt,seed:i},detail),F=K.piers[n],w=boat.userData.prop.beam/2;
    boat.position.set(...F.p(side*(half[n]+1.35+w),detail===undefined?S.sea:-.3,z));boat.rotation.y=F.r-pi/2;berth.add(boat);
  });

  sea.visible=detail===undefined;
  window.CENTRAL_PIERS_CLOSE?.(K,detail);grow.plant("central-piers");
  if(!far){
    const aged=window.HK_PROPS.weather({hk,seed:"central-piers"}),rooms=window.HK_PROPS.rooms({hk,seed:"central-piers"}),finish=hk.finish;
    for(const k of[m.white,m.panel])aged(k,"paint",{runs:.8,broad:.06,patch:.03,foot:.35,top:.2,stain:[.36,.33,.27]});for(const k of[m.core,m.dim,m.inner])aged(k,"paint",{runs:.3,broad:.08,foot:.3,top:.1});
    aged(m.tile,"tile",{runs:.8,broad:.08,patch:.05,foot:.25,top:.2});aged(m.tileWhite,"tile",{runs:.9,broad:.04,foot:.2,top:.15});aged(m.taupe,"plaster",{runs:.8,broad:.08,patch:.06,foot:.25,top:.25});
    aged(m.roof,"concrete",{runs:0,broad:.05,patch:0,top:.12});aged(m.bare,"concrete",{runs:0,broad:.1,patch:.05,top:.2});aged(m.concrete,"concrete",{runs:.7,broad:.08,top:.2});aged(m.deck,"concrete",{runs:0,broad:.06,top:.12});aged(m.slab,"concrete",{runs:.8,broad:.08,patch:.08,stain:[.36,.3,.22]});
    for(const k of[m.shade,m.void])aged(k,"shade");
    rooms(m.shop,"shop",{lit:.55,fill:1,cell:[4,2.9],mirror:.03});
    hk.finish=()=>{rooms.finish(root);aged.finish(root);finish();};
  }
  root.userData.lodPath=[[-240,-70],[-130,-45],[-40,-15],[50,10],[145,45],[245,80]];
  const from=([x,y,z],[a,b,c],fieldOfView)=>{const d=[x-a,y-b,z-c],distance=Math.hypot(...d);return{target:[a,b,c],theta:Math.atan2(d[0],d[2]),phi:Math.acos(d[1]/distance),distance,fieldOfView};};
  return P.done({
    orbit:from([250,92,-215],[22,0,-6],50),
    pier6:from([345,24,-30],[250,4,64],44),
    pier4:from([20,16,-84],[56,4,4],46),
    entrance:from([42.4,1.7,53.5],[45.3,3.1,40],58),
    pier3:from([42,20,-98],[-42,8,-24],42),
    pier2:from([-178,14,-140],[-134,7,-54],44),
    pier1:from([-120,40,-20],[-250,8,-80],40),
    bridge:from([92,40,100],[-24,9,34],42)
  });
};
