// Shared street props: the Hong Kong double-deck bus, HK_PROPS.bus(options, detail).
// Needs core.js (loaded with it). See docs/props.md.
window.HK_PROPS=window.HK_PROPS||{};
(()=>{
  "use strict";
  const {T,TAU,clamp,mix,hash,rng,noise3,once,painted,rgb,scale3,contact,builder,tube,bezier}=window.HK_PROPS.lib;
  // ================================================================ Buses
  // A Hong Kong double-deck bus: 2.55 m wide, about 4.4 m tall, entrance at the front and exit
  // mid-length on the kerb side (left, -Z; front is +X). Liveries are generic colour schemes,
  // never an operator's logo or name. Route displays are amber LED.
  const MODELS={
    "2-axle":{length:11.3,axles:[2.6,8.45],wheelbase:5.85},
    "3-axle":{length:12.8,axles:[2.65,8.75,10.1]},
  };
  const LIVERIES={
    "cream-red":{lower:"#b3342c",upper:"#efe6d0",band:"#b3342c",accent:"#e3b23c",roof:"#ece9e1",front:"#efe6d0"},
    "yellow":{lower:"#f0bd2b",upper:"#f4cb3a",band:"#1f5f93",accent:"#1f5f93",roof:"#f1ede2",front:"#f4cb3a"},
    "white-blue":{lower:"#1e4f8c",upper:"#f1f2f0",band:"#2d7bc9",accent:"#e8533d",roof:"#eef0ef",front:"#f1f2f0"},
    "white-green":{lower:"#1e744a",upper:"#f0f1ec",band:"#62ad48",accent:"#f0c43a",roof:"#eef0ec",front:"#f0f1ec"},
    "silver-red":{lower:"#c7cacb",upper:"#cfd2d3",band:"#c1272d",accent:"#3a3f44",roof:"#dfe1e1",front:"#cfd2d3"},
  };
  const ROUTES=["1","2","6","11","40","42C","101","104","113","170","307","690","N8"];
  const DESTINATIONS=[["中環","Central"],["尖沙咀","Tsim Sha Tsui"],["旺角","Mong Kok"],["銅鑼灣","Causeway Bay"],["九龍站","Kowloon Station"],["灣仔","Wan Chai"]];
  const BUS={width:2.55,height:4.4,floor:.32,wheel:.5,arch:.6};
  // Heights on the side, in metres above the road.
  const SIDE={skirt:.62,lowerWin:[1.2,2.22],between:[2.22,2.86],upperWin:[2.86,3.98]};
  const FONT="'PingFang TC','Noto Sans TC','Microsoft JhengHei',system-ui,sans-serif";

  function led(c,x,y,w,h,text,size,align="center"){
    c.fillStyle="#141414";c.fillRect(x,y,w,h);
    c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
    c.fillStyle="#ffad1f";c.font=`700 ${size}px ${FONT}`;c.textBaseline="middle";c.textAlign=align;
    c.fillText(text,align==="center"?x+w/2:align==="left"?x+h*.2:x+w-h*.2,y+h*.54,w*.94);
    c.fillStyle="rgba(20,20,20,.55)";
    for(let i=x;i<x+w;i+=3)c.fillRect(i,y,1,h);
    for(let j=y;j<y+h;j+=3)c.fillRect(x,j,w,1);
    c.restore();
  }
  // Tinted glass: sky reflected at the top, interior shapes behind, a few seat backs.
  function glass(c,x,y,w,h,r,{seats=true,people=0,glow=false}={}){
    const g=c.createLinearGradient(x,y,x,y+h);
    if(glow){g.addColorStop(0,"#f6e3b4");g.addColorStop(1,"#c9a56a");}
    else{g.addColorStop(0,"#5d7584");g.addColorStop(.35,"#2b3a44");g.addColorStop(1,"#151d22");}
    c.fillStyle=g;c.fillRect(x,y,w,h);
    if(seats){
      c.fillStyle=glow?"rgba(120,70,40,.55)":"rgba(10,14,18,.55)";
      for(let s=x+8;s<x+w-14;s+=34){c.beginPath();c.roundRect(s,y+h*.58,22,h*.42,6);c.fill();}
    }
    for(let i=0;i<people;i++){
      const px=x+12+r()*(w-24);
      c.fillStyle=glow?"rgba(70,45,30,.75)":"rgba(6,8,10,.7)";
      c.beginPath();c.ellipse(px,y+h*.5,9,12,0,0,TAU);c.fill();
      c.fillRect(px-14,y+h*.6,28,h*.4);
    }
    if(!glow){
      const top=c.createLinearGradient(x,y,x,y+h*.25);top.addColorStop(0,"rgba(225,238,245,.35)");top.addColorStop(1,"rgba(225,238,245,0)");
      c.fillStyle=top;c.fillRect(x,y,w,h*.25);
    }
  }

  // Window panes and doors of one side, in metres from the rear. Shared by the colour and glow
  // pictures so lit windows line up with their frames.
  function sideLayout(spec,kerb){
    const L=spec.length,panes=[],mid=L*.5+.15;
    const doorF=[L-1.75,L-.55],doorM=[mid-.6,mid+.6];
    const upper=Math.round((L-1.2)/1.42),step=(L-1.1)/upper;
    for(let i=0;i<upper;i++){const x1=L-.45-i*step;panes.push({x0:x1-step,x1,y0:SIDE.upperWin[0],y1:SIDE.upperWin[1]});}
    const runs=kerb?[[.5,doorM[0]-.1],[doorM[1]+.1,doorF[0]-.1]]:[[.5,L-.4]];
    for(const [a,b] of runs){
      const n=Math.max(1,Math.round((b-a)/1.55));
      for(let i=0;i<n;i++)panes.push({x0:a+i*(b-a)/n,x1:a+(i+1)*(b-a)/n,y0:SIDE.lowerWin[0],y1:SIDE.lowerWin[1]});
    }
    return {panes,doors:kerb?[doorF,doorM]:[]};
  }
  function busSide(model,liveryKey,side,variant,route,dest,lit){
    const spec=MODELS[model],L=spec.length,v=LIVERIES[liveryKey];
    return painted(`bus-side/${model}/${liveryKey}/${side}/${variant}/${route}/${dest.join("|")}/${lit?1:0}`,1536,512,(c,W,H)=>{
      const r=rng(`bus-side/${variant}`),px=W/L,py=H/BUS.height;
      // frontLeft: on the kerb side the front is on the left of the picture.
      const kerb=side==="kerb",X=x=>kerb?(L-x)*px:x*px,Y=y=>H-y*py;
      const span=(x0,x1)=>[Math.min(X(x0),X(x1)),Math.abs(X(x1)-X(x0))];
      c.fillStyle=v.upper;c.fillRect(0,0,W,H);
      c.fillStyle=v.lower;c.fillRect(0,Y(SIDE.lowerWin[0]),W,Y(SIDE.skirt)-Y(SIDE.lowerWin[0]));
      // A generic sweep rising toward the rear between the decks.
      c.fillStyle=v.band;c.beginPath();
      c.moveTo(X(L),Y(SIDE.between[0]+.05));c.lineTo(X(L*.55),Y(SIDE.between[0]+.05));
      c.lineTo(X(L*.18),Y(SIDE.between[1]-.05));c.lineTo(X(0),Y(SIDE.between[1]-.05));
      c.lineTo(X(0),Y(SIDE.between[1]-.22));c.lineTo(X(L*.2),Y(SIDE.between[1]-.22));c.lineTo(X(L*.58),Y(SIDE.between[0]+.2));c.lineTo(X(L),Y(SIDE.between[0]+.2));c.fill();
      c.fillStyle=v.accent;c.fillRect(0,Y(SIDE.lowerWin[0]-.02),W,3);
      c.fillStyle="#2e3133";c.fillRect(0,Y(SIDE.skirt),W,H-Y(SIDE.skirt));
      // Windows: upper deck from just behind the front to the rear; lower deck between the doors.
      const panes=[];
      const pane=(x0,x1,y0,y1,people)=>{const [x,w]=span(x0,x1);panes.push([x+2,Y(y1),w-4,Y(y0)-Y(y1)]);glass(c,x+2,Y(y1),w-4,Y(y0)-Y(y1),r,{people,glow:lit});};
      const layout=sideLayout(spec,kerb);
      for(const q of layout.panes)pane(q.x0,q.x1,q.y0,q.y1,r()<.33?1:0);
      c.fillStyle="#101417";
      for(const q of layout.panes)for(const x of [q.x0,q.x1])c.fillRect(X(x)-3,Y(q.y1),6,Y(q.y0)-Y(q.y1));
      for(const [a,b] of layout.doors){
        const [x,w]=span(a,b);
        c.fillStyle="#1b1f22";c.fillRect(x,Y(SIDE.lowerWin[1]+.05),w,Y(.36)-Y(SIDE.lowerWin[1]+.05));
        for(const k of [0,.5]){glass(c,x+w*k+5,Y(SIDE.lowerWin[1]),w*.5-10,Y(.5)-Y(SIDE.lowerWin[1]),r,{seats:false,glow:lit});}
        c.fillStyle="#c8cbcc";c.fillRect(x+w*.5-2,Y(SIDE.lowerWin[1]),4,Y(.5)-Y(SIDE.lowerWin[1]));
      }
      if(kerb){const [x,w]=span(L-2.1,L-.4);led(c,x,Y(SIDE.between[1]-.06),w,Y(SIDE.between[0]+.06)-Y(SIDE.between[1]-.06),`${route}  ${dest[0]}`,44,"left");}
      // One reflection across all the glass of a side: sky above, a street of blocks below,
      // and a few broad slanted highlights, so the panes read as one sheet of glass.
      if(!lit){
        c.save();c.beginPath();for(const q of panes)c.rect(...q);c.clip();
        for(const [a,b] of [SIDE.lowerWin,SIDE.upperWin]){
          let x=-40;
          while(x<W){
            const w2=30+r()*120,h2=(Y(a)-Y(b))*(.25+r()*.45);
            c.fillStyle=`rgba(${120+r()*60|0},${135+r()*50|0},${150+r()*40|0},${.08+r()*.1})`;
            c.fillRect(x,Y(a)-h2,w2,h2);x+=w2+r()*20;
          }
        }
        for(let k=0;k<5;k++){
          const x=r()*W,w2=40+r()*120;
          c.fillStyle=`rgba(220,235,245,${.06+r()*.1})`;
          c.beginPath();c.moveTo(x,0);c.lineTo(x+w2,0);c.lineTo(x+w2-160,H);c.lineTo(x-160,H);c.fill();
        }
        c.restore();
      }
      // Panel seams, a fuel flap, small marks.
      c.strokeStyle="rgba(0,0,0,.16)";c.lineWidth=1.5;
      for(let x=1.3;x<L-.5;x+=1.6+r()*.5){c.beginPath();c.moveTo(X(x),Y(SIDE.lowerWin[0]-.04));c.lineTo(X(x),Y(SIDE.skirt));c.stroke();}
      c.beginPath();c.moveTo(0,Y(SIDE.between[0]));c.lineTo(W,Y(SIDE.between[0]));c.moveTo(0,Y(SIDE.between[1]));c.lineTo(W,Y(SIDE.between[1]));c.stroke();
      if(!kerb){c.strokeRect(X(spec.axles[0]+1.2),Y(.95),26,20);}
      c.fillStyle="rgba(0,0,0,.25)";c.fillRect(0,Y(BUS.height-.05),W,4);
    });
  }
  function busEnd(model,liveryKey,end,route,dest,lit,plate){
    const v=LIVERIES[liveryKey];
    return painted(`bus-end/${liveryKey}/${end}/${route}/${dest.join("|")}/${lit?1:0}/${plate}`,512,896,(c,W,H)=>{
      const r=rng("bus-end/"+plate),py=H/BUS.height,Y=y=>H-y*py,px=W/BUS.width,X=x=>(x+BUS.width/2)*px;
      c.fillStyle=v.front;c.fillRect(0,0,W,H);
      c.fillStyle=v.lower;c.fillRect(0,Y(SIDE.lowerWin[0]),W,Y(SIDE.skirt)-Y(SIDE.lowerWin[0]));
      c.fillStyle="#2b2e30";c.fillRect(0,Y(.66),W,H-Y(.66));
      if(end==="front"){
        glass(c,X(-1.13),Y(2.3),X(1.13)-X(-1.13),Y(.98)-Y(2.3),r,{seats:false,glow:lit});
        c.fillStyle="rgba(12,16,18,.85)";c.fillRect(X(-1.13),Y(1.16),X(1.13)-X(-1.13),Y(.98)-Y(1.16));
        c.strokeStyle="#111";c.lineWidth=3;c.beginPath();c.moveTo(X(-.9),Y(1.02));c.lineTo(X(-.15),Y(1.6));c.moveTo(X(.25),Y(1.02));c.lineTo(X(1),Y(1.55));c.stroke();
        led(c,X(-1.13),Y(2.82),X(-.38)-X(-1.13),Y(2.36)-Y(2.82),route,64);
        led(c,X(-.34),Y(2.82),X(1.13)-X(-.34),Y(2.36)-Y(2.82),`${dest[0]} ${dest[1]}`,38);
        glass(c,X(-1.15),Y(3.98),X(1.15)-X(-1.15),Y(2.9)-Y(3.98),r,{seats:true,people:Math.floor(r()*3),glow:lit});
        c.fillStyle="rgba(150,156,160,.35)";c.fillRect(X(-1.15),Y(3.32),X(1.15)-X(-1.15),3);
        for(const s of [-1,1]){
          const x=s<0?X(-1.12):X(.66);
          c.fillStyle="#1b1e20";c.fillRect(x,Y(.92),X(.46)-X(0),Y(.68)-Y(.92));
          c.fillStyle=lit?"#fff7dc":"#d9dcd8";c.beginPath();c.ellipse(x+40,Y(.8),24,13,0,0,TAU);c.fill();
          c.fillStyle=lit?"#ffe9a8":"#aeb4b4";c.beginPath();c.ellipse(x+90,Y(.8),16,11,0,0,TAU);c.fill();
          c.fillStyle="#e39a2a";c.fillRect(x+(s<0?2:112),Y(.88),14,18);
        }
        c.fillStyle="#f3f3ef";c.fillRect(X(-.36),Y(.56),X(.36)-X(-.36),Y(.4)-Y(.56));
      }else{
        glass(c,X(-.95),Y(3.85),X(.95)-X(-.95),Y(3.2)-Y(3.85),r,{seats:false,glow:lit});
        led(c,X(-.45),Y(3.08),X(.45)-X(-.45),Y(2.74)-Y(3.08),route,58);
        // An original placeholder panel where real buses carry rotating advertising.
        c.fillStyle="#d9d6cc";c.fillRect(X(-1.1),Y(2.5),X(1.1)-X(-1.1),Y(1.6)-Y(2.5));
        c.fillStyle="#7d8e96";c.fillRect(X(-1.1),Y(2.5),X(-.2)-X(-1.1),Y(1.6)-Y(2.5));
        c.fillStyle="rgba(40,50,56,.55)";for(let i=0;i<3;i++)c.fillRect(X(-.05),Y(2.3-i*.22),X(.9)-X(-.05)-i*30,12);
        c.strokeStyle="rgba(0,0,0,.35)";c.lineWidth=3;c.strokeRect(X(-1.1),Y(2.5),X(1.1)-X(-1.1),Y(1.6)-Y(2.5));
        c.fillStyle="#1b1e20";for(let y=.72;y<1.42;y+=.08)c.fillRect(X(-.9),Y(y),X(.9)-X(-.9),6);
        for(const s of [-1,1]){c.fillStyle=lit?"#ff3b2a":"#9e2420";c.fillRect(s<0?X(-1.24):X(1.04),Y(1.55),X(.2)-X(0),Y(.7)-Y(1.55));}
        c.fillStyle="#f2cf3a";c.fillRect(X(-.36),Y(.56),X(.36)-X(-.36),Y(.4)-Y(.56));
      }
      c.fillStyle="#1a1a1a";c.font=`700 30px ${FONT}`;c.textAlign="center";c.textBaseline="middle";c.fillText(plate,X(0),Y(.48));
    },{repeat:false});
  }
  // The emissive layer: LED displays always; lamps and interior only with lights on.
  function busGlow(kind,key,size,paint){
    return painted(`bus-glow/${kind}/${key}`,...size,(c,W,H)=>{c.fillStyle="#000";c.fillRect(0,0,W,H);paint(c,W,H);},{repeat:false});
  }
  function busTyre(){
    return painted("bus-wheel",128,128,(c)=>{
      c.fillStyle="#18191a";c.fillRect(0,0,128,128);
      c.strokeStyle="#242526";c.lineWidth=3;c.beginPath();c.arc(64,64,54,0,TAU);c.stroke();
      const g=c.createRadialGradient(58,58,4,64,64,40);g.addColorStop(0,"#b9bec1");g.addColorStop(.55,"#7f868a");g.addColorStop(1,"#3f4447");
      c.fillStyle=g;c.beginPath();c.arc(64,64,39,0,TAU);c.fill();
      c.fillStyle="#2c3033";c.beginPath();c.arc(64,64,15,0,TAU);c.fill();
      c.fillStyle="#1d2022";for(let i=0;i<8;i++){const a=i/8*TAU+.2;c.beginPath();c.ellipse(64+Math.cos(a)*28,64+Math.sin(a)*28,5,3.2,a,0,TAU);c.fill();}
      c.fillStyle="#a3a9ac";for(let i=0;i<10;i++){const a=i/10*TAU;c.beginPath();c.arc(64+Math.cos(a)*20,64+Math.sin(a)*20,2.4,0,TAU);c.fill();}
    },{repeat:false});
  }
  // Road grime from below and around the wheels, and rain streaks under the windows. Works in
  // the bus's own metres, so every panel matches; `dirt` and the seed are per bus.
  function grime(material,dirt,seed,arches){
    const slots=[...arches,-99,-99,-99].slice(0,3);
    material.customProgramCacheKey=()=>"hk-prop-grime-v1";
    material.userData.grime={dirt,seed,arches:slots};
    material.onBeforeCompile=s=>{
      s.uniforms.pgDirt={value:dirt};s.uniforms.pgSeed={value:seed%97};s.uniforms.pgArch={value:slots};
      s.vertexShader="varying vec3 pgPos;\n"+s.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\npgPos=position;");
      s.fragmentShader="varying vec3 pgPos;uniform float pgDirt,pgSeed;uniform float pgArch[3];float pgG;\n"+s.fragmentShader
        .replace("#include <map_fragment>",`#include <map_fragment>
          float pgLow=1.-smoothstep(.25,1.35,pgPos.y);
          float pgArc=0.;
          for(int i=0;i<3;i++)pgArc=max(pgArc,1.-smoothstep(.55,1.25,length(vec2(pgPos.x-pgArch[i],(pgPos.y-.5)*1.25))));
          float pgN=fract(sin(dot(floor(pgPos.xy*vec2(11.,29.))+pgSeed,vec2(12.9898,78.233)))*43758.5453);
          float pgCol=fract(sin(floor(pgPos.x*5.+pgSeed)*91.7)*4375.85);
          float pgStreak=step(.55,pgCol)*smoothstep(${SIDE.lowerWin[0].toFixed(2)},${(SIDE.lowerWin[0]-.55).toFixed(2)},pgPos.y)*smoothstep(.55,.95,pgPos.y)*.45;
          pgG=pgDirt*clamp(pgLow*.6+pgArc*.75+pgStreak,0.,1.)*(.8+.2*pgN);
          diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.46,.42,.36),pgG);`)
        .replace("#include <roughnessmap_fragment>","#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.9,pgG);");
    };
    return material;
  }

  // Side profile: rear at x=0, front at x=L, with wheel arches cut from the bottom edge.
  function busProfile(spec,inset){
    const L=spec.length,s=new T.Shape(),yb=BUS.floor+inset,top=BUS.height-inset,x0=inset,x1=L-inset;
    const ra=BUS.arch+inset,yc=BUS.wheel,rf=.42,rr=.34,rb=.14;
    s.moveTo(x0,yb+rb);s.quadraticCurveTo(x0,yb,x0+rb,yb);
    for(const ax of spec.axles){
      s.lineTo(ax-ra,yb);s.lineTo(ax-ra,yc);s.absarc(ax,yc,ra,Math.PI,0,true);s.lineTo(ax+ra,yb);
    }
    s.lineTo(x1-rb,yb);s.quadraticCurveTo(x1,yb,x1,yb+rb);
    s.lineTo(x1,top-rf);s.quadraticCurveTo(x1,top,x1-rf,top);
    s.lineTo(x0+rr,top);s.quadraticCurveTo(x0,top,x0,top-rr);
    s.lineTo(x0,yb+rb);
    return s;
  }

  function bus(o={},detail){
    const far=detail==="map",seed=o.seed??0,r=rng("bus/"+seed);
    const draw={model:r(),livery:r(),route:r(),dest:r(),dirt:r(),variant:r(),plate:r(),shade:r()};
    const model=o.model??(draw.model<.55?"3-axle":"2-axle");
    const spec=MODELS[model];
    if(!spec)throw new Error(`HK_PROPS.bus: unknown model "${model}". Known: ${Object.keys(MODELS).join(", ")}`);
    const liveryKeys=Object.keys(LIVERIES),livery=o.livery??liveryKeys[Math.floor(draw.livery*liveryKeys.length)];
    if(!LIVERIES[livery])throw new Error(`HK_PROPS.bus: unknown livery "${livery}". Known: ${liveryKeys.join(", ")}`);
    const route=String(o.routeNumber??ROUTES[Math.floor(draw.route*ROUTES.length)]);
    const destination=o.destination?[].concat(o.destination).concat([""]).slice(0,2):DESTINATIONS[Math.floor(draw.dest*DESTINATIONS.length)];
    const dirt=clamp(o.dirt??.15+draw.dirt*.45),lit=Boolean(o.lightsOn),variant=Math.floor(draw.variant*3);
    const plate=String.fromCharCode(65+Math.floor(draw.plate*20),65+Math.floor(draw.plate*400)%22)+" "+(1000+Math.floor(draw.plate*8999));
    const L=spec.length,W=BUS.width,v=LIVERIES[livery];
    const group=new T.Group();group.name="prop_bus";
    group.userData.prop={kind:"bus",seed,model,livery,routeNumber:route,destination,dirt,lightsOn:lit};
    const centre=x=>x-L/2;

    if(far){
      // Stacked bands with vertex colours: enough to read as a bus from the map.
      const b=builder(),band=(y0,y1,col,inset=0)=>{
        const x0=centre(.05)+inset,x1=centre(L-.05)-inset,z=W/2-inset;
        const c=[[x0,-z],[x1,-z],[x1,z],[x0,z]];
        const ids=c.flatMap(([x,zz])=>[b.vert(x,y0,zz,col),b.vert(x,y1,zz,col)]);
        for(let k=0;k<4;k++){const a=ids[k*2],a2=ids[k*2+1],n=ids[(k*2+2)%8],n2=ids[(k*2+3)%8];b.tri(a,n,a2);b.tri(a2,n,n2);}
        const t=[ids[1],ids[3],ids[5],ids[7]];b.tri(t[0],t[2],t[1]);b.tri(t[0],t[3],t[2]);
      };
      // Paint fades and road dirt differ per bus even at this distance.
      const k=(1-draw.shade*.06)*(1-dirt*.12),paintCol=hex=>scale3(rgb(hex),k);
      const glassCol=lit?rgb("#e7c98a"):scale3(rgb("#22303a"),.9+draw.variant*.2);
      band(.3,SIDE.lowerWin[0],paintCol(v.lower));band(SIDE.lowerWin[0],SIDE.lowerWin[1],glassCol,.02);
      band(SIDE.between[0],SIDE.between[1],paintCol(v.upper));band(SIDE.upperWin[0],SIDE.upperWin[1],glassCol,.02);
      band(SIDE.upperWin[1],BUS.height,paintCol(v.roof),.04);
      const material=once("bus-far",()=>new T.MeshStandardMaterial({roughness:.6,vertexColors:true}));
      const g=b.geometry();g.computeVertexNormals();
      const mesh=new T.Mesh(g,material);mesh.name="prop_bus_body";group.add(mesh);
      return group;
    }

    // Body: the profile extruded across the width, with rounded edges from the bevel.
    const bevel=.1;
    const body=new T.ExtrudeGeometry(busProfile(spec,bevel),{depth:W-2*bevel,bevelEnabled:true,bevelThickness:bevel,bevelSize:bevel,bevelSegments:2,curveSegments:6});
    body.translate(0,0,-(W-2*bevel)/2);
    // Split the two flat sides out of the caps group and give each its own picture.
    const pos=body.attributes.position,uv=body.attributes.uv,groups=body.groups;
    const capRange=groups.find(g=>g.materialIndex===0),index=[],kerb=[],off=[],rest=[];
    const total=pos.count;
    for(let i=0;i<total;i+=3){
      const inCap=i>=capRange.start&&i<capRange.start+capRange.count;
      const z=(pos.getZ(i)+pos.getZ(i+1)+pos.getZ(i+2))/3;
      (inCap?(z<0?kerb:off):rest).push(i,i+1,i+2);
    }
    for(const i of kerb)uv.setXY(i,(L-pos.getX(i))/L,pos.getY(i)/BUS.height);
    for(const i of off)uv.setXY(i,pos.getX(i)/L,pos.getY(i)/BUS.height);
    // Roof and ends: vertex colours pick roof, upper or lower livery by height.
    const colour=new Float32Array(total*3),roof=rgb(v.roof),up=rgb(v.upper),lo=rgb(v.lower),skirt=rgb("#2e3133");
    for(const i of rest){
      const y=pos.getY(i),c=y>BUS.height-.25?roof:y>SIDE.lowerWin[0]?up:y>SIDE.skirt?lo:skirt;
      colour.set(c,i*3);
    }
    for(const i of [...kerb,...off])colour.set([1,1,1],i*3);
    body.setAttribute("color",new T.BufferAttribute(colour,3));
    body.setIndex([...kerb,...off,...rest]);
    body.clearGroups();
    body.addGroup(0,kerb.length,0);body.addGroup(kerb.length,off.length,1);body.addGroup(kerb.length+off.length,rest.length,2);
    body.translate(-L/2,0,0);
    body.computeVertexNormals();
    smooth(body,rest,50);

    const arches=spec.axles.map(centre);
    const shade=1-draw.shade*.05;
    const paint=(map,emissiveMap,extra={})=>grime(new T.MeshStandardMaterial({map,emissiveMap,emissive:emissiveMap?0xffffff:0x000000,
      emissiveIntensity:emissiveMap?1:0,color:new T.Color(shade,shade,shade),roughness:.34,metalness:.04,...extra}),dirt,seed,arches);
    const sideGlow=side=>busGlow("side",`${model}/${side}/${lit?1:0}/${route}`,[768,256],(c,W2,H2)=>{
      const py=H2/BUS.height,px=W2/L,Y=y=>H2-y*py,X=x=>side==="kerb"?(L-x)*px:x*px;
      if(side==="kerb"){const x0=Math.min(X(L-2.1),X(L-.4));led(c,x0,Y(SIDE.between[1]-.06),Math.abs(X(L-2.1)-X(L-.4)),Y(SIDE.between[0]+.06)-Y(SIDE.between[1]-.06),`${route}  ${destination[0]}`,22,"left");}
      if(lit){
        const lay=sideLayout(spec,side==="kerb");
        for(const q of lay.panes){
          const x0=Math.min(X(q.x0),X(q.x1))+3,w=Math.abs(X(q.x1)-X(q.x0))-6,y=Y(q.y1),h=Y(q.y0)-Y(q.y1);
          const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,"#b49a6c");g.addColorStop(.18,"#7e6a4a");g.addColorStop(1,"#3a3022");
          c.fillStyle=g;c.fillRect(x0,y,w,h);
          c.fillStyle="#1a140e";for(let s=x0+4;s<x0+w-8;s+=17)c.fillRect(s,y+h*.6,11,h*.4);
        }
        for(const [a,b] of lay.doors){const x0=Math.min(X(a),X(b)),w=Math.abs(X(b)-X(a));c.fillStyle="#5e4e36";c.fillRect(x0+3,Y(SIDE.lowerWin[1]),w-6,Y(.5)-Y(SIDE.lowerWin[1]));}
      }
    });
    const kerbMat=paint(busSide(model,livery,"kerb",variant,route,destination,lit),sideGlow("kerb"));
    const offMat=paint(busSide(model,livery,"off",variant,route,destination,lit),lit?sideGlow("off"):null);
    const shellMat=paint(null,null,{vertexColors:true,roughness:.4});
    const bodyMesh=new T.Mesh(body,[kerbMat,offMat,shellMat]);bodyMesh.name="prop_bus_body";
    group.add(bodyMesh);

    // Ends: painted panels just proud of the body.
    const endW=W-.24;
    for(const end of ["front","rear"]){
      const map=busEnd(model,livery,end,route,destination,lit,plate);
      const glow=busGlow(end,`${route}/${destination.join("|")}/${lit?1:0}`,[256,448],(c,W2,H2)=>{
        const py=H2/BUS.height,Y=y=>H2-y*py,px=W2/BUS.width,X=x=>(x+BUS.width/2)*px;
        // Only the lit characters glow; the display behind them stays dark.
        if(end==="front"){
          led(c,X(-1.13),Y(2.82),X(-.38)-X(-1.13),Y(2.36)-Y(2.82),route,32);
          led(c,X(-.34),Y(2.82),X(1.13)-X(-.34),Y(2.36)-Y(2.82),`${destination[0]} ${destination[1]}`,19);
        }else led(c,X(-.45),Y(3.08),X(.45)-X(-.45),Y(2.74)-Y(3.08),route,29);
        if(lit){
          if(end==="front"){c.fillStyle="#fff1c8";for(const x of [X(-1.12)+20,X(.66)+20])c.fillRect(x,Y(.92),X(.4)-X(0),Y(.68)-Y(.92));
            c.fillStyle="#5e4e36";c.fillRect(X(-1.15),Y(3.98),X(1.15)-X(-1.15),Y(2.9)-Y(3.98));c.fillStyle="#3a3022";c.fillRect(X(-1.13),Y(2.3),X(1.13)-X(-1.13),Y(.98)-Y(2.3));}
          else{c.fillStyle="#ff2a1a";for(const x of [X(-1.24),X(1.04)])c.fillRect(x,Y(1.55),X(.2)-X(0),Y(.7)-Y(1.55));}
        }
      });
      // The panel stops below the rounded roof edge; uvs keep the picture's full-height scale.
      const panel=builder(),s=end==="front"?1:-1,x=s*(L/2+.004),y0=BUS.floor+.06,y1=BUS.height-.44,hw=endW/2;
      const ids=[[-hw,y0],[hw,y0],[hw,y1],[-hw,y1]].map(([zz,yy])=>panel.vert(x,yy,-s*zz,[1,1,1],(zz+BUS.width/2)/BUS.width,yy/BUS.height,[s,0,0]));
      panel.tri(ids[0],ids[1],ids[2]);panel.tri(ids[0],ids[2],ids[3]);
      const m=new T.Mesh(panel.geometry(),paint(map,glow,{roughness:.3}));m.name="prop_bus_"+end;group.add(m);
    }

    // Wheels: low-poly tyres with a painted hub; duals at the back read as wider tyres.
    const tyres=builder(),hubs=[];
    for(const [k,ax] of arches.entries())for(const s of [-1,1]){
      const wide=k>0?.5:.3,z=s*(W/2-.12-wide/2);
      const ring=[];
      for(let j=0;j<=16;j++){const a=j/16*TAU;ring.push([Math.cos(a)*BUS.wheel,BUS.wheel+Math.sin(a)*BUS.wheel]);}
      const first=tyres.size,dark=[.13,.13,.14];
      for(const [x,y] of ring){tyres.vert(ax+x,y,z-wide/2,dark);tyres.vert(ax+x*.96,y*.96+BUS.wheel*.04,z+wide/2,dark);}
      for(let j=0;j<16;j++){const a=first+j*2;tyres.tri(a,a+2,a+1);tyres.tri(a+1,a+2,a+3);}
      hubs.push({x:ax,z:z+s*(wide/2+.005),s});
    }
    const tyreMesh=new T.Mesh(tyres.geometry(),once("bus-tyre",()=>new T.MeshStandardMaterial({color:"#ffffff",roughness:.95,vertexColors:true,side:T.DoubleSide})));
    tyreMesh.name="prop_bus_tyres";group.add(tyreMesh);
    const hubGeo=once("bus-hub-geo",()=>new T.CircleGeometry(BUS.wheel*.92,14));
    const hubMat=once("bus-hub",()=>new T.MeshStandardMaterial({map:busTyre(),roughness:.55,metalness:.3}));
    const hubGeometry=builder();
    for(const h of hubs){
      const p=hubGeo.attributes.position,u=hubGeo.attributes.uv,idx=hubGeo.index.array,first=hubGeometry.size;
      for(let i=0;i<p.count;i++)hubGeometry.vert(h.x+p.getX(i),BUS.wheel+p.getY(i),h.z,[1,1,1],u.getX(i),u.getY(i),[0,0,h.s]);
      for(let i=0;i<idx.length;i+=3)h.s>0?hubGeometry.tri(first+idx[i],first+idx[i+1],first+idx[i+2]):hubGeometry.tri(first+idx[i],first+idx[i+2],first+idx[i+1]);
    }
    const hubMesh=new T.Mesh(hubGeometry.geometry(),hubMat);hubMesh.name="prop_bus_hubs";group.add(hubMesh);

    // Forward-hung mirrors on curved arms, a bumper, and the dark underside.
    const trim=builder(),black=[.09,.1,.1];
    for(const s of [-1,1]){
      const base=new T.Vector3(L/2-.05,2.15,s*(W/2-.15));
      const pts=bezier(base,new T.Vector3(L/2+.25,2.25,s*(W/2+.05)),new T.Vector3(L/2+.42,1.95,s*(W/2+.12)),4);
      tube(trim,pts,()=>.025,4,()=>black);
      const m=new T.Vector3(L/2+.42,1.78,s*(W/2+.12)),hw=.12,hh=.22,hd=.05;
      const ids=[];
      for(const [x,y,z] of [[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]])ids.push(trim.vert(m.x+x*hd,m.y+y*hh,m.z+z*hw,black));
      for(const [a,b,c,d] of [[0,1,2,3],[5,4,7,6],[4,0,3,7],[1,5,6,2],[3,2,6,7],[4,5,1,0]]){trim.tri(ids[a],ids[b],ids[c]);trim.tri(ids[a],ids[c],ids[d]);}
    }
    const box=(x0,x1,y0,y1,z0,z1,col)=>{
      const ids=[];
      for(const [x,y,z] of [[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]])ids.push(trim.vert(x,y,z,col));
      for(const [a,b,c,d] of [[0,3,2,1],[4,5,6,7],[0,4,7,3],[1,2,6,5],[3,7,6,2],[0,1,5,4]]){trim.tri(ids[a],ids[b],ids[c]);trim.tri(ids[a],ids[c],ids[d]);}
    };
    // Low bumpers that leave the painted number plates clear.
    box(L/2-.06,L/2+.05,.3,.39,-W/2+.06,W/2-.06,[.11,.115,.12]);
    box(-L/2-.05,-L/2+.06,.3,.39,-W/2+.06,W/2-.06,[.11,.115,.12]);
    const trimMesh=new T.Mesh(trim.geometry(),once("bus-trim",()=>new T.MeshStandardMaterial({color:"#ffffff",roughness:.5,metalness:.2,vertexColors:true})));
    trimMesh.name="prop_bus_trim";group.add(trimMesh);
    group.add(contact(L+1.1,W+1.1,.78,false));
    return group;
  }

  // Averages normals of coincident vertices whose faces meet at less than `degrees`, so
  // rounded edges shade smoothly and real corners stay sharp.
  function smooth(geometry,ids,degrees){
    const pos=geometry.attributes.position,nor=geometry.attributes.normal,limit=Math.cos(degrees*Math.PI/180);
    const key=i=>`${Math.round(pos.getX(i)*1e3)},${Math.round(pos.getY(i)*1e3)},${Math.round(pos.getZ(i)*1e3)}`;
    const faces=new Map(),own=new Map(),n=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3();
    for(let t=0;t<ids.length;t+=3){
      a.fromBufferAttribute(pos,ids[t]);b.fromBufferAttribute(pos,ids[t+1]);c.fromBufferAttribute(pos,ids[t+2]);
      n.subVectors(c,b).cross(a.clone().sub(b));
      if(n.lengthSq()===0)continue;
      const face=n.clone().normalize();
      for(const i of ids.slice(t,t+3)){own.set(i,face);const k=key(i);if(!faces.has(k))faces.set(k,[]);faces.get(k).push(face);}
    }
    for(const [i,face] of own){
      const sum=new T.Vector3();
      for(const f of faces.get(key(i)))if(f.dot(face)>=limit)sum.add(f);
      sum.normalize();nor.setXYZ(i,sum.x,sum.y,sum.z);
    }
    nor.needsUpdate=true;
  }

  window.HK_PROPS.bus=bus;
  window.HK_PROPS.busModels=Object.keys(MODELS);
  window.HK_PROPS.liveries=Object.keys(LIVERIES);
})();
