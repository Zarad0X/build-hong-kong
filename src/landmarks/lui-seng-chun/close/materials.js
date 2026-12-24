// Lui Seng Chun, close finishes. Everything is worked out in metres from the photographs of 2020 to 2022:
// painted render with rain runs under every ledge, speckled granite, green and rose terrazzo, brown gloss timber,
// brick paving, street concrete, and window glass that mirrors the street in front of dim, warm rooms.
window.luiSengChunMaterials=L=>{
  const {kit:{T,hk},m}=L,street=window.HK_PROPS.street({hk,detail:L.atlas?"mapExterior":"viewer"});
  const night={value:0};
  const f=v=>v.toFixed(4);
  const DECL=street.STREET+`
    uniform float lsNight;
    vec2 lsUV(vec3 p){vec2 q=p.xz-vec2(${f(L.O[0])},${f(L.O[1])});return vec2(dot(q,vec2(${f(L.S)},${f(L.C)})),dot(q,vec2(${f(-L.C)},${f(L.S)})));}
    // Metres behind the pier lines of the three fronts; negative out in the street.
    float lsBehind(vec2 w){return min(min(-w.y,17.05-w.x),-dot(w-vec2(15.72,-8.2),vec2(.6295,-.777)));}
    // Daylight that is left under the verandah and in the yard, where the even light of the scene does not fade.
    float lsDay(vec3 p,vec3 n){
      vec2 w=lsUV(p);float d=lsBehind(w);
      if(w.y<-9.1&&d>2.85)return mix(.62,1.,smoothstep(0.,7.,p.y));
      if(p.y>4.66||w.x<-.05)return 1.;
      return mix(1.,.76,smoothstep(-.15,3.1,d))*mix(1.,.86,smoothstep(3.2,4.6,p.y)*step(.0,d));
    }
    vec3 lsNormal(vec3 v){return normalize((hkLocal*vec4(v,0.)).xyz);}
    #define lsN lsNormal(inverseTransformDirection(normal,viewMatrix))
    // Coordinates on the surface itself: along it and up it.
    vec2 lsFace(vec3 p,vec3 n){return abs(n.y)>.65?lsUV(p):vec2(dot(p.xz,normalize(vec2(n.z,-n.x)+1e-5)),p.y);}
    float lsFine(vec2 p){return max(length(fwidth(p)),1e-4);}
    // The nearest pier: its number and the distance to its centre.
    vec2 lsPier(vec2 w){vec2 r=vec2(0.,1e3);${L.piers.map(({s},i)=>{const q=L.at(s);return`{float d=length(w-vec2(${f(q.u)},${f(q.v)}));if(d<r.y)r=vec2(${i}.,d);}`;}).join("")}return r;}
    // Uplights at night: each pier is washed from its foot on every floor, and both name panels from below.
    float lsWash(vec3 p,vec2 w){
      float up=p.y<5.05?0.:p.y<13.1?.42*exp(-(p.y-5.11)*.50)+.36*smoothstep(7.4,10.,p.y)*exp(-max(p.y-9.6,0.)*.42):p.y<16.2?1.15*exp(-(p.y-13.15)*.34):0.;
      float near=1.-smoothstep(.36,.95,lsPier(w).y);
      float a=(1.-smoothstep(1.6,4.6,abs(w.x-7.02)))*step(-.5,w.y),b=(1.-smoothstep(1.0,2.8,abs(w.y+4.345)))*step(16.5,w.x);
      return up*near+step(16.75,p.y)*max(a,b)*1.7*exp(-(p.y-16.78)*.42);
    }`;
  const uniforms=()=>({...street.uniforms(),lsNight:night});
  // Painted, stone and timber surfaces keep their own colour in shade; the scene's blue sky light would tint them.
  const HOLD=`float lum0=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.82);`;
  const shade=(material,key,body,extra="",more={})=>hk.shader(material,"lsc-"+key,body,{...uniforms(),...more},DECL+extra);

  // ---- Painted render. Rain runs start at the drip of each ledge and thin out below it; dirt lies on every top.
  const RENDER=`
    vec3 n=lsN;vec2 q=lsFace(hkPos,n),w=lsUV(hkPos);float fw=lsFine(q),out1=-lsBehind(w);
    float close=1.-smoothstep(.004,.02,fw);
    float k=.96+.07*(hsValue(q*.42+3.)-.5)+.05*(hsValue(q*vec2(1.6,1.1))-.5);
    k*=1.+close*((hsValue(q*46.)-.5)*.045+(hsValue(q*11.)-.5)*.04);
    float run=0.,nose=0.;
    // Drip heights: arcade ledge, second floor, third-floor ledge, cornice, coping. How far each one stands out.
    vec2 edge[5];edge[0]=vec2(4.94,.55);edge[1]=vec2(8.32,.16);edge[2]=vec2(12.94,.62);edge[3]=vec2(16.60,.55);edge[4]=vec2(17.47,.10);
    bool panel=hkPos.y>16.8&&((abs(w.x-7.02)<3.5&&w.y>-.5)||(abs(w.y+4.345)<2.2&&w.x>16.6));
    bool shaft=lsPier(w).y<.46;
    float a=hsValue(vec2(q.x*6.3,2.)),b=hsValue(vec2(q.x*1.7,9.)),c=hsValue(vec2(q.x*21.,hkPos.y*.5));
    float reach=.12+1.5*a*a*b,wet=smoothstep(.42,.78,a*.6+c*.25+b*.2);
    for(int i=0;i<5;i++){
      if(i==4&&panel)continue;
      // The band of the second floor runs between the piers: they go up past it in one piece.
      if(i==1&&shaft)continue;
      float d=edge[i].x-hkPos.y,under=step(out1,edge[i].y);
      if(d>0.)run=max(run,under*(wet*.8*(1.-smoothstep(0.,reach,d))+.30*exp(-d*9.)));
      nose=max(nose,step(d,0.)*step(-.24,d)*step(edge[i].y-.12,out1)*(.05+.34*smoothstep(.46,.8,a*.45+b*.35+c*.25)));
    }
    run=max(run,nose)*step(abs(n.y),.7);
    float top=smoothstep(.6,.95,n.y);
    vec3 grime=vec3(.62,.565,.48);
    ${HOLD}outgoingLight*=k;
    outgoingLight=mix(outgoingLight,outgoingLight*grime,clamp(run*.60*(hkPos.y>4.4?1.:.35),0.,1.));
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.62,.59,.52),top*(.45+.5*hsValue(q*3.)));
    float crack=1.-smoothstep(.0,.006+fw,abs(hsValue(q*vec2(.9,1.7)+7.)-.5)*.35);
    outgoingLight*=1.-.10*crack*close*step(.62,hsValue(q*.6+20.));
    // Undersides see the street, not the sky.
    outgoingLight*=mix(vec3(1.),vec3(1.10,.98,.88),smoothstep(.25,.95,-n.y));
    // The wall round the blank tablet over the corner door lies back in the shade of the arch.
    if(w.x>16.5&&abs(w.y+4.345)<1.7&&hkPos.y>4.36&&hkPos.y<6.&&abs(n.y)<.5&&out1<.29&&out1>.1)outgoingLight*=.78;
    outgoingLight*=lsDay(hkPos,n);
    if(lsNight>.5)outgoingLight+=diffuseColor.rgb*vec3(1.,.80,.47)*(lsWash(hkPos,w)+.085*smoothstep(4.4,6.,hkPos.y))*(.75+.25*k)*mix(1.,.35,abs(n.y));`;
  for(const id of["cream","trim","white"])shade(m[id],"render",RENDER);
  shade(m.fin,"fin",HOLD+`vec3 n=lsN;vec2 q=lsFace(hkPos,n);
    vec2 j=abs(fract(q/vec2(1.55,2.4)+vec2(.5,.35))-.5)*vec2(1.55,2.4);float fw=lsFine(q);
    outgoingLight*=.95+.09*hsValue(q*.7)+.05*(hsValue(q*13.)-.5)+(1.-smoothstep(.003,.012,fw))*.07*(hsValue(q*71.)-.5)-.22*(1.-smoothstep(.006,.012+fw,min(j.x,j.y)))*min(1.,.012/fw);
    outgoingLight*=1.-.14*smoothstep(.55,.9,hsValue(vec2(q.x*5.,q.y*.2)))*lsDay(hkPos,n);outgoingLight*=mix(.55,1.,lsDay(hkPos,n));`);
  // Hand rails of washed stone gone grey-brown, with faint darker weather and pale rubbed spots.
  shade(m.rail,"rail",HOLD+`vec3 n=lsN;vec2 w=lsUV(hkPos),q=lsFace(hkPos,n);float fw=lsFine(w);
    float a=hsValue(w*2.1),b=hsValue(w*9.+hkPos.y*7.),c=hsValue(w*63.+hkPos.y*50.);
    outgoingLight*=.80+.22*a+.20*b+(1.-smoothstep(.003,.012,fw))*.30*(c-.5);
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(1.42,1.40,1.34),smoothstep(.70,.92,b*.6+c*.4)*.55);
    outgoingLight*=mix(1.,.72,smoothstep(.6,.95,-n.y));if(lsNight>.5)outgoingLight+=diffuseColor.rgb*vec3(1.,.8,.47)*lsWash(hkPos,w)*.6;`);
  // Balusters: the cream paint of the wall, a little dirt left in the hollows at neck and foot.
  m.baluster=m.cream.clone();m.baluster.userData={...m.cream.userData};
  shade(m.baluster,"baluster",HOLD+`vec3 n=lsN;vec2 w=lsUV(hkPos),q=lsFace(hkPos,n);float h=hkPos.y-(hkPos.y>8.8?9.05:5.23);
    float neck=exp(-abs(h-.485)*34.)+.8*exp(-abs(h-.075)*30.);outgoingLight*=.88+.09*hsValue(w*6.);
    outgoingLight*=mix(vec3(1.),vec3(.60,.545,.46),clamp(neck*(.45+.75*hsValue(w*19.))+.35*smoothstep(.55,.85,hsValue(vec2(q.x*23.,h*2.))),0.,1.));
    outgoingLight*=mix(1.,.80,smoothstep(.3,.9,-n.y));if(lsNight>.5)outgoingLight+=diffuseColor.rgb*vec3(1.,.8,.47)*lsWash(hkPos,w)*.8;`);

  // ---- Granite of the arcade piers: rose-grey, black mica in uneven grains, tooled faces, a sunk margin, level joints.
  // Every pier has its own spalled edges, traces of red paint and patches of grey-purple paint.
  for(const id of["granite","plinth"]){
    m[id].defines={...m[id].defines,USE_UV:""};
    shade(m[id],"stone-"+id,HOLD+`
      vec3 n=lsN;vec2 q=lsFace(hkPos,n),w=lsUV(hkPos);float fw=lsFine(q),near=1.-smoothstep(.0015,.008,fw);
      vec2 pier=lsPier(w);float id=pier.x,h1=hsHash(vec2(id,3.)),h2=hsHash(vec2(id,11.)),h3=hsHash(vec2(id,23.));
      vec2 s=mat2(.82,.57,-.57,.82)*q+id*3.1;
      float warp=hsValue(s*70.),g1=hsValue(s*vec2(330.,270.)+warp),g2=hsValue(mat2(.5,.866,-.866,.5)*q*230.+warp),g3=hsValue(s*46.);
      vec3 tone=vec3(1.)+near*(vec3(-.62)*smoothstep(.66,.76,g1*.82+g3*.18)+vec3(.24,.23,.21)*smoothstep(.52,.78,g2)-vec3(.16)*smoothstep(.45,.25,g2)+vec3(.05,-.01,-.03)*smoothstep(.5,.8,g3)+vec3((g3-.5)*.12));
      float blotch=hsValue(q*vec2(2.2,1.4)+hsValue(q*.7)*3.+id*7.),fine=hsValue(q*9.+id);
      tone*=.93+.12*blotch+.07*(fine-.5);
      // Traces of red lettering and paint under the capital; more on some piers than on others.
      float at=1.9+1.7*h1,tall=.25+.75*h3;
      float red=smoothstep(.56,.66,hsValue(q*vec2(6.+5.*h2,4.+6.*h3)+id*5.7)*.6+hsValue(q*21.+id*3.)*.45)*(1.-smoothstep(tall*.5,tall,abs(hkPos.y-at)))*step(.35,h2);
      tone=mix(tone,tone*vec3(1.05,.72,.64),red*(.25+.35*h1));
      // A band painted over in grey-purple.
      float over=(id==3.||id==5.||id==7.)?1.:0.,ragged=.05*(hsValue(q*vec2(17.,3.))-.5)+.03*fine;
      float patchy=over*smoothstep(1.12,1.14,hkPos.y+ragged+.10*h1)*(1.-smoothstep(1.86,1.88,hkPos.y+ragged*3.+.22*h3))*(1.-.75*smoothstep(.62,.70,hsValue(q*vec2(8.,5.)+id)));
      tone=mix(tone,vec3(.74,.72,.80)*(.93+.10*fine),patchy*.72);
      // Rust and soot, thin and upright.
      tone=mix(tone,tone*vec3(.70,.66,.62),.40*smoothstep(.55,.88,hsValue(q*vec2(6.,1.1)+13.+id)));
      ${id==="plinth"?"tone*=.97-.13*smoothstep(.55,.75,hsValue(q*vec2(13.,3.5)+id*9.))-.30*exp(-max(hkPos.y-.12,0.)*(13.+9.*hsValue(vec2(q.x*9.,id))));":`
      if(vUv.x+vUv.y>0.){
        vec2 e=vec2(min(vUv.x,1.-vUv.x)*.68,min(vUv.y*3.,9.));float m1=min(e.x,e.y);
        float g=1.-smoothstep(.004,.008+fw,abs(m1-.075));
        tone*=1.-.38*g*min(1.,.01/fw);tone*=mix(1.05,1.,step(.075,m1));
        // One or two larger spalls on the arrises of some piers.
        float bite=.075*smoothstep(.66,.90,hsValue(vec2(id*17.+floor(vUv.x+.5)*3.,q.y*1.9)))*step(.45,h3)*(.7+.6*hsValue(q*24.));
        tone=mix(tone,vec3(.66,.62,.58)*(.9+.2*fine),(1.-smoothstep(bite-.006,bite+.001+fw,e.x))*step(.004,bite)*.85);
      }`}
      // Joints, with stone broken away along them.
      float joint=9.;joint=min(joint,abs(hkPos.y-2.06));joint=min(joint,abs(hkPos.y-3.30));
      tone*=1.-.42*(1.-smoothstep(.003,.008+fw,joint))*min(1.,.012/fw);
      float spall=(1.-smoothstep(.015,.02+.09*h3,joint+.05*hsValue(q*23.)))*smoothstep(.52,.64,hsValue(vec2(q.x*7.,id*9.+floor(hkPos.y))));tone=mix(tone,tone*vec3(.70,.66,.61),spall*.8);
      outgoingLight*=tone*mix(1.,.72,smoothstep(.6,.95,-n.y))*mix(1.,lsDay(hkPos,n),.75);`);
  }

  // ---- Terrazzo: broken marble chips, 2 to 9 mm, thickly but unevenly strewn in a coloured ground (measured against
  // the plaque in SS2_34). With distance the largest size passes step by step into clusters a pixel or two wide, each step
  // blended into the next, so that the wall keeps its speckle. The pixel is taken by its area, or a face seen at a slant
  // would lose its chips before the one beside it.
  const CHIPS=`
    // Cover (w) and tone of one size of chip; tone 0 is a dark chip, .4 to 1 a pale one.
    vec2 lsChips(vec2 q,float g,float few,float px){
      vec2 p=q*g+g*.37,i=floor(p),r=fract(p);float best=9.,id=0.;
      for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){
        vec2 o=vec2(float(x),float(y)),h=vec2(hsHash(i+o),hsHash(i+o+31.7)),d=o+.10+.8*h-r;
        float a=6.28*hsHash(i+o+5.),b=hsHash(i+o+51.),size=.35+1.05*b*b,l=max(abs(d.x*cos(a)+d.y*sin(a))*(1.2+.9*h.x),abs(d.y*cos(a)-d.x*sin(a)))/size;
        if(l<best){best=l;id=hsHash(i+o+77.);}
      }
      return vec2((1.-smoothstep(.36-min(.2,px*g*.3),.40+px*g*.45,best))*step(few,id),step(few+.10,id)*(.4+.6*(id-few-.10)/(.9-few)));
    }`;
  const TERRAZZO=(ground,pale,dark)=>`
    vec3 n=lsN;vec2 q=lsFace(hkPos,n),dx=dFdx(q),dy=dFdy(q);float px=max(sqrt(abs(dx.x*dy.y-dx.y*dy.x)),1e-5);
    float crowd=.16*(hsValue(q*5.)-.5)+.14*(hsValue(q*17.+3.)-.5);
    vec3 col=vec3(${ground})*(.94+.12*hsValue(q*97.)),mid=mix(vec3(${dark}),vec3(${pale})*.68,.75);
    // Fine grit, medium and large chips; a size smaller than the pixel is only its average.
    for(int s=0;s<2;s++){float g=s==0?390.:185.,gone=smoothstep(.45,1.1,px*g);vec2 c=gone<1.?lsChips(q,g,.42-crowd,px):vec2(0.);
      col=mix(col,mix(vec3(${dark}),vec3(${pale})*c.y,step(.01,c.y)),c.x*(1.-gone)*.85);col=mix(col,mid,.20*gone);}
    float far=max(0.,log2(px*88.*1.9)),step0=floor(far),part=fract(far),big=88./exp2(step0),calm=1./(1.+.16*far);
    vec2 c0=lsChips(q,big,.46-crowd,px),c1=part>.001?lsChips(q,big*.5,.46-crowd,px):vec2(0.);
    vec3 a0=mix(col,mix(vec3(${dark}),vec3(${pale})*c0.y,step(.01,c0.y)),c0.x*calm),a1=mix(col,mix(vec3(${dark}),vec3(${pale})*c1.y,step(.01,c1.y)),c1.x*calm);
    col=mix(a0,a1,part);
    // Rubbed places, seen only from near.
    col=mix(col,vec3(${pale})*.52,.24*smoothstep(.50,.80,hsValue(q*vec2(3.1,2.3)+hsValue(q*9.)*.8+11.))*(1.-smoothstep(.0015,.005,px)));
    float lum=dot(outgoingLight,vec3(.333))/max(dot(diffuseColor.rgb,vec3(.333)),.01);
    vec3 ray=hsRay();float fres=pow(1.-abs(dot(n,ray)),4.);
    col*=1.-.07*smoothstep(.45,.85,hsValue(vec2(q.x*4.,q.y*.5)+3.));
    outgoingLight=col*lum*lsDay(hkPos,n)+hsSoft(hkPos,reflect(ray,n),.12)*(.015+.24*fres)*hkStrength*(1.-lsNight)*.45;`;
  shade(m.green,"green",TERRAZZO(".082,.126,.101",".47,.54,.48",".042,.066,.053"),CHIPS);
  shade(m.rose,"rose",TERRAZZO(".225,.130,.114",".56,.46,.42",".115,.066,.058"),CHIPS);

  // ---- Brown gloss paint on old timber: brush marks, rubbed edges, a dull shine.
  shade(m.timber,"timber",HOLD+`
    vec3 n=lsN;vec2 q=lsFace(hkPos,n);float fw=lsFine(q),near=1.-smoothstep(.002,.012,fw);
    float grain=hsValue(vec2(q.x*85.,q.y*2.6)),wide=hsValue(vec2(q.x*9.,q.y*.8)+6.);
    outgoingLight*=(.93+.09*wide+near*.07*(grain-.5))*(1.-.08*smoothstep(.6,.9,hsValue(q*vec2(3.,1.5))));
    vec3 ray=hsRay();float day=lsDay(hkPos,n);
    outgoingLight*=mix(.80,1.,day);
    outgoingLight+=hsSoft(hkPos,reflect(ray,normalize(n+.012*(grain-.5)+.02*(hsValue(q*2.3)-.5))),.07)*(.085+.36*pow(1.-abs(dot(n,ray)),4.))*hkStrength;`);
  shade(m.steel,"steel",HOLD+`vec3 n=lsN;vec2 q=lsFace(hkPos,n);outgoingLight*=.92+.12*hsValue(q*vec2(2.,.7))+.06*(hsValue(q*31.)-.5);
    outgoingLight*=mix(1.,.62,smoothstep(.6,.95,-n.y))*mix(.95,1.,lsDay(hkPos,n))*1.12;`);
  shade(m.iron,"iron",`vec3 n=lsN;outgoingLight*=.85+.4*hsValue(hkPos.xy*19.+hkPos.z*7.);outgoingLight+=vec3(.020,.022,.025)*pow(max(n.y*.5+.5,0.),2.)*hkStrength;outgoingLight*=mix(.7,1.,lsDay(hkPos,n));`);
  shade(m.bronze,"bronze",`vec3 n=lsN,ray=hsRay();vec3 r=hsSoft(hkPos,reflect(ray,n),.12);
    outgoingLight=outgoingLight*mix(.6,1.,lsDay(hkPos,n))+r*vec3(.30,.21,.14)*(.16+.5*pow(1.-abs(dot(n,ray)),3.))*hkStrength;`);
  street.steel(m.grey,{tint:[.50,.51,.52],blur:.16,grain:.2,key:"lsc"});

  // ---- Paving, road and roof tiles.
  shade(m.brick,"brick",`
    vec2 w=lsUV(hkPos);float fw=lsFine(w),d=lsBehind(w);
    // Bricks 215 x 105 mm: across the walk under the verandah, along the kerb outside it, one soldier row between.
    bool under=d>.42;bool tm=dot(w-vec2(15.72,-8.2),vec2(.6295,-.777))>-3.2&&w.x<16.&&w.y<-6.;
    vec2 q=tm?vec2(dot(w,vec2(-.777,-.6295)),dot(w,vec2(.6295,-.777))):w;
    if(!under)q=q.yx;
    if(d<.42&&d>.20)q=q.yx;
    vec2 s=vec2(.108,.218),g=q/s;float row=floor(g.x);g.y+=mod(row,2.)*.5;
    vec2 id=vec2(row,floor(g.y)),r=fract(g),e=min(r,1.-r)*s;
    float joint=(1.-smoothstep(.002,.005+fw*.8,min(e.x,e.y)))*min(1.,.008/fw+.05);
    float h=hsHash(id),h2=hsHash(id+40.);
    vec3 red=mix(vec3(.205,.122,.106),vec3(.165,.106,.096),h),grey=mix(vec3(.166,.148,.140),vec3(.138,.126,.121),h);
    // Older, greyer bricks under the verandah and on the Lai Chi Kok side; redder ones on the point.
    float redness=smoothstep(-.4,-1.6,d)*smoothstep(15.5,18.5,w.x)*.9+.05;
    vec3 c=mix(grey,red,clamp(redness+(h2-.5)*.22,0.,1.));
    c*=.82+.36*hsValue(w*vec2(1.1,.9)+2.);
    c*=1.+(1.-smoothstep(.003,.012,fw))*(.34*(hsValue(w*95.)-.5)+.16*(hsHash(floor(w*330.))-.5));
    c=mix(c,vec3(.115,.105,.097)*(.8+.5*h2),joint*.8);
    // Chewing gum, drips and the dark walking line.
    c*=1.-.35*step(.984,hsHash(floor(w*7.)))*(1.-smoothstep(.03,.05,length(fract(w*7.)-.5)*.143));
    c*=.93+.14*smoothstep(.2,1.4,abs(d-1.5));
    float lum=dot(outgoingLight,vec3(.333))/max(dot(diffuseColor.rgb,vec3(.333)),.01);
    outgoingLight=c*lum*.62*lsDay(hkPos,vec3(0.,1.,0.));`);
  shade(m.kerb,"kerb",HOLD+`vec3 n=lsN;vec2 w=lsUV(hkPos);float fw=lsFine(w);
    float along=dot(w,abs(w.y)<1.?vec2(1.,0.):vec2(-.777,-.6295)),j=abs(fract(along/.92)-.5)*.92;
    outgoingLight*=.80+.22*hsHash(vec2(floor(along/.92+.5),3.))+.12*(hsValue(w*30.)-.5)+.12*(hsHash(floor((w+hkPos.y)*200.))-.5)*(1.-smoothstep(.003,.012,fw));
    outgoingLight*=1.-.55*smoothstep(.452,.458,j)*min(1.,.012/fw);outgoingLight*=mix(.66,1.,smoothstep(-.02,.13,hkPos.y));`);
  shade(m.court,"court",`vec2 w=lsUV(hkPos);float fw=lsFine(w);vec2 s=vec2(.6,.3),g=w/s;g.x+=mod(floor(g.y),2.)*.5;vec2 r=fract(g),e=min(r,1.-r)*s;
    float h=hsHash(floor(g));outgoingLight*=(.80+.24*h+.10*(hsValue(w*24.)-.5))*(1.-.5*(1.-smoothstep(.003,.006+fw,min(e.x,e.y)))*min(1.,.01/fw))*(.85+.25*hsValue(w*1.3));outgoingLight*=lsDay(hkPos,vec3(0.,1.,0.));`);
  shade(m.tile,"tile",`vec3 n=lsN;vec2 w=lsUV(hkPos);float fw=lsFine(w);vec2 g=w/.33,r=fract(g),e=min(r,1.-r)*.33;float h=hsHash(floor(g));
    vec3 c=mix(vec3(.92,.80,.72),vec3(.50,.46,.45),smoothstep(.35,.8,hsValue(w*2.1)*.7+h*.35));float mould=smoothstep(.42,.64,hsValue(w*1.4+4.)*.55+hsValue(w*7.)*.30+hsValue(w*29.)*.2);c=mix(c,vec3(.20,.19,.19),mould*.9);c*=mix(vec3(1.),vec3(.95,1.0,1.04),.8);
    outgoingLight*=c*(.85+.25*h+.12*(hsValue(w*37.)-.5))*(1.-.55*(1.-smoothstep(.004,.008+fw,min(e.x,e.y)))*min(1.,.014/fw));`);

  // ---- Rooms behind glass: their own dim light, none of the sky's.
  const ROOM=`
    vec3 n=lsN;vec2 w=lsUV(hkPos);float d=max(lsBehind(w),0.);
    bool ground=hkPos.y<4.62;
    float lit=ground?.62+.16*n.y*-1.:mix(.17,.075,smoothstep(.3,2.9,d));
    if(!ground)lit*=n.y>.5?.8:1.;
    vec3 warm=ground?vec3(1.,.91,.76):mix(vec3(1.,.90,.76),vec3(1.,.78,.50),lsNight);
    vec3 own=diffuseColor.rgb*warm*lit*(ground?1.+lsNight*.9:1.-lsNight*.35);`;
  shade(m.room,"room",ROOM+"outgoingLight=own*(.94+.10*hsValue(lsFace(hkPos,n)*1.7));");
  shade(m.dark,"dark","outgoingLight=diffuseColor.rgb*.35;");
  shade(m.deck,"deck",ROOM+`vec2 g=w/.155,r=fract(g);float e=min(min(r.x,1.-r.x),min(r.y,1.-r.y));
    outgoingLight=own*(.8+.35*hsHash(floor(g)))*(1.-.4*(1.-smoothstep(.02,.05,e))*(1.-smoothstep(.01,.05,lsFine(w))));`);

  // ---- Window glass. alpha is how much the reflection hides the room.
  const GLASS=(base,wave)=>`
    vec3 n=lsN,ray=hsRay();if(dot(n,ray)>0.)n=-n;
    vec2 q=lsFace(hkPos,n);
    // Each sheet hangs a little differently and bows a little; old towers bend in it.
    vec2 sheet=floor(vec2(q.x/2.27,hkPos.y/3.9));
    vec2 tilt=(vec2(hsHash(sheet),hsHash(sheet+9.))-.5)*.035+(vec2(hsValue(q*vec2(.9,.4)+sheet*3.),hsValue(q*vec2(.5,.8)+sheet*5.))-.5)*${f(wave)};
    vec3 t=normalize(vec3(n.z,0.,-n.x)+1e-5),r=reflect(ray,normalize(n+t*tilt.x+vec3(0.,tilt.y,0.)));
    vec3 mir=hsStreet(hkPos+vec3(hsHash(sheet+3.)*31.,0.,hsHash(sheet+6.)*23.),r);
    float fr=${f(base)}*(1.-.5*lsNight)+(1.-${f(base)})*pow(1.-abs(dot(n,ray)),4.);
    fr*=mix(1.,.35,lsNight);
    // Dust and rain marks catch a little light.
    float dust=.016*hsValue(vec2(q.x*9.,q.y*1.3))+.012*hsValue(q*3.);
    vec3 col=mir*fr*mix(1.,.10,lsNight)+dust*hkStrength;
    float alpha=clamp(fr+.20,0.,.97);
    outgoingLight=col/alpha;diffuseColor.a=alpha;`;
  shade(m.glass,"glass",GLASS(.15,.05));
  shade(m.pane,"pane",GLASS(.09,.03)+`{float day=lsDay(hkPos,n);outgoingLight*=mix(.6,1.,day);}`);

  // ---- Lamps: plain bright surfaces whose strength changes at night.
  const lamp=(day,after)=>{const x=new T.MeshBasicMaterial();x.userData.levels=[new T.Color(...day),new T.Color(...after)];x.color.copy(x.userData.levels[0]);return x;};
  const lamps={cove:lamp([.86,.66,.40],[1.5,1.08,.56]),panel:lamp([1.0,.80,.54],[1.5,1.1,.62]),spot:lamp([.92,.90,.84],[1.6,1.42,1.05]),arc:lamp([.22,.22,.21],[1.6,1.42,1.05]),shop:lamp([1.3,1.12,.85],[1.5,1.22,.8])};
  Object.assign(m,lamps);
  // A painted sheet: signs, plaques, name boards. `clear` keeps the ground transparent.
  L.sheet=(w,h,paint,{rough=.6,metal=0,clear=false,glow=0,day=true}={})=>{
    const map=hk.canvas(w,h,paint);map.wrapS=map.wrapT=T.ClampToEdgeWrapping;map.anisotropy=8;
    const x=new T.MeshStandardMaterial({map,roughness:rough,metalness:metal,alphaTest:clear?.35:0,...(glow?{emissive:0xffffff,emissiveMap:map,emissiveIntensity:glow}:{})});
    if(!glow&&day)shade(x,"sheet","vec3 n=lsN;outgoingLight*=mix(.72,1.,lsDay(hkPos,n));");
    return x;
  };
  // White-painted things in the lit shop window and the shade inside their openings.
  L.bright=new T.MeshStandardMaterial({color:0xf0ede4,roughness:.8});shade(L.bright,"bright","vec3 n=lsN;outgoingLight=diffuseColor.rgb*vec3(1.,.97,.91)*(.50+.42*(1.-smoothstep(3.52,3.76,lsBehind(lsUV(hkPos))))+.10*n.y+.05*n.x)*(1.+.12*lsNight);");
  // The white model of the house in the shop window: the deeper the face, the darker, so that it reads through the glass.
  L.relief=new T.MeshStandardMaterial({color:0xe9e4d6,roughness:.85});shade(L.relief,"relief","vec3 n=lsN;vec2 q=lsFace(hkPos,n);float d=lsBehind(lsUV(hkPos));outgoingLight=diffuseColor.rgb*vec3(1.,.975,.91)*(mix(.68,.36,smoothstep(3.55,3.72,d))+.20*n.y)*(.95+.1*hsValue(q*2.))*(1.+.2*lsNight);");
  L.slit=new T.MeshStandardMaterial({color:0x4a443c,roughness:.9});shade(L.slit,"slit","outgoingLight=diffuseColor.rgb*.42;");
  // Bronze of the two men in the yard: dark, polished on what stands out, silver sheen of the sky and brown rubbed edges.
  L.figureMetal=new T.MeshStandardMaterial({color:0x413b37,roughness:.4,metalness:.5});
  shade(L.figureMetal,"figure",`vec3 n=lsN,ray=hsRay(),r=reflect(ray,n);float up=n.y*.5+.5,day=lsDay(hkPos,n),dirt=hsValue(hkPos.xz*17.+hkPos.y*13.);
    float sky=smoothstep(-.10,1.05,r.y+.08*(dirt-.5)),window=smoothstep(.35,1.,dot(r,normalize(vec3(.75,.35,-.45)))),rim=pow(1.-abs(dot(n,ray)),3.);
    vec3 own=diffuseColor.rgb*(.26+.74*up)+vec3(.36,.36,.355)*sky*sky*.52+vec3(.40,.40,.39)*window*window*.30+vec3(.20,.20,.21)*rim*.5;
    own*=mix(vec3(1.),vec3(1.16,.98,.78),smoothstep(.35,.85,hsValue(hkPos.xy*5.+hkPos.z*4.))*(1.-sky));outgoingLight=own*(.92+.16*dirt)*mix(.35,1.,day);`);
  L.paneClear=m.pane.clone();shade(L.paneClear,"paneclear",GLASS(.035,.015)+"{float day=lsDay(hkPos,n);outgoingLight*=mix(.6,1.,day);}");
  L.HOLD=HOLD;L.street=street;L.shade=shade;L.night=night;
  return{setNight(on){night.value=on?1:0;for(const x of Object.values(lamps))x.color.copy(x.userData.levels[on?1:0]);}};
};
