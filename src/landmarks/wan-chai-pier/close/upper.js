// The upper storey near to: joints of the cladding, what hangs under the eaves, the walls behind the columns and the sea-end room.
// Places were cut from the west photographs of July 2021 and October 2022 and the east one of 2 January 2023.
window.WAN_CHAI_PIER_UPPER=(K,detail)=>{
  const {T,hk,S,m,mat,X,both,B,band,line,beam,box,tube,face,slab,emit,body,base,lamps,I}=K,pi=Math.PI;
  const noise=`float wpHash(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}float wpNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(wpHash(i),wpHash(i+vec2(1.,0.)),f.x),mix(wpHash(i+vec2(0.,1.)),wpHash(i+1.),f.x),f.y);}`;
  K.noise=noise;
  // What a surface mirrors: K.seen gives the normal `sn` and the mirrored ray `mr`. K.sheen is brushed or polished metal indoors, which
  // gives back the warm lamps above and the dark floor below; `line` draws the joints of its sheets, `fold` its upright brushing.
  const eye={hkEye:{value:hk.view.eye},hkAtlas:{value:hk.atlas}},eyeDecl="uniform vec3 hkEye;uniform bool hkAtlas;",seen=`vec3 sn=inverseTransformDirection(normal,viewMatrix),mv=isOrthographic?-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):normalize(hkWorld-(hkAtlas?hkEye:cameraPosition)),mr=reflect(mv,sn);`;
  K.sheen=(k,key,{amount=.6,line="",low="vec3(.045,.043,.04)",high="vec3(.21,.205,.19)"}={})=>hk.shader(k,"wan-chai-metal-"+key,seen+`float mu=hkPos.x+hkPos.z;mr.y+=.10*(wpNoise(vec2(mu*3.,hkPos.y*1.3))-.5);float mbar=pow(.5+.5*cos(mr.x*7.+mr.z*5.+hkPos.y*.5),4.);
    vec3 mroom=mix(${low},${high},smoothstep(-.25,.45,mr.y))+vec3(.26,.225,.17)*mbar*(.35+.65*smoothstep(-.3,.2,mr.y));float mst=1.-smoothstep(.2,.7,fwidth(mu*90.));mroom*=.55+.9*smoothstep(.15,.85,.5+.5*sin(mu*9.+2.2*wpNoise(vec2(mu*1.7,hkPos.y*.35))));mroom*=.8+.4*mix(.5,wpHash(vec2(floor(mu*90.),3.)),mst);outgoingLight=mix(outgoingLight,mroom*(.55+1.1*diffuseColor.rgb),${amount.toFixed(2)});${line}`,eye,noise+eyeDecl);
  // Piles: even dark slate grey, straight into the water; only the last hand's breadth is wet and dark.
  if(detail===undefined)hk.shader(m.pile,"wan-chai-piles",`float one=wpHash(floor(vec2(hkPos.x*.9,hkPos.z*1.18))+4.),pn=wpNoise(vec2((hkPos.x+hkPos.z)*7.,hkPos.y*3.));outgoingLight*=.9+.16*one+.10*(wpNoise(vec2((hkPos.x+hkPos.z)*5.,hkPos.y*.6))-.5);
    outgoingLight*=1.-.45*smoothstep(-2.55,-2.85,hkPos.y+.22*(pn-.5));outgoingLight*=.72+.28*smoothstep(-1.9,-.4,hkPos.y);`,{},noise);
  const joint=mat("#8e9193",.9,0),duct=mat("#77736b",.7,.03),louvre=mat("#9fa3a5",.55,.05),slat=mat("#dcdcd8",.6,.1),pipe=mat("#dedcd4",.5,.05),brown=mat("#675c55",.7,.15),frame=mat("#6c746f",.55,.25),void1=mat("#1d2021",1,0),unit=mat("#e3e2dc",.6,.05),grille=mat("#4b4d4e",.7,.05,{polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-4});

  // Behind the piles: dark under the deck, a waling beam, pairs of bright bolts (13 October 2022).
  if(detail===undefined){const under=new T.MeshBasicMaterial({color:"#0d1012"});both(s=>{beam(base,under,[X(s,12.9),-1.93,37.6],[X(s,17.9),-1.93,42.2],.06,2.74);for(const [a,b] of [[-35.6,-2.9],[2.9,36.6]]){B(base,under,X(s,12.9),X(s,13),-3.3,-.56,a,b);B(base,m.slateDark??=mat("#23282d",.85,.05),X(s,14.12),X(s,14.3),-1.28,-.92,a,b);for(let z=a+.42;z<b;z+=.85)for(const y of [-.98,-1.22])B(base,pipe,X(s,14.3),X(s,14.36),y-.03,y+.03,z-.03,z+.03);}});B(base,under,X(-1,10.6),X(1,10.6),-3.3,-.56,-35.7,-35.6);}

  // Cladding of the columns: two grooves on the outer face, one on each side, a joint all round at 3.6 and 6.8 m.
  S.columns.forEach((z,i)=>both(s=>{const wide=i===0||i===5||i===6,out=wide?13.15:12.9,w=wide?.38:.33;
    for(const e of [-.34,.34])B(body,joint,X(s,out-.01),X(s,out+.006),.02,S.soffit,z+e*w-.009,z+e*w+.009);
    for(const e of [-1,1])B(body,joint,X(s,out-.37),X(s,out-.35),.02,S.soffit,z+e*(w+.005)-.006,z+e*(w+.005)+.006);
    B(body,joint,X(s,out-.706),X(s,out+.006),6.79,6.81,z-w-.006,z+w+.006);}));
  for(const x of S.north.columns){for(const e of [-.14,.14])B(body,joint,x+e-.009,x+e+.009,.02,S.soffit,-34.71,-34.69);B(body,joint,x-.416,x+.416,6.79,6.81,-34.706,-34.04);}
  // The struts were made in lengths: a dark joint where they meet.
  const ring=(a,b,w,d)=>{const l=Math.hypot(...a.map((v,i)=>b[i]-v));if(l<.5)return;const t=.012/l,q=a.map((v,i)=>v+(b[i]-v)*t);beam(body,joint,a,q,w,d);};
  both(s=>S.struts.forEach((bay,i)=>{const d=i===5?12.94:12.69;for(const q of bay)for(let k=0;k+3<q.length;k+=2){const a=[X(s,d),q[k+1],q[k]],b=[X(s,d),q[k+3],q[k+2]];if(k)ring(a,b,.432,.612);
    // one more joint a third of the way up the longer pieces
    if(Math.hypot(b[1]-a[1],b[2]-a[2])>2.4)ring(a.map((v,j)=>v+(b[j]-v)*.36),b,.432,.612);}}));
  for(const q of S.north.struts)for(let k=0;k+3<q.length;k+=2)if(k)ring([q[k],q[k+1],-34.47],[q[k+2],q[k+3],-34.47],.612,.432);

  // Inside the columns a deep white beam runs from z 12 to the shore end; steel louvred boxes end the ducts that cross to the wall.
  both(s=>{
    B(body,m.white,X(s,11.55),X(s,11.85),9.1,S.soffit,12.2,37);
    const wall=s<0?I.west:I.east,into=s;
    for(const z of s<0?[20.3,26.3,31.6]:[21,14.6,27.2,31.6]){
      B(body,duct,wall+into*.02,wall+into*.45,5.95,9,z-.4,z+.4);B(body,duct,wall+into*.5,X(s,11.9),8.55,9.25,z-.35,z+.35);B(body,louvre,X(s,11.85),X(s,12.35),8.45,9.35,z+1.2,z+2.3);B(body,duct,X(s,11.2),X(s,11.9),8.55,9.25,z-.35,z+2.2);
      for(let k=0;k<5;k++)B(body,slat,X(s,12.33),X(s,12.39),8.62+k*.13,8.68+k*.13,z+1.35,z+2.15);
      B(body,grille,wall+into*.0,wall+into*.06,7.25,7.65,z-1.4,z-1);
    }
    for(const z of [7.1,-1.7])for(let k=0;k<5;k++)B(body,k?slat:louvre,X(s,12.33),X(s,12.39),9.2+k*.12,9.26+k*.12,z-.4,z+.4);
    // Rainwater pipes from the trough, down beside two of the columns.
    for(const z of [-22.9,3.9,27]){tube(body,pipe,X(s,12.45),5.05,z,.06,9.7,.06,8);beam(body,pipe,[X(s,12.45),9.9,z],[X(s,13.2),10.05,z],.11);}
    // Strip lamps under the slab edges.
    for(const z of [-25,-12.8,6,12.3,18.6,24.8,30.8]){B(body,lamps,X(s,11.2),X(s,11.28),3.06,3.11,z-.6,z+.6);B(body,lamps,X(s,9.2),X(s,9.3),9.86,9.92,z-.6,z+.6);}
  });

  // Dado: sheets 1.5 m wide. The render above it has flaked here and there.
  hk.shader(m.dado,"wan-chai-dado",`float du=hkPos.z/1.52,dw=fwidth(du);float dj=1.-smoothstep(.006,.006+dw*1.2,abs(fract(du)-.5)*-1.+.5);outgoingLight*=.9+.16*wpNoise(vec2(floor(du)*7.,2.));outgoingLight*=1.-.4*dj*(1.-smoothstep(.2,.6,dw));`,{},noise);
  hk.shader(m.cream,"wan-chai-render",`vec2 cu=vec2(hkPos.z+hkPos.x,hkPos.y);float flake=smoothstep(.70,.73,wpNoise(cu*vec2(1.7,1.1))*.62+wpNoise(cu*7.)*.38-.06*abs(hkPos.y-7.));outgoingLight=mix(outgoingLight*(.92+.12*wpNoise(cu*.6)),outgoingLight*1.32+vec3(.02),flake*.45);`,{},noise);
  // Crimson sheets printed with a net of leaf shapes, in frames: three panes to a bay, a transom at 5.9 m.
  hk.shader(m.pink,"wan-chai-crimson",`vec2 pu=vec2(hkPos.z/.34,hkPos.y/.42);pu.x+=.5*mod(floor(pu.y),2.);vec2 pf=fract(pu)-.5;float pr=abs(length(pf*vec2(1.25,.9))-.42),pw=max(fwidth(pu.x),fwidth(pu.y));outgoingLight*=mix(1.,1.-.24*(1.-smoothstep(.03,.03+pw,pr)),1.-smoothstep(.3,.8,pw));`);
  {const x=I.west-.03;for(let z=3;z<=13.3;z+=1.7)B(body,frame,x-.03,x+.03,S.floor,6.4,z-.04,z+.04);for(const y of [3.64,5.9,6.37])B(body,frame,x-.03,x+.03,y-.035,y+.035,3,13.2);}
  // Office windows beside the lift bay, both sides: grey aluminium, a sill at 4.5 m.
  both(s=>{const x=s<0?I.west-.02:I.east+.02;for(const [a,b] of [[-15.6,-10],[-9.1,-3.7]]){const n=6;for(let k=0;k<=n;k++)B(body,frame,x-.04,x+.04,4.5,6.35,a+(b-a)*k/n-.03,a+(b-a)*k/n+.03);for(const y of [4.5,5.75,6.35])B(body,frame,x-.04,x+.04,y-.035,y+.035,a,b);}
    B(body,m.cream,x-.05,x+.05,4.4,6.35,-10,-9.1);B(body,m.cream,x-.05,x+.05,4.4,6.35,-3.7,-3.2);});
  // East: a glazed front with two rows of square fixings above the dado, a dark room with air handlers behind it.
  {const x=I.east+.1;B(body,void1,x-.06,x-.02,6.35,8.95,-3,7.1);for(let z=-3;z<=7.2;z+=1.68)B(body,frame,x-.02,x+.03,6.35,8.95,z-.02,z+.02);
    band(body,m.rail,[[x+.1,-3],[x+.1,7.1]],6.35,8.05);for(let z=-2.7;z<7;z+=.42)for(const y of [6.62,7.15])B(body,slat,x+.1,x+.13,y-.05,y+.05,z-.05,z+.05);for(const z of [0,3.4,6])B(body,unit,x-.02,x+.02,8.1,8.7,z-.5,z+.5);}
  // Lift bay: winding gear seen in the opening, and the ribbed sheet behind the struts.
  both(s=>{for(const z of [-1.9,-.6,.8,1.9]){beam(body,grille,[X(s,11.9),5,z],[X(s,11.9),9.8,z],.03);}for(const z of [-1.3,1.2]){const g=new T.Object3D();tube(body,m.lift,X(s,11.6),7.35,z,.34,.08,.34,14);}B(body,m.lift,X(s,11.3),X(s,11.9),6.9,7.15,-2.3,2.1);
    for(let z=-2.7;z<2.6;z+=.3)B(body,joint,X(s,12.66),X(s,12.67),7.8,S.soffit,z-.01,z+.01);});

  // The room at the sea end: held by point fixings, empty, its ceiling services showing (2 January 2023).
  {
    B(body,mat("#45443f",.9,0),X(-1,10.1),X(1,10.1),S.floor,S.floor+.03,-33.2,-16);for(const [a,b] of [[-9.6,-4.6],[-3.2,2.9],[4.4,9.3]])B(body,m.shade,a,b,S.floor,9.1,-20.3,-20.2);
    // Deep blue-green glass that mirrors the sky where it is seen aslant, the dark room showing behind it.
    hk.shader(m.pane,"wan-chai-hall-glass",seen+`vec2 pc=floor(vec2((hkPos.x+hkPos.z)/2.06,hkPos.y/2.9));mr.y+=.05*(wpHash(pc)-.5)+.03*(wpNoise(vec2(hkPos.x+hkPos.z,hkPos.y)*.9)-.5);float pg=pow(1.-abs(dot(sn,mv)),2.5);vec3 ps=mix(vec3(.045,.075,.075),vec3(.36,.46,.49),smoothstep(-.06,.32,mr.y));outgoingLight=mix(outgoingLight,ps,.45+.45*pg);diffuseColor.a=mix(diffuseColor.a,1.,.12+.75*pg);`,eye,noise+eyeDecl);B(body,m.shade,X(-1,10.1),X(1,10.1),9.7,9.76,-33.2,-16.2);
    for(const x of [-7.35,-.25,6.85])for(const z of [-28.15,-22.06])B(body,m.white,x-.35,x+.35,S.floor,9.7,z-.35,z+.35);
    for(const x of [-5,0,5]){B(body,duct,x-.35,x+.35,9.1,9.5,-33,-16.3);for(let z=-31;z<-17;z+=3)B(body,lamps,x+1.2,x+1.3,9.3,9.36,z-.6,z+.6);}
    const spider=(x,z,ax)=>{for(const y of [4.4,5.9,7.5,9])for(const [u,v] of [[-1,-1],[1,1],[-1,1],[1,-1]])beam(body,slat,[x,y,z],[x+(ax?0:u*.13),y+v*.13,z+(ax?u*.13:0)],.025);};
    both(s=>{for(let z=-31.9;z<-16.5;z+=2.9){spider(X(s,10.33),z,true);beam(body,joint,[X(s,10.31),S.floor,z],[X(s,10.31),S.soffit,z],.015);}});for(let x=-9.27;x<10;x+=2.06){spider(S.axis+x,-33.43,false);beam(body,joint,[S.axis+x,S.floor,-33.41],[S.axis+x,S.soffit,-33.41],.015);}
  }

  // The printed wall at the shore end. Two crimson panels of small gilt patterns, a white fan medallion on the west one, and between
  // them a dark picture of pines. Redrawn from the photographs of 13 October 2022, not copied.
  {
    const r=hk.rng(79),print=hk.canvas(1024,1536,(c,w,h)=>{
      c.fillStyle="#5a1a26";c.fillRect(0,0,w,h);const inks=["#c98d5e","#b9775a","#cf9c6e","#a8604f"];
      for(let y=0;y<h;){const H=130+Math.floor(r()*130);for(let x=0;x<w;){const W=130+Math.floor(r()*210),k=Math.floor(r()*6);c.save();c.beginPath();c.rect(x,y,W-4,H-4);c.clip();c.fillStyle=["#65202c","#581722","#70262f","#4b131e"][Math.floor(r()*4)];c.fillRect(x,y,W,H);c.strokeStyle=c.fillStyle=inks[Math.floor(r()*4)];c.lineWidth=5;
          const step=34+r()*24;
          if(k===0)for(let j=y+step/2;j<y+H+step;j+=step)for(let i=x+step/2;i<x+W+step;i+=step){for(const q of [.42,.24]){c.beginPath();c.arc(i,j,step*q,0,7);c.stroke();}}
          if(k===1)for(let j=y;j<y+H;j+=step*.7){c.beginPath();for(let i=x;i<=x+W;i+=4)c.lineTo(i,j+Math.sin((i-x)/step*3)*step*.22);c.stroke();}
          if(k===2)for(let j=y;j<y+H;j+=step)for(let i=x;i<x+W;i+=step){c.beginPath();c.moveTo(i+step/2,j+2);c.lineTo(i+step-2,j+step/2);c.lineTo(i+step/2,j+step-2);c.lineTo(i+2,j+step/2);c.closePath();(Math.round((i-x)/step)%2)?c.fill():c.stroke();}
          if(k===3)for(let j=y;j<y+H;j+=step){c.beginPath();for(let i=x,n=0;i<=x+W+step;i+=step/2,n++)c.lineTo(i,j+(n%2?step*.55:4));c.stroke();}
          if(k===4)for(let j=y+step/2;j<y+H;j+=step*.6)for(let i=x+6;i<x+W;i+=step*.6){c.beginPath();c.arc(i,j,step*.13,0,7);c.fill();}
          if(k===5)for(let j=y+H+step;j>y;j-=step*.55)for(let i=x-(Math.round(j)%2?0:step/2);i<x+W+step;i+=step){c.beginPath();c.arc(i,j,step*.5,Math.PI,0);c.stroke();}
          c.restore();x+=W;}y+=H;}
    }),fan=hk.canvas(512,512,c=>{c.clearRect(0,0,512,512);c.fillStyle="#d9d4cf";c.beginPath();c.arc(256,256,250,0,7);c.fill();c.strokeStyle="#6a2733";c.lineWidth=7;
      for(let i=0;i<15;i++){const a=Math.PI*(1.08+i*.06);c.beginPath();c.moveTo(256,420);c.lineTo(256+Math.cos(a)*330,420+Math.sin(a)*330);c.stroke();}
      for(let j=0;j<4;j++)for(let i=-3;i<4;i++){c.beginPath();c.arc(256+i*70+(j%2)*35,330+j*48,34,Math.PI,0);c.stroke();}}),
    pines=hk.canvas(1024,740,(c,w,h)=>{c.fillStyle="#131316";c.fillRect(0,0,w,h);for(let i=0;i<46;i++){const x=r()*w,top=h*(.18+r()*.5),wide=50+r()*90;for(let k=0;k<420;k++){const q=r(),a=(r()+r()-1)*wide*(.35+q);c.fillStyle=["#4f4636","#3a392d","#665741","#2b2d27","#7a684c"][Math.floor(r()*5)]+"90";c.beginPath();c.ellipse(x+a,top+q*(h-top)*.55+Math.abs(a)*.5,1.5+r()*3,5+r()*13,(r()-.5)*.7,0,7);c.fill();}}});
    const sheet=new T.PlaneGeometry(1,1),paper=map=>mat("#ffffff",.8,0,{map,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-4}),red=paper(print);
    B(body,m.black,-7.34,-4.28,S.floor,9.52,37.2,37.4);B(body,m.black,3.58,7.64,S.floor,9.52,37.2,37.4);B(body,m.black,-4.3,3.6,S.floor,9.4,37.1,37.29);
    emit(body,red,sheet,-5.8,6.55,37.45,3,5.9,1);emit(body,red,sheet,5.6,6.55,37.45,4,5.9,1);both(s=>{const x=s<0?-7.38:7.68;emit(body,red,sheet,x,6.55,35.85,3.1,5.9,1,s*pi/2);});B(body,m.white,I.west-.35,I.west,6.3,9.9,32.5,34.3);B(body,m.dado,I.west-.36,I.west,S.floor,6.3,32.5,34.3);B(body,m.white,I.east,I.east+.35,6.3,9.9,32.5,34.3);B(body,m.dado,I.east,I.east+.36,S.floor,6.3,32.5,34.3);emit(body,paper(pines),sheet,-.35,6.45,37.33,7.9,5.7,1);
    emit(body,mat("#ffffff",.8,0,{map:fan,transparent:true,alphaTest:.4}),sheet,-6.1,7.45,37.49,1.72,1.72,1);
  }

  // Floor of the upper gallery: grey, with the same wide joints as below.
  const gallery=mat("#8b8780",.95,0,{polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-4});hk.shader(gallery,"wan-chai-gallery",`outgoingLight*=.9+.2*wpNoise(hkPos.xz*.6);float gz=fract(hkPos.z/3.05),gw=fwidth(hkPos.z/3.05);outgoingLight*=1.-.4*(1.-smoothstep(.004,.004+gw,min(gz,1.-gz)));`,{},noise);
  both(s=>{const w=s<0?-6.95:6.65;for(const [a,b,c,d] of [[w,X(s,11.7),-16,8],[X(s,10),X(s,12.5),8,14.6],[w,X(s,12.5),14.6,37.2]])B(body,gallery,a,b,S.floor-.01,S.floor+.012,c,d);});B(body,gallery,-8,7.7,S.floor-.01,S.floor+.012,37.4,43.4);
  // Ground floor seen from the water: the open bays are deep and dim, their wall far back. On the west the bay between z 28 and 34 is
  // closed behind its railing with sheets of crinkled reflecting film in frames (13 October 2022); the last one has a narrow sheet more.
  const shut=mat("#a9acaa",.28,.25),film=mat("#a4a9ab",.3,.1),corridor=mat("#4d4a45",.7,.04,{emissive:"#4b3c28",emissiveIntensity:.22});
  K.sheen(shut,"shutter",{line:"float su=hkPos.z/.16,sw=fwidth(su);outgoingLight*=1.-.3*(1.-smoothstep(.3,.8,sw))*abs(2.*fract(su)-1.);"});
  hk.shader(film,"wan-chai-film",`vec2 fp=vec2(hkPos.z,hkPos.y);float cell=floor((hkPos.z-27.9)/1.46);vec2 fq=fp*vec2(.55,1.15)+cell*3.7;fq+=.7*vec2(wpNoise(fq*1.1+2.),wpNoise(fq*.9+9.));float fv=wpNoise(fq*1.35),fr=abs(fract(fv*1.7)-.5)*2.;vec3 fc=mix(vec3(.15,.165,.17),vec3(.33,.355,.365),smoothstep(.1,.9,fr));fc=mix(fc,vec3(.60,.62,.63),smoothstep(.90,1.,fr)*.8);
    fc*=mix(.36,1.,smoothstep(1.15,1.45,hkPos.y+.1*(fv-.5)));outgoingLight=mix(outgoingLight,fc,.82);`,{},noise);
  hk.shader(corridor,"wan-chai-corridor",`float cu=hkPos.z/1.2,cw=fwidth(cu);outgoingLight*=.86+.2*wpHash(vec2(floor(cu),3.));outgoingLight*=(.7+.5*smoothstep(.2,2.9,hkPos.y))*(1.-.4*(1.-smoothstep(.006,.006+cw,min(fract(cu),1.-fract(cu)))));`,{},noise);
  both(s=>{const w=s<0?I.west-.13:I.east+.13;B(base,corridor,w-.02,w+.02,.1,3.1,-15,s<0?37:22);if(s>0){B(base,shut,w-.03,w+.03,.1,2.75,22.2,33.4);B(base,slat,w-.05,w+.05,2.75,2.83,22.2,33.4);}
    else {const x=X(s,11.95);B(base,film,x-.01,x+.01,.04,3.12,28.12,33.4);B(base,film,x-.01,x+.01,.04,2.62,34.15,35.2);for(const z of [28.1,29.5,30.95,32.4,33.4,34.13,35.2])B(base,brown,x-.05,x-.01,.04,z<34?3.14:2.66,z-.03,z+.03);B(base,brown,x-.05,x-.01,2.4,2.46,28.1,33.4);B(base,brown,x-.05,x-.01,2.6,2.66,34.1,35.2);B(base,slat,w-.05,w-.02,.1,2.1,26.3,27.2);}
    for(let z=-13;z<33;z+=3.05)for(const d of [7.7,8.9,9.9,11.2]){if(d>10.5&&z>3&&z<18||d>7.8&&d<10.5&&z>-12&&z<18)continue;B(base,lamps,X(s,d)-.05,X(s,d)+.05,3.04,3.09,z-.62,z+.62);}});

  // Brown bar railings between the columns of both floors. Behind the planters they stand lower in view but are the same.
  const rail=window.HK_PROPS.railing({hk,seed:"wan-chai-pier"},detail),bars={height:1.05,infill:"bars",posts:1.5,fixings:"plates",colour:"#6b5f57",bars:.115,bar:.02,post:.05,top:.05};K.railing=rail;
  both(s=>S.columns.forEach((z,i)=>{const b=S.columns[i+1];if(b===undefined)return;
    if(i!==5)rail({...bars,path:[[X(s,12.4),S.floor,z+.5],[X(s,12.4),S.floor,b-.5]]});
    if(i>3&&i!==5)rail({...bars,height:1.3,path:[[X(s,12.3),0,z+.5],[X(s,12.3),0,b-.5]]});}));
  both(s=>rail({...bars,path:[[X(s,12.4),S.floor,34.3],[X(s,12.4),S.floor,36.3]]}));
  for(const [a,b] of [[-12.2,-7.9],[-6.8,-.8],[.3,6.3],[7.4,11.9]])rail({...bars,path:[[a,S.floor,-34.4],[b,S.floor,-34.4]]});

  // Condensers and small grilles hung at the shore end of the ground floor, both sides; the white soil pipe along the last bay.
  const disc=new T.CylinderGeometry(1,1,1,18),lie=new T.Quaternion().setFromAxisAngle(new T.Vector3(0,0,1),pi/2);
  both(s=>{for(const z of s<0?[29.25,30.35]:[29.25,30.35,34.7]){B(base,z>34?louvre:unit,X(s,12.3),X(s,12.85),2.25,3,z-.45,z+.45);emit(base,grille,disc,X(s,12.855),2.62,z-.06,.3,.02,.3,lie);emit(base,unit,disc,X(s,12.862),2.62,z-.06,.09,.02,.09,lie);B(base,brown,X(s,12.25),X(s,12.9),2.16,2.22,z-.55,z+.55);}
    for(const z of [22.6,28.6])for(let k=0;k<4;k++)B(base,slat,X(s,12.4),X(s,12.46),2.72+k*.09,2.77+k*.09,z-.25,z+.25);
    beam(base,pipe,[X(s,12.9),2.78,33],[X(s,12.9),2.86,36.6],.12);tube(base,pipe,X(s,12.9),1.35,35.4,.07,2.8,.07,10);});
};
