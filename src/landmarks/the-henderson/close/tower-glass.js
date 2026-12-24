// The Henderson's curtain wall close up. Every pane mirrors the real neighbours: rays are traced to
// boxes standing where the towers around Murray Road stand, so each petal shows bent upright strips
// of them against the sky, as in the 2025 photographs. Joints, blinds and ceilings are drawn in panes
// and storeys from the mesh's uv (pane + 100 x petal, height in metres).
window.buildTheHendersonGlass = function({ T, petals, reflections }) {
  const { STOREY, FLOOR3, PETALS } = petals;
  const night = { value: 0 };
  const f = v => v.toFixed(2);
  // x0, z0, x1, z1 | height, tone, look: 0 dark glass, 1 pale wall with punched windows, 2 lit grid.
  const towers = [
    [115, -135, 160, -88, 283, 0.2, 2], [4, -137, 56, -85, 315, 0.16, 2], [-79, -24, -46.5, 6, 146, 0.34, 1],
    [-200, -78, -128, -22, 180, 0.26, 0], [-43, 96, 8, 124, 188, 0.17, 0], [70, 112, 116, 152, 185, 0.22, 2],
    [240, -80, 285, -36, 179, 0.3, 0], [170, 90, 215, 135, 120, 0.55, 1],
  ];
  const CITY = `
    const vec4 hdA[${towers.length}]=vec4[${towers.length}](${towers.map(b => `vec4(${b.slice(0, 4).map(f)})`)});
    const vec3 hdB[${towers.length}]=vec3[${towers.length}](${towers.map(b => `vec3(${b.slice(4).map(f)})`)});
    const float hdPanes[${PETALS.length}]=float[${PETALS.length}](${PETALS.map(p => f(p.panes))});
    vec3 hdSky(vec3 r){
      vec3 s=mix(vec3(.36,.43,.50),vec3(.095,.165,.265),smoothstep(0.,.7,r.y));
      vec2 q=r.xz*2.4/(.35+abs(r.y));
      float c=hdValue(q+3.)*.6+hdValue(q*2.3+9.)*.28+hdValue(q*5.1)*.12;
      return mix(s,vec3(.72,.77,.81),.60*smoothstep(.40,.86,c));
    }
    // turn: how far this petal's low background is swung round, so no two petals mirror the same trees.
    vec3 hdCity(vec3 p,vec3 r,float px,float turn){
      vec3 q=vec3(abs(r.x)<1e-4?1e-4:r.x,r.y,abs(r.z)<1e-4?1e-4:r.z);
      vec3 c=hdSky(r);
      float best=1e5;
      for(int i=0;i<${towers.length};i++){
        vec4 a=hdA[i];vec3 b=hdB[i];
        vec2 u=(a.xy-p.xz)/q.xz,v=(a.zw-p.xz)/q.xz,lo=min(u,v),hi=max(u,v);
        float t=max(lo.x,lo.y);
        if(t<0.||t>min(hi.x,hi.y)||t>best)continue;
        vec3 h=p+q*t;
        if(h.y>b.x+px*t*1.5||h.y<0.)continue;
        // Fade in over the footprint of the ray at the edges: hard ones break into steps.
        float ws=px*t*1.5+.05,cov=smoothstep(0.,2.*ws,min(hi.x,hi.y)-t)*smoothstep(b.x+ws,b.x-ws,h.y);
        if(cov>.5)best=t;
        vec3 under=c;
        bool side=lo.x>lo.y;
        float along=side?h.z:h.x,w=px*t;
        float shade=side?1.:.72;
        vec2 g=vec2(along/3.2,h.y/3.9),k=abs(fract(g)-.5);
        if(b.z==1.){
          float win=smoothstep(.29,.25,k.x)*smoothstep(.27,.22,k.y);
          win=mix(win,.3,smoothstep(.45,1.5,w));
          c=mix(vec3(b.y)*mix(vec3(.96,.975,.97),vec3(.62,.80,.98),smoothstep(25.,90.,p.y)),vec3(.05,.06,.07),win)*shade;
        }else{
          vec3 glass=mix(vec3(.035,.055,.075),vec3(.15,.21,.27),smoothstep(0.,b.x,h.y))+.10*vec3(.8,.95,1.)*hdValue(vec2(along*.05,h.y*.02+b.x));
          float grid=max(smoothstep(.40,.47,k.x),smoothstep(.40,.47,k.y));
          grid=mix(grid,.24,smoothstep(.45,1.5,w));
          c=mix(glass,vec3(b.z==2.?.44:.27),grid*(b.z==2.?.75:.5))*(.7+.3*shade);
        }
        c=mix(under,c,cov);
      }
      if(best>9e4){
        // Low blocks and the Peak behind them to the south; trees of the two gardens at the foot.
        float az=atan(q.x,q.z)+turn,el=r.y/length(r.xz);
        float hill=(.10+.10*hdValue(vec2(az*3.,4.))+.03*hdValue(vec2(az*17.,1.)))*smoothstep(.15,-.5,r.z);
        c=mix(c,mix(vec3(.035,.055,.028),vec3(.10,.15,.125),smoothstep(20.,90.,p.y))+.05*hdValue(vec2(az*60.,el*50.)),smoothstep(.004,-.004,el-hill));
        float ba=az*26.,block=floor(ba),we=max(px*1.5,.004),wb=min(we*26.,.45),nb=block+(fract(ba)>.5?1.:-1.);
        float join=.5*(1.-smoothstep(0.,wb,min(fract(ba),1.-fract(ba))));
        float r0=.02+.15*hdHash(vec2(block,5.))*hdHash(vec2(block,8.)),r1=.02+.15*hdHash(vec2(nb,5.))*hdHash(vec2(nb,8.));
        float roof=mix(smoothstep(r0+we,r0-we,el),smoothstep(r1+we,r1-we,el),join)*smoothstep(-.22,-.18,el);
        vec3 wall=mix(vec3(.10,.13,.155),vec3(.29,.31,.325),mix(hdHash(vec2(block,2.)),hdHash(vec2(nb,2.)),join));
        c=mix(c,wall*(.9+.1*sin(el*565.)*(1.-smoothstep(.2,.8,px*90.))),roof);
      }
      // The trees of Chater Garden, Lambeth Walk and Cotton Tree Drive stand 25 to 45 m off.
      float ta=atan(q.x,q.z)+turn*1.7,td=25.+20.*hdValue(vec2(ta*2.,6.)),th=p.y+r.y/max(length(r.xz),.05)*td;
      float crown=(8.+8.*hdValue(vec2(ta*5.,2.))+2.2*hdValue(vec2(ta*21.,7.)))*smoothstep(.22,.42,hdValue(vec2(ta*2.7,12.)));
      float tw=.4+px*td*1.5,tree=smoothstep(crown+tw,crown-tw,th)*smoothstep(-1.6,-.2,th)*smoothstep(-.5,-.16,r.y);
      vec3 leaves=mix(vec3(.012,.022,.010),vec3(.075,.115,.035),smoothstep(.3,.85,hdValue(vec2(ta*34.,th*1.1))*.6+hdValue(vec2(ta*80.,th*2.7))*.4)*smoothstep(-1.,crown,th));
      if(best>td)c=mix(c,leaves,tree);
      if(r.y<0.){
        float t=-p.y/min(r.y,-1e-3);
        if(t<best&&tree<.5){vec3 h=p+r*t;float n=hdValue(h.xz*.12),m=mix(hdValue(h.xz*.9),.5,smoothstep(.2,1.2,px*t));
          bool park=h.x>38.||(h.z>27.&&h.z<58.&&abs(h.x)<32.);
          c=park?mix(vec3(.045,.062,.05),vec3(.10,.125,.085),m*.5+n*.5):mix(vec3(.050,.053,.057),vec3(.115,.114,.110),smoothstep(.3,.7,n)*.7+m*.3);
          // Seen from high up, streets and gardens lie under haze.
          c=mix(c,vec3(.17,.27,.38),(.62*smoothstep(0.,.35,-r.y)+.22)*smoothstep(16.,60.,p.y));}
      }
      return c;
    }`;
  const body = clear => `
    float pet=floor(vUv.x/100.),s=vUv.x-100.*pet,wide=hdPanes[int(pet)];
    vec2 q=vec2(s,(vUv.y-${f(FLOOR3)})/${f(STOREY)});
    bool east=pet==1.;
    if(east)q.x*=1.5;
    vec2 cell=floor(q),k=fract(q),fw=max(fwidth(vUv),vec2(1e-4))*vec2(2.14,1.);
    vec3 mn=hdAxis(inverseTransformDirection(normal,viewMatrix)),ray=hdRay();
    vec3 tx=normalize(cross(vec3(0.,1.,0.),mn));
    // Each pane sits a hair out of plane and bows a little, which breaks reflections at the joints.
    float seed=hdHash(cell+pet*31.);
    vec2 tilt=vec2(seed-.5,hdHash(cell+pet*17.+5.)-.5)*.014+(k-.5)*vec2(.018,.008)+(vec2(hdValue(vUv*vec2(1.3,.35)),hdValue(vUv*vec2(.8,.6)+9.))-.5)*.016;
    vec3 n2=normalize(mn+tx*tilt.x+vec3(0.,tilt.y,0.));
    vec3 r=reflect(ray,n2);
    float px=length(fwidth(reflect(ray,mn)))*1.6+.004;
    vec3 mir=hdCity(hkPos,r,px,(pet-2.5)*.47)*vec3(.86,.98,1.09)*(.95+.10*hdHash(cell+pet*23.+2.));
    float cosv=abs(dot(mn,ray)),fres=pow(1.-cosv,3.);
    // Behind the glass: a pale spandrel strip at each floor, then a blind, a ceiling with lights, or a dark room.
    vec3 room=mix(vec3(.030,.042,.052),vec3(.060,.078,.090),k.y);
    float down=.40+.10*hdHash(vec2(floor(cell.x/4.)+pet*7.,cell.y));
    float blind=step(hdHash(vec2(floor((cell.x+3.*hdHash(vec2(cell.y,pet)))/3.)+pet*13.,cell.y*3.)),vUv.y<43.?(pet==3.||pet==4.?.50:.16):0.)*step(.8-down,k.y)*step(k.y,.8)*step(.04,k.x)*step(k.x,.96);
    room=mix(room,vec3(.36,.42,.41)*(.86+.14*hdValue(vec2(q.x*46.,cell.y))),blind);
    float lamp=(1.-blind)*step(hdHash(cell+pet*3.),.14)*step(.64,k.y)*step(k.y,.67)*step(.2,k.x)*step(k.x,.75);
    room+=lamp*vec3(.34,.35,.32);
    room=mix(room,vec3(.095,.145,.19),step(.8,k.y));
    float amount=.58+.4*fres;
    ${clear ? "" : `if(east){room=vec3(.10,.125,.15)+.03*seed;amount=.44+.5*fres;}`}
    vec3 c=room*(1.-amount)+mir*amount;
    ${clear ? "" : `
    // Offices at night: whole tenancies are lit, a few panes at a time.
    vec2 suite=floor(vec2(q.x/3.,q.y));
    float on=step(hdHash(suite+pet*11.),.52)*step(.12,hdHash(cell+3.))*(east?0.:1.);
    vec3 lit=mix(vec3(.95,.74,.44),vec3(.72,.80,.86),step(.62,hdHash(suite+pet*5.)));
    lit*=(.25+.75*smoothstep(.0,.8,k.y))*step(k.y,.8)*(.75+.25*hdHash(cell));
    c=mix(c,vec3(.010,.016,.026)+mir*.05+lit*on*.75,hdNight);`}
    // Black joints 6 cm wide; the panes beside each crease carry a second transom below the floor line.
    vec2 d=min(k,1.-k)*vec2(east?1.43:2.14,${f(STOREY)});
    float across=pet==0.||pet==2.?1.:pet==4.?1.:2.;
    bool edge=!east&&(s<(pet==5.?2.:1.)||s>wide-(pet==3.?2.:1.));
    if(edge||east)d.y=min(d.y,abs(k.y-.77)*${f(STOREY)});
    vec2 line=(1.-smoothstep(vec2(.04),vec2(.04)+fw,d))*.07/(.07+fw*.45);
    float joint=max(line.x,line.y)*step(0.,s)*step(s,wide);
    c=mix(c,vec3(.020,.025,.030),joint*.93);`;
  const uniforms = () => ({ ...reflections.uniforms(), hdNight: night });
  const DECL = reflections.STREET + CITY + "uniform float hdNight;";
  function facade(hk, material) {
    material.defines = { ...material.defines, USE_UV: "" };
    hk.shader(material, "hd-facade-v1", body(false) + "outgoingLight=c;", uniforms(), DECL);
    return material;
  }
  // The bowl round the third-floor lobby: you look through it where it does not mirror the street.
  function bowl(hk, material) {
    material.defines = { ...material.defines, USE_UV: "" };
    hk.shader(material, "hd-bowl-v1", `
      ${body(true)}
      bool inside=dot(mn.xz,hkPos.xz)<0.;
      // By day the bowl is a mirror first: .84 face on, nearly all at a slant.
      float shine=.84+.15*fres,a=clamp(shine+joint,0.,1.);
      if(inside){c=vec3(.02,.025,.03);a=joint*.9+.05;}
      a=mix(a,max(joint,.12),hdNight);
      outgoingLight=mix(!inside?(mir*shine*(1.-joint)*.92+vec3(.02,.025,.03)*joint)/max(a,.02):c,vec3(.02),hdNight);
      diffuseColor.a=a;`, uniforms(), DECL);
    return material;
  }
  return { facade, bowl, night, CITY: DECL, uniforms };
};
