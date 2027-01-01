// The roof, the court in the middle and the terrace behind Mirador Mansion. Patches, pipes, wells and sheds are read off the Lands
// Department's 3D model from above (undated; the present orthophoto agrees with it): grey-beige tiles, where a photograph of
// August 2013 still showed red-brown ones. The court is drawn after two photographs taken inside it in 1999.
window.miradorRoof=({T,F,far,base,top,rise,storeys,court,roof,terrace,box,white,old,COURT,LEAN,WELLS})=>{
  const {dice,pick,std}=F,tint=std("#ffffff",.92),pipe=std("#c4c5c0",.6),rust=std("#7b5547",.8),dark=std("#26292a",.8);
  const bit=(parent,c,x0,x1,y0,y1,z0,z1)=>box(parent,tint,x0,x1,y0,y1,z0,z1,c);

  // ---- court: galleries 1.3 m deep round four sides, five and four bays, white parapets and piers
  const [x0,x1,z0,z1]=COURT,D=1.3,inside=std("#a79f8d",.95,0,{vertexColors:true}),front=std("#c2c1bb",.92,0,{vertexColors:true}),under=std("#8d897e",.95,0,{vertexColors:true}),hole=std("#1d2021",.6,0,{vertexColors:true});
  const doors=[std("#6b4a38",.7),std("#8b8577",.7),std("#4a5a56",.7),std("#a59c86",.7)],lamp=std("#ffffff",.5,0,{emissive:"#fff0d2",emissiveIntensity:.5});lamp.userData.dusk=[.5,1.6];
  for(const [p,q,n,k] of [[[x0,z0],[x1,z0],5,"a"],[[x1,z1],[x0,z1],5,"b"],[[x0,z1],[x0,z0],6,"c"],[[x1,z0],[x1,z1],6,"d"]]){
    const w=F.wall(p,q),L=w.len,step=L/n;
    for(let s=0;s<storeys;s++){
      const y=base+s*rise,shade=.55+.45*s/storeys,low=k==="c"&&s===storeys-1?.5:0;
      w.pane(inside,-D,L+D,y,y+rise,-D+.005,shade*.75);
      w.flat(under,-D,L+D,y+rise-.12-low,-D,0,false,shade*.7);w.flat(under,-D,L+D,y+.02,-D,0,true,shade);
      w.pane(front,0,L,y+rise-.42-low,y+rise-low,0,shade);w.pane(front,0,L,y,y+1.05,0,shade);w.pane(front,-D,L+D,y,y+1.05,-.12,shade*.6);w.flat(front,0,L,y+1.05,-.12,0,true,shade);
      for(let i=0;i<n;i++){
        const a=i*step,key=k+s+"-"+i,r=dice(key);
        w.bar(front,a-.18,a+.18,y,y+rise-low,-.2,.1);
        // flats behind: a door, and a dark opening with bars or a window
        w.pane(doors[Math.floor(dice(key,"d")*4)],a+.5+r*.6,a+1.35+r*.6,y,y+2.1,-D+.05);if(r<.75)w.pane(hole,a+2+r*.4,a+3+r*.4,y+1,y+2.2,-D+.05);
        if(r>.8)w.bar(lamp,a+step/2-.5,a+step/2+.5,y+rise-.2,y+rise-.16,-D+.05,-D+.09);
        const c=dice(key,"c"),m=c<.3?0:c<.55?1:c<.75?2:3;
        for(let j=0;j<m;j++){const t=a+.65+j*.95;if(t<a+step-.5){w.put(s<storeys-4?"plainsplit":"split",t,y+.55,.02,pick(["#cdccc4","#bdb8aa","#d8d7d1"],key,j),1);w.put("run",t,y+.24,.014,"#6d4f3a",[.8,.9,1]);}}
        if(dice(key,"w")<.34){w.put("pole",a+step/2,y+1.35,.62,"#9a9a94",[step*.75,.025,.025]);for(const e of [-1,1])w.put("pole",a+step/2+e*step*.37,y+1.18,.25,"#9a9a94",[.025,.025,.84],-.42);for(let j=0;j<4+dice(key,"q")*4;j++){const v=dice(key,"l",j);w.put("wear",a+.6+j*.38,y+1.34,.62,pick(["#dcdad2","#7f93b5","#b5605a","#4c5566","#d7c08a","#8fb0a6","#e3e2dc"],key,j,"k"),[.3+.12*v,.5+.5*v,1],0,(v-.5)*.5);}}
      }
      w.bar(front,L-.18,L+.18,y,y+rise-low,-.2,.1);
    }
    for(const t of [step*1.1,step*3.12]){w.put("pipe",t,(base+top)/2,.1,"#9b7b70",[.05,top-base,.05]);w.put("pipe",t+.22,(base+top)/2,.08,"#8a8a84",[.035,top-base,.035]);}
  }
  // the low tiled roof at the foot of the west side, and plants on it
  bit(court,"#a8604f",-7.5,-3.4,base+.02,base+.12,4,10);bit(court,"#b98f7e",-12.4,-7.5,base+.02,base+.12,4,16.2);for(let i=0;i<7;i++)bit(court,pick(["#46603a","#5b7040"],i),-12+i*.7,-11.6+i*.7,base+.1,base+.6,15.3,15.8);

  // the lean-to of pale sheets that covers the west gallery, from the parapet down to the edge of the court; the tower stands in it
  {const g=new T.BufferGeometry(),p=[],hi=top+.03,lo=top-.47;for(const [c,d] of [[z0-.1,-3.5],[3.9,z1+.1]])for(let z=c;z<d-.01;z+=(d-c)/Math.max(1,Math.round((d-c)/(far?6:.9)))){const e=z+(d-c)/Math.max(1,Math.round((d-c)/(far?6:.9)))-.02;p.push(LEAN,hi,z,LEAN,hi,e,x0+.12,lo,e,LEAN,hi,z,x0+.12,lo,e,x0+.12,lo,z);}
    g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.computeVertexNormals();const m=new T.Mesh(g,std("#a9b3b7",.7,.1,{side:T.DoubleSide}));m.castShadow=m.receiveShadow=true;m.name="mirador_leanto";roof.add(m);for(const [c,d] of [[z0,-3.5],[3.9,z1]])bit(roof,"#5b5a55",-14.95,LEAN+.02,top+.02,top+.05,c,d);}
  // wide pale coping round the northern wing
  bit(roof,"#c9c6ba",-28,-26,top,top+.5,-28.3,-19);bit(roof,"#c9c6ba",-26,-14.9,top,top+.5,-28.1,-27.2);bit(roof,"#c9cac6",-27.9,-26.2,top,top+.35,-19,12);bit(roof,"#cfcfca",-26,-24.2,top,top+.8,-14.8,-12.4);bit(roof,"#a4aaa8",-19.9,-15.9,top,top+.7,-26.4,-25.6);
  // pipes laid across the roof on small blocks: [from x, z, to x, z, radius, red]
  for(const [a,c,b,d,r,red] of [[-10,-19,-10,-6.8,.06,1],[-16.7,3.2,-16.7,17.6,.06,1],[-3.5,-19.4,-3.5,-10.8,.05],[-3.7,-19.4,-3.7,-10.8,.04],[6,3.05,28.1,3.05,.05],[6,3.3,28.1,3.3,.05],[8.3,-8.3,8.3,18.1,.06],[8.5,-8.3,8.5,18.1,.04],[18.6,-2.9,18.6,16,.05],[4,-8.4,8.3,-8.4,.05],[4,-11.4,4,-8.4,.05],[-6.7,-11.4,4,-11.4,.05],[-25.9,-4,-16,-4,.04],[-22,3.2,-22,21.2,.04],[-29.9,21.9,-14,21.9,.045],[-3.2,18.1,8.3,18.1,.05],[-3.2,18.1,-3.2,29.4,.05],[4.4,25.5,21.9,25.5,.05],[21.9,16,21.9,25.5,.04],[12,-4.2,23.4,-4.2,.04],[12,-4.2,12,-5.1,.04],[-3.3,30,-3.3,32.6,.12],[-15.8,-7,-10,-7,.05]]){
    const R=[Math.min(a,b)-r,Math.max(a,b)+r,Math.min(c,d)-r,Math.max(c,d)+r];box(roof,red?rust:pipe,R[0],R[1],top+.12,top+.12+2*r,R[2],R[3]);
    if(!far){const n=Math.max(1,Math.round(Math.hypot(b-a,d-c)/2.2));for(let i=0;i<=n;i++){const x=a+(b-a)*i/n,z=c+(d-c)*i/n;bit(roof,"#8f8c84",x-.12,x+.12,top,top+.12,z-.12,z+.12);}}
  }
  // white tubes along the parapets on the street side and on the south
  for(const z of [29.25,29.75])box(roof,pipe,-30.2,28,top+1.1,top+1.18,z-.04,z+.04);for(const x of [27.15,28.1])box(roof,pipe,x-.04,x+.04,top+1.1,top+1.18,-19.4,29.4);
  for(let x=-29.5;x<28;x+=far?6:2)for(const z of [29.25,29.75])box(roof,pipe,x-.025,x+.025,top,top+1.1,z-.025,z+.025);for(let z=-19;z<29;z+=far?6:2)for(const x of [27.15,28.1])box(roof,pipe,x-.025,x+.025,top,top+1.1,z-.025,z+.025);
  // hatches on the huts, a drum, plants with a cold frame, a rusty shed
  for(const [x,z,y] of [[-5,-8.1,54.7],[-2.2,-8.1,54.7],[-1.1,-8.1,54.7],[-20.4,.1,55.9],[-18.3,.1,55.9],[11,.8,54.6],[13.4,.8,54.6],[-6.6,18.9,54.6],[-4.3,18.9,54.6]])bit(roof,"#cfc9b6",x-.35,x+.35,y,y+.1,z-.35,z+.35);
  const drum=new T.Mesh(new T.CylinderGeometry(.55,.55,.9,far?10:20),white);drum.position.set(-2.55,55.15,-9.1);drum.castShadow=true;roof.add(drum);
  {const n=far?12:27,pots=new T.InstancedMesh(new T.CylinderGeometry(.17,.12,.26,far?6:12),std("#ffffff",.9),n),green=new T.InstancedMesh(new T.IcosahedronGeometry(.27,far?0:1),std("#ffffff",.95),n),m=new T.Matrix4(),c=new T.Color();
    for(let i=0;i<n;i++){const x=-20.7+(i%5)*.54+.16*(dice("px",i)-.5),z=-10.6+Math.floor(i/5)*.56+.16*(dice("pz",i)-.5),k=.75+.6*dice("pl",i);pots.setMatrixAt(i,m.makeTranslation(x,top+.15,z));pots.setColorAt(i,c.set(pick(["#8a5a44","#6f6a62","#a0705a"],"pt",i)));green.setMatrixAt(i,m.makeScale(k,k*(.8+.7*dice("ph",i)),k).setPosition(x,top+.3+.2*k,z));green.setColorAt(i,c.set(pick(["#4f6a3e","#5f7a48","#3f5734","#6f7f4a"],"pl",i)));}
    for(const v of [pots,green]){v.castShadow=v.receiveShadow=true;v.name="mirador_pots";roof.add(v);}}
  // brown-grey dust and lichen on the lids of the huts
  for(const [a,b,d,e,y] of [[-8,1.2,-10.4,-5.8,54.7],[-21.6,-17,-1.4,1.85,55.9],[10,14.7,-1.4,3.2,54.6],[-8,-3.3,16.7,21.4,54.6]]){bit(roof,"#756b5a",a+.35,b-.35,y,y+.03,d+.35,e-.35);for(let i=0;i<(far?0:22);i++){const u=dice("hu",a,i),v=dice("hv",a,i),w=.2+.9*dice("hw",a,i);bit(roof,pick(["#655c4c","#837966","#8d8676","#5b5347"],"hc",a,i),a+.35+(b-a-1.7)*u,a+.35+(b-a-1.7)*u+w,y,y+.034+.0004*i,d+.35+(e-d-1.5)*v,d+.35+(e-d-1.5)*v+w*.7);}}
  bit(roof,"#6f6352",-22.6,-20.9,top,top+.9,-10.4,-8.1);bit(roof,"#93805f",-22.5,-21,top+.9,top+.95,-10.3,-8.2);
  // television aerials: a mast and a few cross bars. That there are some is seen in 2013; where they stand is a guess.
  for(const [x,z,y0,hh] of [[-3,-7,54.7,3.4],[12.4,1,54.6,3],[-19.2,1,55.9,2.8],[-5.6,17.4,54.6,3.2],[17.4,-6.2,55.8,3],[12,23,55.8,2.6],[-13.8,3.2,55.7,2.4]]){bit(roof,"#8c8e8c",x-.025,x+.025,y0,y0+hh,z-.025,z+.025);if(far)continue;const turn=dice("tv",x)>.5;bit(roof,"#9a9c9a",turn?x-.7:x-.012,turn?x+.7:x+.012,y0+hh-.2,y0+hh-.175,turn?z-.012:z-.7,turn?z+.012:z+.7);for(let i=0;i<8;i++){const t=-.65+i*.18,l=.42-.03*i;bit(roof,"#9a9c9a",turn?x+t-.008:x-l,turn?x+t+.008:x+l,y0+hh-.2,y0+hh-.185,turn?z-l:z+t-.008,turn?z+l:z+t+.008);}}

  // ---- terrace over the podium behind: eight plots with their tenants' sheds and umbrellas
  const Y=base+.04,plots=["#5c5a55","#a08a6c","#a59b88","#a59b88","#a89b92","#b0a296","#7e7c5b","#7e7c5b"],E=[-12.3,-6.8,-1.2,4.5,10.2,15.8,21.8,27.6];
  plots.forEach((c,i)=>{if(E[i+1])bit(terrace,c,E[i]+.08,E[i+1]-.08,Y,Y+.03,-29.6,-21.8);});
  const roofed=(c,a,b,d,e,y,post=1)=>{bit(terrace,c,a,b,y,y+.06,d,e);if(post)for(const x of [a+.1,b-.1])for(const z of [d+.1,e-.1])box(terrace,pipe,x-.025,x+.025,Y,y,z-.025,z+.025);if(!far)for(let x=a+.2;x<b;x+=.42)bit(terrace,c,x-.05,x+.05,y+.06,y+.09,d,e);};
  for(const [c,a,b,d,e,y] of [["#57685c",-6.7,-3.1,-23.9,-21.9,12.9],["#4f6a62",4.7,10,-23.9,-21.9,12.9],["#7f7fa3",8.3,9.8,-28.8,-25.6,12.4],["#4f8569",12.4,14.2,-28.9,-26.1,12.5],["#c9cac6",18.8,23,-29.4,-26.9,12.6],["#d3d2cc",17,23.8,-26.6,-23.9,12.8],["#cfcabf",24,27.4,-25.6,-22.6,12.9],["#c8bfae",16.5,24.4,-23.9,-21.9,13.1],["#b9c6cc",15.2,16.8,-26.9,-24.2,12.3]])roofed(c,a,b,d,e,y);
  for(const [x,z,cs] of [[-4.6,-27.7,["#c9b23a","#b04a43"]],[-4.7,-25.3,["#c9b23a","#4f8a55"]]]){
    const g=new T.ConeGeometry(1.25,.5,8,1,true).toNonIndexed(),col=[];for(let i=0;i<g.attributes.position.count;i++){const k=new T.Color(cs[Math.floor(i/6)%2]);col.push(k.r,k.g,k.b);}g.setAttribute("color",new T.Float32BufferAttribute(col,3));g.computeVertexNormals();
    const m=new T.Mesh(g,F.umbrella??=std("#ffffff",.8,0,{vertexColors:true,side:T.DoubleSide}));m.position.set(x,Y+2.2,z);m.castShadow=true;terrace.add(m);box(terrace,pipe,x-.025,x+.025,Y,Y+2.4,z-.025,z+.025);
  }
  // sheds and stores on the ledge over Mody Road, and air plant on the one over Carnarvon Road
  let z=-19;for(let i=0;i<13;i++){const d=1.6+2*dice("sh",i),e=Math.min(z+d,29);if(z>28)break;const x=28.75,w=.85+.7*dice("sw",i)*(z>-6&&z<17?0:1),hh=.6+.9*dice("shh",i);if(z<-6.2||z>17.3)bit(terrace,pick(["#8f7f69","#b0aca0","#7a6a58","#c3c0b6","#4e7263","#8d8a84"],"sc",i),x,Math.min(x+w,30),Y,Y+hh,z,e);z=e+.5;}
  for(const [a,b,d,e,c] of [[-30.1,-29,-17,-13,"#8a8f92"],[-30,-29,-8,-6,"#5b6f8c"],[-30,-28.9,2,6,"#8f8d86"],[-30,-29.1,9,12.6,"#6d7c93"]])bit(terrace,c,a,b,Y,Y+.9,d,e);
};
