// Central Star Ferry Pier, close finishes. All of it is worked out in metres from the photographs of 2014 to 2026:
// green ribbed roofs bleached by the sun, painted walls with rain marks under every ledge, black piles with a
// tide line, tiles, slate, herringbone brick, and the shade under the floors of the piers.
window.centralFerrySurfaces=k=>{
  const{T,hk,m,S,atlas}=k,street=window.HK_PROPS.street({hk,detail:atlas?"mapExterior":"viewer"}),night={value:0},f=x=>x.toFixed(3);
  const DECL=street.STREET+`
    uniform float cfNight;
    vec3 cfNormal(vec3 v){return normalize((hkLocal*vec4(v,0.)).xyz);}
    #define cfN cfNormal(inverseTransformDirection(normal,viewMatrix))
    vec2 cfFace(vec3 p,vec3 n){return abs(n.y)>.7?p.xz:vec2(dot(p.xz,normalize(vec2(n.z,-n.x)+1e-5)),p.y);}
    float cfFine(vec2 p){return max(length(fwidth(p)),1e-4);}
    // Metres in from the open edge of the nearest covered floor; negative in the open.
    float cfIn(vec3 p){
      float u=abs(abs(p.x)-${f(S.px)}),d=-1.;
      if(p.y<12.22){
        d=max(d,min(13.2-u,min(p.z+13.6,56.8-p.z)));
        if(p.y>5.||p.z>-24.)d=max(d,min(6.9-u,min(p.z+39.6,2.-p.z)));
        d=max(d,min(abs(p.x)-14.2,min(63.-abs(p.x),min(p.z+56.7,-39.3-p.z))));
      }
      if(p.y<7.9)d=max(d,min(14.2-abs(p.x),min(p.z+59.1,-36.9-p.z)));
      return d;
    }
    // Daylight left under cover: the scene's soft light does not know about ceilings.
    float cfCover(vec3 p){
      float d=cfIn(p);
      vec2 b=abs(p.xz-vec2(${f(S.boat[0])},${f(S.boat[1])}));
      if(p.y>1.5&&p.y<6.2&&b.x<4.6&&b.y<17.)d=max(d,3.*min(3.95-b.x,15.8-b.y));
      return d;
    }
    // Whoever stands under cover sees it brighter than somebody out in the sun does, as an eye or a camera would.
    float cfInside(){return smoothstep(-1.,2.,cfIn((hkLocal*vec4(cameraPosition,1.)).xyz));}
    // Tube lights hang in four rows, one to every bay of a pier.
    float cfTube(vec3 p){
      if(p.z<-13.||p.y>9.2||abs(p.z-19.5)<2.2)return 0.;
      float u=abs(abs(p.x)-${f(S.px)}),z=p.z<19.5?p.z+9.665:p.z-25.235,dz=(abs(fract(z/5.87+.5)-.5))*5.87,du=min(abs(u-3.6),abs(u-10.));
      return exp(-du*du*.55-dz*dz*.17);
    }
    float cfLevel(vec3 p,vec3 n,float d,float lum){
      if(p.y<5.&&p.z<-13.&&p.z>-40.){
        // Under the bridges the shade comes in softly from all four sides.
        float u=abs(abs(p.x)-${f(S.px)});d=min(7.2-u,(p.z+38.)*.8);if(p.z>-19.)d=max(d,min(13.2-u,p.z+14.));
        return mix(1.,.70/max(lum,.3),.85*smoothstep(-.9,5.5,d));
      }
      if(d<-.3)return 1.;
      // The open hall and the galleries get more light than the middle of a pier.
      float hall=step(14.2,abs(p.x))*step(p.z,-39.)*step(9.,p.y),in1=cfInside();
      float want=mix(mix(mix(.19,.045,smoothstep(0.,5.,d)),mix(.54,.34,smoothstep(0.,8.,d)),in1),abs(p.x)>62.95||abs(p.x)<38.?mix(.46,.26,smoothstep(0.,6.,d)):mix(.52,.36,smoothstep(0.,8.,d)),hall);
      // The north front of Pier 7 seen from the harbour: deep shade behind a row of white columns.
      float north=smoothstep(36.,52.,p.z)*step(20.,p.x)*(1.-in1);want*=mix(1.,.42,north);d+=north*.5;
      want*=mix(1.,.86,abs(n.x)+abs(n.z)*.6);
      // Warm spot lamps under both ends of the beams in the hall.
      want+=hall*step(11.35,p.y)*step(abs(abs(p.x)-49.),11.)*.30*(exp(-(p.z+41.6)*(p.z+41.6)*.16)+exp(-(p.z+54.4)*(p.z+54.4)*.16));
      want+=cfTube(p)*(n.y<-.5?1.:.45)*mix(.08*(1.-.7*north),.38,in1);
      return mix(1.,want/max(lum,.05),.97*smoothstep(-.3,1.8,d));
    }
    // After dark: tube lights under the floors; floodlights at the parapets wash the clock building from the top down.
    vec3 cfGlow(vec3 p,vec3 n){
      float d=cfIn(p);
      vec3 g=vec3(1.,.95,.84)*((abs(p.x)<14.4&&p.y<8.?.62:.26)+.42*cfTube(p))*smoothstep(-.7,1.2,d)*(p.x<-30.&&p.z>-14.&&p.y>8.5?.2:1.);
      float front=step(abs(p.x),14.6)*step(abs(p.z+48.),13.4),w=0.;
      if(p.y>7.9&&p.y<15.9)w=.20+1.95*exp((p.y-15.5)*.42);
      else if(p.y>=15.9&&p.y<18.2)w=abs(p.x)<5.9?.55+1.25*exp((p.y-18.)*.4):.22;
      else if(p.y>=18.2&&p.y<25.4)w=.34+.95*exp((18.4-p.y)*.42);
      else if(p.y>=25.4&&p.y<29.)w=.42+.30*max(dot(n,normalize(vec3(.3,-.5,-.8))),0.)+.20*abs(n.x);
      float side=abs(n.x)>.7&&p.y<18.2?.32:1.;
      return g+front*w*side*vec3(1.,.98,.92)*mix(1.,.25,abs(n.y)*step(p.y,25.4));
    }`;
  const uniforms=()=>({...street.uniforms(),cfNight:night});
  // Painted surfaces keep their own colour in shade; the blue sky light of the scene would tint them.
  const HOLD="float lum0=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.8);vec3 n=cfN;vec2 q=cfFace(hkPos,n);float fw=cfFine(q),near=1.-smoothstep(.004,.025,fw);";
  const END="outgoingLight*=cfLevel(hkPos,n,cfCover(hkPos),lum0);if(cfNight>.5)outgoingLight+=diffuseColor.rgb*cfGlow(hkPos,n);";
  const shade=(mat,key,body,{decl="",more={},end=END}={})=>hk.shader(mat,"cf-"+key,HOLD+body+end,{...uniforms(),...more},DECL+decl);

  // ---- Paint. Rain marks start under the ledges listed here and fade out below them; tops are dirty.
  const ledge=`
    float cfRun(vec3 p,vec2 q){
      float e[6];bool hall=abs(p.x)<14.9&&p.z<-35.;
      if(hall){e[0]=17.50;e[1]=15.30;e[2]=9.38;e[3]=8.15;e[4]=20.1;e[5]=24.4;}
      else{e[0]=12.32;e[1]=13.30;e[2]=8.50;e[3]=5.45;e[4]=17.6;e[5]=16.6;}
      float a=hsValue(vec2(q.x*5.3,p.y*.05+2.)),b=hsValue(vec2(q.x*1.1,9.)),c=hsValue(vec2(q.x*17.,p.y*.4)),r=0.;
      float reach=.15+1.9*a*a*b,wet=smoothstep(.45,.8,a*.6+c*.25+b*.2);
      for(int i=0;i<6;i++){float d=e[i]-p.y;if(d>0.)r=max(r,wet*.75*(1.-smoothstep(0.,reach,d))+.22*exp(-d*8.));}
      return r;
    }`;
  const PAINT=`
    float k=.965+.06*(hsValue(q*.37+3.)-.5)+.05*(hsValue(q*vec2(1.7,1.1))-.5);
    k*=1.+near*((hsValue(q*52.)-.5)*.04+(hsValue(q*9.)-.5)*.04);
    float run=cfRun(hkPos,q)*step(abs(n.y),.6),top=smoothstep(.6,.95,n.y);
    outgoingLight*=k;
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.66,.64,.57),clamp(run*.62,0.,1.));
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.70,.69,.62),top*(.35+.5*hsValue(q*2.6)));
    // Foot of a wall or column: splashed and scuffed.
    float foot=min(min(step(2.55,hkPos.y)*(hkPos.y-2.6),9.),abs(hkPos.z+48.)<16.&&abs(hkPos.x)<64.6?hkPos.y-4.7:9.);
    outgoingLight*=1.-.20*(1.-smoothstep(0.,.55,foot))*(.4+.8*hsValue(q*vec2(5.,2.)));
    outgoingLight*=mix(vec3(1.),vec3(1.06,.99,.91),smoothstep(.3,.95,-n.y));`;
  m.board=new T.MeshStandardMaterial({color:"#8f8d86",roughness:.95});
  for(const id of["white","cream","sage","coping","grey","slab","capital"])shade(m[id],"paint",PAINT,{decl:ledge});
  // The board and the roundel over the berths stand clear of every ledge: grain and a little rain, no lines across.
  for(const id of["disc","discWest","board"])shade(m[id],"plate","outgoingLight*=.90+.14*hsValue(q*vec2(1.1,.5))+near*.10*(hsValue(q*46.)-.5);outgoingLight*=1.-.12*smoothstep(.6,.95,hsValue(vec2(q.x*5.,q.y*.35)));");
  // Dark green fascias: pale lime streaks instead of dark ones.
  for(const id of["gutter","darkFascia"])shade(m[id],"fascia",`
    float s=hsValue(vec2(q.x*2.1,3.)),t=hsValue(vec2(q.x*13.,hkPos.y*.6));
    outgoingLight*=.88+.20*hsValue(q*vec2(.5,2.));
    outgoingLight=mix(outgoingLight,outgoingLight*1.55+.02,smoothstep(.72,.95,s*.7+t*.4)*.5*step(abs(n.y),.7));`);

  // ---- Ribbed sheet: seams every 0.55 m down the slope, each strip its own age, paler where the sun has bleached it.
  const RIB=(pitch,body)=>`
    vec3 up=vec3(0.,1.,0.),along=normalize(cross(up,n)+vec3(1e-5,0.,0.)),down=cross(along,n);
    float u=dot(hkPos,along)/${f(pitch)},w=dot(hkPos,down),id=floor(u),x=(fract(u)-.5)*${f(pitch)},fx=max(fwidth(u)*${f(pitch)},1e-4);
    float seen=1.-smoothstep(.10,.30,fx);
    float seam=(1.-smoothstep(.014,.022+fx,abs(x)))*min(1.,.05/(fx+.012));
    ${body}`;
  shade(m.roof,"roof",RIB(.55,`
    // Everything runs with the seams: one sheet a little paler than the next, thin water marks down the slope, soot at
    // the foot. Nothing crosses the ribs but the laps.
    float lap=floor(w/6.2),h=hsHash(vec2(id,lap)),h2=hsHash(vec2(id,3.)),streak=hsValue(vec2(u*3.1,w*.055+7.)),thin=hsValue(vec2(u*11.,w*.09));
    outgoingLight*=mix(vec3(1.),mix(vec3(.93,.955,.96),vec3(1.075,1.05,1.045),h),seen);
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.80,.80,.76),smoothstep(.62,.95,streak*.75+thin*.35)*.55);
    outgoingLight=mix(outgoingLight,outgoingLight*1.14+.012,smoothstep(.70,.97,hsValue(vec2(u*2.3+40.,w*.04))*.8+h2*.25)*.45);
    outgoingLight*=1.-.08*near*(hsValue(vec2(u*23.,w*.6))-.3);
    // The seam stands up: lit on one side, dark on the other.
    outgoingLight*=1.-.40*seam*seen;outgoingLight*=1.+.14*seen*smoothstep(.02,.03+fx,x)*(1.-smoothstep(.05,.06+fx,x));
    outgoingLight*=1.-.14*(1.-smoothstep(.006,.02+fw,abs(fract(w/6.2)-.0)*6.2))*seen;`),{end:"if(cfNight>.5)outgoingLight*=.8;"});
  shade(m.roofBox,"roofbox","outgoingLight*=.85+.25*hsValue(q*2.);");

  // ---- Timber and steel of the quay
  shade(m.fender,"fender",`
    float y=hkPos.y,a=hsValue(q*vec2(9.,1.7)),b=mix(.5,hsValue(q*vec2(74.,61.))*.55+hsValue(q*vec2(171.,150.))*.45,1.-smoothstep(.006,.03,fw)),c=hsValue(q*vec2(27.,21.)+5.),line=.72+.26*hsValue(vec2(hkPos.x*.31+hkPos.z*.37,3.));
    outgoingLight*=.75+.45*a+near*.35*(hsValue(vec2(q.x*61.,q.y*2.3))-.5);
    // Barnacles and dried lime between the tides, weed below, bleached heads.
    float tide=smoothstep(line+.30,line-.05,y);
    // Shells a couple of centimetres across, thinning out upwards.
    float shell=smoothstep(.50,.62,b*.62+c*.38+.34*tide-.17-.30*smoothstep(.25,line+.30,y));
    outgoingLight=mix(outgoingLight,vec3(.132,.124,.104)*lum0*(.35+1.1*b),tide*shell*.9);
    outgoingLight=mix(outgoingLight,vec3(.026,.040,.022)*lum0*(.6+.8*c),smoothstep(.34,.02,y)*(.5+.4*c));
    outgoingLight*=1.+.35*smoothstep(2.1,2.44,y)*(.4+.6*a);`);
  shade(m.concrete,"concrete",`
    float y=hkPos.y,a=hsValue(q*vec2(.8,1.3)),b=hsValue(q*vec2(7.,3.)),c=hsValue(vec2(q.x*3.1,y*.25));
    outgoingLight*=.80+.22*a+.12*(b-.5);
    outgoingLight*=1.-.35*smoothstep(.55,.85,c)*step(abs(n.y),.6);
    // The lower half of the sea wall is coursed stone (2019), brown-grey and wet, under a cast concrete head.
    float wall=step(abs(n.y),.6)*step(y,1.72),row=floor(y/.42),ux=q.x/.92+.5*mod(row,2.)+.2*hsHash(vec2(row,1.));
    vec2 st=vec2((.5-abs(fract(ux)-.5))*.92,(.5-abs(fract(y/.42)-.5))*.42);float who=hsHash(vec2(floor(ux),row)),fine=hsValue(q*vec2(38.,33.)),finer=hsValue(q*vec2(120.,105.));
    outgoingLight=mix(outgoingLight,vec3(.185,.165,.132)*lum0*(.72+.5*who)*(.78+.3*a+.26*(fine-.5)+near*.3*(finer-.5)),wall*.92);
    outgoingLight*=1.-wall*.55*(1.-smoothstep(.008,.03+fw,min(st.x,st.y)))*min(1.,.04/fw);
    float tide=(1.-smoothstep(.45,1.05,y+.3*(a-.5)))*step(abs(n.y),.6);
    outgoingLight=mix(outgoingLight,vec3(.070,.068,.048)*lum0*(.55+.55*fine+near*.5*(finer-.5)),tide*.8);
    // Rust under the reinforcement.
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(1.05,.70,.45),smoothstep(.80,.95,b*.5+c*.55)*step(y,2.3)*.8);
    // A worn yellow edge along the mooring deck.
    float u=abs(abs(hkPos.x)-${f(S.px)});
    if(n.y>.7&&y<2.7&&hkPos.z>-14.&&u>13.75)outgoingLight=mix(outgoingLight,vec3(.50,.34,.07)*lum0,smoothstep(.30,.55,b*.5+a*.5));`);
  shade(m.rail,"rail",`outgoingLight*=.90+.18*hsValue(q*vec2(3.,1.2));outgoingLight+=vec3(.05,.055,.055)*pow(max(n.y,0.),2.)*lum0;
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(1.5,1.0,.7),near*smoothstep(.78,.9,hsValue(q*9.))*.35);`);
  shade(m.frame,"frame","outgoingLight*=.85+.3*hsValue(q*2.3);");
  for(const id of["charcoal","greySteel"])shade(m[id],"louvre-"+id,id==="charcoal"?`
    float l=fract(hkPos.y/.16);outgoingLight*=(.9+.15*hsValue(q*.8))*mix(1.,.72+.5*l,(1.-smoothstep(.03,.12,fw))*step(abs(n.y),.5));`:
    "float l=fract(hkPos.y/.11);outgoingLight*=.9+.15*hsValue(q*.8);if(hkPos.y>17.&&hkPos.y<21.)outgoingLight*=mix(.7,.45+.7*l,1.-smoothstep(.03,.1,fw));");
  // Museum panels: flat enamel, two leaves to a bay, faint sky in them.
  for(const id of["cobalt","paleBlue"])shade(m[id],"enamel",`
    vec3 r=reflect(hsRay(),n);outgoingLight*=.92+.12*hsValue(q*.6);
    outgoingLight+=vec3(.20,.24,.27)*smoothstep(-.1,.7,r.y)*(.35+.4*hsValue(r.xz*2.+q*.05))*hkStrength*.6;
    outgoingLight*=1.-.10*smoothstep(.6,.9,hsValue(vec2(q.x*6.,q.y*.3)));`);

  // ---- Floors
  const GRID=`float cfJoint(vec2 p,float s,float w,float fw){vec2 d=(.5-abs(fract(p/s)-.5))*s;return(1.-smoothstep(w*.5,w*.5+fw,min(d.x,d.y)))*min(1.,w/fw+.05);}`;
  // Slab edges of Pier 7: pale along the sides, dark towards the harbour, where the photographs have them in shade.
  shade(m.deck,"deck7","outgoingLight*=.92+.12*hsValue(q*1.7);if(hkPos.y>5.)outgoingLight*=mix(1.,.30,smoothstep(52.,55.2,hkPos.z)*(1.-cfInside()));");
  shade(m.tile,"tile",`
    vec2 p=hkPos.xz;float fl=max(length(fwidth(p))*.7,1e-4),far1=smoothstep(.04,.16,fl);
    vec2 id=floor(p/.105);float h=mix(hsHash(id),.5,far1);
    outgoingLight*=.90+.14*(h-.5)+.10*hsValue(p*.5);
    // A darker course every 3 m.
    vec2 b=step(abs(fract(p/3.+.5)-.5)*3.,vec2(.15));outgoingLight*=mix(1.,.70,max(b.x*step(1.,mod(floor(p.x/3.+.5),2.)),b.y));
    outgoingLight*=1.-.55*cfJoint(p,.105,.007,fl);
    outgoingLight*=.93+.10*smoothstep(.3,.7,hsValue(p*vec2(1.3,.35)));`,{decl:GRID});
  // Under the clock building (2007, 2014): square slabs laid on the diagonal in two greys, gathered into larger
  // diamonds, with rings of setts round the axis of the tower. The roof terraces have plain cement tiles.
  shade(m.terrace,"slate",`
    vec2 p0=hkPos.xz;float fl=max(length(fwidth(p0))*.7,1e-4);
    if(hkPos.y>6.){float h=hsHash(floor(p0/.3));outgoingLight*=(1.12+.10*(mix(h,.5,smoothstep(.05,.2,fl))-.5)+.12*(hsValue(p0*.5)-.5))*(1.-.35*cfJoint(p0,.3,.008,fl));}
    else{
      vec2 p=mat2(.7071,-.7071,.7071,.7071)*p0;float s=.6;vec2 id=floor(p/s),big=floor(p/3.6);float gone=smoothstep(.06,.25,fl),h=mix(hsHash(id),.5,gone);
      // Every diamond of six slabs has a darker border and a middle in the other grey.
      vec2 e=abs(fract(p/3.6)-.5)*3.6;float border=step(1.2,max(e.x,e.y)),mid=step(max(e.x,e.y),.6),odd=mod(big.x+big.y,2.);
      vec3 pale=vec3(1.30,1.29,1.22),green=vec3(.94,1.03,.95);
      vec3 tone=mix(odd>.5?pale:mix(pale,green,.55),green,border);tone=mix(tone,odd>.5?green*.9:pale,mid);
      float joint=cfJoint(p,s,.010,fl);
      float r=length(p0-vec2(0.,${f(S.tower)}));
      if(r<5.7){
        float k=floor(r/.36),a=atan(p0.x,p0.y-(${f(S.tower)}))*max(k,1.)*1.75;h=mix(hsHash(vec2(k,floor(a))),.5,gone);
        tone=mix(green*.92,pale,step(1.,mod(k,4.)));
        vec2 g=vec2((.5-abs(fract(r/.36)-.5))*.36,(.5-abs(fract(a)-.5))*.36);joint=(1.-smoothstep(.005,.005+fl,min(g.x,g.y)))*min(1.,.012/fl+.05);
      }
      outgoingLight*=tone*(.90+.20*h)*(.92+.14*hsValue(p0*.6));
      outgoingLight*=1.+near*.12*(hsValue(p0*70.)-.5);outgoingLight*=1.-.45*joint;
      outgoingLight*=1.-.18*smoothstep(.62,.9,hsValue(p0*1.7+8.));
    }`,{decl:GRID});
  // Red-brown brick in herringbone, laid at 45 degrees to the quay.
  const BRICK=`vec2 w0=hkPos.xz,p=mat2(.7071,-.7071,.7071,.7071)*w0/.105,i=floor(p),g=fract(p);float c=mod(i.x-i.y,4.),fl=cfFine(p);
    vec2 id,l,size;if(c<2.){id=vec2(i.x-c,i.y);l=vec2(g.x+c,g.y);size=vec2(2.,1.);}else{float t=3.-c;id=vec2(i.x,i.y-t)+.5;l=vec2(g.x,g.y+t);size=vec2(1.,2.);}
    vec2 e=min(l,size-l);float gone=smoothstep(.35,1.3,fl),h=mix(hsHash(id),.5,gone),h2=hsHash(id+71.);`;
  shade(m.brick,"brick",BRICK+`
    vec3 tone=mix(vec3(.74,.70,.70),vec3(1.20,1.08,1.0),h);tone=mix(tone,vec3(.62,.62,.68),step(.90,h2)*(1.-gone)*.7);
    outgoingLight*=tone*(.90+.20*hsValue(w0*.45))*(.95+.10*hsValue(w0*2.7));
    outgoingLight*=1.+near*.16*(hsValue(w0*110.)-.5);
    outgoingLight=mix(outgoingLight,vec3(.20,.17,.145)*lum0,(1.-smoothstep(.03,.07+fl,min(e.x,e.y)))*min(1.,.09/fl+.04)*.75);
    // Damp and salt by the water's edge, old gum, a patch relaid in new brick.
    outgoingLight*=1.-.18*smoothstep(-24.,-21.5,hkPos.z)*hsValue(w0*vec2(.7,2.));
    outgoingLight*=1.-.3*step(.985,hsHash(floor(w0*5.)))*(1.-smoothstep(.02,.04,length(fract(w0*5.)-.5)/5.));`);
  shade(m.granite,"granite",`
    float a=hsValue(q*vec2(150.,140.)),b=hsValue(q*vec2(58.,63.)+7.),c=hsValue(q*1.3);
    outgoingLight*=.90+.14*c;outgoingLight*=1.+(1.-smoothstep(.003,.012,fw))*(.62*(a-.5)+.46*(b-.5));
    outgoingLight*=mix(vec3(1.),vec3(.70,.69,.62),smoothstep(.55,.9,hsValue(vec2(q.x*4.,q.y*1.1))) *.5*step(abs(n.y),.7));
    outgoingLight*=1.-.12*smoothstep(.6,.95,n.y)*hsValue(q*3.);`);
  shade(m.stone,"stone",`
    outgoingLight*=.86+.20*hsValue(q*1.4)+.08*(hsValue(q*vec2(9.,5.))-.5)+near*.10*(hsValue(q*80.)-.5);
    outgoingLight*=mix(1.,.82,smoothstep(.6,.9,n.y)*hsValue(q*3.));`);
  // Soil: hardly any of it shows, low creepers cover it between the plants.
  shade(m.soil,"soil","float s0=hsValue(hkPos.xz*3.1),s1=hsValue(hkPos.xz*17.),s2=hsValue(hkPos.xz*41.);vec3 leafy=vec3(.052,.098,.022)*lum0*(.45+1.1*s1)*(.6+.8*s2);outgoingLight=mix(outgoingLight*(.55+.5*s0),leafy,smoothstep(.22,.42,s1*.6+s0*.4)*step(hkPos.z,-24.)*step(-34.5,hkPos.z));");
  shade(m.void,"void","outgoingLight*=.7;",{end:""});
  shade(m.red,"red","outgoingLight*=.90+.14*hsValue(q*3.)-.08*smoothstep(.5,.9,hsValue(vec2(q.x*14.,q.y*.6)));");
  shade(m.blue,"blue","outgoingLight*=.94+.1*hsValue(q*2.);");
  shade(m.timber,"timber",`float s=hsValue(vec2(hkPos.x*31.+hkPos.y*47.,hkPos.z*1.4));outgoingLight*=.74+.42*s;`);
  street.steel(m.steel,{blur:.12,grain:.6,key:"cf-quay",tint:[.36,.37,.38]});

  // ---- The ferry. sheer lifts the bands towards both ends.
  const SHIP=`float cfSheer(float z){return .78*pow(abs(z-${f(S.boat[1])})/17.8,2.3);}`;
  shade(m.hull,"hull",`
    float y=hkPos.y-cfSheer(hkPos.z),z=hkPos.z-${f(S.boat[1])},a=hsValue(q*vec2(.7,2.)),b=hsValue(vec2(q.x*7.,y*.7)),c=hsValue(q*23.);
    outgoingLight*=.86+.20*a+near*.05*(c-.5);
    // Plates of the side, just visible in the sheen.
    outgoingLight*=1.-.07*(1.-smoothstep(.006,.02+fw,abs(fract(z/2.4)-.5)*2.4))*near;
    if(n.y<.6&&y<1.7&&y>1.33&&abs(hkPos.x-${f(S.boat[0])})>.0){
      // Timber fender: green paint worn to grey wood and rust along its lower edge.
      float worn=smoothstep(.42,.70,a*.45+b*.45+c*.15);
      outgoingLight=mix(outgoingLight,vec3(.105,.10,.075)*lum0*(.6+.8*b),worn*.6);
      outgoingLight*=mix(.62,1.,smoothstep(1.36,1.46,y));
    }
    float rust=smoothstep(.70,.92,b*.62+hsValue(vec2(q.x*2.3,4.))*.5)*(1.-smoothstep(.35,1.36,1.36-y))*step(y,1.36);
    outgoingLight=mix(outgoingLight,vec3(.17,.085,.045)*lum0,rust*.38);
    // Weed and salt at the water line.
    float wl=1.-smoothstep(.10,.42,y+.10*(b-.5));outgoingLight=mix(outgoingLight,vec3(.035,.045,.030)*lum0,wl*.85);
    if(n.y>.7)outgoingLight=vec3(.12,.085,.062)*lum0*(.7+.5*hsValue(vec2(hkPos.x*9.,z*.6)));
    vec3 r=reflect(hsRay(),n);outgoingLight+=vec3(.10,.12,.12)*smoothstep(.0,.6,r.y)*(1.-wl)*.5*hkStrength;`,{decl:SHIP});
  shade(m.boatWhite,"boatwhite",`
    float y=hkPos.y-cfSheer(hkPos.z),b=hsValue(vec2(q.x*9.,y*.8)),a=hsValue(q*vec2(1.1,2.));
    outgoingLight*=.93+.08*a;
    float drip=smoothstep(.74,.95,b*.7+hsValue(vec2(q.x*2.9,8.))*.4)*step(abs(n.y),.6);
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.82,.68,.52),drip*.5);
    outgoingLight*=mix(1.,.62,smoothstep(.4,.95,-n.y)*1.6);if(n.y>.7)outgoingLight*=.86+.14*hsValue(hkPos.xz*2.);
    if(cfNight>.5)outgoingLight+=diffuseColor.rgb*vec3(1.,.9,.7)*.34*step(y,5.9);`,{decl:SHIP,end:""});
  shade(m.boatDark,"boatdark","outgoingLight*=.8+.3*hsValue(q*2.);if(cfNight>.5&&hkPos.y<5.9)outgoingLight+=vec3(.5,.42,.28)*.5;",{end:""});

  // Black painted iron and rubber: bollards, seats, tyres.
  m.iron=new T.MeshStandardMaterial({color:"#2a2b2d",roughness:.7});shade(m.iron,"iron","outgoingLight*=.8+.35*hsValue(q*vec2(9.,7.));outgoingLight+=vec3(.025)*pow(max(n.y,0.),2.)*lum0;");
  shade(m.leafDark,"hedge","outgoingLight*=.22+.25*hsValue(hkPos.xz*9.);");
  // Glass well inside a floor mirrors nothing bright.
  m.inner=new T.MeshStandardMaterial({color:"#26332f",roughness:.35});shade(m.inner,"inner","outgoingLight*=.8+.4*hsValue(q*vec2(.5,.2));");
  shade(m.canopy,"canopy",`
    vec3 r=reflect(hsRay(),n);outgoingLight=diffuseColor.rgb*(.24+.34*lum0)*(.9+.2*hsValue(q*.8));
    outgoingLight+=vec3(.30,.36,.36)*smoothstep(0.,.9,abs(r.y))*pow(1.-abs(dot(n,hsRay())),3.)*hkStrength;
    outgoingLight*=1.-.15*hsValue(vec2(hkPos.x*9.,hkPos.z*.7));`,{end:"if(cfNight>.5)outgoingLight*=.7;"});
  // Beige ribbed sheet over the galleries.
  m.slat=new T.MeshStandardMaterial({color:"#a39a83",roughness:.85});shade(m.slat,"slat","float l=fract(hkPos.x/.21);outgoingLight*=(.92+.12*hsValue(q*1.3))*mix(1.,.62+.5*smoothstep(0.,.5,l)-.35*smoothstep(.86,1.,l),1.-smoothstep(.04,.14,fw));");
  m.frond=new T.MeshStandardMaterial({color:"#42582f",roughness:.8,side:T.DoubleSide,vertexColors:true});
  hk.shader(m.frond,"cf-frond","float lum=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum,.7);");
  return{shade,street,night,DECL,HOLD,END,uniforms,BRICK,GRID};
};
