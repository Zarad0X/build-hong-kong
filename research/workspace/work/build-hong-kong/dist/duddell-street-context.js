// Approaches and adjacent street fronts are modelled as a short cross-section
// around the protected steps. The more distant street blends into the studio.
window.addDuddellStreetContext=api=>{
  const {T,root,group,V,tau,rng,material,grain,tiling,label,box,round,blob,flat,beam,mesh,tube,quad,ground,
    moulding,limestone,faceStone,walls,iron,brass,seam,blockJoint,granite,ashlar,passageY,specs}=api;
  const {toe,crest,highY,accessZ,rests}=specs;
  const context=group("duddell_street_context",root);
  const foot=group("duddell_duddell_street",context), high=group("duddell_ice_house_street",context),
    canopy=group("duddell_hillside_canopy",high),facades=group("duddell_adjacent_facades",context),
    branch=group("duddell_baskerville_front",context),alley=group("duddell_lower_passage",context);
  const lerp=T.MathUtils.lerp;
  const tarmacTexture=grain(310,"#979693",["#524e45aa","#bcb7ae88","#64646455","#d6d4cb36"],["#5a565654","#82705e58"]);
  const asphalt=material(0x777777,.96,tiling(tarmacTexture,.024));
  const shadeAsphalt=material(0x6c6b68,.96,tiling(tarmacTexture,.024));
  const patchedAsphalt=material(0x676762,.94,tiling(tarmacTexture,.028));
  const curbs=material(0xaba79d,.87,tiling(granite,.015));
  const asphaltPaint=material(0xd1a451,.9);
  const streetWhite=material(0xc2c0b1,.9);
  const scored=[0xb3b0a4,0xcac5b9,0xa6a39b,0xc1beb5,0xbab8ad]
    .map(c=>material(c,.94,tiling(granite,.012)));
  const darkTrim=material(0x343b3c,.38,{metalness:.19});
  const darkPanel=[0x4c5052,0x505250,0x57595a,0x555958,0x424a4c].map(c=>material(c,.55,tiling(ashlar,.007)));
  const lightPanel=[0xb8b9b5,0xb7b9b7,0xc4c4bb,0xb2b7b6,0xaab0ae].map(c=>material(c,.51,tiling(granite,.006)));
  const windows=(()=>{
    const c=document.createElement("canvas");c.width=c.height=256;
    const ctx=c.getContext("2d");
    const gradient=ctx.createLinearGradient(0,0,186,256);
    gradient.addColorStop(0,"#5a767f");gradient.addColorStop(.24,"#242d2e");gradient.addColorStop(.45,"#566e74");
    gradient.addColorStop(.54,"#4a626b");gradient.addColorStop(.61,"#839190");gradient.addColorStop(1,"#2a3639");
    ctx.fillStyle=gradient;ctx.fillRect(0,0,256,256);
    for(let i=0;i<33;i++){
      ctx.fillStyle=i%3===0?"#c5cdc93a":"#39494b45";
      ctx.fillRect(i*8,65,2,173);
    }
    ctx.fillStyle="#141c2038";ctx.fillRect(0,224,256,31);
    const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;
    return Array.from({length:4},(_,i)=>material([0x8d9e9d,0xacc1c5,0x80928f,0xa6aaa0][i],.31,{map:tex,metalness:.24}));
  })();
  const paleSteel=material(0xd1d2c9,.35,{metalness:.54});
  const graphite=material(0x404749,.46,{metalness:.38});
  const shadeMetal=material(0x737c7c,.41,{metalness:.32});
  const red=material(0xa24d37,.53,{metalness:.26});
  const brownSteel=material(0x716053,.69);
  const lampShade=material(0xf2d3a5,.59,{emissive:0xe49b57,emissiveIntensity:.27});
  const asphaltY=z=>-.079+.024*Math.min(0,(z-toe)/1.7)+.0025*Math.max(0,z-toe);
  function stitch(p,mat,ring,y,thickness=.16){
    ground(p,mat,ring,y);
    for(let i=0;i<ring.length;i++){
      const [a,b]=ring[i],[x,z]=ring[(i+1)%ring.length];
      const y0=typeof y==="function"?y(a,b):y,y1=typeof y==="function"?y(x,z):y;
      quad(p,mat,V(x,y1-thickness,z),V(a,y0-thickness,b),V(a,y0,b),V(x,y1,z),
        [[0,0],[Math.hypot(a-x,b-z)*.41,0],[Math.hypot(a-x,b-z)*.41,.05],[0,.05]]);
    }
  }
  function deckTile(p,c,x,z,w,d,y,gap=.014){
    ground(p,c,[[x-w/2+gap,z-d/2+gap],[x+w/2-gap,z-d/2+gap],[x+w/2-gap,z+d/2-gap],
      [x-w/2+gap,z+d/2-gap]],y);
  }
  function paintLine(p,m,points,width,y){
    for(let i=1;i<points.length;i++){
      const [x,z]=points[i-1],[xx,zz]=points[i],d=Math.hypot(xx-x,zz-z);
      const dx=(z-zz)*width/(2*d),dz=(xx-x)*width/(2*d);
      ground(p,m,[[x+dx,z+dz],[x-dx,z-dz],[xx-dx,zz-dz],[xx+dx,zz+dz]],y);
    }
  }
  function gully(p,x,y,z,w,d,yaw=0){
    box(p,graphite,x,y,z,w,.018,d,yaw);
    const c=Math.cos(yaw),s=Math.sin(yaw);
    for(let i=1;i<Math.ceil(d/.049);i++){
      const bias=-d/2+i*.049;
      box(p,shadeMetal,x+bias*s,y+.011,z+bias*c,w-.024,.009,.012,yaw);
    }
  }
  function bollard(p,x,y,z){
    round(p,graphite,x,y+.038,z,.110,.077);
    round(p,iron,x,y+.401,z,.069,.755);
    round(p,brass,x,y+.119,z,.072,.032);
    round(p,brass,x,y+.697,z,.071,.027);
    round(p,graphite,x,y+.781,z,.084,.039);
    blob(p,iron,x,y+.815,z,.075,.056,.075);
  }
  const lowerStart=toe+.72,fullEnd=30.2;
  const streetBorder=[[-3.51,lowerStart],[3.08,lowerStart],[3.18,19.7],[3.31,fullEnd],[-3.58,fullEnd]];
  stitch(foot,asphalt,streetBorder,(_,z)=>asphaltY(z),.12);
  paintLine(foot,asphaltPaint,[[-3.24,29.4],[-3.22,15.2],[-3.19,lowerStart+.18],[-.30,lowerStart+.18]],.097,
    (_,z)=>asphaltY(z)+.007);
  paintLine(foot,asphaltPaint,[[-3.06,29.4],[-3.04,15.2],[-3.01,lowerStart+.37],[-2.15,lowerStart+.37]],.076,
    (_,z)=>asphaltY(z)+.008);
  paintLine(foot,asphaltPaint,[[2.81,29.4],[2.72,16.8],[2.73,lowerStart+.17],[.39,lowerStart+.17]],.097,
    (_,z)=>asphaltY(z)+.008);
  paintLine(foot,asphaltPaint,[[2.65,29.4],[2.57,16.8],[2.55,lowerStart+.35],[1.98,lowerStart+.35]],.073,
    (_,z)=>asphaltY(z)+.009);
  const curbLimits=[[-3.55,-6.35],[3.10,4.68]];
  for(const [edge,facade] of curbLimits){
    const low=Math.min(edge,facade),hi=Math.max(edge,facade);
    const sidewalkY=(_,z)=>asphaltY(z)+.125;
    stitch(foot,curbs,[[low,lowerStart],[hi,lowerStart],[hi,fullEnd],[low,fullEnd]],sidewalkY);
    const side=Math.sign(edge);
    for(let z=lowerStart+.18;z<fullEnd-.42;z+=.64){
      for(let a=low+.39;a<hi;a+=.78){
        const width=Math.min(.77,2*(hi-a)),depth=Math.min(.62,2*(fullEnd-z));
        deckTile(foot,scored[(Math.round((z-lowerStart)*3+a*2)+55)%5],a,z,width,depth,(_,z)=>sidewalkY(0,z)+.0025);
      }
      const x=edge+side*.092;
      box(foot,moulding,x,sidewalkY(0,z)-.059,z,.196,.142,.627);
    }
  }
  for(const [x,z,w,d,angle] of [[-.61,17.9,1.20,.67,-.013],[1.30,25.11,1.14,.71,.031],
    [-1.41,23.6,.63,.61,-.03],[.18,28.35,.55,1.35,.02],[-2.62,13.14,.54,.42,0],[2.33,16.06,.38,.48,0]]){
    box(foot,patchedAsphalt,x,asphaltY(z)+.002,z,w+.12,.012,d+.12,angle);
    gully(foot,x,asphaltY(z)+.016,z,w*.75,d*.76,angle);
  }
  for(const x of [-1.48,1.48]){
    bollard(foot,x,.009,toe+.68);
    const zz=toe+1.59;
    gully(foot,x*1.97,asphaltY(zz)+.017,zz,.25,.58);
  }
  for(let i=0;i<3;i++){
    const x=-2.42,z=21.7+i*2.80;
    paintLine(foot,streetWhite,[[x,z],[x,z+1.27]],.08,(_,z)=>asphaltY(z)+.006);
  }
  for(const sign of [-1,1]){
    for(let i=0;i<7;i++){
      const x=(sign<0?-3.78:3.43),z=lowerStart+2.18+i*2.31;
      round(foot,graphite,x,asphaltY(z)+.61,z,.024,.91);
      if(i%2===1)beam(foot,graphite,V(x,asphaltY(z)+.98,z-.77),V(x,asphaltY(z)+.98,z+.82),.030,.032);
    }
  }
  round(foot,graphite,3.62,1.227,16.38,.043,2.24);
  label(foot,["都爹利街","Duddell Street"],3.62,2.08,16.332,.96,.39,Math.PI,{back:"#e9e5d7",color:"#263d55"});
  round(foot,asphaltPaint,3.56,1.3,20.96,.031,2.43);
  label(foot,["7 — 7","時段禁區"],3.56,2.21,20.935,.36,.48,Math.PI,{back:"#e6e2d9",color:"#383836"});
  stitch(foot,scored[3],[[-6.40,toe-.58],[-3.62,toe-.35],[-2.18,toe-.03],[-1.80,toe+.03],
    [1.80,toe+.03],[2.20,toe-.02],[4.68,toe-.38],[4.68,lowerStart],[-6.40,lowerStart]],.004,.185);

  // Gradient at the far end of the road. The stone and asphalt bands
  // continue under the fixed portion with the same width and elevation.
  function fade(p,color,x0,x1,z0,z1,height){
    const canvas=document.createElement("canvas");canvas.width=8;canvas.height=128;
    const c=canvas.getContext("2d"),g=c.createLinearGradient(0,128,0,0);
    g.addColorStop(0,"#ffffff");g.addColorStop(.25,"#ffffffe8");g.addColorStop(.65,"#ffffff62");
    g.addColorStop(1,"#ffffff00");c.fillStyle=g;c.fillRect(0,0,8,128);
    const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;
    quad(p,material(color,.94,{map:texture,transparent:true,depthWrite:false}),V(x1,height,z0),V(x0,height,z0),
      V(x0,height,z1),V(x1,height,z1));
  }
  fade(foot,0x555653,-3.58,3.31,fullEnd-.013,45,asphaltY(fullEnd)+.0004);
  fade(foot,0x8e8b81,-6.35,-3.58,fullEnd-.013,45,asphaltY(fullEnd)+.126);
  fade(foot,0x8e8b81,3.31,4.68,fullEnd-.013,45,asphaltY(fullEnd)+.126);

  const passage=[[-4.85,-8.64],[-2.22,-9.29],[-2.205,toe+.04],[-5.70,toe-.09],[-5.89,4.90],[-5.15,-1.85]];
  stitch(alley,curbs,passage,(_,z)=>passageY(z)-.031,.21);
  for(let z=-8.64;z<toe-.42;z+=.73){
    const left=z<-2.0?-4.79:-5.12;
    for(let x=left+.35;x<-2.35;x+=.765){
      const y=(_,z)=>passageY(z)-.017;
      deckTile(alley,scored[Math.abs(Math.round(z*19+x*5))%5],x,z,.735,.707,y);
    }
    for(const x of [-2.29,-2.38]){
      box(alley,graphite,x,passageY(z)-.018,z,.039,.019,.728);
    }
  }
  for(const [x,z] of [[-2.47,-6.81],[-2.47,-3.96],[-2.46,.98],[-2.50,5.77],[-4.14,4.16]]){
    gully(alley,x,passageY(z)-.002,z,.263,.438);
  }
  for(const [z,h] of [[-3.2,1.29],[-8.07,1.46]]){
    const y=passageY(z);
    beam(alley,brownSteel,V(-2.28,y+.044,z),V(-2.28,y+h,z),.040,.037);
    beam(alley,brownSteel,V(-2.28,y+h,z),V(-2.26,y+h,z+.48),.040,.037);
    box(alley,darkTrim,-2.275,y+h+.058,z+.37,.051,.151,.112);
  }

  // Ice House Street turns around the top of the steps. The curved retaining
  // wall separates its pavement from the denser wooded bank across the road.
  const streetCurve=new T.SplineCurve([[-19,-4.6],[-13,-9.17],[-7.72,-12.27],[-1.9,-14.37],[3.48,-15.82],
    [9.84,-17.06],[16.29,-16.87],[22.04,-14.32]].map(([x,z])=>new T.Vector2(x,z)));
  const road=streetCurve.getPoints(37).map(v=>[v.x,v.y]);
  function offset(points,width){
    return points.map(([x,z],i)=>{
      const a=points[Math.max(0,i-1)],b=points[Math.min(points.length-1,i+1)];
      const norm=Math.hypot(b[0]-a[0],b[1]-a[1]);
      return [x-(b[1]-a[1])/norm*width,z+(b[0]-a[0])/norm*width];
    });
  }
  const streetY=(x,z)=>highY-.102+x*.016+(z-crest)*.019;
  const upperPaving=(x,z)=>Math.abs(x)<2.25&&z>crest-1.5?highY:streetY(x,z)+.109;
  const roadA=offset(road,-2.61),roadB=offset(road,2.57),hill=offset(road,-3.89),stepside=offset(road,4.06);
  const outline=(a,b)=>[...a,...b.slice().reverse()];
  stitch(high,shadeAsphalt,outline(roadA,roadB),streetY);
  stitch(high,curbs,outline(hill,roadA),upperPaving);
  stitch(high,scored[0],outline(roadB,stepside),upperPaving);
  stitch(high,scored[2],[[stepside[11][0],stepside[11][1]],[-6.0,crest-2.5],[-5.95,crest+.23],
    [-2.18,crest+.22],[2.17,crest+.20],[5.12,crest-.02],[6.75,crest-3.72],stepside[23]],highY,.288);
  box(high,blockJoint,0,highY-.381,crest-1.80,4.30,.744,3.70);
  for(let i=0;i<road.length-1;i++){
    const [x,z]=roadB[i],[a,b]=roadB[i+1],d=Math.hypot(a-x,b-z),yaw=Math.atan2(z-b,a-x);
    box(high,moulding,(x+a)/2,streetY((x+a)/2,(z+b)/2)+.068,(z+b)/2,d-.011,.105,.132,yaw);
    const [p,q]=roadA[i],[r,s]=roadA[i+1],l=Math.hypot(r-p,s-q);
    box(high,curbs,(p+r)/2,streetY((p+r)/2,(q+s)/2)+.053,(q+s)/2,l-.008,.103,.145,Math.atan2(q-s,r-p));
  }
  paintLine(high,asphaltPaint,offset(road,-2.45),.080,(x,z)=>streetY(x,z)+.005);
  paintLine(high,asphaltPaint,offset(road,-2.32),.074,(x,z)=>streetY(x,z)+.004);
  paintLine(high,asphaltPaint,offset(road,2.40),.080,(x,z)=>streetY(x,z)+.005);
  for(const i of [6,15,24,29]){
    const [x,z]=roadB[i],a=roadB[i+1],y=streetY(x,z);
    gully(high,x,y+.021,z,.49,.30,Math.atan2(z-a[1],a[0]-x));
  }
  for(const [x,z] of [[-4.3,crest-.23],[4.36,crest-.41]]){
    const top=highY+2.21;
    round(high,graphite,x,highY+1.16,z,.041,2.32);
    label(high,["雪廠街","Ice House Street"],x,top,z-.054,.92,.37,Math.PI,{back:"#e8e4db",color:"#30465b"});
  }
  const bankColor=material(0x666c53,.99,tiling(ashlar,.029));
  const bark=material(0x675945,.96,tiling(ashlar,.018));
  const leaves=[0x36543a,0x4b6240,0x426342,0x687d49,0x748352,0x566b43].map(c=>material(c,.94));
  function tree(p,x,y,z,height,seed,lean=.1){
    const r=rng(seed);
    const fork=V(x+height*.13*lean,y+height*.49,z-height*.14*lean);
    tube(p,bark,[V(x,y,z),V(x+height*.071,y+height*.22,z),fork,V(x+height*.16,y+height*.84,z+height*.064)],
      height*.025,21);
    for(let j=0;j<9;j++){
      const a=j*2.399+(r()-.5)*.45, spread=height*(.16+r()*.27);
      const tip=V(fork.x+Math.cos(a)*spread,y+height*(.65+r()*.39),fork.z+Math.sin(a)*spread);
      const bend=fork.clone().lerp(tip,.55);bend.y-=height*.047;
      tube(p,bark,[fork,bend,tip],height*(.005+r()*.007),15);
      for(let k=0;k<16;k++){
        const dx=height*(r()-.5)*.35,dz=height*(r()-.5)*.34,dy=height*(r()-.43)*.29;
        const s=height*(.043+r()*.100);
        blob(p,leaves[Math.floor(r()*leaves.length)],tip.x+dx,tip.y+dy,tip.z+dz,s,s*(.6+r()*.34),s*(.75+r()*.34));
      }
    }
    for(let i=0;i<5;i++){
      const a=i*tau/5+seed*.015;
      beam(p,bark,V(x,y+.05,z),V(x+Math.sin(a)*height*.15,y-.058,z+Math.cos(a)*height*.15),height*.018,height*.02);
    }
  }
  const crownLine=offset(hill,-.34);
  const bankLine=offset(hill,-8.6);
  const wallTop=(x,z)=>streetY(x,z)+2.43+.08*Math.sin(x*.26);
  stitch(high,bankColor,outline(crownLine,bankLine),(x,z)=>wallTop(x,z)+Math.min(2.4,Math.max(z*-.04,0)));
  for(let i=0;i<hill.length-1;i++){
    const [x,z]=hill[i],[a,b]=hill[i+1],d=Math.hypot(a-x,b-z),yaw=Math.atan2(z-b,a-x);
    const X=(x+a)/2,Z=(z+b)/2,y=streetY(X,Z)+.004,top=wallTop(X,Z);
    box(high,blockJoint,X,(y+top)/2,Z,d+.039,top-y,.31,yaw);
    for(let row=0;row<7;row++){
      const n=row%2?2:1, h=(top-y)/7;
      for(let j=0;j<n;j++){
        const f=(j+.5)/n;
        box(high,walls[(row*3+i+j)%walls.length],lerp(x,a,f),y+h*(row+.5),lerp(z,b,f),d/n-.016,h-.009,.354,yaw);
      }
    }
    box(high,moulding,X,top+.013,Z,d+.015,.092,.39,yaw);
    if(i%2===0){
      round(high,graphite,X,top+.49,Z,.033,.86);
      const tail=hill[Math.min(i+2,hill.length-1)],ty=wallTop(tail[0],tail[1]);
      for(const h of [.32,.65,.93])beam(high,graphite,V(x,wallTop(x,z)+h,z),V(tail[0],ty+h,tail[1]),.026,.030);
    }
  }
  for(const [x,z,h,seed] of [[-14.03,-14.14,7.4,67],[-7.93,-16.9,6.7,52],[-3.5,-19.47,8.2,78],
    [.8,-21.71,7.5,98],[6.08,-22.49,7.95,32],[10.3,-22.7,7.6,72],[15.76,-22.0,7.37,81]]){
    tree(canopy,x,wallTop(x,z)+.16,z,h,seed);
  }
  tree(canopy,-4.04,highY+.245,crest+.33,6.37,86,-.40);
  for(let i=0;i<48;i++){
    const r=rng(i+403),x=-14.3+r()*31,z=-22+r()*6;
    const y=wallTop(x,z)-.17+r()*.24;
    blob(canopy,leaves[i%leaves.length],x,y,z,.62+r()*.37,.38+r()*.61,.71+r()*.33);
  }

  // Dark left street wall and light right wall, as seen from the stair toe.
  // Window bands, canopies and recessed shop entries remain on the inside.
  const south=group("duddell_charcoal_frontage",facades),north=group("duddell_pale_frontage",facades);
  function panelRun(p,finish,side,x,z0,z1,y0,y1,step=1.26){
    for(let z=z0;z<z1-.01;z+=step){
      const end=Math.min(z+step,z1);
      box(p,finish[Math.abs(Math.round(z*2.7+y1*3))%finish.length],x,(y0+y1)/2,(z+end)/2,
        .125,y1-y0,end-z-.017);
    }
  }
  function ribbon(p,side,x,z0,z1,y0,y1,finish=windows){
    const n=Math.ceil((z1-z0)/1.34),dz=(z1-z0)/n;
    box(p,darkTrim,x-side*.002,(y0+y1)/2,(z0+z1)/2,.158,y1-y0,z1-z0);
    for(let j=0;j<n;j++){
      const z=z0+(j+.5)*dz;
      box(p,finish[j%finish.length],x-side*.091,(y0+y1)/2,z,.032,y1-y0-.105,dz-.092);
      box(p,paleSteel,x-side*.129,y0+.046,z,.044,.058,dz-.021);
    }
  }
  for(const [side,p,x,z0,z1] of [[-1,south,-6.70,-9.25,33.4],[1,north,4.56,-10.3,34.3]]){
    const isDark=side<0,panel=isDark?darkPanel:lightPanel;
    const base=box.bind(null,p,darkTrim);
    base(x+side*.40,7.585,(z0+z1)/2,.62,15.27,z1-z0);
    const runs=isDark?[[z0,8.78],[8.78,14.88],[14.88,20.56],[20.56,z1]]
      :[[z0,6.48],[6.48,11.28],[11.28,15.72],[15.72,20.82],[20.82,z1]];
    for(const [i,[a,b]] of runs.entries()){
      const shorter=(b-a)<8,baseY=i===0&&side>0?upperStep():.12;
      const glazingHead=isDark?2.98:3.16;
      const solidAtGround=i===0||i%3===2;
      if(solidAtGround)panelRun(p,panel,side,x,a,b,.04,glazingHead);
      else{
        panelRun(p,panel,side,x,a,a+.73,.04,glazingHead);
        ribbon(p,side,x+side*.12,a+.81,b-.68,.14,glazingHead-.29);
        panelRun(p,panel,side,x,b-.59,b,.04,glazingHead);
        box(p,isDark?darkTrim:paleSteel,x-side*.465,glazingHead+.19,(a+b)/2,.99,.451,b-a+.02);
        for(let k=a+.7;k<b-.23;k+=1.48){
          box(p,lampShade,x-side*.35,glazingHead-.039,k,.095,.021,.029);
        }
        if(shorter&&!isDark){
          box(p,shadeMetal,x-side*.36,1.7,a+1.15,.221,.62,.072);
          label(p,["都爹利街","DUDDELL STREET"],x-side*.487,1.70,a+1.15,.58,.56,-Math.PI/2,
            {back:"#c3c3b4",color:"#273237"});
        }
      }
      panelRun(p,panel,side,x,a,b,glazingHead,4.11);
      if(i===0&&isDark){
        ribbon(p,side,x-side*.155,a+.11,b-.03,4.08,6.58);
        panelRun(p,lightPanel,side,x-side*.25,a-.06,b+.065,3.39,4.10);
        panelRun(p,lightPanel,side,x-side*.38,a-.06,b+.065,6.58,6.82);
        box(p,paleSteel,x-side*.177,5.02,b-.021,.096,3.30,.10);
      }else if(i===0&&side>0){
        panelRun(p,panel,side,x,a,b,4.11,6.85);
        ribbon(p,side,x-side*.028,a+.19,b-.31,Math.max(7.16,baseY+.78),8.92);
      }else {
        ribbon(p,side,x-side*.022,a+.17,b-.26,4.15,6.73);
      }
      for(let f=0;f<2;f++){
        const yy=6.78+f*3.84;
        panelRun(p,panel,side,x,a,b,yy,yy+1.21);
        ribbon(p,side,x+side*.019,a+.104,b-.084,yy+1.24,yy+3.68);
        box(p,isDark?shadeMetal:paleSteel,x-side*.070,yy+.021,(a+b)/2,.141,.071,b-a);
        for(const z of [a,b-.08])box(p,isDark?darkTrim:shadeMetal,x-side*.053,yy+2.067,z,.123,3.93,.081);
      }
      panelRun(p,panel,side,x,a,b,14.45,15.27);
    }
  }
  function upperStep(){return rests[1].y+.876;}
  for(const z of [6.31,6.59]){
    const x=-6.59;
    const face=new T.CylinderGeometry(.096,.096,.124,18);
    const q=mesh(south,face,red);
    q.position.set(x,2.68,z);q.rotation.z=Math.PI/2;
    box(south,iron,x+.065,2.68,z,.045,.049,.045);
    beam(south,red,V(x,2.60,z),V(x,2.43,z),.037,.041);
  }
  for(const [z,y,w] of [[7.42,2.39,1.04],[-4.08,1.42,1.39],[-1.82,2.93,1.71]]){
    box(south,darkTrim,-6.587,y,z,.076,.309,w);
    for(let i=0;i<6;i++)box(south,shadeMetal,-6.533,y+(i-2.5)*.042,z,.033,.012,w-.038);
  }
  for(const z of [1.76,3.18,7.31]){
    box(north,graphite,4.471,1.26,z,.074,.064,.72);
    box(north,paleSteel,4.418,1.227,z,.039,.016,.70);
  }

  const branchY=upperStep(),inside=4.38,branchMat=lightPanel[2],branchGlazing=windows[1];
  for(const z of [accessZ-.96,accessZ+.96])
    box(branch,branchMat,inside,branchY+1.058,z,.243,2.17,.29);
  box(branch,graphite,inside-.035,branchY+2.23,accessZ,.305,.216,2.169);
  box(branch,branchMat,inside+.05,branchY-.11,accessZ,.72,.222,1.54);
  box(branch,branchGlazing,inside+.052,branchY+1.064,accessZ,.082,2.113,1.57);
  for(const z of [accessZ-.78,accessZ,accessZ+.78]){
    box(branch,brownSteel,inside-.012,branchY+1.056,z,.081,2.129,.031);
  }
  for(const z of [accessZ-.10,accessZ+.10]){
    box(branch,brass,inside-.041,branchY+.981,z,.038,.291,.023);
  }
  box(branch,branchMat,inside-.125,branchY+2.531,accessZ-.94,.437,.47,3.80);
  const bronzeBacking=material(0x42342d,.52,{metalness:.25});
  box(branch,bronzeBacking,inside-.386,branchY+2.56,accessZ+.11,.071,.37,1.78);
  label(branch,["BASKERVILLE HOUSE"],inside-.427,branchY+2.561,accessZ+.112,1.732,.336,-Math.PI/2,
    {back:"#44372e",color:"#f1d297"});
  for(const z of [-1.02,-.29,.51]){
    box(branch,lampShade,inside-.25,branchY+2.079,accessZ+z,.109,.013,.089);
  }

  return {show(view){
    facades.visible=["street","crest","night"].includes(view);
    branch.visible=["street","crest","branch","upper","night"].includes(view);
    canopy.visible=["overview","street","crest","upper","night"].includes(view);
    high.visible=["overview","street","crest","upper","night"].includes(view);
    foot.visible=["overview","street","crest","night"].includes(view);
    alley.visible=["overview","alley","street","crest","night"].includes(view);
  }};
};
