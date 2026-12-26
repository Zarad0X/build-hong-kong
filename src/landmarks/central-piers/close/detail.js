// What only shows close to: glazing bars, railings, screens, fenders, destination boards, and for the
// viewer the promenade and the harbour.
window.CENTRAL_PIERS_CLOSE=(K,detail)=>{
  const {T,hk,S,m,mat,box,beam,face,slab,emit,body,base,roof,deck,sea,part}=K,A=S.alike,pi=Math.PI;
  const fender=part("fenders"),signs=part("signs");
  const footBlue=mat("#3a7ba0",.6,.05),tarred=mat("#232220",.8,.05),rubber=mat("#1c1c1c",.95,0),plate=mat("#45474a",.7,.05),wornSteel=mat("#5d5e5b",.65,.25),rusty=mat("#5b4436",.85,.2),joint=mat("#80837f",.95,0),tileSeam=mat("#5a645f",.95,0),seam=mat("#b9bbb6",.95,0),truss=mat("#3a6f5b",.6,.15),tubeLight=mat("#ffffff",.5,0,{emissive:"#f4f8ff",emissiveIntensity:1.5}),ceiling=mat("#77776e",.95,0,{emissive:"#4b483d",emissiveIntensity:.45}),kerb=mat("#5f5c55",.95,0),bar=mat("#6d857c",.45,.35),frameLight=mat("#c9d2cc",.45,.3),frameDark=mat("#22332f",.5,.3),iron=mat("#2b2a27",.7,.2),timber=mat("#2a2724",.95,0),pale=mat("#c4c6bf",.85,0),inside=mat("#a19a8b",.9,0,{emissive:"#4d4738",emissiveIntensity:.35}),clad=mat("#8f9594",.45,.4),teal2=mat("#3f8f86",.6,.05),stone=mat("#b3a294",.85,0),goods=mat("#d8c9ae",.7,0,{emissive:"#7a5a34",emissiveIntensity:.35}),tiles=mat("#c9a876",.45,.02),poster=["#5d2a22","#3d4a2a","#6b4a24"].map(c=>mat(c,.7,0)),blue=mat("#1f8fc4",.6,.05),light=mat("#cfe0e4",.6,.05),green=mat("#1f7a3c",.65,.03),rail=mat("#e4e5e1",.5,.2),darkRail=mat("#5f5a52",.6,.3),leafGreen=mat("#7da596",.7,.05);
  const soft=`float cpHash(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}float cpNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(cpHash(i),cpHash(i+vec2(1.,0.)),f.x),mix(cpHash(i+vec2(0.,1.)),cpHash(i+1.),f.x),f.y);}`;
  // Painted posts: small chips down to grey primer, more of them low down, and a little fading.
  for(const k of[m.teal,m.pink,m.leafPost,footBlue])hk.shader(k,"central-piers-chips",`vec2 cq=vec2(hkPos.x+hkPos.z*1.3,hkPos.y);float chip=smoothstep(.83,.86,cpNoise(cq*vec2(19.,15.))*.6+cpNoise(cq*53.)*.4-.10+.17*smoothstep(1.3,0.,hkPos.y));
    float close1=1.-smoothstep(.01,.05,fwidth(hkPos.y));outgoingLight=mix(outgoingLight*(.93+.14*cpNoise(cq*vec2(2.,1.1))),vec3(.42,.43,.41)*(.35+dot(outgoingLight,vec3(.6))),chip*.8*close1);`,{},soft);
  // Panels and the slab edge below them: a shadow under the cornice, slightly uneven panels, yellowed patches, dark runs
  // from the joints; the edge of the slab is streaked and chipped along its whole length.
  hk.shader(m.panel,"central-piers-panel",`vec2 pu=vec2((hkPos.z+hkPos.x*.27)*1.0,hkPos.y);outgoingLight*=1.-.34*smoothstep(8.55,9.08,pu.y)*step(6.,pu.y);
    outgoingLight*=.84+.27*mix(cpNoise(pu*vec2(.6,.8)),cpNoise(pu*vec2(.13,.35)+9.),.5);outgoingLight*=mix(vec3(1.),vec3(.97,.95,.86),.6*smoothstep(.55,.85,cpNoise(pu*vec2(.11,.5)+4.)));
    float drip=smoothstep(.80,.92,cpNoise(vec2(pu.x*6.,pu.y*.5)))*(.35+.65*smoothstep(7.6,9.,pu.y));outgoingLight*=1.-.34*drip;float hem=smoothstep(3.75,3.25,pu.y)+smoothstep(7.25,6.78,pu.y)*step(6.,pu.y);outgoingLight*=mix(vec3(1.),vec3(.66,.65,.62),hem*smoothstep(.35,.75,cpNoise(vec2(pu.x*2.3,pu.y*1.1)))*.75);`,{},soft);
  hk.shader(m.edge,"central-piers-edge",`float eu=hkPos.z+hkPos.x*.27;float run=smoothstep(.48,.78,cpNoise(vec2(eu*7.,hkPos.y*1.3))),spot=smoothstep(.66,.76,cpNoise(vec2(eu*3.1,hkPos.y*9.)));
    outgoingLight*=mix(vec3(1.),vec3(.42,.38,.32),run*.75);outgoingLight=mix(outgoingLight,outgoingLight*vec3(.62,.60,.56),spot*.8);outgoingLight*=mix(vec3(1.),vec3(1.,.72,.42),smoothstep(.86,.93,cpNoise(vec2(eu*1.7,2.)))*.7);`,{},soft);
  hk.shader(m.louvre,"central-piers-slats2",`float ly=hkPos.y/.16,lw=fwidth(ly);outgoingLight*=.62+.5*mix(smoothstep(.15,.75,fract(ly)),.45,smoothstep(.4,1.,lw));`);
  hk.shader(m.white,"central-piers-column",`outgoingLight*=1.-.38*max(smoothstep(6.2,6.8,hkPos.y)*step(hkPos.y,6.82),smoothstep(2.35,3.,hkPos.y)*step(hkPos.y,3.02));`);
  hk.shader(inside,"central-piers-inside",`outgoingLight*=.62+.38*smoothstep(1.,-.0,fract((hkPos.y-.1)/3.75));outgoingLight*=.9+.16*cpNoise(vec2(hkPos.z*.5,hkPos.y*1.3));`,{},soft);
  hk.shader(timber,"central-piers-timber",`float tg=cpNoise(vec2((hkPos.x+hkPos.z)*22.,hkPos.y*1.1));outgoingLight*=.65+.8*tg;`,{},soft);
  // Upright bars of the roof railing, drawn on one sheet; far off they melt into a veil.
  const balusters=mat("#e4e5e1",.5,.2,{transparent:true,side:T.DoubleSide,depthWrite:false});
  hk.shader(balusters,"central-piers-balusters",`vec3 bn=abs(inverseTransformDirection(normal,viewMatrix));float bu=(bn.x>bn.z?hkPos.z:hkPos.x)*1.034/.125,bw=fwidth(bu);
    diffuseColor.a*=mix(1.-smoothstep(.30-bw*.5,.30+bw*.5,abs(fract(bu)-.5)*2.),.3,smoothstep(.45,1.1,bw));`);
  const railing=(F,pts,y)=>pts.slice(1).forEach((b,i)=>{const a=pts[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(l/1.9));
    for(const h of[.1,.9,1.1])F.beam(roof,rail,[a[0],y+h,a[1]],[b[0],y+h,b[1]],h>1?.07:.045);F.face(roof,balusters,[a[0],y+.1,a[1]],[b[0],y+.1,b[1]],[b[0],y+.9,b[1]],[a[0],y+.9,a[1]]);
    for(let j=0;j<=n;j++){const x=a[0]+(b[0]-a[0])*j/n,z=a[1]+(b[1]-a[1])*j/n;F.beam(roof,rail,[x,y,z],[x,y+1.1,z],.07);}});
  hk.shader(m.sheet,"central-piers-corrugated",`vec3 sn=abs(inverseTransformDirection(normal,viewMatrix));float su=(sn.x>sn.z?hkPos.z:hkPos.x)/.19,sw=fwidth(su),sr=fract(su);
    float rib=smoothstep(.0,.12,sr)*smoothstep(.62,.5,sr);outgoingLight*=mix(.90+.10*rib,.96,smoothstep(.35,.9,sw))*vec3(1.02,1.,.965);outgoingLight*=.94+.1*cpNoise(vec2(su*.21,hkPos.y*.8));float below=step(inverseTransformDirection(normal,viewMatrix).y,0.);outgoingLight=mix(outgoingLight,vec3(.31,.292,.262)*(.86+.22*cpNoise(hkPos.xz*.35))*(1.-.16*smoothstep(.80,.92,sr)*(1.-smoothstep(.35,.9,sw))),below);`,{},soft);
  // Shelves of packets and bottles, each a little different, under warm light.
  hk.shader(goods,"central-piers-goods",`vec2 gq=vec2((hkPos.x+hkPos.z*.27)*1.035,hkPos.y);float gw=mix(.13,.34,cpHash(vec2(floor(gq.x/1.4),floor(gq.y/.36))));vec2 gc=gq/vec2(gw,.36),gf=fract(gc),gi=floor(gc);float gh=cpHash(gi),gg=cpHash(gi+31.),gn=1.-smoothstep(.3,1.,fwidth(gc.x));
    vec3 pack=mix(mix(vec3(.62,.10,.06),vec3(.72,.46,.05),step(.35,gh)),mix(vec3(.08,.30,.12),mix(vec3(.10,.22,.48),vec3(.72,.70,.62),step(.86,gh)),step(.72,gh)),step(.55,gh));
    float inside1=step(.07,gf.x)*step(gf.x,.93)*step(.10,gf.y)*step(gf.y,.45+.45*gg),label=step(.3,gf.y)*step(gf.y,.5);vec3 back=vec3(.10,.07,.045);vec3 shelf=mix(back,mix(pack,vec3(dot(pack,vec3(.33))),.3)*(.42+.45*gg)*(1.+.6*label),inside1);shelf=mix(shelf,vec3(.42,.38,.31),1.-step(.07,gf.y));
    outgoingLight=mix(vec3(.27,.19,.12),shelf,gn)*(.75+.5*smoothstep(0.,2.9,hkPos.y));`,{},soft);
  hk.shader(tiles,"central-piers-floor",`vec2 fq=vec2(hkPos.x+hkPos.z*.27,hkPos.z-hkPos.x*.27)*1.035/.3,fe=min(fract(fq),1.-fract(fq)),fw=fwidth(fq);outgoingLight*=(1.-.3*(1.-min(smoothstep(0.,.03+fw.x,fe.x),smoothstep(0.,.03+fw.y,fe.y)))*(1.-smoothstep(.3,.8,fw.y)))*(.93+.12*cpHash(floor(fq)));`,{},soft);
  hk.shader(stone,"central-piers-granite",`vec2 so=vec2(hkPos.x+hkPos.z,hkPos.y);outgoingLight*=.84+.34*mix(cpNoise(so*38.),.5,smoothstep(.02,.08,fwidth(so.x)))-.10*smoothstep(.45,.0,hkPos.y);`,{},soft);
  // Tiles of 20 by 10 cm, one above the other, with grey grout, each a little different; far off it melts into one tone. Weed and barnacles below the tide mark.
  for(const k of[m.tile,m.tileWhite])hk.shader(k,"central-piers-mosaic",`
    vec3 tn=abs(inverseTransformDirection(normal,viewMatrix));vec2 tq=vec2(tn.x>tn.z?hkPos.z*1.033:hkPos.x*1.033,tn.y>.7?hkPos.z:hkPos.y)/vec2(.2,.1),tw=fwidth(tq);
    float seen=1.-smoothstep(.2,.6,max(tw.x,tw.y)),grout=1.-min(smoothstep(.0,.05+tw.x,abs(fract(tq.x)-.5)*-2.+1.),smoothstep(.0,.05+tw.y,abs(fract(tq.y)-.5)*-2.+1.));
    outgoingLight*=1.+seen*(.11*(hkNoise(floor(tq))-.5)-.26*grout)-.05*(1.-seen)+.10*(hkNoise(floor(tq/vec2(14.,9.)))-.5)+.09*(hkNoise(tq/vec2(31.,16.))-.5);`);
  for(const k of[tarred,rubber,plate,m.wet,m.concrete,kerb])hk.shader(k,"central-piers-tide",`
    vec2 bq=vec2(hkPos.x*1.3+hkPos.z,hkPos.y);float edge=-1.7+.5*(cpNoise(bq*.9)-.5)+.25*(cpNoise(bq*4.)-.5),wet=smoothstep(edge+.3,edge-.3,hkPos.y);
    float crust=smoothstep(.35,.8,cpNoise(bq*7.)*.5+cpNoise(bq*19.)*.5)*smoothstep(-3.1,-2.2,hkPos.y);
    outgoingLight=mix(outgoingLight,mix(vec3(.012,.014,.01),vec3(.085,.075,.056),crust)*(.7+.6*dot(outgoingLight,vec3(.5))),wet*.85);`,{},soft);hk.satin(m.metalRoof,.3);
  m.roof.color.set("#dcddd8");
  // Punched sheet: rows of small holes that melt into a grey veil further off.
  hk.shader(m.mesh,"central-piers-punched",`
    vec3 pn=abs(inverseTransformDirection(normal,viewMatrix));vec2 pq=vec2(pn.x>pn.z?hkPos.z:hkPos.x,hkPos.y)/vec2(.05,.023);pq.x+=.5*mod(floor(pq.y),2.);
    float pw=max(fwidth(pq.x),fwidth(pq.y)),lz=abs(fract(pq.x)-.5)+abs(fract(pq.y)-.5),hole=1.-smoothstep(.36-pw*.7,.36+pw*.7,lz);
    outgoingLight*=1.-.74*mix(hole,.26,smoothstep(.35,.9,pw));`);
  const fence=(F,g,k,pts,y,h=1.05,step=2.4,rows=[.35,.7,1])=>pts.slice(1).forEach((b,i)=>{
    const a=pts[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(l/step));
    for(const r of rows)F.beam(g,k,[a[0],y+h*r,a[1]],[b[0],y+h*r,b[1]],.05);
    for(let j=0;j<=n;j++){const x=a[0]+(b[0]-a[0])*j/n,z=a[1]+(b[1]-a[1])*j/n;F.beam(g,k,[x,y,z],[x,y+h,z],.06);}
  });
  // Bars of a glass wall between two points of the plan, d metres outside it.
  const bars=(F,a,b,y0,y1,rows,pitch,k=bar)=>{
    const l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.round(l/pitch));
    for(let j=0;j<=rows;j++){const y=y0+(y1-y0)*j/rows;F.beam(body,k,[a[0],y,a[1]],[b[0],y,b[1]],.09,.09);}
    for(let j=0;j<=n;j++){const x=a[0]+(b[0]-a[0])*j/n,z=a[1]+(b[1]-a[1])*j/n;F.beam(body,k,[x,y0,z],[x,y1,z],.06,.06);}
  };
  const rafter=mat("#e9e0d0",.7,.02,{emissive:"#6e6250",emissiveIntensity:.55}),seaFrame=mat("#6f6860",.6,.1),navy=mat("#263a58",.6,.05),deepBlue=mat("#3f6f96",.6,.05),aqua=mat("#7fb0be",.6,.05),cream=mat("#dcd8cb",.65,.03),amber=mat("#c98f2c",.6,.05),red2=mat("#a5322a",.6,.05),granite=mat("#777068",.9,0),tactile=mat("#8f7434",.9,0),hoop=new T.TorusGeometry(.3,.02,5,20),random2=hk.rng("central-piers-timetable");
  const tyre=new T.TorusGeometry(.42,.17,6,13),turnTo=r=>new T.Quaternion().setFromEuler(new T.Euler(0,r+pi/2,0)),random=hk.rng("central-piers-tyres");
  // Below the deck: an edge beam, piles in the dark, and one of three fender systems.
  //   posts   steel piles close together, their caps worn bright; a column of tyres every fourth (Piers 5 and 6)
  //   tyres   the same with curtains of tyres three deep at the berth (Piers 3 and 4)
  //   plates  broad black plates bolted to every bay, one tall, one low (Pier 2)
  function skirt(F,pts,[from,to],kind="posts"){
    pts.slice(1).forEach((b,i)=>{
      const a=pts[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),along=Math.abs(b[1]-a[1])>l*.8,out=along?Math.sign(a[0]):0,plates=kind==="plates"&&along;
      const inset=plates?.9:4.5;F.beam(fender,m.void,[a[0]-out*inset,-2.1,a[1]+(along?0:4)],[b[0]-out*inset,-2.1,b[1]+(along?0:4)],along?.1:2.6,along?2.6:.1);
      F.beam(fender,kerb,[a[0]+out*.12,-.55,a[1]-(along?0:.12)],[b[0]+out*.12,-.55,b[1]-(along?0:.12)],along?.3:1,along?1:.3);
      const pitch=plates?1.9:kind==="plates"?1.95:1.15,wide1=kind==="plates"&&!along?.5:.2,n=Math.max(1,Math.round(l/pitch));
      if(kind==="plates"&&!along)for(let j=0;j<=9;j++){const x=a[0]+(b[0]-a[0])*(.03+j*.94/9),z=a[1]-.42;F.B(fender,plate,x-.62,x+.62,-3.5,-.1,z-.16,z+.16);F.B(fender,wornSteel,x+.62,x+.8,-2.6,-.08,z-.24,z+.2);}
      else for(let j=0;j<n;j++){
        const t=(j+.5)/n,x=a[0]+(b[0]-a[0])*t+out*.42,z=a[1]+(b[1]-a[1])*t-(along?0:.42),berth=along&&z>from&&z<to;
        if(plates){
          const X=x-out*.22,top=j%3===1?.95:-.1;F.B(fender,plate,X-.14,X+.14,-3.5,top,z-.46,z+.46);
          for(const e of[-.46,.46])F.B(fender,wornSteel,X-.15,X+.15,-1.8,top,z+e-.03,z+e+.03);for(let y=top-.05;y>-2.6;y-=.8)F.beam(fender,wornSteel,[X+out*.15,y,z-.45],[X+out*.15,y,z+.45],.018);
          if(j%2)F.B(fender,m.wet,x-out*2.1-.5,x-out*2.1+.5,-3.5,-.9,z-.5,z+.5);if(j%5===1)emit(fender,rubber,tyre,...F.p(x+out*.34,-1.35,z+1.2),1,1,1,turnTo(F.r));
          if(j%4===3){F.tube(fender,rusty,x-out*.95,.1,.52,z,.19);F.tube(fender,rusty,x-out*.95,.5,.58,z,.25);}
          continue;
        }
        const tall=berth&&j%4===0;
        F.B(fender,tarred,x-wide1,x+wide1,-3.5,tall?1.05:-.12,z-.2,z+.2);F.B(fender,wornSteel,x-wide1-.01,x+wide1+.01,tall?1.05:-.12,tall?1.1:-.07,z-.21,z+.21);
        if(tall||(kind==="curtain"||kind==="tyres"&&j%4!==2)&&berth)for(let q=0;q<3;q++)emit(fender,rubber,tyre,...F.p(x+out*.38,(tall?.35:-.35)-q*.88-random()*.16,z+random()*.12),1,1,1,turnTo(F.r));
        if(j%4===2)F.B(fender,m.wet,x-out*2-.4,x-out*2+.4,-3.5,-.9,z-.4,z+.4);
        if(berth&&j%8===5)for(const d of[-.17,.17])F.tube(fender,rusty,x-out*1.1+d,.1,.5,z,.09);
      }
    });
  }
  const word=(F,text,w,h,x,y,z,color,font="Arial",turn=0)=>{
    // The label sheet is 9.6 times as wide as high: keep that shape so the letters are not squeezed, and shrink what would not fit.
    const wide=[...text].reduce((a,c)=>a+(c>"\u2e80"?1:c===" "?.28:.64),0)*.7*h,k=Math.min(1,w/wide);
    return hk.lettering(signs,text,h*9.6*k,h*k,...F.p(x,y,z),F.r+turn,color,font);
  };

  const street=window.CENTRAL_PIERS_STREET(K,{fence,granite,tiles,cream,aqua,hoop,pale,amber,balusters,posts:K.posts});
  for(const n of[4,5,6]){
    const F=K.piers[n],o=A[n],h=A.half,L=F.L,c=o.cut,g=o.glass,g1=g+o.bay*o.bays,d=.06;
    const nose=[[-h-d,g],[-h-d,1.4],[-h+1.4,-d],[h-1.4,-d],[h+d,1.4],[h+d,g]];
    // Rows read off the west face in 2026: three low ones, louvres, then taller panes. Pale transoms, thin dark uprights.
    nose.slice(1).forEach((b,i)=>{const a=nose[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),k=Math.max(1,Math.round(l/1.12));for(const y of[.35,1.6,2.35,3,4.3,4.85,5.6,6.85,7.36,7.93,8.48,8.98])F.beam(body,frameLight,[a[0],y,a[1]],[b[0],y,b[1]],.1,.11);for(let j=0;j<=k;j++){const x=a[0]+(b[0]-a[0])*j/k,z=a[1]+(b[1]-a[1])*j/k;F.beam(body,frameDark,[x,.35,z],[x,9,z],.05,.05);}});
    // Pier 5 has the railing on its west side only (2022, 2024).
    for(const s of n===5?[-1]:[-1,1])railing(F,[[s*(h+.05),1.5],[s*(h+.05),s===c?71:L-.4]],A.top+.1);
    railing(F,[[-h-.05,1.5],[-h+1.45,-.05],[h-1.45,-.05],[h+.05,1.5]],A.top+.1);
    // Gallery at the shore end, open above the boards, and the edge of the ground floor.
    fence(F,base,m.steel,[[-4.9,L-.3],[4.9,L-.3]],3.42,1.1,1.2,[.1,.22,.34,.66,.78,1]);
    F.B(base,m.slab,-4.9,4.9,3.0,3.42,L-.6,L+.04);
    for(const x of[-4.9,0,4.9])F.tube(base,m.white,x,.1,A.head,L-.7,.25);
    for(const s of[-1,1]){fence(F,base,m.steel,[[s*(h-.4),g1+1],[s*(h-.4),s===c?71:L-1]],.1);}
    // Granite apron with a warning strip, gratings along its edge, timetables in blue frames.
    F.B(base,granite,-h,h,.0,.05,L+.05,L+2.4);F.B(base,tactile,-5.4,5.4,.06,.095,L+.25,L+.55);F.B(base,m.wet,-h,h,.0,.055,L+2.45,L+2.85);for(let x=-h+.1;x<h;x+=.14)F.B(base,m.grey,x,x+.05,.05,.062,L+2.48,L+2.82);
    F.B(base,inside,-4.9,4.9,A.sill-1,A.head,L-8.78,L-8.7);for(let z=L-2.4;z>L-8;z-=1.4)F.beam(base,m.steel,[-4.8,A.head-.62,z],[4.8,A.head-.62,z],.05);for(const x of[-2.6,2.2])F.beam(base,m.steel,[x,A.head-.72,L-.9],[x,A.head-.72,L-8.6],.12);for(const x of[-4,-.4,3.8])F.B(base,tubeLight,x-.04,x+.04,A.head-.5,A.head-.44,L-7.5,L-1.2);
    // Gallery over the board: posts with a ring in every other panel, ducts and lights under the slab behind it.
    for(let x=-4.3;x<4.6;x+=1.2)emit(base,m.steel,hoop,...F.p(x,3.97,L-.3),1,1,1,F.r);
    for(const x of[-3.4,-1.2,1.2,3.4]){F.beam(base,x>0?m.steel:ceiling,[x,A.head-.5,L-1],[x,A.head-.5,L-8.6],x>0?.22:.4,x>0?.22:.3);F.B(base,tubeLight,x+.5,x+.56,A.head-.4,A.head-.36,L-5,L-2);}
    for(let z=L-2;z>L-8.6;z-=1.8)F.beam(base,ceiling,[-4.9,A.head-.15,z],[4.9,A.head-.15,z],.18,.3);
    // The foot of each post is painted over in another tone (Piers 4 and 5).
    if(n<6)for(let q=0;q<3;q++)for(const x of q||n===4?[-6.4,-3.2,0,3.2,6.4]:[-6.4,0,6.4])for(const d of q===2?[.2,6.5]:[.2])F.B(base,n===4?footBlue:cream,x-.158,x+.158,.05,n===4?1.75:.8,L+1+q*6.7+d-.158,L+1+q*6.7+d+.158);
    // Rafters under the sheets of the porch.
    for(let q=n===4?1:0;q<3;q++)for(let x=-6.4;x<=6.5;x+=1.6){const z=L+1+q*6.7;F.beam(base,rafter,[x,4.26,z+.05],[x,5.76,z+3.35],.13,.24);F.beam(base,rafter,[x,5.76,z+3.35],[x,4.26,z+6.65],.13,.24);}
    for(let q=n===4?1:0;q<3;q++)for(const x of[-4.8,-1.6,1.6,4.8])for(const d of[1.7,5]){const y=4.3+1.52*(1-Math.abs(d-3.35)/3.35);F.B(base,m.lamp,x-.2,x+.2,y-.24,y-.12,L+1+q*6.7+d-.13,L+1+q*6.7+d+.13);}
    for(let q=n===4?1:0;q<3;q++)for(const d of[1.7,3.35,5])F.beam(base,rafter,[-6.5,4.3+1.52*(1-Math.abs(d-3.35)/3.35),L+1+q*6.7+d],[6.5,4.3+1.52*(1-Math.abs(d-3.35)/3.35),L+1+q*6.7+d],.1,.16);
    // Timber dolphins with a headstock beside the bow (Pier 4); air conditioners and a strip of bright panels (Pier 5).
    if(n===4)for(const[s,z]of[[-1,49],[1,50],[1,45.4]]){const x=s*(h+.5);for(let j=-1;j<2;j++)F.B(fender,timber,x-.2,x+.2,-3.5,2.45,z+j*.85-.22,z+j*.85+.22);F.B(fender,timber,x-.26,x+.26,1.95,2.3,z-1.3,z+1.3);F.beam(fender,cream,[x+s*.24,2.35,z-.8],[x+s*.3,.6,z-.3],.05);F.beam(fender,cream,[x+s*.24,2.2,z+.8],[x+s*.32,.2,z+1],.05);}
    if(n===5){for(let j=0;j<3;j++){const z=60.6-j*1.5;F.B(base,pale,h-2.1,h-1.5,1.4,2.2,z-.5,z+.5);emit(base,m.void,new T.CylinderGeometry(.3,.3,.03,16).rotateZ(pi/2),...F.p(h-1.48,1.8,z),1,1,1,F.r);}
      [0,1,2,0,2,1].forEach((q,j)=>F.B(body,poster[q],h-5.2,h-5.1,4.6,5.5,47.3-j*.95-.44,47.3-j*.95+.44));}
    const kind=n===4?"curtain":"posts";
    skirt(F,[[-h,L-6],[-h,1.4]],[g+3,g1],kind);skirt(F,[[-h+1.4,0],[h-1.4,0]],[999,0]);skirt(F,[[h,1.4],[h,L-6]],[g+3,g1],kind);
    // Metal panels, three to a bay in two rows, one row on the gallery front: open joints, a stained slab edge below.
    for(const s of[-1,1]){
      const x=s*(h+.012),z1=s===c?71:L-.1,p=o.bay/3;
      F.beam(body,seam,[x,7.95,g],[x,7.95,z1],.024);F.beam(body,darkRail,[x+s*.02,9.03,g],[x+s*.02,9.03,z1],.05);
      for(let z=g;z<z1;z+=p){F.beam(body,seam,[x,A.head,z],[x,9.05,z],.02);const i=Math.floor((z-g+.01)/o.bay);if(!o.gap.includes(i)&&!o.gap.some(q=>Math.abs(z-g-q*o.bay)<.1))F.beam(body,seam,[x,A.under+.27,z],[x,A.sill,z],.02);}
      for(let i=0;i<o.bays;i++)if(!o.gap.includes(i)){F.B(body,m.white,s*(h-.85),s*(h-.5),2.62,3.02,g+i*o.bay,g+(i+1)*o.bay);}
      // Under the slabs: beams, tubes of light, pipes; a rail along the open bays and round columns further in.
      for(const[y,hi]of[[A.under,0],[A.head,1]]){
        F.B(body,ceiling,s*5.3,s*(h-.3),y-.04,y+.02,g+.2,L-2);
        for(let i=0;i<=o.bays;i++){const z=g+i*o.bay;F.B(body,ceiling,s*5.3,s*(h-.9),y-.42,y,z-.18,z+.18);if(i<o.bays){F.B(body,tubeLight,s*9.4-.05,s*9.4+.05,y-.34,y-.28,z+1,z+3.6);if(hi===0)F.B(body,tubeLight,s*6.6-.05,s*6.6+.05,y-.34,y-.28,z+1.2,z+3.4);}}
        F.beam(body,m.steel,[s*8.1,y-.5,g+1],[s*8.1,y-.5,L-3],.09);F.beam(body,m.steel,[s*8.4,y-.46,g+1],[s*8.4,y-.46,L-3],.06);
      }
      for(let i=0;i<=o.bays;i++)for(const[y0,y1]of[[.1,A.under],[A.sill-1.1,A.head]])F.tube(body,m.core,s*7.6,y0,y1,g+i*o.bay,.3);
      F.B(body,m.slab,s*6.2,s*(h-.3),A.sill-1.12,A.sill-1.06,g,L-9);
      // Doors, notice boards and benches along the core.
      for(let i=1;i<o.bays-2;i++){const z=g+6+i*o.bay*.92;if(z>L-22)break;F.B(body,i%3?m.window:truss,s*5.42,s*5.46,i%3?1:.1,2.4,z,z+(i%3?2.6:1.7));if(i%2)F.B(body,m.steel,s*6.1,s*6.6,.45,.52,z,z+2.4);}
      for(const q of o.gap){
        // Gangway: a green steel trough hinged at the gallery, raised and lowered with the tide.
        const z0=g+q*o.bay+.5,z1=z0+o.bay-1,lo=[1.15,2.55],y0=3.55,y1=.75,zb=z1+7.5;
        for(const d of[1.3,3]){const X=s*(h-d);F.beam(body,truss,[X,y0,z0],[X,y1,zb],.14);F.beam(body,truss,[X,y0+1.15,z0],[X,y1+1.15,zb],.12);const N=9;for(let j=0;j<=N;j++){const t=j/N,z=z0+(zb-z0)*t,y=y0+(y1-y0)*t;F.beam(body,truss,[X,y,z],[X,y+1.15,z],.07);if(j<N)F.beam(body,truss,[X,y,z],[X,y+1.15+(y1-y0)/N,z+(zb-z0)/N],.05);}}
        F.face(body,truss,[s*(h-1.3),y0,z0],[s*(h-3),y0,z0],[s*(h-3),y1,zb],[s*(h-1.3),y1,zb]);
        for(const z of[z0+.2,z1-.2]){F.beam(body,truss,[s*(h-1),.1,z],[s*(h-1),A.head-.1,z],.16);F.tube(body,m.steel,s*(h-1.6),4.2,A.head,z,.05);}F.beam(body,truss,[s*(h-1),A.head-.4,z0+.2],[s*(h-1),A.head-.4,z1-.2],.18);
        // Black railing with a ring between crossed bars in every panel.
        {const X=s*(h-4.2),y=A.sill-1.1,k=4,w=(z1-z0)/k;fence(F,body,iron,[[X,z0],[X,z1]],y,1.15,w,[.1,.92,1]);for(let j=0;j<k;j++){const c=z0+(j+.5)*w,m0=y+.58;emit(body,iron,hoop,...F.p(X,m0,c),.7,.7,.7,F.r+pi/2);for(const[p,q]of[[-1,-1],[-1,1],[1,-1],[1,1]])F.beam(body,iron,[X,m0+p*.15,c+q*.15],[X,m0+p*.46,c+q*w*.47],.03);}}
      }
      // Louvred band at the waist of the glass end.
      F.B(body,pale,s*(h+.02),s*(h+.09),6.88,7.34,1.5,g-.1);for(let y=6.93;y<7.33;y+=.085)F.beam(body,darkRail,[s*(h+.1),y,1.5],[s*(h+.1),y,g-.1],.03);
    }
    F.B(body,pale,-h+1.5,h-1.5,6.88,7.34,-.09,-.03);for(let y=6.93;y<7.33;y+=.085)F.beam(body,darkRail,[-h+1.5,y,-.1],[h-1.5,y,-.1],.03);
  }
  {
    const F=K.piers[3],h=13.45,L=F.L,d=.07;
    for(const s of[-1,1]){
      for(const[a,b]of[[[s*(h+d),12.5],[s*(h+d),1.9]],[[s*(h+d),1.9],[s*(h-1.9),-d]],[[s*(h-1.9),-d],[s*5.2,-d]]])bars(F,a,b,1.05,9.4,9,1.6);
      fence(F,roof,darkRail,[[s*(h-.5),13],[s*(h-.5),73]],9.6);skirt(F,[[s*h,1.9],[s*h,L-6]],[16,66],"tyres");
      // A ribbed strip under the fascia, windows of the waiting hall behind the columns, lights and rails.
      for(const[a,b]of[[12.6,30.3],[36.1,73.2]]){F.B(body,darkRail,s*(h-.5),s*(h-.14),6.8,7.14,a,b);for(let z=a;z<b;z+=.3)F.B(body,m.brown,s*(h-.14),s*(h-.06),6.78,7.12,z,z+.14);F.beam(body,pale,[s*(h+.1),7.18,a],[s*(h+.1),7.18,b],.1);F.beam(body,pale,[s*(h+.04),3.44,a],[s*(h+.04),3.44,b],.07);fence(F,base,rail,[[s*(h-1.2),a],[s*(h-1.2),b]],.1,1.1,1.95);}
      for(let z=12.5;z<68;z+=5.9){if(Math.abs(z+2.9-33.2)<3)continue;for(const[a,b]of[[.9,3.4],[3.8,5.1]]){F.B(body,m.lobby,s*10,s*10.04,5.15,6.55,z+a,z+b);for(const q of[a,(a+b)/2,b])F.beam(body,m.white,[s*10.06,5.1,z+q],[s*10.06,6.6,z+q],.07);for(const y of[5.12,5.9,6.58])F.beam(body,m.white,[s*10.06,y,z+a],[s*10.06,y,z+b],.07);}
        F.B(body,m.lamp,s*11.6-.1,s*11.6+.1,7,7.04,z+2.6,z+2.9);F.B(body,tubeLight,s*10.8-.04,s*10.8+.04,3.1,3.14,z+1,z+3);F.beam(body,m.concrete,[s*9,3.2,z],[s*13,3.2,z],.36);}
    }
    bars(F,[-5.2,.02],[5.2,.02],.5,9.4,5,1.75);skirt(F,[[-h+1.9,0],[h-1.9,0]],[999,0]);
    // The name in its own segmented letters on the ribbed box over the gangway; ribs a hand apart.
    for(let z=30.2;z<36.3;z+=.235)F.B(roof,m.brown,h+.12,h+.24,7.45,12.5,z,z+.13);street.deco(signs,F,F.p(h+.29,10.35,33.4),4.4,2.2,F.r+pi/2,["#b3afa3","#38322a"]);
    for(const y of[.55,1])F.beam(roof,rail,[h-2,11.2+y,37],[h-2,11.2+y,62],.05);for(let z=37;z<62.1;z+=1.9)F.beam(roof,rail,[h-2,11.2,z],[h-2,12.2,z],.05);
    fence(F,roof,m.amberRail??=mat("#b09a6c",.6,.3),[[2.9,14.7],[h-1.8,14.7],[h-1.8,24.5]],11.6,1.05,1.7);F.beam(roof,m.white,[h-1.66,11.3,14.8],[h-1.66,11.3,24.4],.08);
    for(const z of[16.5,20.4,23.6]){F.B(roof,m.void,h-1.7,h-1.45,10.8,11,z-.14,z+.14);}for(const z of[16,17.6,19.2])F.B(roof,m.void,h-2.1,h-1.7,12.05,12.3,z-.25,z+.25);
    F.B(roof,m.grey,8.6,10.6,11.6,12.9,17,19.4);F.tube(roof,m.grey,7.4,11.6,12.7,20.6,.55);for(let j=0;j<9;j++)F.beam(roof,m.steel,[h-1.1-j*.24,9.6,8.6],[h-1.1-j*.24,11.8,8.6],.05);for(const y of[9.7,10.7,11.8])F.beam(roof,m.steel,[h-3.1,y,8.6],[h-1.1,y,8.6],.06);
    hk.shader(m.lattice,"central-piers-slats",`float sy=hkPos.y/.24,sw=fwidth(sy),sl=smoothstep(.5-sw,.5+sw,abs(fract(sy)-.5)*2.);outgoingLight*=1.-.34*mix(1.-sl,.5,smoothstep(.4,1.,sw));`);
  }
  {
    const F=K.piers[2],h=12.3,L=F.L,z0=3.4;
    for(const s of[-1,1]){
      const lean=(x,y)=>[x,y,z0+3.4*(y-.1)/10.3-.16],a=s*(h-1.2),b=s*6.5;
      for(const[y0,y1,n]of[[.8,3.3,3],[4.1,9,6]]){for(let j=0;j<=n;j++){const y=y0+(y1-y0)*j/n;F.beam(body,seaFrame,lean(a,y),lean(b,y),j%n?.09:.16,j%n?.09:.2);}for(let i=0;i<=4;i++){const x=a+(b-a)*i/4;F.beam(body,seaFrame,lean(x,y0),lean(x,y1),.08);}}
      for(const[y,z]of[[9.15,z0+2.5],[3.85,z0+.75]]){for(let q=0;q<4;q++)F.beam(body,m.steel,[a,y+.02*q,z-.25-q*.2],[b,y+.02*q,z-.25-q*.2],.05,.12);for(let i=0;i<=4;i++){const x=a+(b-a)*i/4;F.beam(body,m.steel,[x,y-.05,z+.25],[x,y,z-.95],.07);}}
      // Framed windows from floor to head on both sides of the cone.
      for(let i=0;i<=3;i++){const x=s*(2.7+2.8*i/3);F.beam(body,seaFrame,[x,4.2,z0+7.46],[x,7.5,z0+7.46],.09);}for(const y of[4.2,5.3,6.4,7.5])F.beam(body,seaFrame,[s*2.7,y,z0+7.46],[s*5.5,y,z0+7.46],.09);
      for(const[q,n,w]of[[z0+6.8,10,2.85],[z0+41.5,8,2.87]])fence(F,body,darkRail,[[s*(h-.5),q],[s*(h-.5),q+n*w]],4.7,1,1.43,[.12,.32,.54,.76,1]);
      skirt(F,[[s*h,z0],[s*h,70.5]],[14,64],"plates");
      // Near the shore a white wall stands close behind the fins; the balcony has its own railing; small floodlights on the fins.
      F.B(body,inside,s*(h-2.7),s*(h-2.6),.1,7.5,56.5,L-.5);for(const z of[58.2,63.9,69.5])F.B(body,m.window,s*(h-2.59),s*(h-2.57),1,2.5,z-.3,z+.1);
      if(s>0){F.B(fender,m.concrete,s*(h-.6),s*(h+.62),-2.15,-1.2,70.7,L);F.B(fender,m.void,s*(h-1.2),s*(h-1),-3.6,-.4,67,L);}
      if(s>0)fence(F,body,darkRail,[[s*(h+.4),71.2],[s*(h+.4),76.1]],4.7,1,1.25,[.12,.32,.54,.76,1]);fence(F,body,darkRail,[[s*(h-.5),z0+42],[s*(h-.5),67.5]],.1,1.05,1.43,[.12,.32,.54,.76,1]);
      for(const z of[69.6,65,59.3,53.6,49,44.9+2.87]){F.B(body,m.steel,s*(h+.06),s*(h+.36),4.28,4.4,z-.17,z+.17);F.beam(body,m.steel,[s*(h+.02),4.55,z],[s*(h+.2),4.4,z],.03);}
      // Joints of the tile fields, white soffits with lamps, the wall behind the fins.
      for(let z=z0+6.8;z<L;z+=5.72)F.beam(body,tileSeam,[s*(h+.006),7.7,z],[s*(h+.006),10.35,z],.04);F.beam(body,tileSeam,[s*(h+.006),9.1,z0+5],[s*(h+.006),9.1,L],.035);
      for(const[y,x]of[[3.4,.6],[7.5,.6]]){F.B(body,ceiling,s*7,s*(h-x),y-.03,y+.02,z0+7,L-9);for(let z=z0+8.2;z<L-10;z+=2.86)F.B(body,m.lamp,s*10-.12,s*10+.12,y-.07,y-.03,z-.12,z+.12);}
      for(let z=z0+9;z<L-12;z+=5.72){if(z>54)break;F.B(body,m.window,s*7.42,s*7.46,5,7,z,z+3.6);F.B(body,m.window,s*7.02,s*7.06,1,2.6,z+.4,z+2.2);F.beam(body,pale,[s*(h-1.6),5.1,z],[s*(h-1.6),5.1,z+5.7],.2);F.beam(body,pale,[s*(h-1.6),.75,z],[s*(h-1.6),.75,z+5.7],.2);}
      F.B(body,m.slab,s*7.4,s*(h-.4),3.62,3.66,z0+7,L-9);
    }
    fence(F,body,darkRail,[[-5.6,z0+2.6],[5.6,z0+2.6]],4,1,1.4);skirt(F,[[-h,z0],[h,z0]],[999,0],"plates");
    // Shore end, from photographs of 2008 and 2017. At each corner a long tiled planter; in front of it steps lead to a low
    // platform behind a wall, and from there a stair climbs towards the middle between the planter and a solid parapet.
    // The ground floor is open between the two stairs.
    const seat=mat("#a39a86",.9,0);
    F.B(base,m.tile,6.5,12.3,3.7,4.75,L-.5,L+1.1);F.B(base,m.tileWhite,6.5,12.33,3.6,3.72,L-.5,L+1.13);F.B(base,m.tileWhite,6.5,12.33,4.75,4.85,L-.5,L+1.13);for(const x of[7.6,11.8])F.B(base,m.tile,x-.4,x+.4,0,3.7,L+.3,L+1.1);
    F.B(base,m.lobby,7.9,11.5,.2,3.2,L-1.4,L-1.36);for(let i=0;i<=3;i++)F.B(base,m.steel,7.9+i*1.2-.04,7.9+i*1.2+.04,.1,3.3,L-1.46,L-1.34);for(let i=0;i<8;i++)F.beam(base,m.steel,[6.6+i*.78,4.85,L+.95],[6.6+i*.78,5.8,L+.95],.04);F.beam(base,m.steel,[6.5,5.8,L+.95],[12.2,5.8,L+.95],.06);
    for(const s of[-1,1]){
      const clads=()=>{B(clad,5.2,6.5,.0,13.4,L+.4,L+1.9);for(const y of[2.4,4.8,7.2,9.6,12])B(joint,5.18,6.52,y,y+.03,L+.38,L+1.92);for(const[z,x]of[[L+1.92,5.85]])B(joint,x-.012,x+.012,0,13.4,z-.01,z+.005);F.beam(base,clad,q(5.8,12.3,L+1.9),q(5.8,9,L+4.25),.22);F.beam(base,clad,q(5.8,9.6,L+1.9),q(7.4,9.6,L+4.2),.18);F.beam(base,clad,q(5.8,5.4,L+1.9),q(7.4,7.2,L+4.2),.18);};
      const q=(x,y,z)=>[s*x,y,z],B=(k,x0,x1,y0,y1,za,zb)=>F.B(base,k,s*x0,s*x1,y0,y1,za,zb),bank=[[8.2,L+.05],[11.8,L+.05],[12.45,L+.6],[12.2,L+1.35],[11.3,L+1.8],[8.2,L+1.8]].map(([x,z])=>[s*x,z]);
      clads();if(s>0)continue;
      F.slab(base,m.tile,bank,-1.4,6.35);F.slab(base,m.tileWhite,bank.map(([x,z])=>[x*1.002,z>L+1?z+.02:z-.02]),3.42,.16);F.slab(base,m.soil,bank.map(([x,z])=>[s*10.3+(x-s*10.3)*.92,L+.95+(z-L-.95)*.85]),4.95,.06);
      K.grow.shrubs([F.p(s*8.7,5,L+1.1),F.p(s*10.3,5,L+1.35),F.p(s*11.9,5,L+1)],{height:1.05,width:1.5,tint:[.8,.86,.75],seed:s>0?9:8});
      // Platform, its wall and three steps.
      F.slab(base,seat,[[13,L+1.8],[16,L+1.8],[16,L+4.6],[13,L+4.6]].map(([x,z])=>[s*x,z]),0,.45);for(let i=0;i<2;i++)B(seat,13.05,15.8,0,.3-i*.15,L+4.6+i*.36,L+4.96+i*.36);
      B(m.tile,12.4,16,-1.4,1.25,L+1.5,L+1.8);B(m.tile,15.8,16.1,-1.4,1.25,L+.9,L+5.4);B(m.tileWhite,15.78,16.12,1.25,1.31,L+.9,L+5.42);
      for(const x of[14.3]){F.beam(base,m.steel,q(x,.0,L+5.5),q(x,1.1,L+5.5),.06);F.beam(base,m.steel,q(x,.45,L+4.5),q(x,1.4,L+4.5),.06);F.beam(base,m.steel,q(x,1.1,L+5.5),q(x,1.4,L+4.5),.06);}
      // Twenty-four risers from the platform to the landing at 4.3 m.
      const N=24,X=i=>13.1-i*.2125,Y=i=>.45+i*(3.85/N);for(let i=0;i<N;i++)B(seat,X(i+1),X(i),Math.max(0,Y(i)-.6),Y(i+1),L+1.8,L+3.7);
      const zA=L+3.7,zB=L+4;for(const z of[zA,zB]){F.face(base,m.tile,q(13.1,0,z),q(8,0,z),q(8,5.3,z),q(13.1,1.45,z));F.face(base,m.tile,q(8,3.7,z),q(1.2,3.7,z),q(1.2,5.3,z),q(8,5.3,z));}
      F.face(base,m.tile,q(13.1,0,zA),q(13.1,0,zB),q(13.1,1.45,zB),q(13.1,1.45,zA));F.face(base,m.tileWhite,q(13.1,1.45,zA),q(13.1,1.45,zB),q(8,5.3,zB),q(8,5.3,zA));F.face(base,m.tileWhite,q(8,5.3,zA),q(8,5.3,zB),q(1.2,5.3,zB),q(1.2,5.3,zA));
      B(m.tile,8,8.3,0,3.9,L+1.8,zA);B(m.slab,1.2,8.1,3.7,4.3,L-.2,zA);B(m.tile,1.2,1.5,3.7,5.3,L+1,zB);B(m.tile,7,7.7,0,3.7,L+3.2,L+3.9);
      for(const z of[zA-.12,L+1.95])F.beam(base,m.steel,q(13,1.45,z),q(8,5.25,z),.05);for(let i=0;i<9;i++)F.beam(base,m.steel,q(7.9,4.3,L+.1+i*.2),q(7.9,5.35,L+.1+i*.2),.03);F.beam(base,m.steel,q(7.9,5.35,L),q(7.9,5.35,L+1.8),.05);
      // Metal-clad portal over the way in, seams a storey apart.
      street.boards(F,"park",s*10.6,1.55,zB+.02,2.2,1.5);
    }
    F.B(base,clad,-6.5,6.5,12.2,13.6,L+.2,L+2.1);for(let x=-4.6;x<5;x+=2.3)F.B(base,joint,x-.012,x+.012,12.2,13.6,L+2.1,L+2.11);F.tube(base,m.white,0,.0,12.4,L+1.2,.45);
    // Behind: tiled floor, ceiling lights, turnstiles and a counter in the hall.
    F.B(base,tiles,-11.5,11.5,.11,.14,L-9,L);F.B(base,ceiling,-11.5,11.5,3.3,3.36,L-9,L-.4);for(let x=-10;x<11;x+=2.5)for(const z of[L-7,L-4,L-1.6])F.B(base,m.lamp,x-.14,x+.14,3.25,3.3,z-.14,z+.14);
    F.B(base,inside,-11.5,11.5,.1,3.3,L-8.9,L-8.75);for(let x=-3;x<3.1;x+=1)F.B(base,m.steel,x-.12,x+.12,.12,1.1,L-7.6,L-6.4);F.B(base,cream,4.6,8.4,.12,1.1,L-6.6,L-5.8);F.B(base,m.window,4.6,8.4,1.1,2.4,L-8.7,L-8.6);
    street.island(F,0,7.2,L+4.35,15.4,6.8);for(const x of[-5,-1.6,1.6,5]){F.beam(base,m.void,[x,10.6,L+4.2],[x,11.3,L+5.6],.05);F.B(base,m.void,x-.22,x+.22,11.2,11.4,L+5.5,L+5.7);}for(const x of[-7,7])F.beam(base,m.steel,[x,3.8,L+4.15],[x,10.5,L+4.15],.12);
  }
  {
    const F=K.piers[1],e=24.4;
    bars(F,[e-.3,.4],[e-.3,69],6.4,7.9,1,1.7);bars(F,[e-.3,10.6],[e-.3,69],9.5,10.2,1,1.7);bars(F,[-23.8,68.1],[24,69],6.4,7.9,1,1.7);
    fence(F,roof,rail,[[e-.4,11],[e-.4,68.8],[-23.6,68.1]],12.3);skirt(F,[[e,0],[e,69]],[10,60]);
  }
  {
    const steel=mat("#4a7f95",.5,.25),clear=mat("#8fc0c4",.1,.1,{transparent:true,opacity:.42,side:T.DoubleSide}),F=K.piers[2],L=F.L;
    const walk=(a,b,panes)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/l,uz=(b[1]-a[1])/l,at=(t,o,y)=>[a[0]+ux*t-uz*o,y,a[1]+uz*t+ux*o],n=Math.round(l/1.25);
      for(const o of[-.55,.55])beam(base,steel,at(0,o,3.5),at(l,o,3.5),.14,.26);for(const o of[-1.85,1.85])beam(base,steel,at(0,o,3.95),at(l,o,3.95),.07,.12);
      for(let j=0;j<=n;j++){const t=l*j/n;for(const s of[-1,1])beam(base,steel,at(t,0,3.55),at(t,s*1.95,3.92),.08,.16);if(panes&&j<n)for(const s of[-1,1])face(base,clear,at(t+.04,s*.05,3.72),at(t+l/n-.04,s*.05,3.72),at(t+l/n-.04,s*1.95,4.02),at(t+.04,s*1.95,4.02));}
      return at;};
    S.west.slice(1).forEach((b,i)=>walk(S.west[i],b,false));
    const a=F.at(-6.5,L+19.5),b=F.at(-1.2,L+6.4),at=walk(a,b,true);for(const t of[1.5,11.5]){const p=at(t,0,0);K.tube(base,m.white,p[0],1.75,p[2],.19,3.5);box(base,m.concrete,p[0],.12,p[2],.9,.24,.9,F.r);for(const s of[-1,1])box(base,steel,...at(t+s*.32,0,3.05),.18,.3,.18,F.r);}
  }
  const shore=[[343.5,144.3],[302.6,127.6],[264.3,111.6],[210.3,93.2],[186,83],[160.2,76.1],[119,63.2],[92,53.1],[65.1,47.7],[24,36.8],[-2.2,27.6],[-31.9,22.2],[-85.7,8.3],[-126.8,-2.4],[-163.2,-11.8],[-184.7,-17.4],[-192.2,-29.5],[-224.3,-37.9],[-271.5,-50.4]];
  // Along the water's edge granite blocks two metres long carry a stainless rail (2017, 2019, 2021); open at each pier.
  shore.slice(1).forEach((b,i)=>{const a=shore[i],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.round(l/1.95),r=-Math.atan2(b[1]-a[1],b[0]-a[0]);let last=null;
    for(let j=0;j<n;j++){const t=(j+.5)/n,x=a[0]+(b[0]-a[0])*t-.12,z=a[1]+(b[1]-a[1])*t+.45;
      if([1,2,3,4,5,6].some(q=>{const F=K.piers[q],[u,v]=F.loc(x,z);return Math.abs(u)<(q===1?26:q===2?16.4:14.6)&&v<F.L+7;})){last=null;continue;}
      box(base,stone,x,.36,z,l/n-.03,.72,.62,r);beam(base,m.steel,[x,.7,z+.12],[x+.0,.98,z-.12],.06,.06);const p=[x,1,z-.12];if(last)beam(base,m.steel,last,p,.09);last=p;}});
  if(detail!==undefined)return;
  // ---- The viewer has no map under it: promenade of red brick, the service road, the harbour.
  const inland=d=>shore.map(([x,z])=>[x-.262*d,z+.965*d]),strip=(a,b)=>[...a,...b.slice().reverse()];
  const brick=mat("#857a6c",.92,0),road=mat("#6f6e6a",.95,0,{transparent:true});
  // Red brick at the older end; from Pier 5 on, brown-grey pavers with bands of maroon laid in zigzags.
  // One shader for both: a second hk.shader on the same material would replace the first.
  hk.shader(brick,"central-piers-paving",`
    vec2 u=vec2(hkPos.x*.962+hkPos.z*.271,hkPos.z*.962-hkPos.x*.271),q=u/vec2(.22,.11);float line=floor(q.y);q.x+=.5*mod(line,2.);
    vec2 w=fwidth(u/vec2(.22,.11)),e=min(fract(q),1.-fract(q));float near=1.-smoothstep(.3,.9,max(w.x,w.y)),gap=1.-min(smoothstep(0.,.045+w.x,e.x),smoothstep(0.,.09+w.y,e.y));
    float zig=abs(fract(u.x/5.)-.5)*5.,band=step(.6,fract((u.y+zig)/3.6)),newer=step(118.,hkPos.x),one=hkNoise(floor(q));
    vec2 sq=u/.2,se=min(fract(sq),1.-fract(sq)),sw2=fwidth(sq);float sgap=(1.-min(smoothstep(0.,.05+sw2.x,se.x),smoothstep(0.,.05+sw2.y,se.y)))*(1.-smoothstep(.3,.9,max(sw2.x,sw2.y)));vec2 ln=abs(fract(vec2(u.x+u.y,u.x-u.y)/7.2)-.5)*7.2;float dark1=max(step(ln.x,.09),step(ln.y,.09));if(newer<.5){one=hkNoise(floor(sq));gap=sgap;}
    vec3 old=mix(vec3(.262,.146,.114),vec3(.085,.095,.085),dark1),grey=mix(vec3(.165,.145,.115),vec3(.135,.088,.08),band),base=mix(old,grey,newer)*mix(1.,.78+.44*one,near)*(.9+.2*hkNoise(floor(u*.31)));
    outgoingLight*=base/max(diffuseColor.rgb,vec3(.02))*(1.-.45*gap*near);`);
  slab(sea,brick,strip(shore,inland(34)),-.45,.47);slab(sea,m.slab,strip(shore.map(([x,z])=>[x+.03,z-.12]),inland(.9)),-3.6,3.635);
  hk.shader(road,"central-piers-fade",`diffuseColor.a*=1.-smoothstep(46.,74.,(hkPos.z-.271*hkPos.x-27.)*.965);`);
  slab(sea,road,strip(inland(34),inland(78)),-.45,.44);
  // The harbour mirrors the piers and the boats. The shared mirror is calm; here the surface is the short, crossed
  // chop between the piers: dark green where a wavelet faces us, sky where it turns away.
  const harbour=window.taiOReflectiveWater(T,sea,S.sea,3000,2600,{center:[20,-150],resolution:[1024,640]}).surface.material;
  harbour.fragmentShader=`
    uniform sampler2D sceneReflection;varying vec3 pointOnWater;varying vec4 reflectedPoint;varying vec2 localUv;
    float hash(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
    vec3 noise(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*f*(f*(f*6.-15.)+10.),d=30.*f*f*(f*(f-2.)+1.);float a=hash(i),b=hash(i+vec2(1.,0.)),c=hash(i+vec2(0.,1.)),e=hash(i+1.);
      return vec3(a+(b-a)*u.x+(c-a)*u.y+(a-b-c+e)*u.x*u.y,d*vec2(b-a+(a-b-c+e)*u.y,c-a+(a-b-c+e)*u.x));}
    void main(){
      vec2 p=pointOnWater.xz;float far=length(cameraPosition-pointOnWater),px=far*.0011;vec2 slope=vec2(0.);float tone=0.;
      mat2 turn=mat2(.8,.6,-.6,.8);vec2 q=p*vec2(1.,1.55);q+=.12*noise(p*.09).yz;float f=.62,a=.2;mat2 back=mat2(1.);
      for(int i=0;i<6;i++){vec3 n=noise(q*f);float keep=1.-smoothstep(.16,.6,px*f*2.);slope+=back*n.yz*a*f*keep*1.05;tone+=(n.x-.5)*a*keep;q=turn*q+7.3;back=back*mat2(.8,-.6,.6,.8);f*=1.93;a*=.56;}
      vec3 n=normalize(vec3(-slope.x*.52,1.,-slope.y*.52)),eye=normalize(cameraPosition-pointOnWater);
      float facing=clamp(dot(n,eye),0.,1.),fresnel=.025+.975*pow(1.-facing,5.);fresnel=min(fresnel,mix(.36,.26,smoothstep(30.,260.,far)));
      vec2 uv=reflectedPoint.xy/max(abs(reflectedPoint.w),1e-5);uv+=vec2(slope.x*.035,slope.y*.075-.004)*(1.-smoothstep(200.,900.,far)*.7);
      vec3 mirror=.5*texture2D(sceneReflection,clamp(uv,.002,.998)).rgb+.25*texture2D(sceneReflection,clamp(uv+vec2(.004,.012),.002,.998)).rgb+.25*texture2D(sceneReflection,clamp(uv-vec2(.004,.010),.002,.998)).rgb;
      vec3 r=reflect(-eye,n);float up=clamp(r.y,0.,1.);vec3 sky=mix(vec3(.36,.45,.49),vec3(.15,.24,.31),smoothstep(0.,.6,up));
      float patchy=noise(p*.035).x,open=noise(p*.012+3.).x;vec3 body=mix(vec3(.012,.036,.031),vec3(.030,.078,.064),clamp(.5+tone*1.6+.5*(patchy-.5),0.,1.));
      vec3 seen=mix(sky,mirror,.62);vec3 c=mix(body,seen,clamp(fresnel*(.7+.45*open),0.,.6));
      float glint=pow(max(0.,dot(r,normalize(vec3(-.42,.62,.60)))),260.);c+=vec3(1.,.93,.8)*glint*.9*(1.-smoothstep(80.,420.,far));
      vec2 e=smoothstep(vec2(0.),vec2(.12),localUv)*smoothstep(vec2(0.),vec2(.12),1.-localUv);gl_FragColor=vec4(c,e.x*e.y);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`;
};
