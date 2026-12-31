// 重慶大廈 Chungking Mansions · 36–44 Nathan Road, Tsim Sha Tsui
//
// Metres; y = 0 is the Nathan Road pavement (4.1 m above datum), +Z Nathan Road (west), +X south, -X north.
// Outlines and block tops: the building record. Storey lines, every window of the front, the shops and their signs:
// photographs of April 2024, October 2024 and June 2026 whose cameras were solved together. Roofs and the sides: the
// panorama of August 2013. What was measured and what was only judged: studio/landmarks/chungking.md.
window.buildChungkingMansions=detail=>{
  const kit=window.makeLandmarkParts("chungking",detail);
  const {T,hk,root,far,box,tube,beam,face,slab,body,base,roof,ground,done}=kit;
  const onMap=detail==="map"||detail==="mapExterior";
  const std=(color,roughness=.8,metalness=0,more={})=>new T.MeshStandardMaterial({color,roughness,metalness,...more});

  // ---- levels. L[n] is the lamp line under the sills of storey n (3/F–17/F), read off the front.
  const L={3:12.35,4:15.61,5:18.56,6:21.47,7:24.35,8:27.26,9:30.17,10:33.09,11:36,12:38.92,13:41.83,14:44.74,15:47.65,16:50.55,17:53.81};
  const TOP=55.7,WALL=56.75,POD=12.2,SOFFIT=11.12,ZF=50.3,ZS=47.5,Z17=49.6;

  // ---- materials
  const clad=window.HK_PROPS.cladding({hk,across:34,roofs:46,seed:"chungking"});
  const rooms=far?null:window.HK_PROPS.rooms({hk,seed:"chungking"});
  // more shading laid over a clad material; bp is metres along the wall and up it, px the size of a pixel there
  const over=(m,key,body)=>{const before=m.onBeforeCompile,k0=m.customProgramCacheKey;m.customProgramCacheKey=()=>k0.call(m)+"-"+key;m.onBeforeCompile=(q,g)=>{before.call(m,q,g);q.fragmentShader=q.fragmentShader.replace("#include <opaque_fragment>",`{${body}\n}\n#include <opaque_fragment>`);};return m;};
  const ALONG="vec2 u_=vec2(hkPos.x+hkPos.z,hkPos.y);float p_=max(fwidth(u_.x),fwidth(u_.y));";
  const wavy={sky:"#cfd3d6",up:"#9fa6ab",town:"#5d5b57",finish:"polished",panel:[1.25,2.6],joint:6,line:"#4b4a48",matte:.25,vary:.05,roofs:46};
  const M={
    // Small grey bricks, 200 × 60 mm in running bond, painted over (2024-10 close, 2024-04 overcast).
    // Rain has run down the upper storeys in dark streaks, hardly at all below the tenth (2024-04).
    brick:over(clad.tile(std("#8b8e92",.86),{color:"#8b8e92",grout:"#767980",size:[200,62],joint:9,bond:.5,vary:.03,gloss:.02,patches:.02,patch:"#97989e"}),"rain",ALONG+"float s_=smoothstep(.52,.86,cWave(vec2(u_.x*2.6,u_.y*.10+7.))*.65+cWave(vec2(u_.x*9.,u_.y*.35))*.35),w_=(.22+.78*smoothstep(30.,50.,hkPos.y))*(.35+.65*smoothstep(.35,.7,cWave(vec2(u_.x*.32,floor(hkPos.y/2.91)*3.7))));outgoingLight*=1.-.34*s_*w_*(1.-smoothstep(.2,.9,p_*2.6))-.05*w_;"),
    // one course on end along every sill and head
    course:clad.tile(std("#85868c",.86),{color:"#85868c",grout:"#6c6d74",size:[64,240],joint:10,bond:0,vary:.06,gloss:.02}),
    plain:std("#97989c",.88),pale:std("#b5b2ac",.85),shadow:std("#5c5b5f",.95),
    side:std("#8c9099",.9),cope:std("#b2b5bc",.85),hood:std("#a3a7ae",.88),podium:std("#7d7b78",.95),
    white:std("#d6d7d8",.5,.05),alu:std("#aeb1b3",.45,.3),dark:std("#4a4d53",.55,.2),green:std("#2c5748",.5,.1),
    leaf:std("#8fa9ad",.15,.1,{transparent:true,opacity:.5,depthWrite:false}),
    amber:std("#b3a681",.65),tube:std("#b9babb",.6),faded:std("#a0967f",.7),maroon:std("#4a2a2c",.5),
    // mirror steel that was never flat: the street runs through it in ripples (2024-10)
    chrome:over(clad.metal(std("#c2c1bd",.35,.2,{emissive:"#c2c1bd",emissiveIntensity:.10}),wavy),"ripple",ALONG+"float a_=cWave(u_*vec2(2.6,4.4)+3.*cWave(u_*vec2(1.5,2.7))),b_=cWave(vec2(a_*8.+u_.x*3.1,u_.y*7.3));outgoingLight*=mix(1.,mix(.90,1.34,smoothstep(.22,.74,b_)),1.-smoothstep(.06,.35,p_));"),
    // the broad panels between the windows: the same steel, brushed, with only faint rings in it and a dirty lower edge (2024-10)
    panel:over(clad.metal(std("#a8a299",.5,.1,{emissive:"#a8a299",emissiveIntensity:.10}),{sky:"#c0bab1",up:"#aaa49b",town:"#8d877f",panel:[1.25,1.6],joint:7,line:"#57524c",matte:.55,vary:.05}),"faint",ALONG+"float a_=cWave(u_*vec2(2.3,3.1)+2.*cWave(u_*vec2(1.7,2.2)));outgoingLight*=mix(1.,.95+.10*smoothstep(.45,.5,a_)*(1.-smoothstep(.55,.6,a_))+.05*cWave(u_*vec2(9.,.8)),1.-smoothstep(.1,.5,p_));"),
    soffit:clad.metal(std("#8a6656",.55,.15,{emissive:"#6b4a3a",emissiveIntensity:.22}),{sky:"#a98a7a",town:"#7a5b4c",panel:[.62,40],joint:16,line:"#241a16",matte:.6,vary:.05}),
    frame:clad.metal(std("#c9b6aa",.5,.2),{sky:"#dccdc3",town:"#a08f84",panel:[4,3],joint:0,matte:.6,vary:.03}),
    rust:std("#b1aca3",.75,.2),black:std("#191a1c",.6,.1),cream:std("#d9d4c8",.7),
    stone:std("#77736c",.7),granite:over(clad.tile(std("#333d48",.11),{color:"#333d48",grout:"#15171a",size:[12000,1219],joint:4,bond:0,vary:.03,gloss:.44}),"crystal",
      // blue-black crystals 2 to 3 cm across with thin pale flecks between them (May 2021); laid on whichever way the face looks
      `vec3 n_=abs(normalize(cross(dFdx(hkPos),dFdy(hkPos))));vec2 u_=n_.y>.7?hkPos.xz:vec2(hkPos.x+hkPos.z,hkPos.y);float p_=max(fwidth(u_.x),fwidth(u_.y)),a_=9.,b_=9.,i_=0.;vec2 g_=u_*40.;
      for(int i=-1;i<2;i++)for(int j=-1;j<2;j++){vec2 c_=floor(g_)+vec2(float(i),float(j)),o_=c_+vec2(.1)+.8*vec2(cHash(c_),cHash(c_+17.3));float d_=distance(o_,g_);if(d_<a_){b_=a_;a_=d_;i_=cHash(c_+5.1);}else if(d_<b_)b_=d_;}
      float f_=(1.-smoothstep(.03,.20,b_-a_))*step(.66,cHash(floor(u_*170.)))*(.3+.7*cWave(u_*9.));outgoingLight*=1.+(1.-smoothstep(.004,.022,p_))*((i_-.5)*.28+.7*f_-.05);`),step:std("#45464a",.5,.05),
    ac:std("#cfccc4",.65,.1),pipe:std("#b9bcbe",.6,.15),tan:std("#a88a7c",.92),yellow:std("#c98d4c",.92),
    clay:over(clad.tile(std("#69574d",.95),{color:"#69574d",second:"#5d5048",share:.4,grout:"#574e48",size:[300,300],joint:14,bond:0,vary:.14,gloss:.01}),"worn","vec2 q_=hkPos.xz;float w_=smoothstep(.46,.66,cWave(q_*.55+4.)*.5+cWave(q_*1.7+9.)*.32+cWave(q_*5.+2.)*.18);outgoingLight=mix(outgoingLight,vec3(dot(outgoingLight,vec3(.45,.42,.13)))*vec3(1.22,1.24,1.22),w_*.85);"),
    screed:std("#8e8d88",.97),deck:std("#a9adb2",.9),shed:std("#cbc1a8",.85),// the lanes: old concrete in big bays, wet and rusty down the middle, patched (2013)
    pave:over(clad.tile(std("#6b675f",.8),{color:"#6b675f",grout:"#45423d",size:[3300,2700],joint:14,bond:0,vary:.10,gloss:.05}),"wet","vec2 q_=hkPos.xz;float w_=smoothstep(.42,.66,cWave(q_*vec2(2.6,.30))*.45+cWave(q_*vec2(5.1,1.7)+3.)*.35+cWave(q_*13.)*.2),r_=smoothstep(.5,.8,cWave(q_*vec2(2.7,.55)+11.)*.7+cWave(q_*vec2(9.,3.))*.3),k_=max(fwidth(q_.x),fwidth(q_.y)),g_=(cHash(floor(q_*70.))-.5)*(1.-smoothstep(.004,.03,k_));vec2 t_=q_/vec2(1.7,2.3);float c_=step(.62,cHash(floor(t_)+3.))*step(abs(fract(t_.x)-.5),.17)*step(abs(fract(t_.y)-.5),.11);outgoingLight*=mix(vec3(1.),vec3(.50,.45,.40),w_*.85)*mix(vec3(1.),vec3(1.12,.86,.62),r_*.6)*(1.+.22*g_)*(1.-.38*c_);"),
    floor:std("#55524e",.55),wallIn:std("#57524c",.8,0,{emissive:"#6b6256",emissiveIntensity:.10}),ceil:std("#4a463f",.8,0,{emissive:"#7a6d56",emissiveIntensity:.16}),
    lamp:std("#fff6e2",.4,0,{emissive:"#ffedcb",emissiveIntensity:.95}),dim:std("#1d1c1b",.95)
  };
  // Glass of the flats, by what hangs behind it in April 2024: mean colour on the map, share of what hangs, cloth, tint of
  // the glass, and what it mirrors. The older panes are tinted green or teal, so their reflections are too.
  const cloths=(...c)=>c.map(h=>{const k=new T.Color(h);return [k.r,k.g,k.b].map(v=>1.12*Math.sqrt(v));});
  const PANE={};
  // the room itself, seen past an open casement: no glass in front of it
  if(rooms){M.inside=std("#2a3033",.9);rooms(M.inside,"home",{hang:[.45,.2,.05,.1],cloth:cloths("#d8d3c6","#a9b6b4","#c9b9a6","#8f9aa2"),glass:[1,1,1],lit:.5,power:.3,mirror:0});}
  for(const [k,[tone,hang,cloth,glass,sky,up,town,mirror=.42,more={}]] of Object.entries({
    W:["#a4aab1",[.08,.30,0,.60],cloths("#e2e4e5","#d8dbdd","#d2d1cd","#e8e8e7"),[.96,.98,1],"#cdd4da","#b9c1c9","#94989e",.30],
    A:["#86adad",[.10,.25,.10,.55],cloths("#dde6e5","#cddddc","#c2d3d1","#e0e4e1"),[.60,.92,.92],"#a5cbca","#87b0b0","#54807f",.26],
    T:["#69989f",[0,0,1,0],cloths("#aecbd2","#b6d0d6","#a7c4cb","#b1cdd3"),[.52,.82,.83],"#93bfc1","#74a5a7","#4f7f81",.42,{slats:0}],
    V:["#2f5c58",[.45,.1,.1,.2],cloths("#8aa58e","#b2b694","#79a096","#c4c5a8"),[.34,.64,.60],"#6d9f9c","#467874","#285450",.18],
    B:["#77706e",[.3,.15,.1,.4],cloths("#a3968d","#8f8079","#b3aaa1","#857a75"),[.88,.88,.86],"#aeb2b5","#8f9396","#5f5e5f",.12],
    P:["#96858d",[.2,.2,0,.55],cloths("#cfaebb","#dbc3ca","#bd9fab","#e3d2d6"),[.95,.92,.94],"#b7b2b8","#9c979e","#6f676c",.12],
    G:["#78808a",[.3,.3,.1,.1],cloths("#c6cace","#b1b8bd","#d4d5d2","#a5abaf"),[.82,.88,.92],"#a9b3bb","#8892a0","#5c626a",.12],
    N:["#6f777d",[.1,.12,.63,.08],cloths("#c6c4bb","#b9b8ae","#d3d1c9","#aeb0ab"),[.80,.88,.90],"#a0adb5","#7f8c96","#54595e",.10,{slats:1}],
    K:["#3f464c",[.35,.12,.15,.08],cloths("#8c8c8a","#9d9b94","#787c7f","#a9a9a5"),[.72,.80,.82],"#8b979f","#66727b","#3f4448",.13]})){
    const m=std(far?tone:"#2a3033",.12,.05);
    if(rooms)rooms(m,"home",{hang,cloth,glass,lit:.14,power:.36,mirror:.03,...more});
    PANE[k]=clad.glass(m,{sky,up,town,mirror,pane:[.62,1.3],joint:0,tilt:.6,bow:.4,roofs:22});
  }

  // ---- a wall from p to q, left to right as seen from outside: at(t,y,d) is t metres from the left, d metres out.
  function wall(p,q){
    const len=Math.hypot(q[0]-p[0],q[1]-p[1]),u=[(q[0]-p[0])/len,(q[1]-p[1])/len],n=[-u[1],u[0]];
    const at=(t,y,d=0)=>[p[0]+u[0]*t+n[0]*d,y,p[1]+u[1]*t+n[1]*d];
    const w={len,u,n,at,turn:Math.atan2(n[0],n[1]),
      pane(g,m,a,b,y0,y1,d=0){if(b-a>.004&&y1-y0>.004)face(g,m,at(a,y0,d),at(b,y0,d),at(b,y1,d),at(a,y1,d));},
      flat(g,m,a,b,y,d0,d1){face(g,m,at(a,y,d1),at(b,y,d1),at(b,y,d0),at(a,y,d0));},
      cheek(g,m,t,y0,y1,d0,d1){face(g,m,at(t,y0,d0),at(t,y0,d1),at(t,y1,d1),at(t,y1,d0));},
      bar(g,m,a,b,y0,y1,d0,d1,ends=true){w.pane(g,m,a,b,y0,y1,d1);w.flat(g,m,a,b,y1,d0,d1);w.flat(g,m,a,b,y0,d0,d1);if(ends){w.cheek(g,m,a,y0,y1,d0,d1);w.cheek(g,m,b,y0,y1,d0,d1);}},
      // a wall with real openings: rows of [y0, y1, [[a, b, …], …]], each cell set back by deep
      pierced(g,m,a,b,y0,y1,rows,deep,fill){let y=y0;
        for(const [ya,yb,cells] of rows){w.pane(g,m,a,b,y,ya);let t=a;
          for(const c of cells){w.pane(g,m,t,c[0],ya,yb);w.flat(g,m,c[0],c[1],ya,-deep,0);w.flat(g,m,c[0],c[1],yb,-deep,0);w.cheek(g,m,c[0],ya,yb,-deep,0);w.cheek(g,m,c[1],ya,yb,-deep,0);fill(c,ya,yb);t=c[1];}
          w.pane(g,m,t,b,ya,yb);y=yb;}
        w.pane(g,m,a,b,y,y1);}};
    return w;
  }

  // ---- one window unit. Lights, left to right: c a casement with a top light, B D b fixed sheets, g a casement behind a
  // grille, o p a casement standing open (hinged left, right), f a small pane under an extract fan, h a sheet over a low strip,
  // s a painted sheet, r a red one.
  const WIDE={B:1.85,D:2.7,b:1.35},grilles=[],fans=[];
  function unit(g,w,a,b,lights,kind,frame,y0,y1,d,n=9){
    const m=M[{w:"white",k:"dark",g:"green",a:"alu"}[frame]],q=[...lights],sum=q.reduce((s,c)=>s+(WIDE[c]??1),0),k=kind==="N"||n<9?.068:.06,front=d+.08,wide_=n<6,split=y1-(y1-y0)*(n===3?.28:n<6?.2:.29),glass=PANE[kind];
    const bar=(x0,x1,ya,yb)=>far?w.pane(g,m,x0,x1,ya,yb,front):w.bar(g,m,x0,x1,ya,yb,d,front);
    bar(a,b,y0,y0+k);bar(a,b,y1-k,y1);bar(a,a+k,y0+k,y1-k);bar(b-k,b,y0+k,y1-k);
    let t=a;q.forEach((c,i)=>{const e=t+(b-a)*(WIDE[c]??1)/sum,l=t+(i?k*.5:k),r=e-(i<q.length-1?k*.5:k),two=/[cgopf]/.test(c)||wide_&&frame==="w"&&"Bb".includes(c)&&n>3||wide_&&n===3&&frame==="w"&&c==="B";
      if(i)bar(t-k*.5,t+k*.5,y0+k,y1-k);
      if(two)bar(l,r,split-k*.5,split+k*.5);
      const low=two?split-k*.5:y1-k;
      if(c==="s"||c==="r")w.pane(g,c==="s"?M.plain:M.maroon,l,r,y0+k,y1-k,d);
      else if(c==="o"||c==="p"){
        w.pane(g,rooms?M.inside:M.dim,l,r,y0+k,low,d-.1);w.pane(g,glass,l,r,split+k*.5,y1-k,d);
        const wide=r-l,s=c==="o"?1:-1,h=c==="o"?l:r,turn=.95+.4*Math.sin(a*7+i*3+y0),pt=(v,y)=>w.at(h+s*v*Math.cos(turn),y,front+v*Math.sin(turn)),z=(v0,v1,ya,yb,n)=>face(g,n,pt(v0,ya),pt(v1,ya),pt(v1,yb),pt(v0,yb)),e2=.07,lo=y0+k+.01;
        z(0,wide,lo,lo+e2,m);z(0,wide,low-e2,low,m);z(0,e2,lo+e2,low-e2,m);z(wide-e2,wide,lo+e2,low-e2,m);z(e2,wide-e2,lo+e2,low-e2,M.leaf);
      }else{
        if(two)w.pane(g,glass,l,r,split+k*.5,y1-k,d);
        if(c==="h"){bar(l,r,y0+.34,y0+.41);w.pane(g,glass,l,r,y0+k,y0+.34,d);w.pane(g,glass,l,r,y0+.41,low,d);}
        else w.pane(g,glass,l,r,y0+k,low,d);
        if(c==="g")grilles.push([g,w,l,r,y0+k,low,d+.045]);
        if(c==="f")fans.push([g,w,(l+r)/2,(split+y1)/2,d+.02]);
      }
      t=e;});
  }

  // ---- the front, storey by storey (x of the model; April 2024, the part behind the station sign from October 2024 and June 2026)
  const FRONT={
    3:[[-26.65,-24.1,"cDc","V","g"],[-24,-22,"cBc","V","g"],[-21.8,-20.8,"s","V","g"],[-20.78,-18.15,"cBc","V","g"],[-18,-15.8,"cBc","V","g"],[-15.6,-12.65,"cDc","V","g"],[-12.15,-8,"D","G","w"],[-6.7,-3.55,"cBccBc","K","w"],[-3.4,-.75,"cDc","K","w"],[-.6,2.15,"cDc","K","w"],[2.35,3.6,"rb","K","w"],[3.8,7,"cBccBc","G","w"]],
    4:[[-26.5,-24.8,"cD","N","w"],[-22.95,-22.25,"f","G","w"],[-21.4,-20.7,"f","G","w"],[-18.8,-17.35,"cD","N","w"],[-16.8,-15.2,"oD","N","w"],[-13.45,-12.85,"f","G","w"],[-12,-11.35,"f","G","w"],[-9.4,-7.5,"cD","N","w"],[-6.4,-4.5,"oD","B","w"],[-2.9,-2.25,"c","N","w"],[-.15,1.85,"oD","N","w"],[2.65,3.25,"f","G","w"],[4.45,6.4,"Dp","N","w"]],
    5:[[-26.35,-25.65,"f","G","w"],[-23.85,-22.2,"oBb","N","w"],[-21.45,-20.75,"f","G","w"],[-18.95,-17.3,"ccB","W","w"],[-16.75,-15.1,"opB","N","w"],[-13.4,-12.8,"o","K","w"],[-11.25,-9.85,"pB","N","w"],[-9.3,-7.9,"cB","B","w"],[-6.4,-5.75,"f","G","w"],[-4.25,-2.65,"ccB","N","w"],[-2,-.55,"BB","N","w"],[1.2,1.8,"f","G","w"],[2.8,4.3,"cpc","B","w"],[6.05,6.7,"f","G","w"]],
    6:[[-25.65,-24.6,"gg","G","w"],[-23.95,-21.95,"bgg","P","w"],[-21.8,-19.55,"pBp","T","w"],[-19.45,-17.1,"gBp","T","w"],[-16.95,-14.8,"pBp","T","w"],[-14.7,-12.5,"gBg","T","w"],[-12.35,-9.6,"pDo","V","w"],[-9.5,-6.85,"oDp","V","w"],[-5.95,-5.15,"cc","V","w"],[-4,-3.1,"op","V","w"],[-1.4,-.55,"cp","V","w"],[.6,1.45,"oc","V","w"],[3.1,4,"oc","V","w"],[5.35,6.25,"cb","A","w"],[6.5,6.95,"p","G","w",.5]],
    7:[[-26.65,-24.1,"scpcp","B","w"],[-23.95,-22,"pccc","B","w"],[-21.75,-19,"ggggg","W","w"],[-18.95,-17.15,"pgg","G","w"],[-17,-14.9,"gogg","W","w"],[-14.8,-12.55,"gpggg","G","w"],[-12.35,-9.7,"gDg","V","w"],[-9.45,-6.9,"pDo","V","w"],[-6.4,-4.25,"gggg","G","w"],[-3.8,-2.65,"gb","P","w"],[-2.2,.1,"gggg","G","w"],[.6,2,"ggg","B","w"],[2.6,4.4,"gggg","G","w"],[5.2,6.55,"ggg","P","w"]],
    8:[[-26.65,-24.4,"gggg","G","w"],[-24.3,-22,"gogg","G","w"],[-21.45,-18.85,"hhhh","W","w"],[-18.1,-16.15,"hhh","W","w"],[-15.5,-12.8,"hhhh","W","w"],[-12.35,-9.6,"cBpb","V","w"],[-9.5,-6.85,"obpbc","V","w"],[-6.6,-3.7,"ggccg","G","w"],[-3.6,-1.3,"ggcg","G","w"],[-1.1,2.1,"ggggsg","G","w"],[2.35,3.6,"oop","B","w"],[5.1,6.35,"ogp","B","w"]],
    9:[],10:[],
    11:[[-26.6,-24.4,"ggogg","G","w"],[-24.2,-22.05,"gggg","W","w"],[-21.8,-19.15,"ggggg","A","w"],[-19,-17,"gggg","A","w"],[-16.8,-15.9,"o","A","w"],[-15.8,-12.55,"gggggg","A","w"],[-12.35,-11.1,"cc","A","w"],[-9.5,-7.7,"cccc","A","w"],[-6.55,-4.55,"bbcc","A","w"],[-4.4,-2.4,"cccc","W","w"],[-2.2,.9,"ggggcg","A","w"],[1.1,2.15,"pb","A","w"],[2.45,3.45,"co","A","w"],[3.65,7.05,"ccccocc","A","w"]],
    12:[[-26.6,-22,"ggggcccc","W","w"],[-21.8,-18.8,"ccopoc","A","w"],[-18.7,-15.1,"copopopc","A","w"],[-14.9,-12.55,"ccccc","A","w"],[-12.35,-9.65,"ggggg","G","w"],[-9.5,-6.8,"gggggg","G","w"],[-6.5,-4.1,"coBoc","A","w"],[-3.95,-2.4,"cBo","A","w"],[-2.25,-.4,"cBc","A","w"],[-.25,2.2,"cbBcc","A","w"],[2.45,4,"oBc","A","w"],[4.7,7.05,"bcccc","A","w"]],
    13:[[-26.6,-22,"bbbbbbbb","G","w"],[-21.8,-19.35,"copocc","G","w"],[-19.2,-17.2,"copc","G","w"],[-17.05,-15.2,"cccb","W","w"],[-15.1,-12.55,"opobcc","G","w"],[-12.3,-9.65,"ggggg","G","w"],[-9.5,-6.8,"ggggg","W","w"],[-6.55,-4.2,"bcccc","W","w"],[-4,-1.25,"occpoc","W","w"],[-1.15,2.2,"cccbccc","W","w"],[2.4,3.75,"cpo","A","w"],[5.45,7,"oop","A","w"]],
    14:[[-25.9,-23.95,"cBc","A","w"],[-23.05,-22.05,"cc","A","w"],[-20.6,-17.15,"cccccccc","K","k"],[-16.3,-12.6,"ccccccccc","B","k"],[-12.25,-9.6,"ggggg","W","w"],[-9.45,-6.75,"gopggg","W","w"],[-6.15,-4.6,"ccc","A","g"],[-3.95,-2.5,"ccc","A","g"],[-1.9,-.5,"ocp","K","g"],[.15,1.95,"cBp","A","g"],[2.4,4.3,"pBp","W","w"],[4.45,7,"cDc","W","w"]],
    15:[[-26.65,-23.95,"ccccc","B","w"],[-23.8,-22,"copc","B","w"],[-21.5,-19.7,"cccc","W","k"],[-18.7,-17.7,"cc","W","k"],[-16.45,-15.55,"cc","W","k"],[-14.85,-14.05,"cc","W","k"],[-13.25,-12.7,"c","W","k"],[-12.25,-9.35,"cccpcc","W","k"],[-9.2,-6.8,"cpccpc","K","k"],[-5.9,-4.5,"ccc","W","w"],[-4.15,-3.05,"cb","W","w"],[-2.2,-.8,"pcc","W","w"],[.7,2.2,"ccc","W","w"],[2.55,3.65,"op","W","w"],[4.6,6.3,"cccc","W","w"]],
    16:[[-26.65,-24.45,"cBc","W","w"],[-23.75,-22,"cBc","W","w"],[-21.75,-19,"copcc","W","w"],[-18.85,-16.95,"cccc","W","w"],[-16.85,-14.95,"ccpc","W","w"],[-14.85,-12.45,"cccc","W","w"],[-12.2,-9.55,"ccpc","A","w"],[-9.4,-6.75,"occc","A","w"],[-6.55,-3.65,"ccpocc","A","w"],[-3.4,-.05,"cccccc","A","w"],[.15,2.2,"cccc","A","w"],[2.45,7.05,"cccccccc","A","w"]],
    17:[[-26.5,-22,"copccccc","W","w"],[-21.75,-12.6,"cccccccccccccopcc","W","w"],[-12.4,-6.9,"ccpccgggg","W","w"],[-6.7,1.95,"opcccopcccopccop","W","w"],[2.15,6.55,"cccopccc","A","w"]]
  };
  FRONT[9]=FRONT[10]=[[-26.6,-22,"cBccBc","T","w"],[-21.85,-12.55,"cBccBccBccBc","T","w"],[-12.35,-6.8,"cDccDc","T","w"],[-6.5,2.2,"cBccBccBccBc","T","w"],[2.45,7.05,"cBccBc","T","w"]];
  const F=wall([-26.8,ZF],[7.2,ZF]),X=x=>x+26.8,back=.11,led=[M.amber,M.tube];
  // The lamp tubes lie end to end under each sill; amber and white take turns at the top, below they have faded alike.
  const lamps=(w,y,n,x0,x1)=>{const k=Math.round((x1-x0)/1.06);for(let i=0;i<k;i++){const m=n<8?M.faded:led[Math.floor(Math.abs(Math.sin(i*12.9898+n*78.233))*9)%(n>14?2:3)?1:0];w.bar(body,n<11&&i%7?M.faded:m,X(x0)+i*(x1-x0)/k+.02,X(x0)+(i+1)*(x1-x0)/k-.02,y-.03,y+.045,0,.07,false);}};
  function storey(n,w,x0,x1,lo,hi,sill,seat){
    w.pane(body,M.shadow,X(x0),X(x1),L[n]-.05,sill,.012);lamps(w,L[n],n,x0,x1);
    w.bar(body,n===3?M.plain:M.course,X(x0)-.06,X(x1)+.06,n===3?12.56:sill,lo,-back,.13);
    w.bar(body,M.course,X(x0)-.02,X(x1)+.02,hi+.03,hi+.17,-back,.075);
    const cells=FRONT[n].map(u=>[X(u[0]),X(u[1]),u]);
    const v=wall([w.at(0,0,-back)[0],w.at(0,0,-back)[2]],[w.at(w.len,0,-back)[0],w.at(w.len,0,-back)[2]]);
    v.pierced(body,seat,X(x0),X(x1),lo,hi+.03,[[lo+.005,hi-.01,cells]],.14,([a,b,u],y0,y1)=>unit(body,v,a,b,u[2],u[3],u[4],u[5]?y0+.2:y0,u[5]?y0+.2+u[5]:y1,-.14,n));
  }
  F.pane(body,M.brick,0,F.len,11.55,L[3]-.05);
  F.bar(body,M.pale,-.04,F.len+.04,11.43,11.55,0,.12);F.bar(body,M.plain,0,F.len,SOFFIT,11.43,-.02,.05);
  storey(3,F,-26.8,7.2,12.95,14.25,12.45,M.brick);
  for(let n=4;n<17;n++){const lo=L[n]+.24,hi=L[n]+1.46,top=n===4?14.42:L[n-1]+1.63;
    F.pane(body,M.brick,0,F.len,top,L[n]-.05);storey(n,F,-26.8,7.2,lo,hi,L[n]+.1,M.brick);}
  for(const [a,b] of [[-.03,.17],[F.len-.17,F.len+.03]])F.bar(body,M.plain,a,b,11.55,52.2,-.12,.09);
  // the 17th storey stands back behind the head of the 16th, under a thin eave
  F.bar(body,M.plain,-.03,F.len+.03,52.18,52.42,-.75,.06);
  const S=wall([-26.8,Z17],[7.2,Z17]);
  S.pane(body,M.plain,.1,S.len-.3,52.42,L[17]-.05);storey(17,S,-26.7,6.9,54.02,55.14,53.91,M.plain);
  S.pane(body,M.plain,.1,S.len-.3,55.3,55.42);S.bar(body,M.course,-.02,S.len+.02,55.08,55.42,.28,.46);S.flat(body,M.hood,-.02,S.len+.02,55.4,-2.2,.46);
  for(const t of [.1,S.len-.34])S.bar(body,M.plain,t,t+.24,52.42,55.4,-.2,.2);

  // ---- the blocks behind: outlines from the record, clockwise or not; the front of block A is above.
  const A=[[-26.8,50.3],[-26.8,39.8],[-17.2,39.8],[-17.2,35],[-25.3,35],[-25.3,24.5],[5.7,24.5],[5.7,35],[-2,35],[-2,39.8],[7.2,39.8],[7.2,50.3]];
  const BC=[[-25.2,.2],[-19.8,.2],[-19.8,-5],[-21.4,-5],[-21.4,-14.1],[-19.7,-14.1],[-19.7,-19.3],[-25.2,-19.3],[-25.2,-29.4],[-20.1,-29.4],[-20.1,-32.7],[-3.2,-32.7],[-3.2,-29.4],[1.1,-29.4],[1.1,-19.3],[-3.7,-19.3],[-3.7,-14.1],[-2.1,-14.1],[-2.1,-5],[-3.9,-5],[-3.9,.2],[.7,.2],[.7,10.2],[-4.1,10.2],[-4.1,12.8],[-2.4,12.8],[-2.4,19.8],[-22,19.8],[-22,12.8],[-19.4,12.8],[-19.4,10.2],[-25.2,10.2]];
  const DE=[[4.9,.3],[9.6,.3],[9.6,-4.9],[7.9,-4.9],[7.9,-14],[9.6,-14],[9.6,-19.2],[4.9,-19.2],[4.9,-29.3],[9.3,-29.3],[9.3,-32.6],[26.1,-32.6],[26.1,-29.2],[31.2,-29.2],[31.2,-19.2],[25.7,-19.2],[25.7,-14],[27.3,-14],[27.3,-4.9],[25.5,-4.9],[25.5,.3],[30.9,.3],[30.9,10.4],[25.3,10.4],[25.3,13],[27,13],[27,20],[7.3,20],[7.3,12.9],[9.9,12.9],[9.9,10.3],[4.9,10.3]];
  const edges=poly=>{const area=poly.reduce((s,[x,z],i)=>{const [u,v]=poly[(i+1)%poly.length];return s+x*v-z*u;},0),p=area>0?[...poly].reverse():poly;return p.map((a,i)=>[a,p[(i+1)%p.length]]);};
  // the lot's own line, and polygons drawn in a little so that a slab's edge never lies in the face of a wall
  const LOT=[[-26.7,-34.3],[.5,-34.2],[.5,-32.7],[5.1,-32.7],[5.1,-34.2],[32.7,-34.2],[32.7,-16.1],[31.4,-16.1],[31.4,-8],[32.7,-8],[32.7,3.2],[30.9,3.2],[30.9,10.4],[32.7,10.4],[32.7,25],[7.2,25],[7.2,ZS],[-26.8,ZS],[-26.8,10.2],[-25.2,10.2],[-25.2,3.1],[-26.7,3.1],[-26.8,-7.2],[-25.3,-7.2],[-25.3,-15.2],[-26.8,-15.2]];
  const inset=(poly,d)=>{const e=edges(poly);return e.map(([p,q],i)=>{const [o]=e[(i+e.length-1)%e.length],n=(a,b)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]);return [-(b[1]-a[1])/l,(b[0]-a[0])/l];},u=n(o,p),v=n(p,q),k=-d/(1+u[0]*v[0]+u[1]*v[1]);return [p[0]+(u[0]+v[0])*k,p[1]+(u[1]+v[1])*k];});};
  const flush=(p,q)=>{const m=[(p[0]+q[0])/2,(p[1]+q[1])/2],v=Math.abs(p[0]-q[0])<.01?0:1;return edges(LOT).some(([a,b])=>Math.abs(a[v]-b[v])<.01&&Math.abs(a[v]-m[v])<.4&&(m[1-v]-a[1-v])*(m[1-v]-b[1-v])<0);};
  const rand=hk.rng(19610),racks=[],walls=[];
  function flats(w,a,b,lo,count,top=WALL){
    // Windows in upright rows: the same opening on each storey, no two filled alike; about half have a cooler on the sill.
    const cells=[];for(let i=0;i<count;i++){const c=a+(i+.5)*(b-a)/count,h=Math.min(.98,(b-a)/count*.36)*(.8+.35*rand());cells.push([c-h,c+h]);}
    w.pierced(body,M.side,a,b,lo,top,Array.from({length:15},(_,i)=>[L[i+3]+(i?.25:.6),L[i+3]+(i?1.5:1.85),cells]),.16,([p,q],y0,y1)=>{
      const r=rand(),kind=r<.52?"K":r<.7?"G":r<.84?"W":r<.93?"B":"A",m=r<.8?M.white:M.alu,n=q-p>1.3?3:2;
      w.pane(body,PANE[kind],p,q,y0,y1,-.16);
      for(const [s,e,u,v] of [[p,q,y0,y0+.06],[p,q,y1-.06,y1],[p,p+.06,y0+.06,y1-.06],[q-.06,q,y0+.06,y1-.06],[p+.06,q-.06,y1-.42,y1-.37]])w.pane(body,m,s,e,u,v,-.105);
      for(let i=1;i<n;i++)w.pane(body,m,p+(q-p)*i/n-.025,p+(q-p)*i/n+.025,y0+.06,y1-.42,-.105);
      w.bar(body,M.hood,p-.08,q+.08,y0-.1,y0,0,.1,false);
      if(rand()<.52){const t=p+.36+rand()*(q-p-.72),y=y0+.24,[x,,z]=w.at(t,y,.16);box(body,M.ac,x,y,z,.62,.42,.66,w.turn);if(!far)racks.push([w,t,y,.5]);}
    });
    walls.push([w,a,b]);
  }
  function tower(poly,skip=()=>false){
    for(const [p,q] of edges(poly)){const w=wall(p,q);
      const lo=flush(p,q)?12.92:POD;
      if(!skip(p,q)){if(w.len>2.4)flats(w,0,w.len,lo,Math.max(1,Math.round(w.len/(w.len>12?2.7:2.9))));else w.pane(body,M.side,0,w.len,lo,WALL);}
      w.pane(roof,M.cope,.2,w.len-.2,TOP,WALL,-.2);w.flat(roof,M.cope,-.02,w.len+.02,WALL,-.22,.03);w.pane(roof,M.cope,-.02,w.len+.02,WALL-.14,WALL,.03);}
  }
  const front=(p,q)=>p[1]>50&&q[1]>50;
  tower(A.map(([x,z])=>[x,z>50?47.5:z]),(p,q)=>p[1]>47&&q[1]>47);
  // the front plate's own two ends, up to the eave
  for(const [x,s] of [[-26.8,-1],[7.2,1]]){const w=s<0?wall([x,47.5],[x,ZF]):wall([x,ZF],[x,47.5]);w.pane(body,M.side,0,w.len,SOFFIT,52.42);const v=s<0?wall([x,47.5],[x,Z17]):wall([x,Z17],[x,47.5]);v.pane(body,M.side,0,v.len,52.42,55.4);}
  {const w=wall([-26.8,47.5],[7.2,47.5]);w.pane(roof,M.cope,0,w.len,55.42,WALL);}
  tower(BC);tower(DE);

  // ---- roofs, laid out on the panorama of 2013 turned flat
  const flat=(m,x0,x1,z0,z1,y=TOP)=>face(roof,m,[x0,y,z1],[x1,y,z1],[x1,y,z0],[x0,y,z0]);
  slab(roof,M.screed,inset(A.map(([x,z])=>[x,z>50?47.5:z]),.09),TOP-.2,.2);slab(roof,M.clay,inset(BC,.09),TOP-.2,.2);slab(roof,M.clay,inset(DE,.09),TOP-.2,.2);
  const raised=(x0,x1,z0,z1,h=.95,m=M.deck)=>{box(roof,m,(x0+x1)/2,TOP+h/2+.03,(z0+z1)/2,x1-x0,h-.06,z1-z0);box(roof,M.cope,(x0+x1)/2,TOP+h,(z0+z1)/2,x1-x0+.3,.1,z1-z0+.3);};
  const lay=(m,x0,x1,z0,z1)=>box(roof,m,(x0+x1)/2,TOP+.04,(z0+z1)/2,x1-x0,.08,z1-z0);
  // light wells: a dark shaft inside a low kerb, railed round
  const wells=[[-22,-19,42.4,45.5],[-14.5,-12.3,41.5,45],[-8,-5.5,41.5,44.4],[-1,2,42.4,45.4],[-18.8,-16.2,28.7,33.6],[-5.6,-3.6,28.7,33.6],[-11.3,-7.4,4.8,8.4],[-17.4,-14.1,-28,-24.6],[-5.2,-2.5,-27.4,-23.8],[9.4,13.2,4.8,8.9],[8.4,10.9,-24.6,-20.2],[21.6,24.3,-24.8,-19.6]];
  for(const [x0,x1,z0,z1] of wells){flat(M.dim,x0,x1,z0,z1,TOP+.12);for(const [x,z,w,d] of [[(x0+x1)/2,z0,x1-x0+.3,.16],[(x0+x1)/2,z1,x1-x0+.3,.16],[x0,(z0+z1)/2,.16,z1-z0],[x1,(z0+z1)/2,.16,z1-z0]])box(roof,M.cope,x,TOP+.19,z,w,.38,d);
    for(const h of far?[1.1]:[.62,1.1]){beam(roof,M.pipe,[x0,TOP+h,z0],[x1,TOP+h,z0],.05);beam(roof,M.pipe,[x0,TOP+h,z1],[x1,TOP+h,z1],.05);beam(roof,M.pipe,[x0,TOP+h,z0],[x0,TOP+h,z1],.05);beam(roof,M.pipe,[x1,TOP+h,z0],[x1,TOP+h,z1],.05);}
    for(const x of [x0,x1])for(const z of [z0,z1])box(roof,M.pipe,x,TOP+.6,z,.06,1.1,.06);}
  raised(-15.2,-10.3,28.2,33.9);raised(-16.6,-11.7,2.7,11.8);raised(-13.5,-9.7,-30.2,-21.6);raised(15.9,20.9,4.4,13.1);raised(16.7,21.1,-26.7,-16.6);
  raised(-9.4,-2.4,-13.6,-10,1.7,M.shed);raised(-7.4,-3.9,-8.2,-5.2,1.5,M.shed);
  for(const [x0,x1,z0,z1] of [[-12.2,-3.9,-19,-14.3],[-19.6,-13,-14,-5.2],[-10.6,-4.2,-4.6,-.2],[-7.4,.5,-29.2,-19.5]])lay(M.screed,x0,x1,z0,z1);
  for(const [x0,x1,z0,z1,h] of [[8.1,14,-12.6,-8.6,.7],[8.1,14,-7.6,-3,.5],[16.4,19.6,-12,-2,.6],[21,25.4,-12.2,-2.2,.7]])raised(x0,x1,z0,z1,h);
  // two bridges of pipes across the courts
  box(roof,M.cope,-14,TOP-2.2,22.15,.8,.5,4.7);box(roof,M.cope,2.8,TOP-1.4,6,4.3,.5,.7);
  // dishes: the great mesh one on block B, white ones at the waist of C, two on A
  const bowl=new T.SphereGeometry(1,far?14:26,far?5:9,0,Math.PI*2,0,.62),mesh=std("#5b6066",.7,.3,{side:T.DoubleSide,transparent:true,opacity:.62}),paleDish=std("#d6d7d6",.6,0,{side:T.DoubleSide});
  for(const [x,z,r,m,yaw,h] of [[-13.4,7.2,2.4,mesh,2.2,1.5],[-14.8,-15.4,1.7,paleDish,-.9,1.6],[-10.6,-17.4,1.6,paleDish,-.7,1.6],[-9.9,-28.4,1.05,mesh,-.8,1.5],[-14.6,32.2,.75,paleDish,-.6,1.7],[-13.5,31,.6,paleDish,-.7,1.6]]){
    const d=new T.Mesh(bowl,m),k=r/Math.sin(.62);d.scale.setScalar(k);d.rotation.set(-2.25,yaw,0,"YXZ");d.position.set(x,TOP+h,z);d.translateY(-k*.9);roof.add(d);beam(roof,M.pipe,[x,TOP,z],[x,TOP+h,z],.12);}

  // ---- podium: three storeys to the lot line, the shop front standing 2.8 m back under the overhang
  for(const [p,q] of edges(LOT)){if(p[1]===ZS&&q[1]===ZS)continue;const w=wall(p,q);
    if(w.len<4)w.pane(base,M.podium,0,w.len,0,12.9);
    else{const n=Math.max(1,Math.round(w.len/5)),cells=Array.from({length:n},(_,i)=>{const c=(i+.5)*w.len/n;return [c-.8,c+.8];});
      w.pierced(base,M.podium,0,w.len,0,12.9,[[5.6,6.7,cells],[8.9,10.1,cells]],.18,([a,b],y0,y1)=>{w.pane(base,PANE.K,a,b,y0,y1,-.18);for(const t of [a,(a+b)/2-.03,b-.06])w.pane(base,M.alu,t,t+.06,y0,y1,-.12);});}
    w.flat(base,M.cope,0,w.len,12.9,-.25,.02);w.pane(base,M.podium,0,w.len,POD,12.9,-.25);}
  slab(base,M.screed,inset(LOT,.12),POD-.12,.12);
  const P=wall([-26.8,ZS],[7.2,ZS]),px=(m,x0,x1,y0,y1,d=0)=>P.pane(base,m,X(x0),X(x1),y0,y1,d),pb=(m,x0,x1,y0,y1,d0,d1)=>P.bar(base,m,X(x0),X(x1),y0,y1,d0,d1);
  P.flat(base,M.soffit,0,P.len,SOFFIT,0,2.62);pb(M.chrome,-26.8,7.2,SOFFIT-.02,11.3,2.62,2.78);
  for(let i=0;i<9;i++)pb(M.shadow,-25+i*3.9,-24.93+i*3.9,SOFFIT-.03,SOFFIT,.2,2.6);

  // ---- signs. One picture holds them all; sizes are the photographs', the pen counts in centimetres.
  const signs=[],goods=[],hei='"Noto Sans HK","PingFang HK","Microsoft JhengHei",sans-serif',kai='"LXGW WenKai","KaiTi","Kaiti TC",serif';
  const say=(c,text,x,y,size,color,{font=hei,weight=700,max=0,align="center",tall=1,slant=""}={})=>{c.save();c.translate(x,y);c.scale(1,tall);c.fillStyle=color;c.font=`${slant} ${weight} ${size}px ${font}`;c.textAlign=align;c.textBaseline="middle";if(max)c.fillText(text,0,0,max);else c.fillText(text,0,0);c.restore();};
  const down=(c,text,x,y,size,color,more={})=>[...text].forEach((s,i)=>say(c,s,x,y+i*size*1.06,size,color,more));
  // quad: four corners, lower left first, or [x0,x1,y0,y1,z] on the front
  const sign=(q,paint,lit=true,share=1)=>{const p=q.length===5?[[q[0],q[2],q[4]],[q[1],q[2],q[4]],[q[1],q[3],q[4]],[q[0],q[3],q[4]]]:q,d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);signs.push({p,paint,lit,w:d(p[0],p[1]),h:d(p[0],p[3]),share});return signs.at(-1);};
  const K={over,ALONG,kit,T,hk,root,far,onMap,Z17,M,PANE,std,clad,rooms,wall,unit,L,TOP,WALL,POD,SOFFIT,ZF,ZS,X,P,F,px,pb,sign,signs,goods,say,down,hei,kai,racks,walls,grilles,fans,wells,LOT,edges,rand,lit:null,plain:null};
  window.chungkingStreet(K);

  // the signs' picture, packed in shelves
  {const D=far?34:132,W=far?1024:2048,order=[...signs].sort((a,b)=>b.h*b.share-a.h*a.share);let x=2,y=2,row=0;
    for(const s of order){s.k=Math.min(D*s.share,(W-8)/s.w);const w=Math.ceil(s.w*s.k),h=Math.ceil(s.h*s.k);if(x+w+4>W){x=2;y+=row+4;row=0;}s.x=x;s.y=y;s.pw=w;s.ph=h;x+=w+4;row=Math.max(row,h);}
    const H=Math.ceil((y+row+4)/64)*64,map=hk.canvas(W,H,c=>{for(const s of order){c.save();c.beginPath();c.rect(s.x-1,s.y-1,s.pw+2,s.ph+2);c.clip();c.translate(s.x,s.y);c.scale(s.k/100,s.k/100);s.paint(c,s.w*100,s.h*100);c.fillText("  ",0,0);c.restore();}}); // the blank keeps one sign apart from the next in the list of wording for reviewers
    map.anisotropy=8;
    for(const on of [true,false,"glow"]){const pos=[],uv=[];for(const s of order)if(s.lit===on){const a=s.x/W,b=(s.x+s.pw)/W,t=1-s.y/H,u=1-(s.y+s.ph)/H,q=[[a,u],[b,u],[b,t],[a,t]];for(const i of [0,1,2,0,2,3]){pos.push(...s.p[i]);uv.push(...q[i]);}}
      const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(pos,3));g.setAttribute("uv",new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
      const m=std("#ffffff",.5,0,{map,side:T.DoubleSide,...(on?{emissive:"#ffffff",emissiveMap:map,emissiveIntensity:on==="glow"?.95:.34}:{}),...(on===true?{}:{alphaTest:.45})});if(pos.length)base.add(new T.Mesh(g,m));K[on==="glow"?"glow":on?"lit":"plain"]=m;}}

  // ---- ground. On the map the street itself is drawn from its measured kerbs (src/districts/ground/tst.js).
  slab(ground,M.pave,[[-29.7,-37],[36,-37],[36,26.5],[10.5,26.5],[10.5,onMap?48.3:57.35],[-29.7,onMap?48.3:57.35]],-.2,.205);

  const close=!far&&window.chungkingDetails?window.chungkingDetails(K):null;
  // Night (2018, 2023): shop signs, screen and stair wells glow; the lamp lines under the sills were dark (January 2023).
  root.userData.setPreviewView=view=>{
    const night=view==="night";hk.strength.value=night?.14:1;if(rooms)rooms.night.value=night?1:0;
    K.lit.emissiveIntensity=night?1.15:.34;K.glow.emissiveIntensity=night?1.5:.95;M.lamp.emissiveIntensity=night?1.5:.95;M.ceil.emissiveIntensity=night?.6:.16;M.wallIn.emissiveIntensity=night?.5:.10;
    close?.setNight(night);
  };
  const view={
    orbit:{target:[-1,27,6],theta:.54,phi:1.12,span:98,frameWidth:112},
    nathan:{target:[-9.8,27,48],theta:.02,phi:1.45,distance:78,fieldOfView:48},
    entrance:{target:[-5,3.3,47],theta:-.05,phi:1.52,distance:13.5,fieldOfView:46},
    cke:{target:[-11.4,4.6,47],theta:.2,phi:1.49,distance:17,fieldOfView:48},
    alley:{target:[-28,7,38],theta:-.16,phi:1.50,distance:25,fieldOfView:48},
    blocks:{target:[1,30,-4],theta:2.42,phi:1.06,span:102,frameWidth:118},
    roofs:{target:[1,54,6],theta:-.55,phi:.62,span:98,frameWidth:112},
    night:{target:[-9.8,22,48],theta:.14,phi:1.46,distance:68,fieldOfView:50,lightScale:[.24,.32,.20],exposure:1.22,note:"重慶大廈彌敦道夜景 · 招牌、LED 屏與商場燈光；外牆燈管照 2023 年 1 月照片沒有亮"}
  };
  // rooms and weather look for real meshes, which done() only makes just before it calls finish
  if(close){const finish=hk.finish;hk.finish=()=>{close.dress();finish();};}
  return done(view);
};
