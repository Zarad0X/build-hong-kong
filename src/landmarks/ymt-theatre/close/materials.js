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
    float k=.965+.07*(hsValue(q*.45+3.)-.5)+.05*(hsValue(q*vec2(1.7,1.1)+9.)-.5);
    k*=1.+near*((hsValue(q*52.)-.5)*.10+(hsValue(q*17.)-.5)*.05);
    // Level joints of the front, of the street corners and of the pilasters.
    bool front=n.z>.6&&P.z>${f(D.ZN-.03)}&&P.y<4.69,corner=abs(n.x)>.6&&P.z>17.2&&P.y<3.94&&(P.z>22.42||P.z<18.25),shaft=ax>9.&&abs(n.x)>.6&&P.z<17.2&&P.z>-18.&&P.y<5.4&&P.y>.6;
    float j=0.;
    if(front||corner||shaft)j=yLine(yNear(.39,P.y-.64),.014,fw);
    if(corner)j=max(j,yLine(min(abs(P.z-22.42),abs(P.z-18.25)),.014,fw));
    // The sunk joints of the pediment, the ground of its frieze.
    if(n.z>.6&&P.y>4.69&&P.z<${f(D.ZN-.012)}&&P.z>${f(D.ZN-.03)})k*=.60;if(n.z>.6&&P.y>7.55&&P.y<8.31&&abs(P.z-${f(D.ZN+.018)})<.006)k*=.80;
    k*=1.-.42*j;
    float a=hsValue(vec2(q.x*5.9,2.)),b=hsValue(vec2(q.x*1.6,9.)),c=hsValue(vec2(q.x*23.,P.y*.5));
    float reach=.10+1.7*a*a*b,wet=smoothstep(.44,.80,a*.6+c*.25+b*.2),run=0.;
    float ledge[5];ledge[0]=5.40;ledge[1]=4.02;ledge[2]=8.30;ledge[3]=${f(D.PAR-.12)};ledge[4]=P.z>17.3||P.z<-17.5?${f(D.RIDGE-.2)}-${f(slope)}*ax:99.;
    for(int i=0;i<5;i++){
      if(i==0&&(P.z>17.2||P.z<-17.95))continue;if(i==1&&(P.z<17.2||(n.z>.6&&ax<7.7)))continue;if(i==2&&(ax>4.||P.z<23.))continue;
      if(i==3&&(P.z<17.2||(ax<6.4&&n.z>.5)))continue;if(i==4&&P.y<5.6)continue;
      float d=ledge[i]-P.y;if(d>0.&&d<3.)run=max(run,wet*.75*(1.-smoothstep(0.,reach,d))+.30*exp(-d*9.));
    }
    run*=step(abs(n.y),.6);
    // The wall is dirtier in the lee of the canopy.
    if(front)run=max(run,.32*exp(-max(4.45-P.y,0.)*3.)*step(P.y,4.5)*step(ax,7.));
    float foot=exp(-max(P.y-.6,0.)*4.5)*(.25+.6*hsValue(q*vec2(3.1,1.3)));
    outgoingLight*=k;
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.63,.58,.49),clamp(run*.62,0.,1.));
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.70,.67,.61),foot*.55*step(abs(n.y),.6));
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.60,.585,.53),smoothstep(.55,.95,n.y)*(.35+.55*hsValue(q*2.7)));
    // Repainted squares, a tone apart.
    vec2 cell=floor(q/vec2(1.9,1.3));outgoingLight*=1.+.028*(hsHash(cell+4.)-.5);
    outgoingLight*=mix(vec3(1.),vec3(1.06,.97,.88),smoothstep(.25,.95,-n.y));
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
    outgoingLight*=(.86+.26*hsHash(id)*.6+.22*hsValue(vec2(P.z*.5,down*.32)))*mix(1.,.72+.42*rib,1.-smoothstep(.03,.10,fz));
    outgoingLight*=1.-.35*yLine(yNear(2.35,down),.03,fw);
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(1.5,1.42,1.3),.5*smoothstep(.55,.85,hsValue(vec2(P.z*3.1,down*.35)))*smoothstep(1.,9.,down));
    if(n.y<0.)outgoingLight*=.4;`);
  shade(m.flat,"flat",HOLD+`outgoingLight*=.80+.30*hsValue(q*.7)+.12*(hsValue(q*6.)-.5);outgoingLight*=1.-.25*yLine(min(yNear(1.1,q.x),yNear(1.1,q.y)),.02,fw);
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.55,.56,.5),smoothstep(.62,.8,hsValue(q*.35+7.)));`);

  // ---- Brick in English bond. Tones from photographs of 2012 to 2024: orange, plum, burnt and limewashed bricks.
  const BRICK=HOLD+`
    float row=floor(P.y/.075),odd=mod(row,2.),len=mix(.225,.1125,odd);
    float gx=q.x/len+(odd>.5?.25:0.);vec2 id=vec2(floor(gx),row);
    vec2 fr=vec2(fract(gx)*len,fract(P.y/.075)*.075),e=min(fr,vec2(len,.075)-fr);
    float hA=hsHash(id),hB=hsHash(id+37.);
    vec3 tone=mix(vec3(.80,.66,.62),vec3(1.16,1.05,.95),hA);
    tone=mix(tone,vec3(.60,.52,.55),step(.90,hB));tone=mix(tone,vec3(1.32,1.30,1.22),step(hB,.07));
    float patch0=hsValue(q*.55+5.),pale=smoothstep(.62,.80,hsValue(q*vec2(.8,1.1)+31.));
    tone*=.88+.24*patch0;tone=mix(tone,tone*vec3(1.16,1.26,1.32)+.04,pale*.55);
    tone*=1.+near*(.26*(hsValue(q*95.)-.5)+.12*(hsValue(q*31.)-.5));
    float joint=1.-smoothstep(.0045,.0045+fw,min(e.x,e.y));joint=max(joint*(1.-smoothstep(.006,.05,fw)),.22*smoothstep(.006,.05,fw));
    vec3 lime=vec3(1.05,1.36,1.62)*(.86+.24*hsValue(q*7.));
    outgoingLight*=mix(tone,lime,joint*.78);
    // Drips: from the eaves, and two old leaks on the back wall.
    float a=hsValue(vec2(q.x*4.3,1.)),b=hsValue(vec2(q.x*15.,P.y*.7)),top=P.y>7.2?9.6-.55*abs(P.x-(${f(R.C)})):6.75,d=top-P.y;
    float drip=.62*smoothstep(.60,.88,a*.65+b*.4)*(1.-smoothstep(.2,1.9*a+.2,d))*step(0.,d)*step(4.2,P.y);
    if(n.x<-.6)drip=max(drip,(exp(-pow((P.z+18.95)*5.,2.))+.8*exp(-pow((P.z+22.4)*4.,2.)))*smoothstep(2.4,5.5,P.y)*(.5+.7*b));
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.30,.33,.27),clamp(drip,0.,1.)*.62);
    // The yard wall and the foot of the house: limewash worn off the bricks, damp.
    float some=hsHash(id+71.)*.55+hsValue(q*vec2(1.3,1.9)+3.)*.45,wash=P.z>-10.6?.30+.62*smoothstep(.25,.62,some):smoothstep(1.7,.1,P.y)*smoothstep(.52,.74,some)*.8;
    outgoingLight=mix(outgoingLight,vec3(.62,.555,.50)*lum0*(.8+.3*hA),wash*.62*(1.-.5*joint));
    outgoingLight*=mix(.78,1.,smoothstep(0.,.35,P.y+.25*hsValue(q*vec2(2.,.1))));
    if(P.x>${f(R.W-R.v)}&&P.x<${f(R.W-.1)}&&P.y>3.7&&P.z<-10.9&&P.z>-22.7&&abs(n.y)<.5)outgoingLight*=.42;
    if(yNight>.5)outgoingLight+=diffuseColor.rgb*vec3(1.,.72,.42)*(P.x>${f(R.back)}&&P.x<${f(R.W-.05)}&&P.y>3.7&&P.y<6.9?.35:.05);`;
  shade(m.brick,"brick",BRICK);shade(m.brickDark,"brick",BRICK);
  m.arch=mat(0xa5634c,.92,0);shade(m.arch,"arch",HOLD+`outgoingLight*=(.72+.5*hsHash(floor(q*13.)))*(1.+near*.25*(hsValue(q*80.)-.5));`);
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

  // ---- Phase 2. Pierced white panels: slots turned one way or the other, framed every 1.41 by 1.84 m.
  shade(m.screen,"screen",HOLD+`
    vec2 mod0=vec2(n.x*n.x>.5?1.414:1.45,1.838),s=vec2(q.x-(n.x*n.x>.5?${f(A.z0)}:${f(A.x0)}),P.y-${f(A.g)});
    vec2 id=floor(s/mod0),r=s-id*mod0,e=min(r,mod0-r);
    float edge=min(e.x,e.y),upper=step(${f(A.top-7.35)},P.y),size=mix(.105,.07,upper);
    vec2 g=s/size,ci=floor(g),cf=fract(g)-.5;float turn=step(.5,hsHash(ci));
    vec2 t=turn>.5?cf:vec2(-cf.x,cf.y);float d=length(vec2((t.x-t.y)*.7071,max(abs(t.x+t.y)*.7071-.42,0.)));
    float slot=(1.-smoothstep(.15,.15+fw/size,d))*step(.055,edge)*step(.08,hsHash(ci+51.));
    // Panels differ: some almost closed, some open. Beyond the pixel the pattern settles to its mean.
    float open=.84+.16*hsHash(id+3.);float hole=mix(slot*open,.30*open*step(.055,edge),smoothstep(.03,.085,fw));
    bool strip=n.x>.6&&P.z<${f(A.z0+1.9)}&&P.y<${f(A.g+11.03)};
    if(strip){hole=.55*smoothstep(.45,.62,fract(P.y/.115))*step(.04,edge);hole=mix(hole,.24,smoothstep(.02,.07,fw));}
    outgoingLight*=.95+.05*hsHash(id)+.05*(hsValue(q*.3)-.5);
    vec3 back=vec3(.22,.235,.25)*(.7+.5*hsHash(floor(vec2(s.x/4.2,s.y/3.675))+7.));
    outgoingLight=mix(outgoingLight,back*lum0*1.1,hole);
    outgoingLight*=1.-.30*yLine(edge,.012,fw);
    if(yNight>.5)outgoingLight+=vec3(1.,.86,.62)*hole*(.10+.16*hsHash(vec2(floor(s.y/7.35),4.)))*step(P.y,${f(A.top-1)});`);
  shade(m.panel,"panel",HOLD+`
    vec2 mod0=vec2(1.45,3.675),s=vec2(q.x-${f(A.x0)},P.y-${f(A.g)}),id=floor(s/mod0),r=s-id*mod0,e=min(r,mod0-r);
    vec3 ray=hsRay(),rr=reflect(ray,normalize(n+vec3((hsHash(id)-.5)*.03,(hsHash(id+9.)-.5)*.03,0.)));
    outgoingLight*=.80+.34*smoothstep(-.1,.7,rr.y)+.05*(hsHash(id+2.)-.5)+near*.05*(hsValue(vec2(q.x*160.,q.y*3.))-.5);
    outgoingLight*=1.-.65*yLine(min(e.x,e.y),.022,fw);
    outgoingLight*=1.-.10*smoothstep(.6,.9,hsValue(vec2(q.x*4.,q.y*.15)));`);
  // Black lace in front of glass: rosettes of eight petals in panels 1.41 m wide.
  shade(m.veil,"veil",HOLD+`
    vec2 mod0=vec2(1.41,1.27),s=vec2(q.x-${f(A.x0)},P.y-3.55),id=floor(s/mod0),r=s-id*mod0,e=min(r,mod0-r);
    vec2 c=(fract(s/.47)-.5)*.47;float rad=length(c),an=atan(c.y,c.x);
    float petal=.10+.075*cos(an*8.),hole=(1.-smoothstep(0.,fw*1.5+.003,abs(rad-petal*.62)-.020))+(1.-smoothstep(0.,fw*1.5+.003,abs(rad-petal*1.18)-.013));
    vec2 k=(fract(s/.47+.5)-.5)*.47;hole+=1.-smoothstep(0.,fw*1.5+.003,abs(length(k)-.055)-.018);
    hole=clamp(hole,0.,1.)*step(.05,min(e.x,e.y))*step(abs(n.y),.5);hole=mix(hole,.42*step(.05,min(e.x,e.y))*step(abs(n.y),.5),smoothstep(.03,.09,fw));
    vec3 glassy=mix(vec3(.10,.115,.12),hsStreet(hkPos,reflect(hsRay(),n))*.62,.75);
    outgoingLight=mix(outgoingLight,glassy*mix(1.,.12,yNight)+vec3(1.,.80,.52)*yNight*.75*(.5+.5*hsHash(floor(vec2(s.x/2.8,0.))+3.)),hole);
    outgoingLight*=1.-.5*yLine(min(e.x,e.y),.014,fw);`);
  shade(m.green,"green",HOLD+`outgoingLight*=.55+.75*hsValue(q*5.)+.5*(hsValue(q*23.)-.5);`);
  shade(m.pv,"pv",HOLD+`vec2 e=vec2(yNear(1.02,q.x),yNear(1.7,q.y));outgoingLight+=vec3(.05,.08,.13)*smoothstep(.2,1.,n.y);
    outgoingLight=mix(outgoingLight,vec3(.5),yLine(min(e.x,e.y),.03,fw)*.6);outgoingLight*=1.-.3*yLine(min(yNear(.17,q.x),yNear(.17,q.y)),.006,fw);`);
  shade(m.cage,"cage",HOLD+`vec3 mir=hsStreet(hkPos,reflect(hsRay(),n));outgoingLight=mix(outgoingLight*(.85+.25*hsValue(q*.5)),mir,.22*mix(1.,.1,yNight));
    outgoingLight*=1.-.16*hsValue(vec2(q.x*7.,q.y*.6));if(yNight>.5)outgoingLight+=vec3(.10,.11,.12)*exp(-max(P.y-5.4,0.)*.4);`);
  shade(m.white,"white",HOLD+`outgoingLight*=.94+.07*hsValue(q*1.3);`);shade(m.steel,"galv",HOLD+`outgoingLight*=.86+.22*hsValue(q*vec2(9.,2.));`);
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
