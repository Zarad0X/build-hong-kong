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
    float lsFine(vec2 p){return max(length(fwidth(p)),1e-4);}`;
  const uniforms=()=>({...street.uniforms(),lsNight:night});
  // Painted, stone and timber surfaces keep their own colour in shade; the scene's blue sky light would tint them.
  const HOLD=`float lum0=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.82);`;
  const shade=(material,key,body,extra="",more={})=>hk.shader(material,"lsc-"+key,body,{...uniforms(),...more},DECL+extra);

  // ---- Painted render. Dirt runs from the underside of each ledge and lies on every top.
  const RENDER=`
    vec3 n=lsN;vec2 q=lsFace(hkPos,n);float fw=lsFine(q);
    float close=1.-smoothstep(.004,.02,fw);
    float k=.95+.09*(hsValue(q*.42+3.)-.5)+.07*(hsValue(q*vec2(1.6,1.1))-.5);
    k*=1.+close*((hsValue(q*46.)-.5)*.05+(hsValue(q*11.)-.5)*.05);
    float run=0.;
    float edge[5];edge[0]=4.94;edge[1]=8.94;edge[2]=12.95;edge[3]=16.74;edge[4]=17.48;
    float a=hsValue(vec2(q.x*7.5,hkPos.y*.35)),b=hsValue(vec2(q.x*2.1,hkPos.y*.12+4.)),c=hsValue(vec2(q.x*23.,hkPos.y*.7));
    for(int i=0;i<5;i++){
      float d=edge[i]-hkPos.y;
      if(d>0.)run=max(run,exp(-d*(1.1+2.4*b))*(.25+.75*smoothstep(.35,.8,a*.65+c*.35)));
      // The nose of the ledge itself is the dirtiest part.
      run=max(run,step(d,0.)*step(-.24,d)*(.04+.30*smoothstep(.5,.8,a*.5+b*.5)));
    }
    run*=step(abs(n.y),.7);
    float top=smoothstep(.6,.95,n.y);
    vec3 grime=vec3(.60,.545,.46);
    ${HOLD}outgoingLight*=k;
    outgoingLight=mix(outgoingLight,outgoingLight*grime,clamp(run*.62*(hkPos.y>4.4?1.:.35),0.,1.));
    outgoingLight=mix(outgoingLight,outgoingLight*vec3(.62,.59,.52),top*(.45+.5*hsValue(q*3.)));
    // Damp stains low on the ground floor and hairline cracks.
    float crack=1.-smoothstep(.0,.006+fw,abs(hsValue(q*vec2(.9,1.7)+7.)-.5)*.35);
    outgoingLight*=1.-.10*crack*close*step(.62,hsValue(q*.6+20.));
    // Undersides see the street, not the sky.
    outgoingLight*=mix(vec3(1.),vec3(1.10,.98,.88),smoothstep(.25,.95,-n.y));
    outgoingLight*=lsDay(hkPos,n);`;
  for(const id of["cream","trim","white"])shade(m[id],"render",RENDER);
  shade(m.fin,"fin",HOLD+`vec3 n=lsN;vec2 q=lsFace(hkPos,n);
    vec2 j=abs(fract(q/vec2(1.55,2.4)+vec2(.5,.35))-.5)*vec2(1.55,2.4);float fw=lsFine(q);
    outgoingLight*=.95+.09*hsValue(q*.7)+.03*hsValue(q*13.)-.22*(1.-smoothstep(.006,.012+fw,min(j.x,j.y)))*min(1.,.012/fw);
    outgoingLight*=1.-.14*smoothstep(.55,.9,hsValue(vec2(q.x*5.,q.y*.2)))*lsDay(hkPos,n);outgoingLight*=mix(.55,1.,lsDay(hkPos,n));`);
  // Weathered hand rails: brown-black lichen over old paint.
  shade(m.rail,"rail",`vec3 n=lsN;vec2 q=lsFace(hkPos,n);
    float a=hsValue(q*vec2(3.,9.)),b=hsValue(q*vec2(17.,31.)),c=hsValue(q*vec2(1.1,2.)+5.);
    outgoingLight*=mix(vec3(.62,.58,.54),vec3(1.65,1.62,1.5),smoothstep(.52,.86,a*.45+b*.25+c*.4))*(.8+.4*b);
    outgoingLight*=mix(1.,.6,smoothstep(.6,.95,-n.y));`);

  // ---- Granite of the arcade piers: rose-grey, black mica, tooled faces, a sunk margin and level joints.
  for(const id of["granite","plinth"]){
    m[id].defines={...m[id].defines,USE_UV:""};
    shade(m[id],"stone-"+id,HOLD+`
      vec3 n=lsN;vec2 q=lsFace(hkPos,n);float fw=lsFine(q);
      float c1=hsHash(floor(q*240.)),c2=hsHash(floor(q*118.+7.)),c3=hsValue(q*60.),near=1.-smoothstep(.002,.010,fw);
      vec3 tone=vec3(1.)+near*(vec3(-.42)*step(.86,c2)+vec3(.24,.22,.20)*step(.80,c1)+vec3(.10,-.02,-.05)*step(.72,c3)+vec3((c3-.5)*.18));
      float blotch=hsValue(q*vec2(2.2,1.4)+hsValue(q*.7)*3.),fine=hsValue(q*9.);
      tone*=.90+.16*blotch+.08*(fine-.5);
      // Paint and rust that was never quite cleaned off, and soot that fades upwards.
      tone=mix(tone,tone*vec3(1.04,.84,.77),.5*smoothstep(.62,.8,hsValue(q*vec2(3.1,1.9)+31.)));
      tone=mix(tone,tone*vec3(.60,.57,.53),.55*smoothstep(.50,.85,hsValue(q*vec2(6.,1.1)+13.))+.35*exp(-max(hkPos.y-.1,0.)*2.2));
      ${id==="plinth"?"tone*=.86+.32*smoothstep(.45,.62,hsValue(q*11.))*(1.-smoothstep(.3,.9,hkPos.y))+.10*(hsValue(q*38.)-.5);":`
      if(vUv.x+vUv.y>0.){
        vec2 e=vec2(min(vUv.x,1.-vUv.x)*.68,min(vUv.y*3.,9.));float m1=min(e.x,e.y);
        float g=1.-smoothstep(.004,.008+fw,abs(m1-.075));
        tone*=1.-.38*g*min(1.,.01/fw);tone*=mix(1.05,1.,step(.075,m1));
      }`}
      float joint=9.;joint=min(joint,abs(hkPos.y-2.06));joint=min(joint,abs(hkPos.y-3.30));
      tone*=1.-.42*(1.-smoothstep(.003,.008+fw,joint))*min(1.,.012/fw);
      outgoingLight*=tone*mix(1.,.72,smoothstep(.6,.95,-n.y))*mix(1.,lsDay(hkPos,n),.75);`);
  }

  // ---- Terrazzo: broken marble chips in a coloured ground. Cells are jittered so no grid shows.
  const TERRAZZO=(ground,pale,dark)=>`
    vec3 n=lsN;vec2 q=lsFace(hkPos,n);float fw=lsFine(q);
    vec3 c=vec3(0.);float weight=0.;
    for(int s=0;s<2;s++){
      float g=s==0?92.:185.;vec2 p=q*g+float(s)*9.,i=floor(p),r=fract(p);float best=9.,id=0.;
      for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){
        vec2 o=vec2(float(x),float(y)),h=vec2(hsHash(i+o),hsHash(i+o+31.7)),d=o+.15+.7*h-r;
        float a=6.28*hsHash(i+o+5.),l=max(abs(d.x*cos(a)+d.y*sin(a))*1.5,abs(d.y*cos(a)-d.x*sin(a)));
        if(l<best){best=l;id=hsHash(i+o+77.);}
      }
      float in1=(1.-smoothstep(.30,.36+fw*g*.6,best))*step(.46,id);
      float w=s==0?in1:in1*(1.-weight)*.75;
      c=mix(c,id>.56?vec3(${pale})*(.55+.75*(id-.56)):vec3(${dark}),w);weight=max(weight,w);
    }
    vec3 base=vec3(${ground})*(.86+.22*hsValue(q*2.3)+.12*hsValue(q*17.));
    vec3 mean=mix(base,vec3(${pale})*.8,.24);
    vec3 col=mix(mix(base,c,weight),mean,smoothstep(.006,.018,fw));
    float lum=dot(outgoingLight,vec3(.333))/max(dot(diffuseColor.rgb,vec3(.333)),.01);
    vec3 ray=hsRay();float fres=pow(1.-abs(dot(n,ray)),4.);
    col*=1.-.16*smoothstep(.45,.85,hsValue(vec2(q.x*4.,q.y*.5)+3.));
    outgoingLight=col*lum*lsDay(hkPos,n)+hsSoft(hkPos,reflect(ray,n),.06)*(.03+.30*fres)*hkStrength*(1.-lsNight)*.6;`;
  shade(m.green,"green",TERRAZZO(".165,.240,.190",".56,.62,.56",".085,.125,.10"));
  shade(m.rose,"rose",TERRAZZO(".360,.215,.190",".62,.54,.50",".20,.11,.10"));

  // ---- Brown gloss paint on old timber: brush marks, rubbed edges, a dull shine.
  shade(m.timber,"timber",HOLD+`
    vec3 n=lsN;vec2 q=lsFace(hkPos,n);float fw=lsFine(q),near=1.-smoothstep(.002,.012,fw);
    float grain=hsValue(vec2(q.x*85.,q.y*2.6)),wide=hsValue(vec2(q.x*9.,q.y*.8)+6.);
    outgoingLight*=(.88+.20*wide+near*.16*(grain-.5))*(1.-.12*smoothstep(.6,.9,hsValue(q*vec2(3.,1.5))));
    vec3 ray=hsRay();float day=lsDay(hkPos,n);
    outgoingLight*=mix(.80,1.,day);
    outgoingLight+=hsSoft(hkPos,reflect(ray,normalize(n+.03*(grain-.5))),.16)*(.022+.22*pow(1.-abs(dot(n,ray)),4.))*hkStrength;`);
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
    vec3 c=mix(vec3(1.05,.95,.88),vec3(.62,.60,.60),smoothstep(.45,.85,hsValue(w*2.1)*.7+h*.35));
    outgoingLight*=c*(.85+.25*h+.12*(hsValue(w*37.)-.5))*(1.-.55*(1.-smoothstep(.004,.008+fw,min(e.x,e.y)))*min(1.,.014/fw));`);

  // ---- Rooms behind glass: their own dim light, none of the sky's.
  const ROOM=`
    vec3 n=lsN;vec2 w=lsUV(hkPos);float d=max(lsBehind(w),0.);
    bool ground=hkPos.y<4.62;
    float lit=ground?.62+.16*n.y*-1.:mix(.17,.075,smoothstep(.3,2.9,d));
    if(!ground)lit*=n.y>.5?.8:1.;
    vec3 warm=ground?vec3(1.,.91,.76):mix(vec3(1.,.90,.76),vec3(1.,.78,.50),lsNight);
    vec3 own=diffuseColor.rgb*warm*lit*(1.+lsNight*(ground?.9:4.5));`;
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
  const lamps={cove:lamp([.86,.66,.40],[1.5,1.08,.56]),panel:lamp([1.0,.80,.54],[1.5,1.1,.62]),spot:lamp([.92,.90,.84],[1.6,1.42,1.05]),shop:lamp([1.3,1.12,.85],[1.5,1.22,.8])};
  Object.assign(m,lamps);
  // A painted sheet: signs, plaques, name boards. `clear` keeps the ground transparent.
  L.sheet=(w,h,paint,{rough=.6,metal=0,clear=false,glow=0,day=true}={})=>{
    const map=hk.canvas(w,h,paint);map.wrapS=map.wrapT=T.ClampToEdgeWrapping;map.anisotropy=8;
    const x=new T.MeshStandardMaterial({map,roughness:rough,metalness:metal,alphaTest:clear?.35:0,...(glow?{emissive:0xffffff,emissiveMap:map,emissiveIntensity:glow}:{})});
    if(!glow&&day)shade(x,"sheet","vec3 n=lsN;outgoingLight*=mix(.72,1.,lsDay(hkPos,n));");
    return x;
  };
  L.HOLD=HOLD;L.street=street;L.shade=shade;L.night=night;
  return{setNight(on){night.value=on?1:0;for(const x of Object.values(lamps))x.color.copy(x.userData.levels[on?1:0]);}};
};
