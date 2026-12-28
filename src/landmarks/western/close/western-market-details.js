// Parts of the exterior that only the two near models carry: the coloured glass and the leaves of the entrance
// doors, the shop windows of Morrison Street, rooms behind the panes and the marks of rain; and the viewer's cameras.
window.finishWesternMarketPorch=({porch,part,doors,step,isSouth,m,frame,leaf,casing,crown,label})=>{
    for(const [i,a] of doors.entries()){
      const l=a.u-a.w/2,r=a.u+a.w/2,edge=isSouth?m.coral:m.rose,head=step+2.08,sash=head+.44,q=(a.w-.12)/4;
      casing(porch,a,-.12,[l+q+.06,a.u,r-q-.06],[sash,sash+.52],m.dark,.07,sash,true);
      porch.box(m.maroon,a.u,(head+sash)/2,-.02,a.w,sash-head,.28);
      for(const x of [l+.035,r-.035])porch.box(m.dark,x,(step+sash)/2,-.12,.07,sash-step,.12);
      // Lights over the doors: magenta at the sides, yellow-green and blue in the middle.
      const M_=m.stainRed,G_=m.stainGreen,B_=m.stainBlue,Y_=m.stainLime,upper=[[[M_,M_],[M_,M_],[M_,M_]],[[B_,Y_],[G_,G_],[G_,Y_]],[[Y_,B_],[G_,G_],[Y_,G_]],[[M_,M_],[M_,M_],[M_,M_]]],lower=[[[M_,M_],[M_,M_]],[[B_,Y_],[B_,Y_]],[[Y_,B_],[Y_,B_]],[[M_,M_],[M_,M_]]];
      const lights=(ff,x,X,bottom,top,D,edge,grid,flip,high=top)=>{
        const rows=grid.length,dy=(high-bottom)/rows,dx=(X-x)/2;
        for(let r=0;r<rows;r++)for(let c=0;c<2;c++)leaf(ff,a,x+c*dx,x+(c+1)*dx,bottom+(rows-1-r)*dy,r||top!=null?bottom+(rows-r)*dy:null,D,edge,grid[r][flip?1-c:c],{rim:.02,clip:true,flip});
      };
      for(let j=0;j<4;j++){
        const x=l+.08+j*q,X=x+q-.05,peak=crown(a,j<2?X:x)-.05;
        for(const flip of [false,true]){
          const D=flip?-.16:-.1,E=flip?m.inside:edge;
          lights(porch,x,X,sash+.05,sash+.48,D,E,lower[j],flip);lights(porch,x,X,sash+.57,null,D,E,upper[j],flip,peak);
        }
      }
      // Four leaves to an opening: the outer two stay shut, the inner two stand folded back into the hall.
      const door=(ff,x,X,D,flip,k=0)=>{const E=flip?m.inside:edge,g=k%2?[[B_,m.amber],[Y_,B_],[m.stainTeal,B_]]:[[M_,Y_],[B_,M_],[G_,m.stainTeal]];
        leaf(ff,a,x,X,step+.02,step+.86,D,E,E,{rim:.09,flip});leaf(ff,a,x,X,step+.86,head-.02,D,E,E,{rim:.09,flip});lights(ff,x+.1,X-.1,step+.98,head-.14,D+(flip?-.012:.012),E,g,flip);};
      for(const [x,X] of [[l+.08,l+.06+q],[r-.06-q,r-.08]]){door(porch,x,X,-.1,false,x<a.u?0:1);{door(porch,x,X,-.15,true,x<a.u?0:1);porch.box(m.pipe,x<a.u?X-.07:x+.07,step+1.0,-.07,.03,.36,.04);}}
      for(const s of [-1,1]){
        const o=porch.at(a.u+s*(a.w/2-.06-q),0,-.16),wing=frame(part,o.x,o.z,porch.a+s*Math.PI/2);
        for(const flip of [false,true])door(wing,...(s>0?[.02,q]:[-q,-.02]),flip?-.02:.02,flip,s>0?1:0);
        porch.box(m.steel,a.u+s*.36,step+1.05,-.34,.03,.5,.03);
      }
      {porch.box(m.clear,a.u,(step+head)/2,-.36,a.w/2,head-step,.02);porch.box(m.steel,a.u,step+.03,-.36,a.w/2,.06,.05);
        porch.box(m.lightbox,a.u,(head+sash)/2,.13,a.w-.3,.28,.04);
        if(i===0)label(porch,a.u,(head+sash)/2,.156,a.w-.7,.22,"西港城・大舞臺",{color:"#4b4d50",font:"500 52px sans-serif"});
        else{label(porch,a.u,(head+sash)/2+.045,.156,a.w-.9,.17,"The Grand Stage",{color:"#4b4d50",font:"500 48px Georgia, serif"});label(porch,a.u,(head+sash)/2-.08,.156,a.w-1.2,.08,"Western Market",{color:"#5d5f61",font:"500 30px Georgia, serif"});}}
    }
    {porch.box(m.ply,0,step+1.9,.02,.36,.5,.04);porch.box(m.poster,0,step+1.42,.02,.24,.17,.03);
      if(isSouth){for(const [y,h,t] of [[2.98,.24,"WESTERN MARKET 西港城"],[2.74,.14,"323  德輔道中 DES VOEUX ROAD C."]]){porch.box(m.wood,0,y,.02,.42,h,.03);label(porch,0,y,.038,.4,h-.03,t,{color:"#33241c",bg:"#a58a78",font:"600 38px sans-serif"});}}}
};
window.showWesternMarketShop=({m,shops,front,face,sphere,cyl,box,T},f,i,l,r,d)=>{
    const w=r-l;front(f,m.clear,[[l,.3,d],[r,.3,d],[r,2.18,d],[l,2.18,d]]);
    const sheet=(M,x,X,y,Y,D)=>{const a=f.at(x,y,D),b=f.at(X,y,D);face(f.p,M,[a,b,b.clone().setY(Y),a.clone().setY(Y)],[[0,0],[1,0],[1,1],[0,1]]);};
    sheet(shops.back[i],l,r,.3,2.18,d-1.3);front(f,shops.boards,[[l,.325,d-.04],[r,.325,d-.04],[r,.325,d-1.3],[l,.325,d-1.3]]);
    const put=(g,M,u,y,back,sx=1,sy=1,sz=1,turn=0)=>{const n=new T.Mesh(g,M),p=f.at(u,y,d-back);n.position.copy(p);n.scale.set(sx,sy,sz);n.rotation.y=f.a+turn;f.p.add(n);};
    if(i===4){
      // Journal de Chic, 2022-09: pale gowns on a rail at the left, two mannequins, red gowns at the right.
      const rail=(a,b,back)=>{const p=f.at((a+b)/2,0,d-back);box(f.p,m.steel,p.x,1.93,p.z,b-a,.02,.02,f.a);};
      rail(l+.06,l+w*.30,.6);rail(r-w*.20,r-.06,.6);
      for(let k=0;k<10;k++)put(shops.drape[k%3],shops.cloth[k%5],l+.12+k*w*.027,1.91,.6+(k%3)*.06,.9+(k%4)*.1,1.36+(k*7%5)*.05,1,.95+(k%3)*.16);
      for(let k=0;k<6;k++)put(shops.drape[k%3],shops.cloth[5+k%2],r-.14-k*w*.031,1.91,.6+(k%2)*.07,1.1,1.44+(k%3)*.04,1,-.9-(k%3)*.14);
      for(const [t,M,turn,back] of [[.44,shops.cloth[7],.12,.5],[.68,shops.cloth[8],-.3,.55]]){
        const u=l+w*t;put(shops.gown,M,u,.34,back,1,1,1,turn);put(shops.figure,shops.skin,u,.34,back,1,1,1,turn);
        for(const s of [-1,1])put(shops.arm,shops.skin,u+s*.118*Math.cos(turn),1.475,back+s*.118*Math.sin(turn),s,1,1,turn);
      }
    }else if(i===3){for(const [t,s,y] of [[.34,.62,1.24],[.72,.86,1.12]])sheet(shops.notice,l+w*t-s/2,l+w*t+s/2,y-.42,y+.42,d-.10);}
    else if(i===2){
      // A glass door in the middle and one table beyond it.
      for(const t of [.36,.64]){const p=f.at(l+w*t,0,d-.03);box(f.p,m.dark,p.x,1.24,p.z,.07,1.88,.07,f.a);}
      const h=f.at(l+w*.6,1.15,d+.05);box(f.p,m.steel,h.x,1.15,h.z,.03,.5,.03,f.a);
      const p=f.at(l+w*.82,0,d-.8);cyl(f.p,m.teak,p.x,.98,p.z,.3,.05);cyl(f.p,m.iron,p.x,.62,p.z,.03,.7);
    }else if(i===1)for(let k=0;k<2;k++){const p=f.at(l+w*(.27+k*.46),0,d-.6-k*.25);cyl(f.p,m.teak,p.x,.98,p.z,.3,.05);cyl(f.p,m.iron,p.x,.62,p.z,.03,.7);for(const t of [-1,1]){const c=f.at(l+w*(.27+k*.46)+t*.42,0,d-.6-k*.25);box(f.p,m.maroon,c.x,.68,c.z,.3,.06,.3,f.a);box(f.p,m.maroon,c.x,.95,c.z,.3,.5,.05,f.a+Math.PI/2);}}
};
window.ageWesternMarket=({hk,m,root,shade})=>{
    const rooms=window.HK_PROPS.rooms({hk,seed:"western"}),aged=window.HK_PROPS.weather({hk,seed:"western"});
    rooms(m.pane,"hall",{lit:.12,power:.22,mirror:.03,wall:[.24,.20,.17],cell:[2.4,3.2]});
    // Dark glass and the clear fronts of the shops: the pale sky, the buildings opposite and the road show in them (c014, c046).
    const clad=window.HK_PROPS.cladding({hk,across:12,roofs:45,seed:"western-shops"});m.gloom.color.set("#1b1c1f");
    clad.glass(m.gloom,{sky:"#8d979b",town:"#6b6763",mirror:.38,pane:[.75,1.1],tilt:.6,bow:.8});clad.glass(m.clear,{sky:"#8d979b",town:"#5d5751",mirror:.27,pane:[1.1,2.4],tilt:.5,bow:.7});

    rooms(m.shop,"shop",{lit:1,fill:1,power:.34,cell:[3.4,2.6],mirror:.2});rooms.finish(root);
    for(const k of [m.brick,m.ring])aged(k,"brick",{runs:.32,salt:.06,foot:.2,broad:.02,patch:0,grain:.07,top:.34,bleach:.08});aged(m.ashlar,"stone",{runs:.4,foot:.55,broad:.1,patch:.03,grain:.2,top:.5,stain:[.62,.38,.2]});
    aged(m.dusky,"brick",{runs:.2,broad:.05,foot:.3});aged(m.stepping,"stone",{runs:.3,foot:.5,broad:.16,patch:.14});aged(m.granite,"stone",{runs:.95,foot:.3,broad:.1,patch:.04,stain:[.36,.34,.28]});aged(m.cream,"paint",{runs:.22,broad:.025,top:.3});aged(m.buff,"stone",{runs:.6,broad:.04,top:.6,mould:.3,stain:[.30,.29,.25]});
    aged(m.pale,"paint",{runs:.1,broad:.01,top:.2});aged(m.white,"paint",{runs:.3,top:.4});aged(m.grey,"concrete",{runs:0,broad:.12,top:.3});
    for(const k of [m.mauve,m.salmon,m.rose,m.coral,m.dark,m.stainRed,m.stainGreen,m.stainBlue,m.stainLime,m.stainTeal,m.ruby,m.inside,m.fascia,m.maroon,m.ply,...shade])aged(k,"shade");
    // What this building has of its own, over the shared weathering: `u` runs along the wall, wValue is the noise of HK_PROPS.weather.
    const over=(k,name,body)=>{
      const base=k.onBeforeCompile,key=k.customProgramCacheKey();k.customProgramCacheKey=()=>"western-"+name+"|"+key;
      k.onBeforeCompile=(s,r)=>{base.call(k,s,r);s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`{
        vec3 n=(hkLocal*vec4(inverseTransformDirection(normal,viewMatrix),0.)).xyz;float side=step(abs(n.z),abs(n.x)),y=hkPos.y,u=side>.5?hkPos.z+60.:hkPos.x+(hkPos.z>0.?20.:0.);${body}}
        #include <opaque_fragment>`);};
    };
    for(const k of m.kerbs)aged(k,"stone",{runs:.2,foot:.9,broad:.34,patch:.10,grain:.3,top:.35,stain:[.34,.34,.27]});
    // Black paint on iron is a dark grey with one soft highlight down its length, pale scuffs, and rust where a bracket holds it (c014, c044, c046).
    m.pipe.color.set("#43484f");m.clamp.color.set("#4b4a4c");m.iron.color.set("#363a3d");
    for(const k of [m.pipe,m.clamp,m.post,m.bronze])aged(k,"paint",{runs:0,broad:.05,patch:0,foot:.1,top:.1});for(const k of [m.amber,m.fan])aged(k,"shade");
    for(const [k,name,rust,gleam,scuff] of [[m.pipe,"pipe",.10,1,.78],[m.clamp,"clamp",.5,.8,.76],[m.post,"post",0,.12,.86],[m.bronze,"bronze",0,.25,.84]])over(k,name,`vec3 eye=isOrthographic?vec3(0.,0.,1.):normalize(vViewPosition),across=normalize(cross((viewMatrix*vec4(0.,1.,0.,0.)).xyz,eye)+1e-5);
      float at=dot(normalize(normal),across),run=hkPos.x+hkPos.z,worn=wValue(vec2(run*23.,y*5.))*.55+wValue(vec2(run*71.,y*37.))*.45;
      outgoingLight+=vec3(.060,.066,.072)*${gleam.toFixed(2)}*exp(-pow((at+.38)*5.5,2.))+vec3(.020,.022,.024)*smoothstep(.55,.95,at);
      outgoingLight=mix(outgoingLight,dot(outgoingLight,vec3(.3,.55,.15))*vec3(1.9,1.02,.66)+vec3(.012,.004,0.),smoothstep(.60,.72,wValue(vec2(run*9.,y*6.))*.6+worn*.4)*${rust.toFixed(2)});
      outgoingLight=mix(outgoingLight,vec3(.20,.205,.20),.35*smoothstep(${scuff},${(scuff+.05).toFixed(2)},worn));`);
    // The coloured lights of the north and south doors glow for whoever stands inside; from the street by day they are nearly dark (c029).
    for(const k of [m.stainRed,m.stainGreen,m.stainBlue,m.stainLime,m.stainTeal,m.amber])over(k,"unlit","outgoingLight*=1.-.72*step(20.,abs(hkPos.z))*step(.3,n.z*sign(hkPos.z));");
    // Behind the fan over Journal de Chic: a ceiling with rows of lamps, seen from below, brightest in the middle (c046).
    over(m.fan,"ceiling",`vec3 d=(hkLocal*vec4(inverseTransformDirection(isOrthographic?vec3(0.,0.,-1.):-normalize(vViewPosition),viewMatrix),0.)).xyz;
      float t=(6.3-y)/max(d.y,.03),deep=abs(d.x)*t,far=exp(-deep/11.),row=deep/1.15,id=floor(row),run=(hkPos.z+d.z*t)/1.45+wHash(vec2(id,3.)),soft=fwidth(row)+.03;
      float lamp=smoothstep(.27+soft,.27-soft,abs(fract(row)-.5))*step(.16,fract(run))*step(.22,wHash(vec2(floor(run),id)))*step(.04,d.y)*(1.-smoothstep(13.,17.,deep));
      float mid=1.-.45*smoothstep(.3,1.5,abs(hkPos.z+11.96));
      outgoingLight=vec3(.30,.165,.035)*(.45+.75*far)*mid*(.85+.3*wValue(vec2(hkPos.z*3.,y*.7)))+vec3(.72,.44,.09)*lamp*mid*(.45+.55*far);`);
    // Red wash off the painted brick, down over the top course of the granite (c014, c029 and 24.jpg).
    over(m.ashlar,"wash",`float h=mix(hkPos.z>0.?1.68:1.95,1.80,side)-y,deep=.14+.85*wValue(vec2(u*.8,3.))*wValue(vec2(u*2.9,8.))+.10*wValue(vec2(u*17.,h*2.));
      outgoingLight*=mix(vec3(1.),vec3(.93,.60,.42),(1.-smoothstep(0.,deep,h))*(.45+.55*wValue(vec2(u*1.3,5.)))*(1.-.5*side)*step(-.01,h)*(1.-smoothstep(.5,.8,abs(n.y))));`);
    // On the lip of a ledge: black growth in clumps, and thin grey runs below it of any length and spacing. Each lip is [its height, how far down, 1 on the long sides, 0 on the ends, 2 on the centrepiece only].
    const lips=(k,name,list,more=0)=>over(k,name,`u+=${(name.length*3.7).toFixed(1)};float w=wValue(vec2(u*5.3,3.)),clump=smoothstep(${(.56-more).toFixed(2)},${(.74-more).toFixed(2)},wValue(vec2(u*.9,1.))*.5+wValue(vec2(u*4.7,2.))*.5),deep=clump*(.10+.6*w*w+.22*wValue(vec2(u*21.,y*9.))+.16*wValue(vec2(u*67.,y*31.))),
        thin=smoothstep(.42,.72,wValue(vec2(u*29.+.7*wValue(vec2(u*3.,y*8.)),5.)))*smoothstep(${(.24-more).toFixed(2)},${(.56-more).toFixed(2)},wValue(vec2(u*1.9,11.))),len=.25+1.5*w*wValue(vec2(u*13.,8.)),a=0.,d;
      ${list.map(([top,down,long])=>`d=(${top.toFixed(3)}-y)/${down.toFixed(3)};a=max(a,step(-.03,d)*${long===1?"side":"(1.-side)"+(long===2?"*step(abs(hkPos.x),3.63)":"")}*max(step(.02,clump)*(1.-smoothstep(deep*.6,deep*1.1+.03,d)),.85*thin*(1.-smoothstep(len*.3,len,d))));`).join("")}
      outgoingLight=mix(outgoingLight,outgoingLight*vec3(.16,.16,.15),a*(.72+.28*wValue(vec2(u*17.,y*23.))));`);
    // Paint gone in flakes off the main cornice, down to grey render: a hand to a forearm wide, in groups, most on the lip (c014, c029).
    for(const k of [m.pale,m.cream])over(k,"flakes",`vec2 b=vec2(u,y*1.7)+.05*vec2(wValue(vec2(u,y)*9.),wValue(vec2(u,y)*11.+4.));
      float where=smoothstep(12.40,12.50,y)*(1.-smoothstep(12.95,12.97,y)),f=wValue(b*3.1+3.)*.55+wValue(b*8.3+7.)*.28+wValue(b*29.)*.17+.13*smoothstep(12.76,12.93,y)-.05+.16*(wValue(vec2(u*.45,2.))-.5),off=where*smoothstep(.735,.75,f);
      outgoingLight*=mix(vec3(1.),vec3(.70,.69,.68)*(.82+.36*wValue(b*19.)),off)*(1.-.35*where*smoothstep(.72,.735,f)*(1.-smoothstep(.735,.75,f)));`);
    lips(m.granite,"stone-lip",[[6.622,.3,1],[7.011,.34,0]],.15);
    // Grey-brown dirt where the arches spring, most of it on the lower stones.
    over(m.granite,"spring",`float a=smoothstep(2.5,2.8,y)*(1.-smoothstep(3.2,4.2,y+.5*wValue(vec2(u*3.1,y*2.))))*(.35+.65*wValue(vec2(u*9.,y*2.3)));
      outgoingLight*=mix(vec3(1.),vec3(.60,.52,.42),a*.75);`);
    lips(m.buff,"buff-lip",[[7.85,.16,0],[17.64,.26,0],[17.64,.26,1],[13.71,.12,0],[7.51,.1,1]],.05);
    lips(m.pale,"pale-lip",[[12.936,.3,0],[12.936,.3,1],[12.826,.3,2],[11.985,.3,1]],.04);lips(m.cream,"plate",[[7.02,-.09,0]]);
    // c014, 2025-08: the pier of the south-west tower beside the centrepiece has bleached to a dull purplish red, with black growth
    // on its free corner; the top floor of both south towers has paled as well.
    // It goes brick by brick, down to the stone and fading out upwards; no two bricks have kept as much, and a few show the bare orange.
    for(const k of [m.brick,m.ring])over(k,"pale",`float bay=floor((hkPos.z+14.95)/5.98),tone=side*(wHash(vec2(bay,9.))-.5);outgoingLight*=vec3(1.+.10*tone,1.+.22*tone,1.+.12*tone);
      float south=(1.-side)*step(20.,hkPos.z),x=hkPos.x+5.33,row=floor(y/.076),head=mod(row,2.),one=wHash(vec2(floor(hkPos.x/(.235-.1175*head)+.5*head),row)),two=wHash(vec2(row,one*91.));
      float pier=smoothstep(-1.15,.55,x+.5*(wValue(vec2(y*1.1,4.))-.5)+.12*(one-.5))*(1.-smoothstep(1.74,1.78,x))*(1.-smoothstep(6.4,12.6,y+1.8*(wValue(vec2(u*1.3,y*.7))-.5)));
      float pale=south*max(pier*(.74+.22*wValue(vec2(u*1.1,y*.6))+.16*(one-.5)),smoothstep(12.7,13.1,y)*(.35+.4*wValue(vec2(u*1.7,y*.8))));
      outgoingLight=mix(outgoingLight,dot(outgoingLight,vec3(.3,.55,.15))*vec3(1.42,.85,.80),clamp(pale,0.,.85))*(1.-south*pier*(.05+.16*(two-.35)+.16*(wValue(vec2(u*2.1,y*1.3))-.5)));
      outgoingLight*=mix(vec3(1.),vec3(1.22,.90,.68),south*pier*step(.988,two)*(.4+.6*wValue(vec2(u*14.,y*23.))));
      outgoingLight+=outgoingLight*south*pier*.2*smoothstep(.78,.9,wValue(vec2(u*31.,y*9.))*.6+wValue(vec2(u*3.1,y*1.7+8.))*.4);
      float black=south*pier*smoothstep(1.25,1.65,x)*smoothstep(4.2,5.,y)*(1.-smoothstep(7.4,8.4,y))*smoothstep(.55,.66,wValue(vec2(u*4.3,y*2.1))*.55+wValue(vec2(u*13.,y*9.))*.3+one*.15);
      outgoingLight*=mix(1.,.42,black);`);
    aged.finish(root);
};
window.westernMarketViews=()=>{
  const day=[.75,.83,.72],indoor=[.47,.35,.35];
  return {
    front:{target:[0,7.78,0.85],theta:.56,phi:1.26,span:44,frameWidth:66,lightScale:day,
      mobile:{target:[.2,7.8,2.4],theta:.53,phi:1.19,span:38,frameWidth:56}},
    // The ventilation shaft stands in front of the Des Voeux Road arch, so the arch is shown
    // from Connaught Road West, where the same centrepiece is unobstructed.
    entrance:{target:[0,5.91,-24.44],theta:Math.PI+.08,phi:1.72,distance:16.3,fieldOfView:49,lightScale:day,
      mobile:{target:[0,5.20,-24.22],distance:18.1,fieldOfView:56}},
    tram:{target:[5.5,7.20,.5],theta:1.23,phi:1.24,span:35,frameWidth:66,lightScale:day,
      mobile:{theta:1.07,phi:1.17,span:30,frameWidth:51}},
    arcade:{target:[11.79,5.3,2.90],theta:1.30,phi:1.83,distance:13.2,fieldOfView:52,lightScale:day,
      mobile:{theta:1.36,phi:1.81,distance:16.6,fieldOfView:57}},
    stairs:{target:[-7.22,2.08,19.36],theta:-.69,phi:.82,distance:3.55,fieldOfView:72,lightScale:indoor,exposure:1.46},
    atrium:{target:[.1,3.9,-6],theta:.09,phi:1.72,distance:14.2,fieldOfView:70,lightScale:indoor,exposure:1.15,
      mobile:{fieldOfView:78}},
    cloth:{target:[3.2,5.4,-2],theta:-.55,phi:1.51,distance:13.6,fieldOfView:64,lightScale:indoor,exposure:1.15,
      mobile:{fieldOfView:71}},
    hall:{target:[0,11.65,-9.72],theta:.01,phi:1.62,distance:23.82,fieldOfView:55,lightScale:indoor,exposure:1.31},
    trusses:{target:[.1,15.25,-6.6],theta:-.10,phi:1.77,distance:18.9,fieldOfView:59,lightScale:indoor,exposure:1.25},
    roof:{target:[0,10.2,-.45],theta:.46,phi:.51,span:63,frameWidth:65,lightScale:day,
      mobile:{theta:.25,phi:.47,span:61,frameWidth:45}},
    cutaway:{target:[.3,13.6,.45],theta:1.14,phi:1.14,span:45,frameWidth:67,lightScale:[.95,.74,.69],
      mobile:{theta:1.00,phi:1.12,span:57,frameWidth:52}},
    night:{target:[-.1,7.2,5.8],theta:.48,phi:1.28,span:37,frameWidth:60,lightScale:[.19,.11,.27],exposure:1.19,
      mobile:{span:32,frameWidth:43,theta:.53}}
  };
};
window.makeWesternMarketLabels=({T,tile})=>{
  const signs=new Map();
  return (f,u,y,d,w,h,words,{color="#eee1c9",bg=null,font="600 57px sans-serif",spacing=null,cut=false}={})=>{
    const key=JSON.stringify([words,color,bg,font,w,h,spacing]);
    if(!signs.has(key))signs.set(key,tile(512,Math.max(80,Math.ceil(512*h/w)),(g,W,H)=>{
      if(bg){g.fillStyle=bg;g.fillRect(0,0,W,H);}
      g.textAlign="center";g.textBaseline="middle";g.fillStyle=color;g.font=font;if(spacing)g.letterSpacing=spacing;
      if(cut){g.fillStyle="#fffaf0";g.fillText(words,W/2+1.2,H*.54+1.6,W*.95);g.fillStyle=color;}
      g.fillText(words,W/2,H*.54,W*.95);
    }));
    const o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:signs.get(key),transparent:!bg,depthWrite:!!bg,polygonOffset:true,polygonOffsetFactor:-1}));
    o.position.copy(f.at(u,y,d));o.rotation.y=f.a;f.p.add(o);
  };
};
  // Behind a door or a shop front: a floor, side walls, a ceiling and a lit back, so that nothing is a painted board.
window.buildWesternMarketBooth=({m,panel,front},f,a,d,deep,top,wall=m.fascia)=>{
    const l=a.u-a.w/2+.03,r=a.u+a.w/2-.03,D=d-deep;
    panel(f,wall,l,r,a.y,top,D);front(f,wall,[[l,a.y,d],[l,a.y,D],[l,top,D],[l,top,d]]);front(f,wall,[[r,a.y,D],[r,a.y,d],[r,top,d],[r,top,D]]);
    front(f,m.ply,[[l,a.y+.01,d],[r,a.y+.01,d],[r,a.y+.01,D],[l,a.y+.01,D]]);front(f,m.cream,[[l,top,D],[r,top,D],[r,top,d],[l,top,d]]);
  };
// A brick arch: rings of bricks on end, each with joints of its own, and the same bricks along the underside. UV in metres.
window.turnWesternMarketArch=({m,arc,face,seg},f,a,at,D)=>{
  const turn=(inner,outer,v,V,z,Z)=>{
    let l=0;
    for(let i=0;i<seg;i++){
      const [p,q]=[i,i+1].map(i=>arc(a,i/seg,inner)),[P,Q]=[i,i+1].map(i=>arc(a,i/seg,outer)),L=l+Math.hypot(P[0]+p[0]-Q[0]-q[0],P[1]+p[1]-Q[1]-q[1])/2;
      face(f.p,m.ring,[[...p,z],[...q,z],[...Q,Z],[...P,Z]].map(p=>f.at(...p)),[[l,v],[L,v],[L,V],[l,V]]);l=L;
    }
  };
  for(let k=0;k<(a.rings??0);k++)turn(k*.115,(k+1)*.115,k*.115,(k+1)*.115,at,at);
  const e=a.rings===undefined?.012:0;turn(e,e,at-D,0,D,at);
};
// The mortar between two stones of an arch, a centimetre in from their faces.
window.pointWesternMarketArch=({m,front},f,stone,[[x,y],[X,Y]],[[bx,by],[BX,BY]],d,back)=>{
  const M=stone===m.granite?m.mortar:stone,E=d-.01;y+=.01;Y+=.01;
  front(f,M,[[x,y,E],[X,Y,E],[BX,BY,E],[bx,by,E]]);front(f,M,[[X,Y,E],[x,y,E],[x,y,back],[X,Y,back]]);
};
// The wire lattice before the plywood of the south-west shop, 2025-08.
window.mouldWesternMarketArch=({m,front,arc},f,a,d,up)=>{
  // Three rings of stones, each stepped out over the one below with its lower edge cut off; the last is a hood that slopes back to the wall (c014, c044).
  let e=up;const at=(t,k)=>{const p=arc({...a,w:a.w+2*k*e},t);return [p[0],p[1]+k];},shape=(t,T,P,M)=>{for(let i=1;i<P.length;i++){const [k,z]=P[i-1],[K,Z]=P[i];front(f,M,[[...at(t,k),d+z],[...at(T,k),d+z],[...at(T,K),d+Z],[...at(t,K),d+Z]]);}};
  for(const [n,P] of [[7,[[0,-.36],[0,-.11],[.045,-.05],[.175,-.05]]],[8,[[.165,-.05],[.165,-.02],[.215,.035],[.375,.035],[.375,-.34]]],[9,[[.34,.035],[.365,.085],[.39,.125],[.43,.145],[.46,.145],[.475,.125],[.60,-.10],[.60,-.34]]]]){
    if(n===9)e=up*1.55;const inner=P.map(([k,z])=>[k+(k===P[0][0]?.008:0),z-.012]);
    for(let i=0;i<n;i++){
      const l=(i+(i?.02:0))/n,r=(i+1-(i<n-1?.02:0))/n;for(let j=0;j<3;j++)shape(l+(r-l)*j/3,l+(r-l)*(j+1)/3,P,m.granite);
      if(i)shape((i-.03)/n,(i+.03)/n,inner,m.mortar);
    }
    // The two ends, where the ring stands on its springers.
    for(const t of [0,1])for(let i=1;i<P.length;i++){const q=[[...at(t,P[i-1][0]),d-.36],[...at(t,P[i-1][0]),d+P[i-1][1]],[...at(t,P[i][0]),d+P[i][1]],[...at(t,P[i][0]),d-.36]];front(f,m.granite,t?q:q.toReversed());}
  }
};
window.dressWesternMarketGallery=({T,m,shops,mat,tile,random,front,panel,label,booth},f,a,rail,over,d)=>{
  // Lifestyle Gallery, 2022-09 (c044): a dark front with one broad light; behind it a child's dress of white tulle, two bare
  // window sashes, a small bust and a plaster head on boxes covered in lace.
  const l=a.u-a.w/2,r=a.u+a.w/2,L=l+.47,R=r-.24,low=.36,white=mat("#b4b8ae",.85,{emissive:"#b4b8ae",emissiveIntensity:.05,side:T.DoubleSide}),pink=mat("#b5767f",.8);
  const lace=tile(256,256,(g,w,h)=>{const q=random(77);g.fillStyle="#5d6c70";g.fillRect(0,0,w,h);g.strokeStyle="#c9d0cb";g.lineWidth=5;for(let j=0;j<5;j++)for(let i=0;i<5;i++){const x=(i+(j%2)*.5)*w/4.5,y=(j+.5)*h/5;for(const s of [20,10]){g.beginPath();g.arc(x,y,s,0,7);g.stroke();}g.beginPath();g.moveTo(x-28,y+20+q()*6);g.quadraticCurveTo(x,y+34,x+28,y+20);g.stroke();}});
  const laced=mat("#ffffff",.9,{map:lace,emissive:"#ffffff",emissiveMap:lace,emissiveIntensity:.08});
  booth(f,a,d,.95,rail,m.shadow);
  for(const [x,w] of [[l+.05,.09],[L-.05,.1],[R+.05,.1],[r-.05,.09]])f.box(m.fascia,x,(a.y+rail)/2,d+.01,w,rail-a.y,.11);
  panel(f,m.gloom,l+.09,L-.1,.32,rail,d);panel(f,m.gloom,R+.1,r-.09,.32,rail,d);panel(f,m.clear,L,R,.32,rail,d);
  const sheet=(M,x,X,y,Y,D)=>front(f,M,[[x,y,D],[X,y,D],[X,Y,D],[x,Y,D]],false,[1/(X-x),1/(Y-y)]);
  const put=(g,M,u,y,back,sx,sy=sx,sz=sx)=>{const n=new T.Mesh(g,M),p=f.at(u,y,d-back);n.position.copy(p);n.scale.set(sx,sy,sz);n.rotation.y=f.a;n.castShadow=n.receiveShadow=true;f.p.add(n);};
  // The lace that hangs at the left, and the boxes.
  for(let i=0;i<4;i++)front(f,white,[[L+.02+i*.045,1.45,d-.30-(i%2)*.03],[L+.055+i*.045,1.45,d-.33+(i%2)*.03],[L+.055+i*.045,rail,d-.33+(i%2)*.03],[L+.02+i*.045,rail,d-.30-(i%2)*.03]]);
  for(const [x,X,y,Y,D] of [[L+.22,R-.01,low,.66,.16],[L+.34,L+.74,.66,.92,.3]]){f.box(white,(x+X)/2,Y,d-D-.13,X-x,.012,.27);f.box(m.shadow,(x+X)/2,(y+Y)/2,d-D-.14,X-x-.01,Y-y,.25);sheet(laced,x,X,y,Y,d-D);}
  // The dress: a skirt that stands out over its hem, a sash, a narrow bodice, on a turned stand.
  put(new T.LatheGeometry([[.205,0],[.20,.03],[.16,.22],[.095,.40],[.062,.47],[.075,.56],[.088,.64],[.06,.70],[.028,.73],[.026,.78],[0,.80]].map(p=>new T.Vector2(...p)),28),white,L+.17,.86,.24,1,1,.72);
  put(new T.CylinderGeometry(.07,.078,.06,20),pink,L+.17,1.36,.24,1,1,.76);put(new T.IcosahedronGeometry(.04,1),pink,L+.20,1.37,.185,1);
  f.box(white,L+.17,.72,d-.24,.045,.3,.045);f.box(white,L+.17,.56,d-.24,.19,.04,.16);f.box(m.shadow,L+.12,.44,d-.24,.2,.17,.24);
  // Two old sashes set up as a screen.
  for(const [x,t] of [[L+.31,.31],[L+.655,.31]]){for(const X of [x,x+t])f.box(white,X,1.20,d-.5,.035,.62,.03);for(const y of [.90,1.2,1.5])f.box(white,x+t/2,y,d-.5,t,.032,.03);f.box(white,x+t/2,1.2,d-.5,.02,.6,.02);}
  put(shops.figure,shops.skin,L+.52,-.02,.36,.62,.75,.55);
  put(new T.LatheGeometry([[.09,0],[.10,.03],[.085,.10],[.05,.16],[.035,.20],[.06,.24],[.082,.31],[.075,.38],[.04,.43],[0,.44]].map(p=>new T.Vector2(...p)),20),white,R-.12,.67,.26,1);
  f.box(white,L+.47,.76,d-.22,.17,.18,.02);f.box(shops.skin,L+.47,.76,d-.207,.10,.11,.01);f.box(m.teak,L+.68,.72,d-.22,.10,.09,.08);f.box(shops.cloth[4],R-.12,.69,d-.2,.16,.05,.06);
  // The name board: dark cloth over the whole width, white script.
  const y=(rail+over)/2+.03;panel(f,mat("#281a1f",.9),l+.01,r-.01,rail+.02,over+.04,d+.157);
  label(f,a.u+.08,y+.045,d+.162,1.42,.36,"Lifestyle Gallery",{color:"#e9e6ea",font:"400 74px 'Snell Roundhand','Edwardian Script ITC','Segoe Script','Apple Chancery',cursive"});
  label(f,a.u+.12,y-.13,d+.162,.62,.09,"Journal de Chic",{color:"#e0dde1",font:"500 52px 'Futura','Century Gothic',sans-serif"});
  f.box(m.granite,a.u,a.y+.04,d+.24,a.w,.08,.4);
};
window.wireWesternMarketDoor=({m,line},f,a,r,d)=>{
  for(let i=-3;i<6;i++)for(const t of [-1,1]){
    const x=a.u+.05+i*.26,w=r-.12-a.u-.05,L=Math.max(0,Math.min(1,(a.u+.05-x)/.72)),R=Math.min(1,(a.u+.05+w-x)/.72);
    if(R-L>.05){const Y=k=>t>0?a.y+.14+k*1.36:a.y+1.5-k*1.36;line(f,m.dark,[x+L*.72,Y(L),d-.03],[x+R*.72,Y(R),d-.03],.012);}
  }
};
// The back, sides and floor of an open arch on the top floor.
window.backWesternMarketLoggia=({m,panel,front},f,l,r)=>{
  panel(f,m.brick,l-.28,r+.28,13.5,15.72,-1.5);front(f,m.brick,[[l-.28,15.72,-1.5],[r+.28,15.72,-1.5],[r+.28,15.72,-.42],[l-.28,15.72,-.42]]);for(const [X,t] of [[l-.28,1],[r+.28,0]]){const q=[[X,13.5,-.42],[X,13.5,-1.5],[X,15.72,-1.5],[X,15.72,-.42]];front(f,m.brick,t?q:q.toReversed());}front(f,m.grey,[[l-.25,13.63,-.42],[r+.25,13.63,-.42],[r+.25,13.63,-1.5],[l-.25,13.63,-1.5]]);
};
// The lanterns on brackets either side of the gable windows.
window.hangWesternMarketLamp=({m,line,box,roof},f,t)=>{const w=f.at(t*2.75,14.6,.3);line(f,m.iron,[t*2.75,14.75,.02],[t*2.75,14.86,.3],.03);box(roof,m.lightbox,w.x,14.6,w.z,.16,.28,.16);box(roof,m.iron,w.x,14.78,w.z,.24,.05,.24);box(roof,m.iron,w.x,14.44,w.z,.18,.04,.18);};
// Cornices and string courses, bottom to top: a wide cove, small fillets, a drip, a hollow and a plain band (c014, c029, c046).
window.cutWesternMarketCornice=(front,f,left,right,y,d,{corner,k,from,low,top})=>{
  const profile=[[-.1,-.33],[-.1,-.3],[-.09,-.25],[-.07,-.205],[-.04,-.165],[-.005,-.13],[.035,-.1],[.035,-.08],[.08,-.07],[.115,-.047],[.145,-.018],[.16,0],[.215,0],[.219,.05],[.222,.08],[.229,.105],[.24,.125],[.24,.205],[-.12,.215]];
  const P=profile.slice(from).map(([z,h])=>[d+z*k,y+h*k]);P.unshift([-.1,P[0][1]]);
  for(let i=1;i<P.length;i++){
    const [z,h]=P[i-1],[Z,H]=P[i],a=corner*z,A=corner*Z,M=P.length-i<7?top:low;
    front(f,M,[[left-a,h,z],[right+a,h,z],[right+A,H,Z],[left-A,H,Z]]);
    if(!corner)for(const x of [left,right])front(f,M,[[x,y,-.1],[x,h,z],[x,H,Z]],x===left);
  }
};
window.sealWesternMarketArch=({m,seg,curve,front,panel},f,a,d,w=.17,M=m.shadow,flips=[false,true])=>{
    // Offset along the normal of the arch, so that the ring keeps its width where the arch springs.
    const rim=i=>{const [x,y]=curve(a,i),[p,q]=curve(a,Math.max(0,i-1)),[P,Q]=curve(a,Math.min(seg,i+1)),n=Math.hypot(P-p,Q-q)||1;
      let nx=-(Q-q)/n,ny=(P-p)/n;if(ny<0||(ny<.02&&nx*(x-a.u)<0)){nx=-nx;ny=-ny;}
      return [[x+nx*.14,y+ny*.14],w>1?[x,a.y]:[x-nx*w,Math.max(a.y,y-ny*w)]];};
    for(let i=0;i<seg;i++){const [o,n]=rim(i),[O,N]=rim(i+1);for(const flip of flips)front(f,M,[[...n,d],[...N,d],[...O,d],[...o,d]],flip);}
    if(w<1)for(const s of [-1,1])for(const flip of flips)panel(f,M,a.u+s*a.w/2-(s<0?.14:w*.6),a.u+s*a.w/2+(s<0?w*.6:.14),a.y,a.spring,d,flip);
  };
