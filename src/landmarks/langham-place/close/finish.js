// Close finishes for Langham Place, worked out in metres in the shader so they stay sharp underfoot:
// coursed sandstone with stains, sheet steel and louvres, brick paving, worn road, split stone, grass.
// Colours were read from the photographs of 2022, 2025 and 2026 named in the notes.
window.langhamPlaceFinish=(kit,S)=>{
  const {hk}=kit;
  const street=window.HK_PROPS.street({hk,detail:S.detail,
    // The foot of a column keeps the upright tones of the street behind the viewer instead of an even grey.
    ground:"float ga=atan(r.x,r.z),gv=hsValue(vec2(ga*2.6,3.))*.6+hsValue(vec2(ga*7.,9.))*.4;c*=mix(.38,1.55,smoothstep(.22,.78,gv));c=mix(c,vec3(.17,.115,.09),.5*smoothstep(3.,.4,t));"});
  // Stone and paint keep their own colour in shade; the blue sky light of the scene would tint them.
  const HOLD="float lum0=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.85);";
  const HEAD="vec3 n=lpN;vec2 q=lpFace(hkPos,n);float fw=max(length(fwidth(q))*.7,1e-4),near=1.-smoothstep(.004,.03,fw);";
  const DECL=S.LP+`
    // Distance to the joints of a running bond, and the number of the block.
    vec3 lpBond(vec2 q,vec2 s,out vec2 id){vec2 g=q/s;float row=floor(g.y);g.x+=mod(row,2.)*.5+.13*lpH(vec2(row,2.));id=vec2(floor(g.x),row);vec2 f=fract(g),d=min(f,1.-f)*s;return vec3(d,min(d.x,d.y));}
    float lpLine(float d,float w,float fw){return (1.-smoothstep(w*.5,w*.5+fw,d))*min(1.,w/fw+.06);}`;
  const own=(m,key,color,body,{rough=.8,metal=0}={})=>{
    if(!m) return;
    m.map=null;m.roughnessMap=null;m.color.set(color);m.roughness=rough;m.metalness=metal;
    hk.shader(m,"lp-"+key,HEAD+HOLD+body,S.eyes,DECL);
  };
  // ---- Sandstone: blocks 1.2 by 0.6 m, sawn, rose to buff, veined; rain runs and a dark foot along each lip.
  const stone=`
    // Doorways of the two bridges.
    if(hkPos.x>-13.&&hkPos.x<-3.&&((abs(hkPos.z+.7)<2.3&&hkPos.y>12.15&&hkPos.y<16.75)||(abs(hkPos.z-22.04)<2.3&&hkPos.y>6.95&&hkPos.y<11.55)))discard;
    if(length(n.xz)>.5)q.y=hkPos.y; // courses keep the same height across every fold
    vec2 id;vec3 j=lpBond(q,vec2(1.2,.6),id);float h=lpH(id),h2=lpH(id+31.);
    vec3 c=mix(vec3(.95,.94,.92),vec3(1.07,1.05,1.02),h);
    c*=mix(vec3(1.),vec3(1.03,.96,.91),step(.72,h2)*.7);
    vec2 v=q+vec2(lpV(q*1.3+h*9.),lpV(q*1.1+h2*9.))*.7;
    float vein=lpV(vec2(v.x*1.1,v.y*7.)+h*40.),fine=lpV(q*vec2(13.,38.)+h*20.);
    c*=.90+.17*vein+near*.10*(fine-.5);
    c=mix(c,c*vec3(.80,.66,.55),smoothstep(.70,.95,vein*.7+lpV(v*3.)*.35)*.55);
    float run=smoothstep(.48,.85,lpV(vec2(q.x*2.3,q.y*.10))*.6+lpV(vec2(q.x*7.,q.y*.22))*.45);
    c*=1.-.20*run*smoothstep(.2,.9,lpV(q*.13+5.));
    c*=.90+.20*lpV(q*.21+2.);
    c*=mix(vec3(1.),vec3(.70,.64,.57),smoothstep(.2,.95,-n.y)*.55);
    outgoingLight*=c*(1.-.50*lpLine(j.z,.010,fw))*(1.+.07*near*(1.-smoothstep(.0,.03,j.z))*step(.009,j.z));`;
  S.stone.forEach((m,i)=>own(m,"stone-"+i,i?0xcbbbaa:0xc3b2a0,stone,{rough:.86}));
  own(S.patch,"patch",0x7d6a55,`
    vec2 id;vec3 j=lpBond(q,vec2(.6,.6),id);vec2 g=abs(fract(q/.6)-.5)*.6;float h=lpH(floor(q/.6));
    outgoingLight*=(.72+.42*h+.16*lpV(q*vec2(9.,21.)))*(1.-.6*lpLine(.3-max(g.x,g.y),.014,fw));`,{rough:.7});
  own(S.roundStone,"round",0xb09c84,`
    float h=.5+.5*(lpH(floor(vec2(atan(n.x,n.z)/3.1416,hkPos.y/1.05))+hkPos.z*0.)-.5),j=abs(fract(hkPos.y/1.05)-.5)*1.05,v=abs(fract(atan(n.x,n.z)/3.1416)-.5)*1.6;
    outgoingLight*=(.84+.26*h)*(1.-.6*lpLine(.525-j,.014,fw))*(1.-.5*lpLine(v,.012,fw))*mix(.72,1.,smoothstep(0.,.5,hkPos.y));`,{rough:.85});
  // ---- Steel.
  street.steel(S.column,{tint:[.62,.60,.575],blur:.085,wave:.03,grain:.5,key:"lp-column",
    body:"{float y=hkPos.y,f=max(fwidth(y),1e-4);float d=abs(fract((y+.3)/3.15)-.5)*3.15;hsJoint(1.575-d,.018,f)}"});
  own(S.panel,"panel",0xa9a8a5,`
    vec2 s=vec2(1.24,1.24),g=q/s,id=floor(g),f=fract(g),d=min(f,1.-f)*s;vec3 ray=lpRay();
    vec3 r=reflect(ray,normalize(n+(vec3(lpH(id),lpH(id+3.),lpH(id+5.))-.5)*.035));
    float sheen=.5+.5*lpV(vec2(atan(r.x,r.z)*2.2,r.y*3.)+4.);
    outgoingLight*=(.84+.30*sheen)*(.965+.07*lpH(id+9.))*(1.+near*.05*(lpV(vec2(q.x*1.5,q.y*260.))-.5));
    outgoingLight*=1.-.72*lpLine(min(d.x,d.y),.016,fw);outgoingLight*=1.-.10*smoothstep(.5,.9,lpV(vec2(q.x*3.,q.y*.15)));`,{rough:.45,metal:.25});
  own(S.podium,"podium",0xb4b1a9,`
    vec2 s=vec2(1.5,.9),g=q/s,id=floor(g),f=fract(g),d=min(f,1.-f)*s;
    outgoingLight*=(.92+.12*lpH(id)+.06*lpV(q*.5))*(1.-.5*lpLine(min(d.x,d.y),.014,fw))*(1.-.16*smoothstep(.5,.9,lpV(vec2(q.x*2.6,q.y*.14))));`);
  for(const [m,key,color,pitch] of [[S.louver,"louver",0xa39f96,.16],[S.darkLouver,"dark-louver",0x3c3736,.15]]) own(m,key,color,`
    float k=fract(hkPos.y/${pitch.toFixed(2)}),f=fwidth(hkPos.y)/${pitch.toFixed(2)},b=mix(smoothstep(0.,.12,k)*(1.-smoothstep(.55,.78,k)),.52,smoothstep(.25,.8,f));
    float jx=abs(fract(q.x/2.4)-.5)*2.4;
    outgoingLight*=mix(.22,1.12,b)*(.93+.12*lpH(vec2(floor(q.x/2.4),floor(hkPos.y/3.))))*(1.-.5*lpLine(1.2-jx,.03,fw));`,{rough:.5,metal:.2});
  own(S.rail,"rail",0x8d9296,`outgoingLight*=.92+.16*smoothstep(-.4,.8,n.y);`,{rough:.4,metal:.35});
  own(S.soffit,"soffit",0x8b8d8d,`vec2 s=vec2(1.2,2.7),g=hkPos.xz/s,f=fract(g),d=min(f,1.-f)*s;outgoingLight*=(.95+.08*lpH(floor(g)))*(1.-.6*lpLine(min(d.x,d.y),.018,fw));`,{rough:.6,metal:.15});
  own(S.bridge,"bridge",0x45433a,`
    vec2 w=hkPos.xz,g=w/vec2(1.2,1.2),f=fract(g),d=min(f,1.-f)*1.2;float h=lpH(floor(g)),v=lpV(w*vec2(1.6,5.)+h*9.)*.6+lpV(w*7.+h*4.)*.4;
    outgoingLight*=mix(vec3(.62,.66,.56),vec3(1.22,1.12,.92),v)*(.86+.2*h)*(1.-.4*lpLine(min(d.x,d.y),.008,fw));`,{rough:.25,metal:.05});
  // ---- Hotel stone: cream slabs with grey-brown drift (the 555 plaque, 2025-11-07).
  own(S.travertine,"travertine",0xd9c7b0,`
    vec2 s=vec2(1.8,1.22),g=q/s,id=floor(g),f=fract(g),d=min(f,1.-f)*s;float h=lpH(id);
    float drift=lpV(vec2(q.x*1.6+lpV(q*2.)*1.4,q.y*6.+q.x*1.2)+h*17.),hair=lpV(vec2(q.x*7.,q.y*42.+q.x*9.)+h*9.);
    outgoingLight*=(.94+.08*h)*(1.-.16*smoothstep(.55,.9,drift)-.10*near*smoothstep(.66,.9,hair))*(1.-.55*lpLine(min(d.x,d.y),.012,fw));`,{rough:.42});
  // Rose granite of the garden walls and piers, split-faced (2022-12-17, 2026-06-25).
  own(S.split,"split",0xbda598,`
    vec2 id;vec3 j=lpBond(q,vec2(.62,.31),id);float h=lpH(id);
    float rock=lpV(q*vec2(9.,13.)+h*30.)*.6+lpV(q*31.+h*7.)*.4,mica=lpH(floor(q*170.));
    vec3 c=mix(vec3(.80,.76,.74),vec3(1.18,1.05,.99),h)*(.80+.36*rock);
    c*=1.+near*.22*(mica-.5);c=mix(c,c*vec3(.62,.62,.58),smoothstep(.55,.85,lpV(vec2(q.x*1.7,q.y*.5)+6.))*.5);
    outgoingLight*=c*(1.-.52*lpLine(j.z,.013,fw));`,{rough:.92});
  // Podium walls of the hotel: beige blocks about 0.9 by 0.6 m, joints in line (ref 27).
  own(S.ashlar,"ashlar",0xb7a48b,`
    vec2 s=vec2(.9,.6),g=q/s,id=floor(g),f=fract(g),d=min(f,1.-f)*s;float h=lpH(id),rock=lpV(q*vec2(7.,9.)+h*30.)*.6+lpV(q*27.+h*7.)*.4;
    outgoingLight*=mix(vec3(.84,.82,.80),vec3(1.10,1.06,1.02),h)*(.86+.24*rock)*(1.-.16*smoothstep(.5,.9,lpV(vec2(q.x*2.1,q.y*.2))))*(1.-.5*lpLine(min(d.x,d.y),.014,fw));`,{rough:.9});
  own(S.wall,"wall",0x6d675e,`
    vec2 id;vec3 j=lpBond(q,vec2(.9,.14),id);float h=lpH(id);
    vec3 c=mix(vec3(.60,.62,.62),vec3(1.32,1.22,1.08),h)*(.66+.62*lpV(q*vec2(8.,26.)+h*30.));
    c=mix(c,vec3(.42,.50,.33),smoothstep(.52,.86,lpV(q*vec2(1.3,.8)+9.)*.7+lpV(q*7.)*.3)*.55);
    outgoingLight*=c*(1.-.85*lpLine(j.y,.022,fw))*(1.-.5*lpLine(j.x,.01,fw));`,{rough:.95});
  own(S.terrace,"terrace",0x9a968c,`
    vec2 id;vec3 j=lpBond(q,vec2(.6,.3),id);float h=lpH(id);
    vec3 c=vec3(.82+.26*h)*(.86+.24*lpV(q*vec2(1.1,.9)))*(1.+near*.16*(lpH(floor(q*150.))-.5));
    c=mix(c,vec3(.44,.47,.38),smoothstep(.55,.85,lpV(q*.8+3.)*.6+lpV(q*5.)*.4)*.6);
    outgoingLight*=c*(1.-.6*lpLine(j.z,.012,fw));`,{rough:.95});
  own(S.concrete,"concrete",0x8b8880,`
    vec3 w=hkPos;float cloud=(lpV(w.xz*.9+w.y*.7)+lpV(w.xy*1.1+w.z*.6+4.)+lpV(w.zy*1.0+w.x*.8+9.))/3.,fineC=(lpV(w.xz*7.+w.y*5.)+lpV(w.xy*7.+w.z*6.))*.5,pit=lpV(w.xz*31.+w.y*27.);
    outgoingLight*=vec3(.70+.52*cloud)*(.93+.14*fineC)*(1.+near*.10*(pit-.5));`,{rough:.9});
  // Pond: shallow and nearly black, with sky, wall and stair broken by small ripples (2013, 2022).
  own(S.pond,"pond",0x0a0e0d,`
    vec3 ray=lpRay();vec2 w=hkPos.xz;vec3 up=normalize(vec3((lpV(w*2.3)-.5)*.09+(lpV(w*7.)-.5)*.04,1.,(lpV(w*2.3+7.)-.5)*.09+(lpV(w*7.+3.)-.5)*.04)),rr=reflect(ray,up);
    float el=rr.y/max(length(rr.xz),.05),az=atan(rr.x,rr.z);vec3 wallc=mix(vec3(.10,.095,.085),vec3(.075,.105,.05),smoothstep(.4,.65,lpV(vec2(az*3.,2.))))*(.6+.8*lpV(vec2(az*9.,el*6.)));
    vec3 mir=mix(wallc,lpSky(rr)*1.25,smoothstep(.45,1.1,el+.5*lpV(vec2(az*2.,5.))));
    outgoingLight=vec3(.010,.014,.013)*(.7+.6*lpV(w*1.7))+mir*(.09+.7*pow(1.-abs(dot(ray,up)),4.))*hkStrength;`,{rough:.2});
  // ---- Brick pavers 200 by 100 mm, tan-brown at Argyle Street, grey-brown along Shanghai Street; gum, damp, lifted patches.
  const brick=(a,b,turn)=>`
    vec2 w=hkPos.xz${turn?".yx":""},id;bool band=mod(floor(w.x/3.4),4.)<1.;vec3 j=lpBond(band?w.yx:w,vec2(.205,.103),id);float h=lpH(id),h2=lpH(id+40.);
    vec3 c=mix(vec3(${a}),vec3(${b}),h)*(.80+.40*lpV(w*vec2(.7,.5)+2.))*(.94+.12*h2);
    c*=1.+near*(.30*(lpV(w*90.)-.5)+.12*(lpH(floor(w*300.))-.5));
    c=mix(c,vec3(.10,.095,.09),lpLine(j.z,.006,fw)*.8);
    c*=1.-.35*step(.986,lpH(floor(w*6.)))*(1.-smoothstep(.02,.045,length(fract(w*6.)-.5)/6.))*near;
    // Trench repairs laid in newer, redder bricks.
    vec2 t=floor(w/vec2(2.6,1.9));c=mix(c,c*vec3(1.22,.93,.86),step(.93,lpH(t+11.))*.8);
    c*=.86+.18*lpV(w*2.3+7.);
    outgoingLight=c*lum0;`;
  own(S.plaza,"plaza",0xffffff,brick(".190,.128,.098",".142,.100,.080",false),{rough:.92});
  own(S.walk,"walk",0xffffff,brick(".142,.116,.102",".108,.094,.086",true),{rough:.92});
  own(S.kerb,"kerb",0x8d8b85,`float a=abs(n.x)>.5||abs(n.y)>.5?hkPos.z:hkPos.x,d=abs(fract(a/.92)-.5)*.92;
    outgoingLight*=(.84+.20*lpH(vec2(floor(a/.92+.5),3.))+near*.16*(lpH(floor((hkPos.xz+hkPos.y)*190.))-.5)+.12*(lpV(hkPos.xz*21.)-.5))*(1.-.6*lpLine(.46-d,.012,fw));`,{rough:.9});
  // ---- Road: grey asphalt over older concrete, tyre tracks, oil, cracks, trenches, a dirty gutter.
  own(S.road,"road",0xffffff,`
    vec2 w=hkPos.xz;bool cross=w.y>89.;vec2 r=cross?w:w.yx;float lane=r.y;
    float big=lpV(w*.16+3.),mid=lpV(w*1.1),grit=lpH(floor(w*140.)),stone1=lpV(w*70.);
    vec3 c=mix(vec3(.080,.079,.077),vec3(.124,.122,.117),big*.65+mid*.35);
    c*=1.+near*(.34*(grit-.5)+.30*(stone1-.5));
    float track=exp(-pow(abs(fract((lane+.2)/1.95)-.5)*3.2,2.));c*=mix(1.05,.86,track*.8);
    c*=1.-.28*smoothstep(.62,.9,lpV(vec2(r.x*.35,lane*2.6)+8.))*.8;
    // Reinstated trenches: straight edges, another black.
    vec2 cell=vec2(floor(r.x/11.),floor(lane/2.7)),pos=fract(vec2(r.x/11.,lane/2.7));float cut=step(.70,lpH(cell+5.))*step(.12,pos.x)*step(pos.x,.12+.7*lpH(cell+7.))*step(.14,pos.y)*step(pos.y,.86);
    c=mix(c,c*mix(vec3(.66),vec3(1.22),lpH(cell+9.)),cut);
    float edge=min(min(abs(pos.x-.12)*11.,abs(pos.x-.12-.7*lpH(cell+7.))*11.),min(abs(pos.y-.14),abs(pos.y-.86))*2.7);
    c*=1.-.55*lpLine(edge,.03,fw)*step(.70,lpH(cell+5.))*step(.11,pos.x)*step(pos.x,.13+.7*lpH(cell+7.))*step(.13,pos.y)*step(pos.y,.87);
    float crack=abs(lpV(w*vec2(.8,.55)+lpV(w*3.)*.35)-.5);c*=1.-.42*near*(1.-smoothstep(.002,.007+fw*.5,crack))*smoothstep(.5,.7,lpV(w*.2+20.));
    if(!cross){float g=min(abs(w.x+.1),abs(w.x-15.7));c*=mix(.72,1.,smoothstep(.05,.5,g));}
    vec3 ray=lpRay();float fres=pow(1.-abs(ray.y),5.);
    outgoingLight=c*lum0+vec3(.20,.24,.28)*fres*.35*hkStrength;`,{rough:.95});
  // ---- Grass: muted, clumped, thin and brown where people cut across.
  own(S.lawn,"lawn",0xffffff,`
    vec2 w=hkPos.xz;float a=lpV(w*.7),b=lpV(w*5.),blade=lpV(w*vec2(120.,46.)+b*9.),tuft=lpV(w*24.);
    vec3 c=mix(vec3(.052,.078,.026),vec3(.118,.142,.050),a*.45+b*.3+tuft*.25);
    c=mix(c,vec3(.150,.122,.074),smoothstep(.62,.86,lpV(w*.9+5.)*.65+b*.35)*.75);
    c*=1.+near*.75*(blade-.5)+.25*(tuft-.5);outgoingLight=c*lum0;`,{rough:.98});
  own(S.vault,"vault",0x737b88,`
    float s=abs(fract(hkPos.x/1.1)-.5)*1.1,t=abs(fract(hkPos.z/6.)-.5)*6.;
    outgoingLight*=(.92+.10*lpV(hkPos.xz*vec2(.6,.09))+.08*lpH(vec2(floor(hkPos.x/1.1+.5),floor(hkPos.z/6.+.5))))*(1.-.45*lpLine(.55-s,.05,fw))*(1.-.35*lpLine(3.-t,.04,fw));`,{rough:.55,metal:.2});
  // ---- Bronze (2021-09-02): slate-blue patina above the shins melting into dark polished red-brown, clouds of near-black
  // slate and of ochre in the brown, every edge a hand's breadth wide or more; long soft lights along the rod.
  own(S.bronze,"bronze",0xffffff,`
    vec3 ray=lpRay(),p3=hkPos;
    #define lpC(k,o) ((lpV(p3.xy*(k)+p3.z*(k)*.6+(o))+lpV(p3.zy*(k)+p3.x*(k)*.6+(o)*2.)+lpV(p3.xz*(k)+p3.y*(k)*.6+(o)*3.))/3.)
    float a=lpC(.8,3.),b=lpC(.55,11.),e=lpC(2.6,5.),high=smoothstep(1.0,3.9,hkPos.y+2.4*(a-.5));
    vec3 brown=mix(vec3(.034,.0085,.0055),vec3(.062,.030,.017),smoothstep(.30,.70,e*.35+b*.65));
    brown=mix(brown,vec3(.013,.017,.023),.92*smoothstep(.36,.66,lpC(.62,23.)*.8+e*.2));
    vec3 slate=mix(vec3(.030,.038,.047),vec3(.066,.082,.096),smoothstep(.2,.8,e*.5+a*.5)),c=mix(brown,slate,high);
    vec3 r=reflect(ray,n);float up=r.y+.10*sin(atan(r.x,r.z)*2.+1.),fr=pow(1.-abs(dot(n,ray)),4.);
    float light=.05*smoothstep(-.4,.2,up)+.24*smoothstep(-.05,.6,up)+.75*smoothstep(.45,1.02,up);
    vec3 metal=mix(c*5.,vec3(.50,.49,.47),mix(.05+.30*smoothstep(.55,1.,up),.14,high));
    outgoingLight=c*lum0*mix(.55,.9,high)+(vec3(.05,.045,.04)+vec3(.95,.97,1.)*light)*metal*(mix(1.05,.55,high)+.5*fr)*hkStrength;`,{rough:.4,metal:.0});
  // The LP emblem is lacquered metal in two tans, not polished gold.
  own(S.emblem,"emblem",0x9d7c5b,`outgoingLight*=mix(.80,1.12,smoothstep(-.3,.5,dot(n,normalize(vec3(-.2,.35,1.)))))*(.97+.05*lpV(hkPos.xy*2.));`,{rough:.5,metal:.1});
  // Coffered ceiling over the drive: amber panels between dark ribs, a brighter lamp in each (2026-06-25).
  own(S.coffer,"coffer",0xc98f58,`
    vec2 s=vec2(1.8,1.8),g=q/s,f=abs(fract(g)-.5)*2.;float e=max(f.x,f.y),lampy=exp(-dot(f,f)*5.);
    outgoingLight*=mix(.62,.95,smoothstep(1.,.7,e))*(1.-.75*lpLine(.9-e*.9,.10,fw));outgoingLight+=vec3(.75,.48,.22)*lampy*.55;`,{rough:.5});
};
