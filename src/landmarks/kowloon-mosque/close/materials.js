// Kowloon Mosque, close finishes, worked out in metres from the photographs of 2017 to 2026: grey-white veined marble
// slabs with rust under the sills and black rain runs under the cornice, small white mosaic on arches, parapets and
// minarets, a weathered dome, precast lattices with a hall behind them, red-brown marble with pierced cream tiles.
window.kowloonMosqueMaterials=L=>{
  const {kit:{T,hk}}=L,street=window.HK_PROPS.street({hk,detail:L.atlas?"mapExterior":"viewer"});
  const night={value:0},m=L.m={};
  const DECL=street.STREET+`
    uniform float kmNight;
    vec3 kmNormal(vec3 v){return normalize((hkLocal*vec4(v,0.)).xyz);}
    #define kmN kmNormal(inverseTransformDirection(normal,viewMatrix))
    // Along the surface and up it, in metres.
    vec2 kmFace(vec3 p,vec3 n){return abs(n.y)>.65?p.xz:abs(n.x)>abs(n.z)?vec2(-sign(n.x)*p.z,p.y):vec2(sign(n.z)*p.x,p.y);}
    float kmFine(vec2 p){return max(length(fwidth(p)),1e-4);}
    float kmHalf(vec3 p){return max(abs(p.x),abs(p.z));}
    // Daylight left under the cornices and in the entrance; the even light of the scene does not fade there.
    float kmDay(vec3 p,vec3 n){
      float h=kmHalf(p),k=1.;
      if(p.y>2.&&p.y<6.78&&p.z>7.&&p.z<17.21&&abs(p.x)<17.1)k*=mix(1.,.50,smoothstep(-.05,2.1,17.2-p.z))*mix(1.,.84,smoothstep(4.6,6.7,p.y));
      if(h<17.6&&h>16.4&&p.y>9.)k*=1.-.20*smoothstep(11.2,13.2,p.y)*step(p.y,13.4);
      if(h<10.4&&h>9.&&p.y>14.4)k*=1.-.22*smoothstep(16.8,18.5,p.y)*step(p.y,18.6);
      return k;
    }
    // Street lamps and the lit entrance after dark.
    vec3 kmLamps(vec3 p,vec3 n){
      vec3 c=vec3(.21,.20,.215)*(.10+.90*exp(-max(p.y-2.5,0.)*.34))*(.7+.3*n.z);
      if(p.y>2.&&p.y<6.78&&p.z>14.7&&p.z<17.3&&abs(p.x)<14.7)c+=vec3(1.02,.98,.93)*mix(.45,1.,smoothstep(2.,6.5,p.y));
      if(p.z>17.&&p.z<27.&&p.y<4.&&abs(p.x)<12.)c+=vec3(.55,.50,.42)*exp(-(p.z-17.)*.28);
      return c;
    }`;
  const uniforms=()=>({...street.uniforms(),kmNight:night});
  // Pale surfaces keep their own colour in shade; the scene's blue sky light would tint them.
  const HOLD=`float lum0=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);outgoingLight=mix(outgoingLight,diffuseColor.rgb*lum0,.82);`;
  const LAMPS=`if(kmNight>.5)outgoingLight+=diffuseColor.rgb*kmLamps(hkPos,n)*.55;`;
  // Every pattern is written in the numbers its part was drawn in. `L.frame` turns the place on the site into them.
  const shade=(x,key,body,extra="",more={},[name,own]=L.frame)=>hk.shader(x,"km-"+name+"-"+key,`vec3 kmP=${own};`+body.replace(/\bhkPos\b/g,"kmP"),{...uniforms(),...more},DECL+extra);
  const std=(color,roughness=.75,metalness=.02,extra={})=>new T.MeshStandardMaterial({color,roughness,metalness,...extra});
  // Leaves of palms are lit as one mass: thin sheets that face every way would flicker between white and black.
  const FROND=`outgoingLight=mix(outgoingLight,diffuseColor.rgb*(.46+.24*smoothstep(-.4,.9,kmN.y)+.16*hsValue(hkPos.xz*1.7+hkPos.y))*(.45+.55*hkStrength),.78);if(kmNight>.5)outgoingLight+=diffuseColor.rgb*.05;`;L.FROND=FROND;
  L.shade=shade;L.std=std;L.HOLD=HOLD;L.LAMPS=LAMPS;L.street=street;L.night=night;

  // ---- Marble slabs. The size of a slab depends on the place: narrow uprights on the frieze, large courses on the
  // corner piers and the plain walls, metre-wide pieces along the cornice.
  const MARBLE=`
    vec3 n=kmN;vec2 q=kmFace(hkPos,n);float fw=kmFine(q),near=1.-smoothstep(.004,.03,fw),y=hkPos.y,half0=kmHalf(hkPos);
    bool flat0=abs(n.y)>.65,frieze=y>6.70&&y<8.5&&n.z>.7,crown=y>12.88&&y<14.5||y>18.3&&y<19.4;
    vec2 s=frieze?vec2(.655,9.):crown?vec2(1.02,9.):vec2(1.32,1.42),o=frieze?vec2(.5,.5):crown?vec2(.5,.35):vec2(.24,.44);
    if(flat0)s=vec2(1.02);
    vec2 g=q/s+o,id=floor(g),r=min(fract(g),1.-fract(g))*s;float h=hsHash(id+floor(n.xz*3.)*7.),joint=min(r.x,r.y);
    // Veins: warped noise, faint, slanting, broken at every joint and turned a little differently on every slab.
    float a=.62+(h-.5)*.7;if(hsHash(id+5.)>.72)a=-a;vec2 v=mat2(cos(a),-sin(a),sin(a),cos(a))*(q+h*23.);v.x+=.10*hsValue(v.yy*vec2(2.1,1.)+h*9.);
    // Drawn out along the slant: soft grey drifts, and in them a few hair-thin lines that fade in and out.
    float w1=hsValue(v*vec2(4.2,.42)),w2=hsValue(v*vec2(11.,.8)+3.),gate1=smoothstep(.48,.80,hsValue(v*vec2(1.3,.7)+7.));
    float cloud=smoothstep(.45,.95,w1*.65+w2*.35),line1=pow(1.-abs(2.*w2-1.),14.)*gate1,line2=pow(1.-abs(2.*hsValue(v*vec2(23.,1.3))-1.),10.)*gate1;
    vec3 tone=vec3(.985+.05*(h-.5))*mix(vec3(1.),vec3(.90,.91,.925),cloud*.8);
    tone*=1.-(.12*line1+.05*line2)*min(1.,.02/fw);
    tone=mix(tone,tone*vec3(1.03,.985,.92),.5*smoothstep(.55,.9,hsValue(q*.6+9.)));
    // Weather: rust and algae start at the sill and the joints; black runs hang from the lip of the cornice.
    float c1=hsValue(vec2(q.x*7.3,3.)),c2=hsValue(vec2(q.x*1.9,8.)),c3=hsValue(vec2(q.x*23.,y*.7));
    float streak=smoothstep(.48,.80,c1*.55+c2*.25+c3*.28);
    if(frieze){float d=8.48-y;tone=mix(tone,tone*vec3(.93,.86,.70),streak*.65*(1.-smoothstep(.0,.5+1.5*c2,d))+.10*(1.-smoothstep(.0,.10,d)));
      tone*=1.-.24*(1.-smoothstep(.0,.09,y-6.75))*smoothstep(.35,.7,c1);}
    if(!frieze&&!crown&&!flat0){tone=mix(tone,tone*vec3(.90,.87,.80),streak*.5*smoothstep(.2,.9,hsValue(q*vec2(.5,.22)+4.)));tone*=1.-.25*exp(-max(y-(half0>17.3?0.:2.2),0.)*3.)*(.4+.6*c1);}
    if(crown){
      float top=y>18.?19.2:14.26,lip=y>18.?18.95:14.03,d=lip-y,out1=half0-(y>18.?10.2:17.2);
      // More of it on the north and on the southern half of the street front, as in the views of 2022 and 2026.
      float worse=.55+.45*step(.7,n.x)+.40*step(.7,n.z)*smoothstep(3.,-9.,hkPos.x)+.25*step(.7,-n.x);
      float black=smoothstep(.50,.76,c1*.5+c2*.30+c3*.30);
      if(d>0.&&out1>.18)tone*=mix(vec3(1.),vec3(.50,.48,.44),clamp(worse*black*(1.-smoothstep(.0,.25+.75*c2,d)),0.,.92));
      if(d<=0.&&!flat0)tone*=mix(vec3(1.),vec3(.52,.50,.45),clamp(worse*(.25+.8*smoothstep(.45,.8,c3*.6+c1*.4)*smoothstep(-.24,-.02,d)),0.,.8));
      if(d>0.&&out1<=.18)tone*=.93;
    }
    if(flat0&&n.y>0.)tone*=mix(vec3(.78,.78,.75),vec3(.60,.59,.55),smoothstep(.25,.85,hsValue(q*vec2(.7,.6))*.5+hsValue(q*3.)*.3+hsValue(q*13.)*.2));
    // Open joints, dark where water runs out of them; a hairline crack here and there.
    tone*=1.-(.30+.25*c2)*(1.-smoothstep(.002,.006+fw*.8,joint))*min(1.,.010/fw+.10);
    float crack=abs(hsValue(q*vec2(1.7,.8)+31.)-.5);tone*=1.-.20*(1.-smoothstep(.0,.005+fw*.25,crack))*near*step(.80,hsHash(id+3.));
    ${HOLD}outgoingLight*=tone*kmDay(hkPos,n);
    // Undersides see the street, not the sky; the slanted soffit reads warm grey.
    outgoingLight*=mix(vec3(1.),vec3(1.48,1.38,1.22),smoothstep(.15,.7,-n.y));
    ${LAMPS}`;
  shade(m.marble=std(0xbcbcb9,.55),"marble",MARBLE);
  // ---- White mosaic, 22 mm pieces. From afar only clouds of dirt remain.
  const MOSAIC=(key,grime)=>`
    vec3 n=kmN;float round1=${key==="round"?"1.":"0."},rnd=0.;vec2 q=kmFace(hkPos,n);
    if(round1>.5&&abs(n.y)<.7){vec2 c=vec2(sign(hkPos.x),sign(hkPos.z))*16.22,e=hkPos.xz-c;if(max(abs(e.x),abs(e.y))<1.4&&hkPos.y<23.4&&length(e)>.7&&length(e)<1.36){q=vec2(atan(e.x,e.y)*.8,hkPos.y);rnd=1.;}}
    float fw=kmFine(q),near=1.-smoothstep(.002,.012,fw),y=hkPos.y;
    vec2 g=q/.0245,id=floor(g),r=min(fract(g),1.-fract(g));float h=hsHash(id),grout=1.-smoothstep(.05,.10+fw*40.,min(r.x,r.y));
    vec3 tone=vec3(1.-.045*hsValue(q*1.3))*(1.+near*(.07*(h-.5)-.17*grout));
    float c1=hsValue(vec2(q.x*8.1,1.)),c2=hsValue(vec2(q.x*2.3,5.)),c3=hsValue(vec2(q.x*27.,y*.9));
    float streak=smoothstep(.50,.80,c1*.5+c2*.25+c3*.32);
    ${grime}
    // Pieces that have been replaced or patched are a little greyer.
    tone*=1.-.04*step(.80,hsHash(floor(q*vec2(1.1,1.6))))*(1.-rnd);
    ${HOLD}outgoingLight*=tone*kmDay(hkPos,n);outgoingLight*=mix(vec3(1.),vec3(.93,.90,.85),smoothstep(.3,.9,-n.y));
    ${LAMPS}`;
  shade(m.arch=std(0xb9b9b5,.6),"arch",MOSAIC("flat",`{float low=y>14.?14.9:8.50;tone=mix(tone,tone*vec3(.86,.80,.66),.55*exp(-max(y-low,0.)*5.)*(.3+.7*c1));tone=mix(tone,tone*vec3(.84,.82,.77),streak*.35);}`));
  shade(m.parapet=std(0xb8b8b4,.6),"parapet",MOSAIC("round",`
    bool main1=y<16.4||rnd>.5;float foot=y<14.2?0.:main1?14.29:19.21,gap=main1?15.5:20.05;
    if(abs(n.y)<.7&&y<21.){float d=gap-y;
      tone=mix(tone,tone*vec3(.70,.68,.62),streak*.26*(1.-rnd)*step(0.,d)*(1.-smoothstep(.1,.5+.8*c2,d)));
      tone*=1.-.34*exp(-max(y-foot,0.)*11.)*(.4+.8*c1);
      tone=mix(tone,tone*vec3(.72,.71,.66),.45*(1.-rnd)*smoothstep(.55,.82,hsValue(q*vec2(5.,2.2)+7.))*step(d,0.));}
    if(n.y>.7)tone*=vec3(.70,.69,.65)*(.8+.3*c1);
    if(y>21.6)tone=mix(tone,tone*vec3(.74,.73,.69),streak*.5+.25*smoothstep(.3,.9,-n.y));`));

  // ---- Dome: smooth white coating, four seams on the diagonals, grey weather on the shoulder and pigeon dirt.
  shade(m.dome=std(0xb4b4b1,.7),"dome",`
    vec3 n=kmN;float a=atan(hkPos.x,hkPos.z),y=hkPos.y-19.3,rad=max(length(hkPos.xz),.02);vec2 q=vec2(a*4.8,y);float fw=kmFine(hkPos.xy)+kmFine(hkPos.zy)*.5;
    // Measured round the axis, noise has a seam at the back: use the sphere's own direction instead.
    vec3 s=normalize(vec3(hkPos.x,y-3.,hkPos.z));vec2 u=s.xz*5.+s.y*2.3,w=s.zy*4.+s.x*1.7;
    float k1=hsValue(u*.55+w*.35),k2=hsValue(u*1.9-w*.8),k3=hsValue(u*7.+w*5.);
    float d=abs(abs(fract(a/1.5708)-.5)*1.5708)*rad,seam=1.-smoothstep(.012,.026+fw,d),ring=1.-smoothstep(.012,.03+fw,abs(y-1.90));
    // Shallow courses of the shell show as faint rings and uprights.
    float course=1.-smoothstep(.006,.02+fw,abs(fract(y/.92+.2)-.5)*.92);
    vec3 tone=vec3(.98)*(.95+.09*k1);
    tone=mix(tone,tone*vec3(.80,.80,.79),.8*smoothstep(.50,.80,k1*.55+k2*.45)*smoothstep(1.5,4.,y));
    float run=smoothstep(.50,.82,hsValue(vec2(s.x*17.,s.z*17.))*.7+k3*.3);
    tone=mix(tone,tone*vec3(.72,.71,.68),run*.40*smoothstep(9.5,6.,y));
    tone=mix(tone,tone*vec3(.70,.69,.65),(1.-smoothstep(.0,.6,y))*.55*k2);
    tone*=1.-.34*max(seam,ring)-.05*course;
    tone=mix(tone,vec3(1.08),step(.80,hsHash(floor(u*13.)+floor(w*11.)))*step(8.,y)*.25*(1.-smoothstep(.01,.05,fw)));
    ${HOLD}outgoingLight*=tone;${LAMPS}`);

  // ---- Precast lattice. The pattern is a signed distance in one tile, followed into the depth of the slab by the eye ray,
  // so that the bars show their sides; between them lies the hall: green carpet, white columns, rows of tubes.
  const JALI=`
    float kmRing(vec2 p,vec2 c,float r,float w){return w-abs(length(p-c)-r);}
    // p in one tile, -1 to 1. Greater than 0 is stone.
    float kmTile(vec2 p){
      vec2 a=abs(p);float s=max(a.x,a.y)-.885;                                    // frame
      vec2 b=a.x>a.y?a:a.yx;
      float lens=length(b-vec2(.29,-.30))-.44;lens=max(lens,-9.);                 // four petals from the middle
      float petal=max(length(b-vec2(.31,.27))-.415,length(b-vec2(.31,-.27))-.415);s=max(s,.030-abs(petal+.02));
      s=max(s,.032-abs(a.x+a.y-.94)*.707);                                        // square on its point
      s=max(s,.026-abs(b.x-.70));                                                 // square on its side
      s=max(s,kmRing(a,vec2(.46,.30),.115,.030));s=max(s,kmRing(a,vec2(.30,.46),.115,.030)); // scrolls
      s=max(s,.030-abs(a.x-a.y)*.707-max(0.,.42-b.x)*2.);
      s=max(s,.155-length(a-vec2(.83)));                                          // leaves in the corners
      return s;}
    // The north side has another pattern: a net of rounded cells (photograph of 2009).
    float kmNet(vec2 p){
      float s=max(abs(p.x),abs(p.y))-.87;vec2 u=p*2.6,b=vec2(9.);
      for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){vec2 k=floor(u+.5)+vec2(float(x),float(y)),w=abs(k),j=(vec2(hsHash(w+3.),hsHash(w+8.))-.5)*.5*sign(k+.01);if(mod(k.y,2.)>.5)j.x+=.5;float d=length(u-k-j);b=d<b.x?vec2(d,b.x):vec2(b.x,min(b.y,d));}
      return max(s,(.13-(b.y-b.x)*.5)*.38);}
    vec3 kmHall(vec3 p,vec3 d,float up){
      // One storey: floor and ceiling, a back wall ten metres in, square columns between.
      float y0=up>.5?14.5:8.5,y1=up>.5?18.4:12.9;vec3 o=p;vec2 f=abs(p.x)>abs(p.z)?vec2(sign(p.x),0.):vec2(0.,sign(p.z));
      float into=max(-dot(d.xz,f),.02),side=dot(d.xz,vec2(f.y,-f.x)),x0=dot(p.xz,vec2(f.y,-f.x));
      float tb=(up>.5?4.4:9.)/into,ty=d.y>0.?(y1-p.y)/max(d.y,1e-3):(y0-p.y)/min(d.y,-1e-3),t=min(tb,ty);
      vec3 c;vec2 h=vec2(x0+side*t,into*t);
      if(ty<tb){c=d.y>0.?vec3(.30,.31,.30):vec3(.045,.10,.075)*(.8+.4*step(.5,fract(h.y*1.2)))*(1.-.75*kmNight);
        if(d.y>0.){float tube1=(1.-smoothstep(.05,.11,abs(fract(h.y/2.3)-.5)*2.3))*step(.12,abs(fract(h.x/1.5)-.5));tube1*=mix(1.,step(1.2,h.y)*step(h.y,5.),kmNight);c=mix(c,vec3(1.7,1.8,1.75)*mix(.55,3.6,kmNight),tube1);}}
      else c=mix(vec3(.17,.17,.155),vec3(.24,.25,.24),smoothstep(y0,y1,o.y+d.y*t))*(.85+.25*step(.5,fract(h.x*.21)));
      float col=1e3;for(int i=0;i<2;i++){float z=(i==0?2.6:6.4);if(up>.5&&i==1)break;float xx=x0+side*z/into;if(z/into<t&&abs(fract(xx/3.96)-.5)*3.96<.24)col=min(col,z);}
      if(col<1e2)c=vec3(.34,.34,.32)*(1.-.05*col);
      return c*mix(vec3(.30),vec3(.80,.82,.76),kmNight)*(1.-.35*smoothstep(0.,9.,h.y)*(1.-kmNight));}`;
  shade(m.jali=std(0xd8d5ca,.7),"jali",`
    vec3 n=kmN,ray=hsRay();vec2 q=kmFace(hkPos,n);float up=step(14.3,hkPos.y),pitch=mix(1.98,1.7505,up);
    float cx=q.x-(up>.5?(abs(q.x)>3.2?sign(q.x)*6.35:0.):0.),bay=floor(cx/pitch+.5);cx-=bay*pitch;
    vec2 size=up>.5?vec2(.5127,.444):vec2(.58,.5667),p=vec2(cx,hkPos.y-(up>.5?14.86:8.48));
    vec3 tg=normalize(vec3(n.z,0.,-n.x)+1e-5);float in0=max(-dot(ray,n),.12);vec2 slope=vec2(dot(ray,tg),ray.y)/in0;
    float fw=kmFine(q)/size.x*2.,far1=smoothstep(.07,.28,fw);
    vec2 tile=floor(vec2(p.x/size.x+1.5,p.y/size.y));
    bool net=n.x>.7;float first=0.,lay=1.;const float deep=.055;
    if(far1<1.)for(int i=0;i<8;i++){float t=float(i)/7.;vec2 u=p+slope*deep*t;u=(fract(vec2(u.x/size.x+.5,u.y/size.y))-.5)*2.;
      float s=net?kmNet(u):kmTile(u);if(i==0)first=smoothstep(-fw*.6,fw*.6,s);if(s>0.){lay=t;break;}if(i==7)lay=2.;}
    float hTile=hsHash(tile+bay*11.+floor(n.xz*2.)*5.);
    float rust=smoothstep(.62,.90,hsValue(vec2(q.x*4.,q.y*1.1))*.6+hsValue(q*vec2(13.,3.))*.4)*step(.55,hsHash(vec2(bay,floor(n.x*2.+3.))));
    vec3 stone=diffuseColor.rgb*(.72+.08*hTile)*mix(vec3(1.),vec3(.92,.80,.58),rust*.5);
    vec2 e=abs(fract(vec2(p.x/size.x+.5,p.y/size.y))-.5)*2.;stone=mix(stone,stone*vec3(.88,.78,.60),.35*smoothstep(.90,.99,max(e.x,e.y))*hsValue(q*6.));
    float light=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01);
    // The slab lies a foot behind the arch: shaded at the head and at the jambs.
    float day=kmDay(hkPos,n)*(.80+.20*smoothstep(0.,.16,.86*pitch/1.98-abs(cx)))*(1.-.25*smoothstep(2.6,3.8,p.y/(up>.5?.785:1.)));
    vec3 lit=stone*light*day;if(kmNight>.5)lit+=stone*vec3(.055,.055,.062);
    // After dark the middle of the hall is lit, the ends are not (August 2022).
    float litBay=n.z>.7?1.-smoothstep(3.2,4.6,abs(bay+.5)):step(.55,hsHash(vec2(floor((bay+9.)/3.),up+floor(n.x*2.+3.))));vec3 room=kmHall(hkPos,ray,up)*mix(.52,.10+.80*litBay,kmNight);
    vec3 side=lit*(.62-.30*lay)+stone*.22*kmNight;
    vec3 c=mix(lay>1.5?room*(.75+.25*(1.-kmNight)):side,lit,first);
    float rim=smoothstep(.80,.92,max(e.x,e.y))*(1.-smoothstep(.6,1.9,fw));outgoingLight=mix(c,mix(room*.55+lit*vec3(.030,.024,.016),lit*mix(vec3(.96,.86,.70),vec3(.96),rim),mix(.13,.84,rim)),far1);`,JALI);

  // ---- Entrance wall: polished red-brown marble, 26 columns of pierced cream tiles, a white eight-pointed star at
  // every crossing. The dark end panels are the same stone without tiles.
  shade(m.wine=std(0x57352d,.34,.04),"wine",`
    vec3 n=kmN,ray=hsRay();vec2 q=kmFace(hkPos,n);float fw=kmFine(q),near=1.-smoothstep(.003,.015,fw);
    float a=hsValue(q*2.1+hsValue(q*5.)),b=hsValue(q*37.);vec3 stone=diffuseColor.rgb*(.86+.26*a+near*.22*(b-.5));
    bool wall1=n.z>.7&&abs(hkPos.z-15.)<.03&&abs(hkPos.x)<11.52;
    float light=dot(outgoingLight,vec3(.3,.55,.15))/max(dot(diffuseColor.rgb,vec3(.3,.55,.15)),.01),day=kmDay(hkPos,n);
    vec3 c=stone;float gloss=1.;
    if(wall1){
      vec2 s=vec2(.886,.752),p=vec2(q.x/s.x,(6.72-q.y)/s.y),id=floor(p),r=(fract(p)-.5)*s;
      vec2 e=abs(r)-vec2(.307,.283);float o=max(e.x,e.y),aa=fw*.8;
      // Tile: a net of rounded cells, six across, mirrored about the middle.
      vec2 u=r/.0985;vec2 best=vec2(9.);
      for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){vec2 k=floor(u+.5)+vec2(float(x),float(y)),w=abs(k);if(mod(k.y,2.)>.5)k.x+=.5;vec2 j=(vec2(hsHash(w+3.),hsHash(w+8.))-.5)*.5*sign(k+.01);float d=length(u-k-j);best=d<best.x?vec2(d,best.x):vec2(best.x,min(best.y,d));}
      float bar=smoothstep(.13+fw*5.,.09-fw*5.,(best.y-best.x)*.5);float mean=.62,far1=smoothstep(.012,.04,fw);bar=mix(max(bar,smoothstep(-.012,-.008,o)),mean,far1);
      vec3 cream=mix(vec3(.40,.37,.29),vec3(.70,.66,.52),kmNight)*(.9+.14*hsHash(id));vec3 back=mix(vec3(.045,.038,.030),vec3(.74,.76,.71),kmNight*.8);
      vec3 tile=mix(back,cream,bar);float in1=smoothstep(aa,-aa,o);
      // Tiles end where the doors begin.
      float hole=step(q.y,4.46)*step(min(min(abs(q.x),abs(q.x-7.088)),abs(q.x+7.088)),2.66);in1*=1.-hole;
      c=mix(stone,tile,in1);gloss=1.-in1;
      vec2 t=(fract(p+.5)-.5)*s,t2=abs(t),t3=abs(mat2(.7071,-.7071,.7071,.7071)*t);float star=min(max(t2.x,t2.y),max(t3.x,t3.y))-.062;
      c=mix(c,vec3(.52,.44,.41),smoothstep(aa,-aa,star)*(1.-hole)*step(q.y,6.4)*.85);
      c*=1.-.35*(1.-smoothstep(.0,.03,abs(o)))*in1;
    }else c*=1.-.30*(1.-smoothstep(.002,.006+fw,abs(fract(q.y/1.32+.3)-.5)*1.32))*min(1.,.01/fw+.15);
    float fres=pow(1.-abs(dot(n,ray)),4.);
    outgoingLight=c*light*day;if(kmNight>.5)outgoingLight+=c*kmLamps(hkPos,n)*.62;
    outgoingLight+=hsSoft(hkPos,reflect(ray,n),.08)*(.022+.30*fres)*gloss*hkStrength*(1.-.8*kmNight)*day;`);

  // ---- Carved doors: dark red-brown gloss paint; panels are geometry, the carving is a shallow drawing.
  shade(m.door=std(0x613a30,.45),"door",HOLD+`vec3 n=kmN;vec2 q=kmFace(hkPos,n);float fw=kmFine(q);
    outgoingLight*=.86+.2*hsValue(vec2(q.x*70.,q.y*2.))*(1.-smoothstep(.004,.02,fw))+.12*hsValue(q*3.);if(hkPos.z>14.9&&hkPos.z<15.24)outgoingLight*=mix(.42,1.12,smoothstep(.03,.075,min(hkPos.z-15.085,.09)+.0));
    outgoingLight+=hsSoft(hkPos,reflect(hsRay(),n),.12)*(.03+.2*pow(1.-abs(dot(n,hsRay())),4.))*hkStrength*(1.-.8*kmNight);outgoingLight*=kmDay(hkPos,n);${LAMPS}`);
  // ---- Stone of the steps and landing: cool grey, wet dark patches, pale rubbed edges.
  shade(m.step=std(0x6d6e6d,.85),"step",HOLD+`
    vec3 n=kmN;vec2 q=kmFace(hkPos,n);float fw=kmFine(q),near=1.-smoothstep(.002,.012,fw);
    float a=hsValue(q*vec2(1.1,1.7)),b=hsValue(q*6.),c=hsHash(floor(q*260.));
    vec3 tone=vec3(.72+.34*a+.12*(b-.5)+near*.16*(c-.5));
    vec2 j=vec2(abs(fract(q.x/1.24+floor(hkPos.y/.147+.2)*.5)-.5)*1.24,9.);tone*=1.-.35*(1.-smoothstep(.003,.007+fw,.62-j.x))*min(1.,.012/fw+.1);
    if(abs(n.y)<.5)tone*=vec3(.74,.74,.735)*mix(1.12,.80,fract(hkPos.y/.1467+.02));
    else tone*=mix(vec3(1.),vec3(1.10,1.09,1.06),smoothstep(.45,.75,b));
    outgoingLight*=tone*mix(1.,kmDay(hkPos,n),.8);${LAMPS}
    // Warm strips under the edges of the northern front steps (the other flight was dark in August 2022) wash the risers and the treads below them.
    if(kmNight>.5&&hkPos.z>18.3&&hkPos.z<23.&&hkPos.x>0.&&hkPos.x<8.8&&hkPos.y<2.19)outgoingLight+=vec3(.95,.50,.13)*(abs(n.y)<.5?.30+.55*smoothstep(.2,1.,fract(hkPos.y/.1467+.02)):.26)*(.85+.3*a);`);
  // ---- Painted concrete: plinths, planters, the south blocks and the north wall. Rain runs from every top edge.
  const PAINT=`
    vec3 n=kmN;vec2 q=kmFace(hkPos,n);float fw=kmFine(q),near=1.-smoothstep(.004,.02,fw);
    float c1=hsValue(vec2(q.x*5.7,2.)),c2=hsValue(vec2(q.x*1.3,6.)),c3=hsValue(vec2(q.x*19.,q.y*.5));
    vec3 tone=vec3(.93+.10*hsValue(q*.5)+.05*(hsValue(q*2.7)-.5)+near*.05*(hsValue(q*60.)-.5));
    float run=smoothstep(.46,.80,c1*.45+c2*.25+c3*.35);
    if(abs(n.y)<.6){tone=mix(tone,tone*vec3(.66,.64,.58),run*KM_RUN*(.35+.65*hsValue(vec2(q.x*2.,q.y*.35))));
      // Lift lines of the shuttering and tie holes.
      float lift=abs(fract(q.y/2.4+.1)-.5)*2.4;tone*=1.-.10*(1.-smoothstep(.006,.016+fw,lift));
      vec2 t=(fract(q/vec2(1.8,1.2))-.5)*vec2(1.8,1.2);tone*=1.-.30*(1.-smoothstep(.018,.026+fw,length(t)))*near*step(.4,hsHash(floor(q/vec2(1.8,1.2))));
      tone*=1.-.28*exp(-max(q.y-KM_FOOT,0.)*2.2)*(.4+.8*c1);}
    if(n.y>.6)tone*=vec3(.60,.59,.56)*(.85+.25*hsValue(q*.8)+.15*(hsValue(q*7.)-.5));
    ${HOLD}outgoingLight*=tone*kmDay(hkPos,n);${LAMPS}`;
  const paint=(key,color,run=.55,foot="0.")=>{const x=std(color,.85);shade(x,"paint-"+key,PAINT.replace(/KM_RUN/g,run.toFixed(2)).replace(/KM_FOOT/g,foot));return x;};
  L.paint=paint;m.white=paint("white",0xb6b4ad,.35);m.concrete=paint("block",0xadaca7,.75);m.wall=paint("wall",0xa9a69e,.60);m.planter=paint("planter",0x7f7a72,.5);
  // White render of the wall by the park steps: two upright cracks, black where rain leaves the top edge (June 2026).
  shade(m.render=std(0xc3c1ba,.85),"render",`vec3 n=kmN;vec2 q=kmFace(hkPos,n);float fw=kmFine(q),near=1.-smoothstep(.004,.02,fw),z=hkPos.z,top=KM_TOP;
    float c1=hsValue(vec2(z*3.1,2.)),c2=hsValue(vec2(z*.9,6.)),c3=hsValue(vec2(z*17.,hkPos.y*.5));
    vec3 tone=vec3(.94+.10*hsValue(q*.7)+.05*(hsValue(q*2.9)-.5)+near*.05*(hsValue(q*50.)-.5));
    if(abs(n.y)<.6){float d=top-hkPos.y,run=smoothstep(.40,.74,c1*.35+c2*.5+c3*.17);
      tone=mix(tone,tone*vec3(.24,.24,.22),.9*run*(1.-smoothstep(.0,.10+.85*c2*c2+.35*c3,d)));tone=mix(tone,tone*vec3(.80,.78,.72),.5*smoothstep(.5,.8,c3*.6+c1*.4)*(1.-smoothstep(.3,2.6,d)));
      tone*=1.-.55*(1.-smoothstep(.004,.012+fw,min(abs(z-20.35+.05*hsValue(vec2(hkPos.y*2.,1.))),abs(z-13.1))))*min(1.,.014/fw+.12);
      tone*=1.-.30*exp(-max(hkPos.y,0.)*2.6)*(.4+.8*c1);}
    else tone*=vec3(.62,.61,.58)*(.7+.5*c1);
    ${HOLD}outgoingLight*=tone*1.06;${LAMPS}`.replace("KM_TOP",L.WALLTOP));
  // Ground under close planting: almost black green, no bare earth to be seen from the street.
  shade(m.cover=std(0x26321c,.98),"cover",`vec2 q=hkPos.xz;float g=hsValue(q*2.3)*.55+hsValue(q*8.)*.45;outgoingLight*=.45+.95*g;outgoingLight*=.75+.5*hsHash(floor(q*38.));`);
  // ---- Plain parts.
  shade(m.room=std(0xe4d9c1,.8),"room",`vec3 n=kmN;float deep=clamp((15.-hkPos.z)/7.,0.,1.);vec2 q=kmFace(hkPos,n);
    vec3 c=diffuseColor.rgb;
    if(n.y>.6){vec2 g=hkPos.xz/2.1,r=abs(fract(g)-.5)*2.1;float bord=step(.62,max(r.x,r.y));float fw=kmFine(hkPos.xz);
      // White marble with gold-brown veins that close round pale fields; mitred where two bands cross.
      vec2 id=r.x>r.y?vec2(floor(g.x+.5)*3.+70.,floor(g.y)):vec2(floor(g.x),floor(g.y+.5)*3.);vec2 w=hkPos.xz*1.9+hsHash(id)*17.;w+=vec2(hsValue(w*2.1+3.),hsValue(w*2.1+11.))*.55+vec2(hsValue(w*9.),hsValue(w*9.+4.))*.10;
      float a=hsValue(w*1.5)*.60+hsValue(w*3.7+5.)*.28+hsValue(w*13.)*.12,b=hsValue(w*2.3+31.)*.6+hsValue(w*6.1)*.4;
      float vein=exp(-abs(a-.52)*26.)*(.35+.9*hsValue(w*2.9+8.))+.35*exp(-abs(b-.47)*34.)*hsValue(w*1.9+20.),halo=smoothstep(.40,.74,a)*(1.-smoothstep(.74,.92,a));
      vec3 white=mix(vec3(.80,.785,.73),vec3(.60,.48,.29),.60*halo);white=mix(white,vec3(.34,.20,.07),clamp(vein,0.,1.)*.80);
      vec3 trav=vec3(.47,.375,.25)*(.80+.24*hsValue(hkPos.xz*vec2(1.3,15.))+.16*hsValue(hkPos.xz*vec2(4.,47.)));c=mix(trav,white,bord);
      float cut=abs(max(r.x,r.y)-.62);if(min(r.x,r.y)>.62)cut=min(cut,abs(r.x-r.y)*.707);if(bord>.5)cut=min(cut,abs(min(r.x,r.y)-0.));
      c*=1.-.55*(1.-smoothstep(.003,.009+fw,cut))*min(1.,.010/fw+.15);}
    if(abs(n.y)<.5)c=mix(vec3(.66,.53,.37),vec3(.80,.69,.51),hsValue(vec2(q.x*.7,q.y*17.))*.7+hsValue(q*5.)*.3)*(1.-.22*(1.-smoothstep(.0,.012,abs(fract(q.x/.92)-.5)*.92)));
    float spot=0.,beam=0.;for(int i=0;i<3;i++){vec3 d=hkPos-vec3(float(i-1)*7.088,5.0,11.6);spot+=1./(1.+1.1*dot(d,d));
      // Glass prisms throw rays over the ceiling.
      if(n.y<-.6){float r=length(d.xz),a=atan(d.x,d.z);beam+=(.35+.65*hsValue(vec2(a*13.,3.)))*exp(-r*.85)*smoothstep(.3,.55,r);}}
    float l=(.17+.05*n.y)*(1.-.45*deep)+.62*spot+.75*beam;vec3 lit=c*l*mix(vec3(1.05,.97,.84),vec3(2.0,1.88,1.58),kmNight);
    if(n.y>.6&&hkPos.y<2.4){
      // Polished floor: the lamps, the pale ceiling and the dark counter come back from it.
      vec3 ray=hsRay(),r=reflect(ray,vec3(0.,1.,0.));vec3 at1=hkPos+r*((5.0-hkPos.y)/max(r.y,.02));float f=.07+.55*pow(1.-abs(ray.y),3.);vec3 m1=vec3(.30,.27,.22);
      for(int i=0;i<3;i++){vec2 d=at1.xz-vec2(float(i-1)*7.088,11.6);m1+=vec3(2.4,2.1,1.5)*exp(-dot(d,d)*2.2);}
      if(at1.z<8.)m1=mix(vec3(.22,.17,.11),m1,.25);lit+=m1*f*mix(.8,1.5,kmNight)*(.85+.3*hsValue(hkPos.xz*3.));}
    outgoingLight=lit;`);
  shade(m.dark=std(0x2b2826,.9),"dark","outgoingLight=diffuseColor.rgb*.30;");
  shade(m.iron=std(0x24262a,.5,.3),"iron",`vec3 n=kmN;outgoingLight*=.8+.4*hsValue(hkPos.xy*17.+hkPos.z*9.);outgoingLight+=vec3(.03)*pow(max(n.y*.5+.5,0.),2.)*hkStrength;`);
  shade(m.gold=std(0xb99c5c,.35,.35),"gold",`vec3 n=kmN,ray=hsRay();vec3 r=hsSoft(hkPos,reflect(ray,n),.16);outgoingLight=diffuseColor.rgb*(.50*dot(outgoingLight,vec3(.333))/.30+r*1.1*hkStrength*(1.-.85*kmNight));
    if(kmNight>.5)outgoingLight=diffuseColor.rgb*((hkPos.y>6.8?vec3(.07):vec3(.30))+kmLamps(hkPos,n)*.7);`);
  // Gate and fence: polished once, now with brown streaks.
  street.steel(m.gate=std(0xa39a8e,.32,.65),{tint:[.60,.55,.48],blur:.10,grain:.25,key:"kmgate",body:`float g1=hsValue(hkPos.xy*vec2(11.,1.7)+hkPos.z*3.),g2=hsValue(hkPos.xy*vec2(37.,9.));outgoingLight*=mix(vec3(1.06),vec3(.60,.45,.33),smoothstep(.42,.80,g1*.7+g2*.3)*.85);`});
  street.steel(m.steel=std(0xaaa9a4,.34,.6),{tint:[.60,.585,.55],blur:.14,grain:.2,key:"km"});
  street.steel(m.galv=std(0x9a9c9c,.4,.5),{tint:[.52,.53,.53],blur:.22,grain:.2,key:"km2"});
  shade(m.tubeWhite=std(0xc2c1bb,.55),"tubewhite",HOLD+`vec3 n=kmN;float k=hsValue(vec2(hkPos.x*9.+hkPos.z*7.,hkPos.y*8.));outgoingLight*=.9+.12*k;outgoingLight=mix(outgoingLight,outgoingLight*vec3(.55,.50,.44),smoothstep(.72,.86,k)*.8);${LAMPS}`);
  shade(m.louvre=std(0xb9bab7,.55,.2),"louvre",HOLD+`vec3 n=kmN;vec2 q=kmFace(hkPos,n);outgoingLight*=(.88+.18*hsValue(q*vec2(1.3,7.)))*mix(1.,.55,smoothstep(.3,.9,-n.y));${LAMPS}`);
  shade(m.fin=std(0x5a5048,.7),"fin",`vec3 n=kmN;outgoingLight*=.7+.5*hsValue(vec2(hkPos.x*9.+hkPos.z*9.,hkPos.y*2.));`);
  shade(m.brick=std(0x7f4b39,.9),"brick",HOLD+`vec3 n=kmN;vec2 q=kmFace(hkPos,n),s=vec2(.225,.075),g=q/s;g.x+=mod(floor(g.y),2.)*.5;vec2 r=min(fract(g),1.-fract(g))*s;float fw=kmFine(q);
    outgoingLight*=(.78+.42*hsHash(floor(g)))*(.88+.2*hsValue(q*1.1));outgoingLight=mix(outgoingLight,vec3(.36,.32,.28)*lum0,(1.-smoothstep(.004,.008+fw,min(r.x,r.y)))*min(1.,.014/fw)*.5);outgoingLight*=1.-.2*exp(-hkPos.y*2.);${LAMPS}`);
  shade(m.leafbase=std(0x2e3a22,.95),"leafbase",`vec2 q=hkPos.xz;outgoingLight*=.55+.6*hsValue(q*3.)+.5*(hsHash(floor(q*22.))-.5);`);
  shade(m.soil=std(0x4a3d2e,.98),"soil",`vec2 q=hkPos.xz;float g=hsValue(q*1.7)*.6+hsValue(q*6.)*.4;outgoingLight*=.65+.5*g;outgoingLight=mix(outgoingLight,outgoingLight*vec3(.70,1.05,.50),smoothstep(.42,.62,g)*.9);outgoingLight*=.85+.3*hsHash(floor(q*45.));`);
  // Lamps: plain bright surfaces that change at night.
  const lamp=(day,after)=>{const x=new T.MeshBasicMaterial();x.userData.levels=[new T.Color(...day),new T.Color(...after)];x.color.copy(x.userData.levels[0]);return x;};
  const lamps={globe:lamp([.62,.62,.60],[1.9,1.72,1.32]),strip:lamp([.16,.145,.125],[1.9,1.02,.26]),stripOff:lamp([.16,.145,.125],[.05,.045,.04]),spot:lamp([.60,.60,.58],[1.8,1.8,1.7]),lantern:lamp([.062,.062,.055],[1.8,1.8,1.7]),stepLamp:lamp([.55,.52,.44],[2.0,1.62,.85])};
  Object.assign(m,lamps);
  // Lamps of the foyer: tiers of glass beads on gilt wire, light behind them.
  shade(m.crystal=std(0xffffff,.4),"crystal",`float c0=floor(hkPos.x/7.088+.5)*7.088,a=atan(hkPos.x-c0,hkPos.z-11.6);vec2 g=vec2(a*7.64,hkPos.y*24.);g.x+=mod(floor(g.y),2.)*.5;vec2 r=fract(g)-.5;float bead=1.-smoothstep(.16,.44,length(r)),fl=hsHash(floor(g));vec3 c=mix(vec3(.42,.27,.09),vec3(.92,.82,.60),bead*(.55+.45*fl));c+=vec3(.8,.75,.6)*step(.80,fl)*bead;outgoingLight=c*mix(.95,1.7,kmNight);`);
  shade(m.flat=std(0x5f574e,.95),"flatroof",`vec2 q=hkPos.xz;float a=hsValue(q*.8),b=hsValue(q*vec2(3.1,2.3)+4.),c=hsHash(floor(q*60.));outgoingLight*=.62+.42*a+.30*(b-.5)+.10*(c-.5);outgoingLight*=1.-.3*smoothstep(.62,.8,b);if(kmNight>.5)outgoingLight+=diffuseColor.rgb*.05;`);
  L.sheet=(w,h,paintIt,{rough=.6,metal=0,clear=false,glow=0,after=glow}={})=>{
    const map=hk.canvas(w,h,paintIt);map.wrapS=map.wrapT=T.ClampToEdgeWrapping;map.anisotropy=8;
    const x=new T.MeshStandardMaterial({map,roughness:rough,metalness:metal,alphaTest:clear?.35:0,...(glow||after?{emissive:0xffffff,emissiveMap:map,emissiveIntensity:glow}:{})});
    if(glow||after)(L.glows??=[]).push([x,glow,after]);
    return x;
  };
  return{setNight(on){night.value=on?1:0;for(const x of Object.values(lamps))x.color.copy(x.userData.levels[on?1:0]);for(const[x,a,b]of L.glows??[])x.emissiveIntensity=on?b:a;}};
};
