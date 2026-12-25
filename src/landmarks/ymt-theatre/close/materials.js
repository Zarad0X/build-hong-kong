// Yau Ma Tei Theatre, close finishes, worked out in metres: cream render with rain runs, brick with pale mortar
// and dark drips, ribbed black roofing, pierced metal screens, window glass, lamps that come on at night.
window.ymtMaterials=L=>{
  const {kit:{T,hk,mat},m,D,detail}=L,{A,R}=D,f=v=>v.toFixed(3);
  const street=window.HK_PROPS.street({hk,detail:detail==="mapExterior"?"mapExterior":"viewer"});
  const night={value:0};
  const DECL=street.STREET+`
    uniform float yNight;
    #define yN normalize((hkLocal*vec4(inverseTransformDirection(normal,viewMatrix),0.)).xyz)
    // Along the surface and up it.
    vec2 yFace(vec3 p,vec3 n){return abs(n.y)>.65?p.xz:vec2(abs(n.x)>abs(n.z)?p.z:p.x,p.y);}
    float yFine(vec2 p){return max(length(fwidth(p))*.7,1e-4);}
    float yLine(float d,float w,float fw){return (1.-smoothstep(w*.5,w*.5+fw,d))*min(1.,w/fw+.05);}
    float yNear(float period,float x){return abs(fract(x/period+.5)-.5)*period;}`;
  // Surfaces keep their own hue in shade; the blue sky light of the scene would tint them.
  const HOLD=`vec3 P=hkPos-vec3(0.,${f(D.LIFT)},0.),n=yN;vec2 q=yFace(P,n);float fw=yFine(q),near=1.-smoothstep(.004,.022,fw);
    float lum0=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.85);`;
  const shade=(material,key,body,extra="",more={})=>hk.shader(material,"ymt-"+key,body,{...street.uniforms(),yNight:night,...more},DECL+extra);
  Object.assign(L,{shade,HOLD,DECL,night,street});

  // ---- Cream render. Runs start under each ledge; dust on every top; splashes above the plinth.
  const slope=(D.RIDGE-.32-D.EAVE)/8.9;
  const RENDER=HOLD+`
    float ax=abs(P.x-${f(D.C)});
    float k=.985+.045*(hsValue(q*.45+3.)-.5);
    // Rough-cast grain, lit from above: the slope of a noise 1 to 3 cm across.
    float gr=(hsValue(q*46.)-hsValue(q*46.+vec2(.25,.55)))+.8*(hsValue(q*97.+5.)-hsValue(q*97.+vec2(5.3,5.6)))+.35*(hsValue(q*19.)-hsValue(q*19.+vec2(.2,.5)));
    k*=1.+(1.-smoothstep(.004,.015,fw))*gr*.17;
    // Level joints of the front, of the street corners and of the pilasters.
    bool front=n.z>.6&&P.z>${f(D.ZN-.03)}&&P.y<4.69,corner=abs(n.x)>.6&&P.z>17.2&&P.y<3.94&&(P.z>22.42||P.z<18.25),shaft=ax>8.99&&abs(n.x)>.6&&P.z<17.2&&P.z>-18.&&P.y<5.4&&P.y>.6;
    float j=0.;
    if(front||corner)j=yLine(yNear(.39,P.y-.64),.014,fw);
    // Six joints on each pilaster of the long sides, running round its edges.
    bool cheek=ax>8.78&&ax<9.03&&abs(n.z)>.6;if((shaft||cheek)&&P.z<17.2&&P.z>-18.&&P.y<5.3&&P.y>.7)j=yLine(yNear(.80,P.y-.60),.018,fw);
    if(ax>8.7&&abs(n.x)>.6&&P.y>.6&&P.y<5.4)j=max(j,yLine(abs(P.z+17.97),.022,fw));
    if(corner)j=max(j,yLine(min(abs(P.z-22.42),abs(P.z-18.25)),.014,fw));
    // The sunk joints of the pediment, the ground of its frieze.
    if(n.z>.6&&P.y>4.69&&P.z<${f(D.ZN-.012)}&&P.z>${f(D.ZN-.03)})k*=.60;if(n.z>.6&&P.y>7.55&&P.y<8.31&&abs(P.z-${f(D.ZN+.018)})<.006)k*=.80;
    k*=1.-.46*j;
    float a=hsValue(vec2(q.x*5.9,2.)),b=hsValue(vec2(q.x*1.6,9.)),c=hsValue(vec2(q.x*23.,P.y*.5));
    float reach=.06+2.3*a*a*b,wet=smoothstep(.50,.86,a*.6+c*.25+b*.25),run=0.;
    float ledge[5];ledge[0]=5.40;ledge[1]=4.02;ledge[2]=8.30;ledge[3]=${f(D.PAR-.12)};ledge[4]=P.z>17.3||P.z<-17.5?${f(D.RIDGE-.2)}-${f(slope)}*ax:99.;
    for(int i=0;i<5;i++){
      if(i==0&&(P.z>17.2||P.z<-17.95))continue;if(i==1&&(P.z<17.2||(n.z>.6&&ax<7.7)))continue;if(i==2&&(ax>4.||P.z<23.))continue;
      if(i==3&&(P.z<17.2||(ax<6.4&&n.z>.5)))continue;if(i==4&&P.y<5.6)continue;
      float d=ledge[i]-P.y;if(d>0.&&d<3.)run=max(run,wet*.75*(1.-smoothstep(0.,reach,d))+.20*exp(-d*11.)*(.3+1.2*b));
    }
    run*=step(abs(n.y),.6);
    // The wall is dirtier in the lee of the canopy.
    if(front)run=max(run,(.30*exp(-max(4.45-P.y,0.)*2.2)+.55*smoothstep(.46,.80,a*.7+c*.3)*exp(-max(4.45-P.y,0.)*(.5+2.2*b)))*step(P.y,4.5)*step(ax,7.3));
    float foot=exp(-max(P.y-.6,0.)*4.5)*(.25+.6*hsValue(q*vec2(3.1,1.3)));
    outgoingLight*=k;
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.56,.555,.49),clamp(run*.66,0.,1.));
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.70,.67,.61),foot*.55*step(abs(n.y),.6));
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.60,.585,.53),smoothstep(.55,.95,n.y)*(.35+.55*hsValue(q*2.7)));
    // Repainted squares, a tone apart.
    vec2 cell=floor(q/vec2(1.9,1.3));outgoingLight*=1.+.028*(hsHash(cell+4.)-.5);
    outgoingLight*=mix(vec3(1.),vec3(1.0,.97,.93),smoothstep(.25,.95,-n.y));
    if(yNight>.5){
      // Wall lamps on the pilasters, floodlights on the canopy, light from the porch.
      float s=0.;for(int i=0;i<9;i++){float zc=16.75-4.2875*float(i);vec2 d=vec2(P.z-zc,4.35-P.y);if(ax>8.6&&P.z<17.3)s+=exp(-d.x*d.x*.9)*exp(-max(d.y,0.)*.55)*step(-.35,d.y)*.8;}
      float up=(P.z>22.9&&P.y>4.6)?(exp(-pow(ax-4.1,2.)*.35)*.9+.35)*exp(-(P.y-4.6)*.28):0.;
      float porch=(P.z>21.5&&P.y<4.6&&ax<7.)?.55*exp(-max(ax-3.,0.)*.8):0.;
      outgoingLight+=diffuseColor.rgb*vec3(1.,.80,.52)*(s+up+porch)*k*.8;}`;
  shade(m.cream,"render",RENDER);shade(m.trim,"render",RENDER);
  shade(m.plinth,"plinth",HOLD+`outgoingLight*=.84+.22*hsValue(q*1.3)+near*.16*(hsValue(q*60.)-.5)+.10*(hsValue(q*9.)-.5);
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(1.35,1.30,1.2),.5*smoothstep(.55,.8,hsValue(vec2(q.x*5.,q.y*.9))));outgoingLight*=1.-.3*yLine(yNear(1.2,q.x),.006,fw)*step(abs(n.y),.6);`);
  shade(m.stone,"stone",HOLD+`outgoingLight*=.88+.20*hsValue(q*1.1)+near*.22*(hsValue(q*85.)-.5);outgoingLight*=1.+.35*smoothstep(.6,.95,n.y);`);
  // Doors painted cream, dirty round the foot.
  shade(m.door,"door",HOLD+`outgoingLight*=.93+.10*hsValue(q*vec2(.8,2.))-.16*exp(-P.y*2.4)*(.5+hsValue(q*vec2(6.,3.)));`);

  // ---- Roof of the hall: ribbed black sheets, faded grey, dust in the laps.
  shade(m.roofing,"roofing",HOLD+`
    float down=abs(P.x-${f(D.C)})*1.117,fz=fwidth(P.z)+1e-4;
    vec2 id=vec2(floor(P.z/.92),floor(down/2.35)+step(0.,P.x-${f(D.C)})*9.);
    float rib=.5+.5*cos(P.z*6.2832/.153);
    outgoingLight*=(.93+.07*hsHash(id)+.12*hsValue(vec2(P.z*.5,down*.32)))*mix(1.,.72+.42*rib,1.-smoothstep(.03,.10,fz));
    outgoingLight*=1.-.35*yLine(yNear(2.35,down),.03,fw);
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(1.45,1.40,1.32),.42*smoothstep(.74,.92,hsValue(vec2(P.z*3.1,down*.35)))*smoothstep(1.,9.,down));
    if(n.y<0.)outgoingLight*=.4;`);
 shade(m.canopy,"canopy",HOLD+`float w0=hsValue(q*vec2(1.3,.9)),w1=hsValue(q*vec2(9.,2.));float wall=exp(-max(P.z-${f(D.ZN)},0.)*2.6);
    outgoingLight*=.80+.25*w0;outgoingLight=mix(outgoingLight,vec3(.30,.27,.20)*lum0,clamp(wall*(.25+.9*smoothstep(.35,.7,w1)),0.,.8));
    diffuseColor.a=clamp(.34+.26*w0+.10*w1+.5*wall,0.,.92)*(n.y>0.?1.:.72);if(yNight>.5)outgoingLight+=vec3(.25,.21,.14)*.4;`);
  shade(m.flat,"flat",HOLD+`outgoingLight*=.80+.30*hsValue(q*.7)+.12*(hsValue(q*6.)-.5);outgoingLight*=1.-.25*yLine(min(yNear(1.1,q.x),yNear(1.1,q.y)),.02,fw);
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.55,.56,.5),smoothstep(.62,.8,hsValue(q*.35+7.)));`);

  // ---- Brick in English bond. Tones from photographs of 2012 to 2024: orange, plum, burnt and limewashed bricks.
  const BRICK=HOLD+`
    float row=floor(P.y/.075),odd=mod(row,2.),len=mix(.225,.1125,odd);
    float gx=q.x/len+(odd>.5?.25:0.);vec2 id=vec2(floor(gx),row);
    vec2 fr=vec2(fract(gx)*len,fract(P.y/.075)*.075),e=min(fr,vec2(len,.075)-fr);
    float hA=hsHash(id),hB=hsHash(id+37.);
    vec3 tone=mix(vec3(.80,.66,.62),vec3(1.13,1.05,.97),hA);
    bool slope=P.z>-10.62&&n.y>.25&&n.y<.97;if(slope){id=vec2(floor(P.z/.235),7.);e=vec2(min(fract(P.z/.235)*.235,.235-fract(P.z/.235)*.235),.05);hA=hsHash(id);hB=.5;tone=mix(vec3(1.02,.80,.62),vec3(1.38,1.18,.86),hA);}
    tone=mix(tone,vec3(.60,.52,.55),step(.955,hB)*.75);tone=mix(tone,vec3(1.30,1.30,1.24),step(hB,.09)*.8);
    float patch0=hsValue(q*.55+5.),pale=smoothstep(.55,.78,hsValue(q*vec2(.8,1.1)+31.)),mend=smoothstep(.56,.62,hsValue(floor(q/vec2(.225,.15))*vec2(.13,.17)+61.));
    tone*=.74+.50*patch0;tone=mix(tone,tone*vec3(1.12,1.22,1.24)+.04,pale*.80);tone=mix(tone,tone*vec3(1.20,1.02,.90),mend*.8);
    tone*=1.+near*(.26*(hsValue(q*95.)-.5)+.12*(hsValue(q*31.)-.5));
    float yard=step(-10.62,P.z);float jw=mix(.0024+.0030*hsValue(q*vec2(9.,13.)),.0012+.0150*pow(hsValue(q*vec2(9.,14.))*.6+hsValue(q*vec2(31.,37.))*.4,1.6),yard),joint=1.-smoothstep(jw,jw+fw,min(e.x,e.y));joint=max(joint*(1.-smoothstep(.012,.06,fw)),.20*smoothstep(.012,.06,fw));
    vec3 lime=vec3(1.24,1.72,2.10)*(.82+.28*hsValue(q*7.))*(1.+.18*yard);
    outgoingLight*=mix(tone,lime,joint*mix(.70,.88,yard));
    // Drips: from the eaves, and two old leaks on the back wall.
    float a=hsValue(vec2(q.x*4.3,1.)),b=hsValue(vec2(q.x*15.,P.y*.7)),top=P.y>7.2?9.6-.55*abs(P.x-(${f(R.C)})):6.75,d=top-P.y;
    outgoingLight*=mix(vec3(1.),vec3(1.34,1.27,1.10),yard);
    // Bloom of old lime over whole patches of the wall, and mortar rubbed across the faces of the yard bricks.
    float bloom=smoothstep(.56,.80,hsValue(q*vec2(1.1,1.5)+17.)*.6+hsValue(q*vec2(6.,9.))*.4);outgoingLight=mix(outgoingLight,vec3(.50,.40,.35)*lum0*(.8+.4*hA),bloom*mix(.34,.0,yard));
    float drip=.80*smoothstep(.70,.95,a*.72+b*.4)*(1.-smoothstep(.2,2.6*a+.3,d))*step(0.,d)*step(4.2,P.y)*(n.z>.5?.22:1.);
    if(n.x<-.6)drip=max(drip,(exp(-pow((P.z+18.95)*4.,2.))+.8*exp(-pow((P.z+22.4)*4.,2.))+.55*exp(-pow((P.z+13.6)*6.,2.)))*smoothstep(2.4,5.5,P.y)*(.5+.7*b));
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.30,.33,.27),clamp(drip,0.,1.)*.78);
    // The yard wall and the foot of the house: limewash worn off the bricks, damp.
    float some=hsHash(id+71.)*.55+hsValue(q*vec2(1.3,1.9)+3.)*.45,wash=yard>.5?.62*smoothstep(.20,.85,some):smoothstep(1.7,.1,P.y)*smoothstep(.56,.78,some)*.6;
    outgoingLight=mix(outgoingLight,vec3(.62,.555,.50)*lum0*(.8+.3*hA),wash*.62*(1.-.5*joint));
    outgoingLight=mix(outgoingLight,vec3(.60,.555,.49)*lum0*(.85+.25*hsValue(q*9.)),max(joint*mix(.10,.62,yard),slope?0.:yard*.55*smoothstep(.55,.80,hsValue(q*vec2(8.,12.)+5.)*.55+hsValue(q*vec2(23.,31.))*.45)));
    outgoingLight*=mix(.78,1.,smoothstep(0.,.35,P.y+.25*hsValue(q*vec2(2.,.1))));
    if(P.x>${f(R.W-R.v)}&&P.x<${f(R.W-.1)}&&P.y>3.7&&P.z<-10.9&&P.z>-22.7&&abs(n.y)<.5)outgoingLight*=.42;
    outgoingLight=mix(outgoingLight,vec3(dot(outgoingLight,vec3(.3,.55,.15))),.10);
    if(yNight>.5)outgoingLight+=diffuseColor.rgb*vec3(1.,.72,.42)*(P.x>${f(R.back)}&&P.x<${f(R.W-.05)}&&P.y>3.7&&P.y<6.9?.35:.05);`;
  shade(m.brick,"brick",BRICK);shade(m.brickDark,"brick",BRICK);
  m.arch=mat(0x905843,.92,0);shade(m.arch,"arch",HOLD+`outgoingLight*=(.72+.42*hsHash(floor(q*12.)))*(.86+.3*hsValue(q*.55+5.))*(1.+near*.25*(hsValue(q*80.)-.5));`);
  shade(m.granite,"granite",HOLD+`
    float g1=hsValue(q*210.),g2=hsValue(q*96.+4.);
    outgoingLight*=.90+.14*hsValue(q*1.7)+near*(-.42*smoothstep(.64,.80,g1)+.18*smoothstep(.55,.8,g2));
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.52,.53,.48),.75*smoothstep(.45,.8,hsValue(vec2(q.x*3.,q.y*.8)+13.))*(.45+.55*smoothstep(.4,.9,n.y)));`);
  // ---- Roll tiles: courses down the slope, one tile a little redder than the next, black in the laps.
  const TILE=HOLD+`
    float s0=P.x-(${f(R.C)}),down=abs(s0)*1.15,c=down/.245,row=floor(P.z/.256+.5);vec2 id=vec2(floor(c),row+step(0.,s0)*77.);
    outgoingLight*=.78+.34*hsHash(id)+.20*(hsValue(vec2(P.z*.7,down*.6))-.5);
    outgoingLight*=1.-.45*smoothstep(.80,.98,fract(c))*(1.-smoothstep(.03,.14,fw));
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.46,.48,.44),.75*smoothstep(.56,.82,hsValue(vec2(P.z*1.9,down*.5)+3.)));
    if(n.y<0.)outgoingLight*=.5;`;
  shade(m.tile,"tile",TILE);shade(m.tileRoll,"tile",TILE);
  shade(m.wood,"wood",HOLD+`if(P.x>${f(R.W-R.v-.4)}&&P.x<${f(R.W-.36)}&&P.y>3.7&&P.y<7.&&P.z<-10.9&&P.z>-22.7)outgoingLight*=.5;outgoingLight*=.8+.4*hsValue(vec2(q.x*38.,q.y*1.3))+.2*hsValue(q*3.);outgoingLight*=1.-.5*yLine(yNear(.145,q.x),.008,fw);`);
  shade(m.deck,"deck",HOLD+`outgoingLight*=.30+.16*hsValue(q*3.);`);

  // ---- Phase 2, after the photographs of 25 June and 1 September 2026. Silver-white panels printed with short
  // slanting strokes, framed in white; under a closed crown the rows run short and tall, the tall ones with rooms behind.
  shade(m.screen,"screen",HOLD+`
    bool side=abs(n.x)>.5,hall=n.x>.5;vec2 s=vec2(q.x-(side?${f(A.z0)}:${f(A.x0)}),${f(A.top)}-P.y);
    float mw=side?1.4117:1.45,d=s.y-7.35,r0,rh,tall=0.,id1;
    if(d<0.){float hi=side?2.45:4.9;if(side){r0=mod(s.y,2.45);rh=2.45;id1=floor(s.y/2.45);}else{id1=step(2.45,s.y);r0=s.y-2.45*id1;rh=id1>.5?hi:2.45;}}
    else{float t=mod(d,3.675);tall=step(1.5,t);r0=tall>.5?t-1.5:t;rh=tall>.5?2.175:1.5;id1=10.+floor(d/3.675)*2.+tall;}
    float cx=floor(s.x/mw),r1=s.x-cx*mw,e=min(min(r1,mw-r1),min(r0,rh-r0));vec2 id=vec2(cx,id1);
    // Two layers of strokes at different sizes and turns, so that no grid shows.
    float hole=0.;for(int k=0;k<2;k++){float size=k==0?.150:.098;vec2 g=s/size+float(k)*vec2(.37,.61);g.x+=.5*mod(floor(g.y),2.);
      vec2 ci=floor(g),cf=fract(g)-.5+(vec2(hsHash(ci+3.),hsHash(ci+8.))-.5)*.34;float a=(hsHash(ci+float(k)*19.)<.5?.785:-.785)+(hsHash(ci+31.)<.22?.785:0.);
      vec2 t=vec2(cf.x*cos(a)+cf.y*sin(a),-cf.x*sin(a)+cf.y*cos(a));float l=max(max(abs(t.x)-.36,abs(t.y)-(k==0?.135:.12)),0.);
      hole=max(hole,(1.-smoothstep(0.,.02+fw/size,l))*step(.10,hsHash(ci+51.)));}
    float grain=.40+.34*(hsValue(s*5.1)-.5)+.20*(hsValue(s*2.3+9.)-.5);
    hole=mix(hole,grain,smoothstep(.030,.10,fw));
    // The side to the hall is glass with a finer print: pale bays, some strips closed.
    float shut=0.;if(hall&&d>0.){float dots=mix(step(.36,hsHash(floor(s/.042))),.64,smoothstep(.010,.034,fw)),clump=mix(hsHash(floor(s/.13)+5.),.5,smoothstep(.07,.16,fw))*.6+hsValue(s*3.1)*.4;hole=mix(max(hole*1.15,dots*.45),.30+.75*clump,smoothstep(.030,.10,fw))*(.72+.45*hsHash(id+4.));shut=step(abs(cx-8.),.1);hole*=1.-.85*shut;}
    if(hall&&d<0.)hole=mix(.5+.5*cos(s.x*62.8),.5,smoothstep(.01,.04,fw))*.55;
    hole*=step(.035,e);
    bool strip=hall&&P.z<${f(A.z0+1.9)}&&P.y<${f(A.g+11.03)};
    if(strip){hole=.55*smoothstep(.45,.62,fract(P.y/.115))*step(.04,e);hole=mix(hole,.24,smoothstep(.02,.07,fw));}
    outgoingLight*=.95+.05*hsHash(id)+.05*(hsValue(q*.3)-.5);
    float mid=smoothstep(.0,.30,r1/mw)*(1.-smoothstep(.7,1.,r1/mw)),room=tall*(side?(cx>.5&&cx<17.?.8:.35):(cx>.5&&cx<4.5?1.35:.22));
    vec3 back=d<0.?vec3(.40,.425,.45):mix(vec3(.225,.265,.29),vec3(.085,.115,.135),clamp(room*(side?.55+.45*hsHash(id+7.):.86+.14*hsHash(id+7.))*(.7+.3*mid),0.,1.));
    if(hall)back=d<0.?vec3(.34,.36,.38):mix(vec3(.10,.165,.18),vec3(.20,.285,.295),hsHash(id+2.))*(.80+.25*tall);
    vec3 sky=hsStreet(hkPos,reflect(hsRay(),n));if(d>0.)back=mix(back,sky*(hall?vec3(.86,.97,1.):vec3(1.)),hall?.40:.16)*mix(1.,.35,yNight);
    outgoingLight=mix(outgoingLight,back*lum0*1.1,clamp(hole,0.,1.));
    if(hall&&d>0.)outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,max(yLine(e,.07,fw),.6*yLine(abs(r1-mw*.5),.045,fw))*.8);outgoingLight*=1.-(hall?.62:.34)*yLine(abs(e-.040),hall?.022:.010,fw);outgoingLight*=1.-.30*yLine(e,.010,fw);
    if(yNight>.5)outgoingLight+=vec3(1.,.88,.66)*hole*(.05+.20*tall*step(.45,hsHash(vec2(floor(d/3.675),4.))))*step(0.,d);`);
  shade(m.panel,"panel",HOLD+`
    vec2 mod0=vec2(1.45,3.675),s=vec2(q.x-${f(A.x0)},P.y-${f(A.g)}),id=floor(s/mod0),r=s-id*mod0,e=min(r,mod0-r);
    vec3 ray=hsRay(),rr=reflect(ray,normalize(n+vec3((hsHash(id)-.5)*.05,(hsHash(id+9.)-.5)*.05,0.)));
    // Brushed upright: the sky is drawn out into a soft band that moves with the eye.
    vec3 mir=hsStreet(hkPos,rr);float band=exp(-pow((r.x/mod0.x-.5-rr.x*.9)*2.2,2.));
    outgoingLight*=.66+.30*smoothstep(-.1,.7,rr.y)+.26*band+.07*(hsHash(id+2.)-.5)+(1.-smoothstep(.003,.02,fw))*.16*(hsValue(vec2(q.x*210.,q.y*1.6))-.5)+.08*(hsValue(vec2(q.x*31.,q.y*.5))-.5);
    outgoingLight=mix(outgoingLight,mir*.9,.16*mix(1.,.2,yNight));
    outgoingLight*=1.-.55*yLine(min(e.x,e.y),.022,fw);
    outgoingLight*=1.-.10*smoothstep(.6,.9,hsValue(vec2(q.x*4.,q.y*.15)));`);
  // Low block: black panels in tall bays 1.45 m wide. The print is made of small squares, close and ringed at the
  // top, looser and in clusters further down. The same squares fray the edges of the clear glass at street level.
  const PIX=`
    // Single squares, each with a black border, some of them hollow; edges as soft as the pixel.
    float yPix(vec2 s,float open,float fw){vec2 g=s/.046,c=floor(g),r=abs(fract(g)-.5);float w=max(fw/.046,.02),d=max(r.x,r.y),h=hsHash(c),on=step(1.-open*(.8+.4*hsValue(s*2.3)),h);
      return on*(1.-smoothstep(.41-w*.5,.41+w*.5,d))*(1.-.75*step(.80,hsHash(c+23.))*(1.-smoothstep(.16-w*.5,.16+w*.5,d)));}
    float yMean(vec2 s,float open){return open*.60*(.8+.4*hsValue(s*2.3));}`;
  shade(m.veil,"veil",HOLD+`
    float street0=abs(n.x)>.5?${f(A.lz1)}-P.z:P.x-${f(A.x0)};vec2 s=vec2(street0,P.y);
    float mw=1.45,cx=floor(s.x/mw),r1=s.x-cx*mw,line=4.32,up=(P.y-line)/(${f(A.lt)}-line),ex=min(r1,mw-r1),ey=min(abs(P.y-line),${f(A.lt)}-P.y);
    float t=clamp(up,0.,1.),open=mix(.62,.30,smoothstep(.0,1.,t))+.05*sin(cx*2.1+1.);if(up<0.)open=.56;
    float away=smoothstep(.014,.052,fw),lump=mix(smoothstep(.25,.85,hsHash(floor(s/.092)+3.)),.5,smoothstep(.055,.13,fw))*.72+mix(hsValue(s*5.),.5,smoothstep(.10,.24,fw))*.28;
    float hole=mix(yPix(s,open,fw),clamp(yMean(s,open)*(.12+1.76*lump)*1.25,0.,1.),away);
    hole*=step(.055,ex)*step(.05,ey)*step(abs(n.y),.5);
    bool wide=abs(n.x)>.5;float lit=wide?.62:(cx>4.5?1.15:.58);
    vec3 glassy=mix(vec3(.105,.122,.126),hsStreet(hkPos,reflect(hsRay(),n))*vec3(.42,.47,.48),.55)*lit;if(up<0.&&hsHash(vec2(cx,wide?5.:3.))>.66)glassy=mix(glassy,vec3(.13,.085,.045),.30);glassy*=1.+.70*away;
    glassy*=.80+.30*smoothstep(.9,.0,t)+.16*(hsHash(vec2(cx,2.))-.5);
    outgoingLight=mix(outgoingLight,glassy*mix(1.,.12,yNight)+vec3(1.,.80,.52)*yNight*.42*(.4+.6*hsHash(vec2(floor(cx*.5),3.))),clamp(hole,0.,1.));
    outgoingLight*=1.-.5*yLine(ex,.014,fw);`,PIX);
  shade(m.green,"green",HOLD+`outgoingLight*=.55+.75*hsValue(q*5.)+.5*(hsValue(q*23.)-.5);`);
  shade(m.pv,"pv",HOLD+`vec2 e=vec2(yNear(1.02,q.x),yNear(1.7,q.y));outgoingLight+=vec3(.05,.08,.13)*smoothstep(.2,1.,n.y);
    outgoingLight=mix(outgoingLight,vec3(.5),yLine(min(e.x,e.y),.03,fw)*.6);outgoingLight*=1.-.3*yLine(min(yNear(.17,q.x),yNear(.17,q.y)),.006,fw);`);
  shade(m.cage,"cage",HOLD+`vec3 mir=hsStreet(hkPos,reflect(hsRay(),n));outgoingLight=mix(outgoingLight*(.85+.25*hsValue(q*.5)),mir,.22*mix(1.,.1,yNight));
    outgoingLight*=1.-.16*hsValue(vec2(q.x*7.,q.y*.6));if(yNight>.5)outgoingLight+=vec3(.10,.11,.12)*exp(-max(P.y-5.4,0.)*.4);`);
  shade(m.white,"white",HOLD+`outgoingLight*=.94+.07*hsValue(q*1.3);
    // Painted steel of the canopy: grey streaks and rust at the wall.
    if(P.z>${f(D.ZN)}&&P.x>${f(D.XE)}&&P.y<8.4){float s=hsValue(vec2(P.x*5.,P.z*1.7+P.y*3.));outgoingLight*=.90-.26*smoothstep(.45,.85,s);outgoingLight=mix(outgoingLight,outgoingLight*vec3(.75,.58,.42),smoothstep(.62,.9,hsValue(P.xz*vec2(7.,3.)+4.))*exp(-max(P.z-${f(D.ZN)},0.)*2.));}`);
  shade(m.glaze,"greypaint",HOLD+`outgoingLight*=.88+.18*hsValue(q*2.1);`);shade(m.grey1,"greypaint",HOLD+`outgoingLight*=.88+.18*hsValue(q*2.1);`);
  for(const x of[m.black,m.dark,m.sash])shade(x,"plainhold",HOLD+`outgoingLight*=.92+.14*hsValue(q*1.7);`);shade(m.steel,"galv",HOLD+`outgoingLight*=.86+.22*hsValue(q*vec2(9.,2.));`);
  shade(m.grey,"greypaint",HOLD+`outgoingLight*=.88+.18*hsValue(q*2.1);`);shade(m.greyDoor,"greypaint",HOLD+`outgoingLight*=.88+.18*hsValue(q*2.1);`);
  shade(m.pipe,"pipe",HOLD+`outgoingLight*=.80+.30*hsValue(vec2(q.x*20.,q.y*1.1));`);shade(m.louvre,"louvre",HOLD+`outgoingLight*=.8+.5*hsValue(vec2(q.x*2.,q.y*30.));`);

  // ---- Rooms seen through glass, warm and dim; stronger at night.
  shade(m.lobby,"lobby",HOLD+`outgoingLight=diffuseColor.rgb*(.10+.035*hsValue(q*.8)+.02*n.y)*(1.+5.6*yNight);`);
  // Glass one can look through: the mirror of the street over the room behind.
  m.window=mat(0x9fb0b2,.1,0,{transparent:true,depthWrite:false});
  shade(m.window,"window",`vec3 n=yN,ray=hsRay();if(dot(n,ray)>0.)n=-n;vec2 q=yFace(hkPos,n);vec2 sheet=floor(q/vec2(.62,.9));
    vec2 tilt=(vec2(hsHash(sheet),hsHash(sheet+9.))-.5)*.03+(vec2(hsValue(q*.8),hsValue(q*.7+5.))-.5)*.04;
    vec3 t=normalize(vec3(n.z,0.,-n.x)+1e-5),r=reflect(ray,normalize(n+t*tilt.x+vec3(0.,tilt.y,0.)));
    float fr=(.17+.83*pow(1.-abs(dot(n,ray)),4.))*mix(1.,.22,yNight);
    vec3 col=hsStreet(hkPos,r)*fr*mix(1.,.15,yNight)+.014*hsValue(q*vec2(9.,1.3))*hkStrength;float al=clamp(fr+.16,0.,.96);outgoingLight=col/al;diffuseColor.a=al;`);

  m.frit=mat(0x141618,.6,.1,{transparent:true,depthWrite:false});
  shade(m.frit,"frit",HOLD+`vec2 s=vec2(abs(n.x)>.5?${f(A.lz1)}-P.z:P.x-${f(A.x0)},P.y);float r1=mod(s.x,1.45),ex=min(r1,1.45-r1),ey=min(P.y-.25,3.42-P.y),near0=min(ex*1.6,ey);
    vec2 cell=floor(s/.046);float mid=smoothstep(.02,.42,near0),dots=mid*.52+.04;
    float on=step(1.-dots,hsHash(cell+91.));on=mix(on,dots,smoothstep(.018,.05,fw));
    // A pale frayed rim where the print stops short of the frame.
    float rim=step(near0,.055+.05*hsHash(vec2(cell.x+cell.y*.37,7.)))*(1.-smoothstep(.03,.07,fw)*.5);
    outgoingLight=mix(outgoingLight,vec3(.34,.35,.34)*lum0,rim);diffuseColor.a*=clamp(max(on*.92,rim*.55),0.,1.);`,PIX);
  // The two columns by the door: cream, cut with masks; no wall joints, dirt only in the cuts.
  const col=m.columnMap=window.ymtMaskColumn(T);
  m.column=mat(0xdcd8cd,.85,0,{map:col.dirt,normalMap:col.normal});m.column.normalScale.set(1.6,1.6);m.trimPlain=mat(0xdedacf,.85,0);shade(m.trimPlain,"plain",HOLD+`outgoingLight*=.96+.07*(hsValue(q*2.3)-.5);if(yNight>.5)outgoingLight+=diffuseColor.rgb*vec3(1.,.80,.52)*.35;`);
  shade(m.column,"column",HOLD+`outgoingLight*=.97+.06*(hsValue(q*2.3)-.5)+near*.05*(hsValue(q*60.)-.5);outgoingLight=mix(outgoingLight,outgoingLight*vec3(.80,.76,.68),.5*exp(-max(P.y-${f(D.FL+.2)},0.)*5.));
    if(yNight>.5)outgoingLight+=diffuseColor.rgb*vec3(1.,.80,.52)*.42;`);
  shade(m.step,"step",HOLD+`outgoingLight*=.90+.14*hsValue(q*1.3)+near*(.24*(hsValue(q*120.)-.5)+.14*(hsValue(q*47.)-.5));outgoingLight*=1.-.35*yLine(yNear(1.12,P.x-.3),.007,fw);
    outgoingLight*=1.-.16*smoothstep(.5,.85,hsValue(P.xz*vec2(.9,2.6)));if(abs(n.y)<.5)outgoingLight*=.80;`);
  shade(m.brass,"brass",HOLD+`outgoingLight*=.62+.34*hsValue(q*5.)+.06*(hsValue(vec2(q.x*4.,q.y*90.))-.5);`);
  shade(m.frame,"frame",HOLD+`outgoingLight*=.94+.10*hsValue(q*1.9);`);

  const lamps=[];
  L.lamp=(day,after)=>{const x=new T.MeshBasicMaterial();x.userData.levels=[new T.Color(...day),new T.Color(...after)];x.color.copy(x.userData.levels[0]);lamps.push(x);return x;};
  m.bulb=L.lamp([.80,.74,.60],[1.7,1.35,.85]);m.down=L.lamp([1.0,.82,.56],[1.6,1.2,.7]);m.led=L.lamp([.55,.56,.55],[1.6,1.5,1.25]);
  // A painted sheet: frames and signs. The wordings are traced to photographs in the notes.
  L.sheet=(parent,e,u,y,t,w,h,paint,{px=512,rough=.6,clear=false,both=false}={})=>{
    const map=hk.canvas(px,Math.max(16,Math.round(px*h/w)),paint);
    const x=new T.MeshStandardMaterial({map,roughness:rough,metalness:0,...(clear?{transparent:true,alphaTest:.3}:{}),...(both?{side:T.DoubleSide}:{})});
    shade(x,clear?"sheet-cut":"sheet",HOLD);
    const o=new T.Mesh(new T.PlaneGeometry(w,h),x);o.position.set(...e.pt(u,y,t));o.rotation.y=e.r;parent.add(o);return o;
  };
  return{setNight(on){night.value=on?1:0;for(const x of lamps)x.color.copy(x.userData.levels[on?1:0]);}};
};
