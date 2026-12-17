// Cloth floor and Grand Stage fittings from archived market and venue photographs.
// On the close map (atlas) only what shows from the street or through the skylight is built:
// the ground floor, the escalators behind the entrance, the floor slabs and the roof trusses.
window.buildWesternMarketInterior=({
  T,atlas,interior,lighting,group,m,floor,random,mat,tile,v,box,cyl,sphere,beam,frame,face,polygon,
  label,point,line,instance,cylinder,tau
})=>{
  const ground=group("western_ground_stalls",interior),cloth=group("western_cloth_floor",interior);
  const hall=group("western_grand_stage",interior),gallery=group("western_hall_galleries",interior);
  const stairs=group("western_tower_stairs",interior),trusses=group("western_roof_trusses",interior);
  const {street,cloth:C,hall:H,gallery:G,ridge:R}=floor;
  const cream=mat("#d2caad",.88),tileGrout=mat("#ada58f",.91),wainscot=mat("#987859",.72,{map:m.wood.map});
  const polished=mat("#bc875d",.46,{map:m.wood.map,bumpMap:m.wood.map,bumpScale:.017});
  const lacquer=mat("#4b332a",.52,{map:m.wood.map});
  const runner=mat("#7b2d2e",.96);
  const columnProfile=[.06,.14,.24,.26,.31];
  const rnd=random(722791);

  function deck(p,surface,y,x,z,w,d,th=.24){
    box(p,m.wood,x,y-th*.51,z,w,th,d);
    polygon(p,surface,[[x-w/2,z-d/2],[x+w/2,z-d/2],[x+w/2,z+d/2],[x-w/2,z+d/2]],y+.004);
  }
  function castColumn(p,x,z,bottom,top,r=.15){
    cyl(p,m.iron,x,(top+bottom)/2,z,r,(top-bottom));
    for(const [i,a] of columnProfile.entries()){
      const aR=r*(1.64-i*.13);
      cyl(p,m.iron,x,bottom+a,z,aR,.075);
      cyl(p,m.iron,x,top-a,z,aR,.074);
    }
    box(p,m.iron,x,bottom+.06,z,r*3.3,.11,r*3.3);
    box(p,m.iron,x,top-.06,z,r*3.25,.12,r*3.25);
  }
  function handrail(p,x,z,X,Z,y,ornate=false){
    const len=Math.hypot(X-x,Z-z),n=Math.ceil(len/.20);
    const pAt=(t,h)=>v(x+(X-x)*t,y+h,z+(Z-z)*t);
    for(let i=0;i<=n;i++){
      const t=i/n;
      beam(p,m.iron,pAt(t,.05),pAt(t,1.045),i%5===0?.035:.021);
      if(ornate&&i%3===1){
        const center=t+.08/len;
        for(let k=0;k<8;k++){
          const a=tau*k/8,b=tau*(k+1)/8;
          beam(p,m.iron,pAt(center+Math.sin(a)*.078/len,.71+Math.cos(a)*.102),
            pAt(center+Math.sin(b)*.078/len,.71+Math.cos(b)*.102),.017);
        }
      }
    }
    for(const [material,h,w] of [[m.iron,.120,.064],[m.iron,.535,.037],[lacquer,1.052,.085]])beam(p,material,pAt(0,h),pAt(1,h),w);
  }

  deck(ground,cream,street,0,0,23.02,47.75);
  deck(cloth,cream,C,0,-2.56,23.02,36.37);
  for(const s of [-1,1]){
    deck(cloth,cream,C,s*10.54,18.35,2.02,5.37);
    deck(cloth,cream,C,s*8.67,16.28,5.64,1.31);
    deck(cloth,cream,C,s*8.67,22.58,5.64,1.91);
  }
  deck(cloth,cream,C,0,22.52,11.71,2.13);
  for(const [p,y,long] of [[ground,street,23.20],[cloth,C,20.69]]){
    if(atlas&&p===cloth)continue;
    for(let z=-long+.29;z<long;z+=.47){
      if(p===cloth&&z>15.62)continue;
      box(p,tileGrout,0,y+.008,z,22.91,.009,.010);
    }
    for(let x=-11.43;x<11.44;x+=.47){
      const end=p===cloth?(Math.abs(x)<9.55?15.59:23.5):23.64;
      box(p,tileGrout,x,y+.008,(end-long)/2,.009,.009,long+end);
    }
  }
  for(const x of [-5.54,5.54]){
    for(const z of [-19.13,-13.56,-7.78,-1.92,3.95,9.82,15.60,20.41]){
      castColumn(ground,x,z,street+.04,C-.28,.17);
      if(!atlas)castColumn(cloth,x,z,C+.02,H-.31,.13);
      const clearSpan=z>17?11.27:21.91;
      if(x<0){
        box(ground,m.iron,0,C-.38,z,clearSpan,.21,.30);
        if(!atlas)box(cloth,m.iron,0,H-.41,z,clearSpan,.20,.25);
      }
    }
    if(!atlas)handrail(cloth,x,15.63,x,21.43,C,true);
  }
  if(!atlas){
    handrail(cloth,-5.54,21.43,5.54,21.43,C,true);
    handrail(cloth,-5.54,15.63,-2.93,15.63,C,true);
    handrail(cloth,2.93,15.63,5.54,15.63,C,true);
  }

  if(!atlas)for(const sign of [-1,1]){
    const f=frame(stairs,sign*7.67,19.32);
    for(const [start,finish,direction] of [[street,C,1],[C,H,-1]]){
      const mid=(start+finish)/2,run=3.04,w=1.76,n=12;
      for(const [j,lo,hi,z0,lengthSign] of [[0,start,mid,2.36,-1],[1,mid,finish,-.68,1]]){
        const center=(j===0?-.98:.98)*direction;
        for(let k=0;k<n;k++){
          const z=z0+lengthSign*(k+.42)*run/n,y=lo+(hi-lo)*(k+1)/n;
          f.box(m.grey,center,y-.090,z,w,.183,run/n+.051);
          f.box(m.granite,center,y-.005,z,w+.028,.031,run/n+.041);
          f.box(m.buff,center,y+.011,z-lengthSign*.102,w+.068,.019,.041);
          for(let j=0;j<3;j++){
            f.box(m.steel,center,y+.011,z-lengthSign*(.068-.020*j),w-.094,.013,.008);
          }
          for(const t of [-1,1]){
            f.box(m.iron,center+t*w*.489,y+.461,z,.024,.923,.024);
            f.box(m.iron,center+t*w*.489,y+.452,z+lengthSign*.100,.022,.905,.021);
            if(k%3===0)f.box(lacquer,center+t*w*.489,y+.461,z,.066,.924,.066);
          }
        }
        for(const t of [-1,1]){
          line(f,lacquer,[center+t*w*.49,lo+.93,z0],[center+t*w*.49,hi+.93,z0+lengthSign*run],.081,.069);
          line(f,m.grey,[center+t*w*.41,lo-.11,z0],[center+t*w*.41,hi-.11,z0+lengthSign*run],.116,.198);
        }
      }
      f.box(m.wood,0,mid-.08,-1.15,3.78,.173,1.52);
      f.box(m.granite,0,mid+.017,-1.15,3.77,.048,1.49);
    }
    f.box(wainscot,sign*1.96,2.42,.44,.15,4.83,5.30);
    f.box(m.cream,sign*1.97,5.77,.44,.13,1.92,5.30);
    f.box(m.cream,0,3.47,-2.13,3.93,6.8,.17);
    f.box(m.cream,-sign*1.98,4.29,-1.99,.081,7.25,.19);
    const mount=f.at(-sign*1.46,4.12,-.79);sphere(stairs,m.glow,mount.x,mount.y,mount.z,.11,.15);
    point(lighting,mount.x,mount.y,mount.z,sign<0?24:18,5.0);
    const lower=f.at(0,2.49,.08);
    point(lighting,lower.x,lower.y,lower.z,9,4.0,"#ffd9ae");
  }

  const escalator=frame(cloth,0,11.34);
  for(const s of [-1,1]){
    const x=s*1.00,N=25,start=.08,end=5.59;
    for(let i=0;i<N;i++){
      const t=i/N,z=end+(start-end)*t,y=street+(C-street)*t;
      escalator.box(m.steel,x,y-.043,z,1.18,.144,.254);
      escalator.box(m.brass,x,y+.034,z-.069,1.15,.015,.022);
      for(let q=0;q<7;q++)escalator.box(m.iron,x+(q-3)*.149,y+.032,z,.014,.011,.211);
    }
    for(const d of [-1,1]){
      const railX=x+d*.65;
      line(escalator,m.zinc,[railX,street+.50,end+.37],[railX,C+.50,start-.32],.119,.12);
      line(escalator, m.iron,[railX,street+1.04,end+.37],[railX,C+1.04,start-.32],.075,.071);
      face(cloth,m.clear,[[railX,street+.37,16.99],[railX,C+.37,11.21],[railX,C+1.04,11.21],[railX,street+1.04,16.99]].map(a=>v(...a)));
    }
  }

  const weaves=Array.from({length:atlas?0:18},(_,i)=>{
    const colors=[["#ad3b33","#d57f46","#f0c579"],["#396765","#83a7a1","#d6c594"],["#3a415b","#797f9c","#dbb2a3"],
      ["#5b3f5a","#b57390","#e4c0af"],["#bd8d36","#d6b95e","#88452c"],["#645233","#c1aa83","#383832"],
      ["#ede2c7","#dcaf9f","#a17263"],["#28616a","#4c8587","#afbaa0"],["#843733","#bc6957","#d3af84"]];
    const palette=colors[i%colors.length];
    const map=tile(128,128,(g,w,h)=>{
      const r=random(11*i+1);
      g.fillStyle=palette[0];g.fillRect(0,0,w,h);
      if(i%4===0){
        for(let x=1;x<w;x+=22){
          g.fillStyle=palette[1];g.fillRect(x,0,7,h);g.fillStyle=palette[2];g.fillRect(x+11,0,2,h);
        }
      }else if(i%4===1){
        for(let y=6;y<h;y+=31)for(let x=7;x<w;x+=29){
          for(let t=0;t<6;t++){
            g.fillStyle=palette[1];g.beginPath();g.ellipse(x+6*Math.cos(t*tau/6),y+6*Math.sin(t*tau/6),4.0,2.5,t*tau/6,0,tau);g.fill();
          }
          g.fillStyle=palette[2];g.fillRect(x-1,y-1,3,3);
        }
      }else if(i%4===2){
        for(let y=1;y<h;y+=16)for(let x=1;x<w;x+=16){
          g.fillStyle=((x+y)/16|0)%2?palette[1]:palette[2];g.fillRect(x,y,7,7);
        }
      }
      for(let k=0;k<3100;k++){
        g.fillStyle=k%2?"#542a2819":"#f9f4da26";g.fillRect(r()*w,r()*h,1+r()*2,.66);
      }
    });
    return mat("#f5e7d7",.95,{map,bumpMap:map,bumpScale:.014});
  });
  const whiteCloth=mat("#d9d1ba",.91),burgundy=mat("#6f364b",.91),rollCore=mat("#ac8e66",.91);
  const shelfWood=mat("#695042",.75,{map:m.wood.map});
  function roll(f,x,y,z,r,length,fabric){
    line(f,fabric,[x,y,z-length/2],[x,y,z+length/2],r,r,cylinder);
    line(f,rollCore,[x,y,z+length/2-.022],[x,y,z+length/2+.016],r*.38,r*.38,cylinder);
    line(f,m.shadow,[x,y,z+length/2+.012],[x,y,z+length/2+.019],r*.20,r*.20,cylinder);
  }
  function draped(f,u,y,z,width,drop,fabric){
    const steps=12;
    for(let i=0;i<steps;i++){
      const a=i/steps,b=(i+1)/steps;
      const x=u+(a-.5)*width,X=u+(b-.5)*width;
      const za=z+.053*Math.cos(a*tau*3),zb=z+.053*Math.cos(b*tau*3);
      const end=y-drop+.071*Math.sin(a*tau*3),End=y-drop+.071*Math.sin(b*tau*3);
      const vertices=[[x,end,za],[X,End,zb],[X,y,zb-.008],[x,y,za-.008]].map(p=>f.at(...p));
      const uv=[[a,0],[b,0],[b,1],[a,1]];
      face(f.p,fabric,vertices,uv);
      face(f.p,fabric,vertices.toReversed(),uv.toReversed());
    }
  }
  function shop(x,z,side,idx){
    const f=frame(cloth,x,z,side>0?-Math.PI*.5:Math.PI*.5),length=3.37;
    f.box(wainscot,0,C+.426,1.10,length,.81,1.02);
    f.box(shelfWood,0,C+.846,1.13,length+.14,.096,1.14);
    f.box(shelfWood,0,C+.945,-1.27,length+.075,1.83,.14);
    for(const y of [.21,.66,1.03,1.46,1.85])f.box(m.wood,0,C+y,-1.21,length,.072,.60);
    for(const x of [-length/2,0,length/2])f.box(m.wood,x,C+.97,-1.22,.09,1.92,.57);
    for(let i=0;i<17;i++){
      const r=.073+rnd()*.049,X=-1.51+i*.181,Y=.31+Math.floor(rnd()*4)*.4;
      const mat=weaves[Math.floor(rnd()*weaves.length)];
      roll(f,X,C+Y,-1.08,r,.53+rnd()*.15,mat);
      if(i%2===1)roll(f,X+.019,C+Y+.159,-1.07,r*.91,.61,mat);
    }
    for(let i=0;i<8;i++){
      const x=-1.35+i*.38,length=.64+rnd()*.33;
      roll(f,x,C+1.0,.94,.113+rnd()*.064,length,weaves[(i*3+idx*2)%weaves.length]);
      if(i%3===1)draped(f,x,C+.87,1.70,.37,.34+rnd()*.39,weaves[(i+idx*3)%weaves.length]);
    }
    for(const x of [-1.59,1.59]){
      f.box(lacquer,x,C+1.84,-.05,.071,2.26,.091);
      f.box(lacquer,x,C+1.84,.89,.071,2.26,.091);
    }
    f.box(m.brass,0,C+2.82,.92,3.29,.054,.056);
    for(let i=0;i<6;i++){
      const x=-1.42+i*.56;
      draped(f,x,C+2.65,.89,.31+rnd()*.14,.59+rnd()*.70,weaves[(i*4+idx+2)%weaves.length]);
      f.box(m.steel,x,C+2.73,.885,.067,.231,.066);
    }
    const shopCode=`${String(idx+1).padStart(2,"0")}  布藝・CLOTH`;
    f.box(lacquer,0,C+3.17,.88,length,.28,.12);
    label(f,0,C+3.17,.947,2.19,.238,shopCode,{font:"600 50px sans-serif"});
    f.box(m.glow,0,C+2.81,.66,2.42,.056,.151);
  }
  if(!atlas)for(const s of [-1,1])for(let i=0;i<8;i++)shop(s*(8.69+(i%3)*.21),-18.89+i*4.23,s,i+(s>0?8:0));
  if(!atlas)for(const s of [-1,1])for(let i=0;i<5;i++){
    shop(s*(2.39+(i%2)*.23),-16.17+i*5.27,-s,16+i+(s>0?5:0));
  }
  for(const s of [-1,1])for(let i=0;i<9;i++){
    const z=-18.45+i*4.51,f=frame(ground,s*8.54,z,s>0?-Math.PI*.5:Math.PI*.5);
    f.box(wainscot,0,street+.43,.34,2.58,.78,1.07);f.box(m.wood,0,street+.85,.34,2.70,.10,1.16);
    f.box(m.cream,0,street+1.53,-1.85,2.78,2.86,.17);
    for(let j=0;j<6;j++){
      const x=(j-2.5)*.35,y=street+.95,z=.22+(j%2)*.38;
      f.box(j%3===0?m.red:m.fabric,x,y,z,.25,.14,.20);
      if(i%2===1){
        const a=f.at(x,y+.125,z);
        cyl(ground,m.buff,a.x,a.y,a.z,.09,.115);
      }
    }
    f.box(m.iron,0,street+3.02,.24,2.91,.146,.120);f.box(m.glow,0,street+2.81,.62,2.10,.075,.123);
  }
  const directory=frame(ground,-3.53,21.47,.08);
  directory.box(m.wood,0,street+1.25,0,.92,2.31,.10);
  for(const [i,a] of ["ART  藝","FOOD  食","CLOTH  布","SHOP  鋪"].entries()){
    label(directory,0,street+2.03-i*.47,.053,.77,.35,a,{bg:"#242521",font:"500 48px Georgia, serif"});
  }
  for(const z of [-16.6,-5.3,6.4,17.4])for(const s of [-1,1]){
    point(lighting,s*5.06,C+2.91,z,s>0?36:31,13.5);
  }
  for(const z of [-12.5,0,11.1,21.1])point(lighting,0,street+3.3,z,37,14.0);

  deck(hall,polished,H,0,-2.65,22.98,38.43);
  deck(hall,polished,H,0,22.48,21.83,1.81);
  for(const s of [-1,1])deck(hall,polished,H,s*10.52,19.04,1.88,5.01);
  deck(hall,polished,H,0,17.99,11.46,3.72);
  // Hall and gallery fittings: behind brick walls and opaque panes, so the viewer only.
  if(!atlas){
  handrail(hall,-5.74,19.76,5.74,19.76,H,true);
  for(let i=0;i<=125;i++){
    const x=(i-62.5)*.180,y=H+.009;
    box(hall,m.wood,x,y,-2.64,.012,.010,38.42);
    const dark=matVariation(i,m.wood,polished);
    if(i%3!==0)box(hall,dark,x-.059,y+.001,(i%9-4)*3.85,.046,.009,1.92+(i%6)*1.3);
  }
  function matVariation(i,dark,light){return i%4===0?light:dark;}
  for(const s of [-1,1]){
    deck(gallery,polished,G,s*9.08,0,4.70,43.74,.33);
    handrail(gallery,s*6.73,-21.85,s*6.73,21.85,G,true);
    box(gallery,wainscot,s*6.67,G-.19,0,.13,.33,43.80);
    box(gallery,m.brass,s*6.60,G-.314,0,.035,.065,43.78);
    for(let i=0;i<18;i++){
      const z=-21.10+i*2.48;castColumn(hall,s*7.74,z,H+.04,G-.28,.117);
      box(gallery,m.red,s*10.71,G+.45,z,1.83,.59,1.92);
      box(gallery,m.wood,s*11.06,G+1.10,z,.90,.91,1.92);
    }
  }
  deck(gallery,polished,G,0,20.77,13.5,2.16,.33);
  handrail(gallery,-6.73,19.72,6.73,19.72,G,true);

  const stage=frame(hall,0,-13.58,0);
  stage.box(lacquer,0,H+.335,-.55,12.1,.68,6.16);
  stage.box(runner,0,H+.691,-.54,11.89,.043,5.99);
  stage.box(runner,0,H+.017,7.26,2.17,.022,7.7);
  for(let i=0;i<4;i++)stage.box(i===0?lacquer:runner,0,H+.104+i*.15,3.67-i*.259,4.06,.208+i*.275,.32);
  const backdrop=frame(hall,0,-14.32);
  const velvet=mat("#783b38",.88,{map:m.wood.map});
  for(const s of [-1,1]){
    backdrop.box(wainscot,s*6.93,H+2.59,0,3.19,5.12,.43);
    for(let i=0;i<18;i++)backdrop.box(velvet,s*(5.51+i*.169),H+2.53,.23+.058*Math.cos(i*.78),.150,4.99,.095);
    backdrop.box(m.brass,s*6.96,H+5.21,.19,3.23,.09,.14);
  }
  for(let i=0;i<=40;i++){
    const t=Math.PI*i/40,n=Math.PI*(i+1)/40,y=H+3.14;
    const u=5.30*Math.cos(t),Y=y+3.04*Math.sin(t);
    const nu=5.30*Math.cos(Math.min(n,Math.PI)),ny=y+3.04*Math.sin(Math.min(n,Math.PI));
    if(i<40)line(backdrop,m.brass,[u,Y,.15],[nu,ny,.15],.242,.25);
    const p=backdrop.at(u,Y,.311);sphere(hall,m.glow,p.x,p.y,p.z,.065,.065);
  }
  for(const s of [-1,1]){
    backdrop.box(m.brass,s*5.28,H+1.79,.153,.25,2.74,.23);
    for(let j=0;j<17;j++){
      const p=backdrop.at(s*5.28,H+.46+j*.159,.308);sphere(hall,m.glow,p.x,p.y,p.z,.050);
    }
  }
  const tinted=["#426279","#88a4a1","#98724d","#86413a","#ad935e","#587881","#977580"].map(c=>mat(c,.4,{emissive:c,emissiveIntensity:.29}));
  for(const end of [-1,1]){
    const f=frame(hall,0,end*15.22,end<0?0:Math.PI);
    for(let i=-1;i<=1;i++){
      const x=i*2.04,bot=H+.64,rise=i===0?4.60:3.79;
      f.box(m.buff,x,bot-.062,.046,1.78,.14,.27);
      for(let t=0;t<8;t++){
        const a=t*Math.PI/8,b=(t+1)*Math.PI/8;
        line(f,m.buff,[x+.83*Math.cos(a),bot+rise-.73+.72*Math.sin(a),.080],
          [x+.83*Math.cos(b),bot+rise-.73+.72*Math.sin(b),.080],.151,.153);
      }
      for(let j=0;j<9;j++)for(let k=0;k<5;k++){
        const xk=(k-2)*.304,Y=bot+.19+j*.39;
        if(Y>bot+rise-.13-Math.abs(xk)*.64)continue;
        f.box(tinted[(j+k*3+i+10)%tinted.length],x+xk,Y,.051,.281,.364,.039);
      }
      for(const s of [-1,1])f.box(m.buff,x+s*.835,bot+(rise-.77)*.5,.077,.144,rise-.77,.166);
    }
  }

  function chairPanel(w,h,d,rounded){
    const a=w/2,b=h/2,r=rounded;
    const edge=new T.Shape();
    edge.moveTo(-a,-b);edge.lineTo(a,-b);edge.lineTo(a,b-r);
    edge.quadraticCurveTo(a,b,a-r,b);edge.lineTo(-a+r,b);
    edge.quadraticCurveTo(-a,b,-a,b-r);edge.closePath();
    const mesh=new T.ExtrudeGeometry(edge,{depth:d,bevelEnabled:true,bevelSegments:2,steps:1,curveSegments:5,bevelSize:.015,bevelThickness:.014});
    mesh.translate(0,0,-d/2);
    return mesh;
  }
  const chairBack=chairPanel(.407,.619,.077,.13),chairSeat=chairPanel(.409,.117,.409,.036);
  const skirtMat=mat("#c4b9a7",.92,{map:m.wood.map,bumpMap:m.wood.map,bumpScale:.007});
  function table(x,z,index){
    const y=H+.841;
    cyl(hall,m.wood,x,y-.22,z,.74,.44);
    cyl(hall,whiteCloth,x,y,z,.95,.103);
    const clothShade=index%3===0?m.fabric:whiteCloth;
    for(let i=0;i<32;i++){
      const a=i*tau/32,b=(i+1)*tau/32,r=.930+.027*Math.sin(i*1.83),q=.930+.027*Math.sin((i+1)*1.83);
      face(hall,i%3===0?clothShade:whiteCloth,[v(x+r*Math.cos(a),y-.40,z+r*Math.sin(a)),v(x+.948*Math.cos(a),y,z+.948*Math.sin(a)),
        v(x+.948*Math.cos(b),y,z+.948*Math.sin(b)),v(x+q*Math.cos(b),y-.40,z+q*Math.sin(b))]);
    }
    cyl(hall,m.brass,x,y+.122,z,.105,.15);
    for(let a=0;a<6;a++){
      const angle=tau*(a/6+.028),sin=Math.sin(angle),cos=Math.cos(angle);
      const f=frame(hall,x+sin*1.29,z+cos*1.29,angle);
      instance(hall,chairSeat,burgundy,f.at(0,H+.41,0),v(1,1,1),angle);
      instance(hall,chairBack,burgundy,f.at(0,H+.715,.185),v(1,1,1),angle);
      f.box(whiteCloth,0,H+.207,.018,.360,.288,.342);
      for(let k=-3;k<=3;k++){
        f.box(k%2===0?skirtMat:whiteCloth,k*.049,H+.204,.193,.039,.279,.027);
      }
      cyl(hall,m.cream,x+sin*.698,y+.075,z+cos*.698,.13,.026);
      const glassX=x+sin*.53+cos*.13,glassZ=z+cos*.53-sin*.13;
      cyl(hall,m.brass,glassX,y+.143,glassZ,.022,.14);
      sphere(hall,m.clear,glassX,y+.211,glassZ,.051,.062);
    }
  }
  for(const s of [-1,1])for(let i=0;i<6;i++)for(let j=0;j<2;j++){
    if(i===5&&j===1)continue;
    table(s*(3.74+j*3.29),-9.74+i*4.19+(j%2)*.94,i+j);
  }
  }

  const tRoof=x=>R-Math.abs(x)*(R-floor.eave)/11.43;
  for(const z of [-13.85,-9.23,-4.62,0,4.62,9.23,13.85]){
    for(const s of [-1,1]){
      const positions=[.0,2.02,4.09,6.36,8.87,11.05].map(x=>x*s);
      for(let i=1;i<positions.length;i++){
        const x=positions[i-1],X=positions[i];
        const y=13.07+2.88*Math.sin((1-Math.abs(x)/11.05)*Math.PI*.50);
        const Y=13.07+2.88*Math.sin((1-Math.abs(X)/11.05)*Math.PI*.50);
        beam(trusses,m.steel,v(x,tRoof(x)-.19,z),v(X,tRoof(X)-.19,z),.142,.157);
        beam(trusses,m.steel,v(x,y,z),v(X,Y,z),.103,.115);
        beam(trusses,m.steel,v(X,Y,z),v(x,tRoof(x)-.19,z),.060,.076);
        if(i<positions.length-1)beam(trusses,m.steel,v(X,Y,z),v(X,tRoof(X)-.19,z),.060,.061);
        box(trusses,m.zinc,x,y,z+.065,.175,.12,.041);
      }
    }
    beam(trusses,m.steel,v(-10.97,13.01,z),v(10.97,13.01,z),.042,.048,cylinder);
  }
  for(let i=-24;i<=24;i++){
    const x=i*.448;
    if(Math.abs(x)>2.11)beam(trusses,m.oak,v(x,tRoof(x)-.244,-15.57),v(x,tRoof(x)-.244,15.57),.077,.058);
  }

  if(!atlas)for(const [index,z] of [-10.5,0,10.5].entries()){
    const y=15.55,scale=index===1?1.2:.88;
    beam(trusses,m.brass,v(0,y,z),v(0,17.76,z),.034,.034,cylinder);
    for(let level=0;level<4;level++){
      const cy=y-level*.331*scale,a=(.37+level*.205)*scale;
      for(let i=0;i<16;i++){
        const angle=i*tau/16,theta=(i+1)*tau/16;
        const x=a*Math.cos(angle),Z=z+a*Math.sin(angle);
        beam(trusses,m.brass,v(x,cy,Z),v(a*Math.cos(theta),cy,z+a*Math.sin(theta)),.025,.025,cylinder);
        beam(trusses,m.brass,v(0,cy+.35*scale,z),v(x,cy,Z),.012,.014,cylinder);
        if(i%2===0)sphere(trusses,m.glow,x,cy+.142,Z,.038,.080);
        const crystals=i%2===0?4:3;
        for(let k=0;k<crystals;k++)sphere(trusses,k%2===0?m.glow:m.clear,x,cy-.085-k*.082,Z,.030,.051);
      }
    }
    point(lighting,0,14.25,z,101,17.0,"#ffcb8b");
  }
  point(lighting,0,H+4.3,-12.50,88,16.3,"#ffd594");
  if(!atlas)for(const s of [-1,1])for(const z of [-15.6,-7.7,0,7.7,15.5]){
    sphere(gallery,m.glow,s*8.66,G-.56,z,.103,.084);
    point(lighting,s*8.66,G-.70,z,22,9.5);
  }
};
