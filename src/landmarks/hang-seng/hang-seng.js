// 恒生銀行總行大廈 · Hang Seng Bank Headquarters, 83 Des Voeux Road Central
//
// Metres. The origin is the middle of the tower (OpenStreetMap way 28825127) on the street.
// +Z faces Des Voeux Road and Central Market, -Z Connaught Road, +X Queen Victoria Street,
// -X Jubilee Street. The podium front is the one rebuilt between 2023 and 2025.
//
// How the heights were found (studio/landmarks/hang-seng.md): the tower's storeys are scaled
// from its bays on a 2024 photograph with upright verticals, and add up to the 137 m on the
// map. The podium, the doors and the columns come from two photographs, May 2021 and
// December 2025, whose cameras were solved together from the kerb, the tram rails, the tower's
// width and people's heights. Expect them to be right to about half a metre.
//
// Shared by all three models. Lobby, cash machines, street things: close/street.js.
window.HANG_SENG={
  half:[21.75,15.8],radius:4.9,glassHalf:15.1,bays:14,
  base:22.77,storey:4.74,pane:3.28,storeys:20,light:117.57,crown:125.15,top:137,
  floor:.75,kerb:.14,soffit:7.3,deck:9.3,screen:8.5,frit:10.2,band:13.9,terrace:15.6,rail:17.4,
  front:31.5,bridges:[-11.25,11.15],bridgeHalf:2.55,market:[57.2,10.2],
  road:[36,53.6],tracks:[43.25,46],gauge:1.067,wire:5.7,
  jubilee:[-31.6,-24],victoria:[24.9,32.2]
};
window.buildHangSeng=detail=>{
  const P=window.makeLandmarkParts("hang-seng",detail),{T,hk,root,far,pi,mat,box,beam,tube,face,slab}=P;
  const S=window.HANG_SENG,{body,base,roof,ground}=P;
  const part=name=>{const g=new T.Group();g.name="hang-seng_"+name;root.add(g);return g};
  const bridges=part("bridges"),signs=part("signs");

  // Clad metal. The panels are set out in metres along each sheet, so joints run round corners.
  function clad(color,[w,h],{rough=.42,metal=.2,joint=.42,tone=.05,sheen=.3}={}){
    const m=mat(color,rough,metal,{side:T.DoubleSide});
    if(far)return m;
    m.defines={...m.defines,USE_UV:""};
    hk.shader(m,"hang-seng-clad",`
      vec2 q=vUv/hsPanel,fw=max(fwidth(vUv),vec2(.0001));
      vec2 d=min(fract(q),1.-fract(q))*hsPanel;
      vec2 line=(1.-smoothstep(vec2(0.),fw+.022,d))*.075/(fw+.075);
      vec3 sn=inverseTransformDirection(normal,viewMatrix);
      vec3 ray=isOrthographic?-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):normalize(hkWorld-cameraPosition);
      vec3 r=reflect(ray,sn);
      float sky=smoothstep(-.35,.45,r.y);
      float band=.5+.5*sin(5.*r.x+4.*r.z);
      vec3 glow=mix(vec3(.62,.6,.58),vec3(1.05,1.08,1.13),sky)*(.9+.14*band);
      outgoingLight*=mix(vec3(1.),glow,hsLook.z)*(1.-hsLook.y*.5+hsLook.y*hkNoise(floor(q)))
        *(1.-hsLook.x*max(line.x,line.y));
    `,{hsPanel:{value:new T.Vector2(w,h)},hsLook:{value:new T.Vector3(joint,tone,sheen)}},"uniform vec2 hsPanel;uniform vec3 hsLook;");
    return m;
  }
  const silver=clad("#d8dadb",[2.2,4.74],{sheen:.5,tone:.1,metal:.3}),crownSkin=clad("#dfdeda",[2.157,2.35],{sheen:.4,tone:.07}),
    white=clad("#e5e2dc",[2.3,40],{sheen:.34,tone:.07}),roll=clad("#e4dacd",[3,40],{sheen:.3}),
    louvre=clad("#dde1e1",[1.5,.42],{joint:.5}),greyWall=clad("#a5a39d",[1.5,40],{joint:.5,sheen:.2}),
    column=clad("#d8c8b4",[3.3,1.72],{joint:.42,sheen:.34,tone:.05});
  const fin=mat("#e8e9ea",.4,.25),spandrel=mat("#6b6f6b",.42,.25),slot=mat("#3d4244",.7,.1),
    joint=mat("#5b6a72",.5,.3),soffit=mat("#ece5da",.62,.05,{emissive:"#8d8274",emissiveIntensity:.3}),deckTop=mat("#8f9291",.92,0),
    stone=mat("#b9aea0",.86,0),dark=clad("#4c4944",[1.5,3.27],{joint:.6,sheen:.15}),inner=mat("#8f8b84",.85,.05),
    steel=mat("#b9bdbf",.34,.6),black=mat("#2a2b2c",.6,.2),hedge=mat("#4c6b35",.95,0);
  hk.masonry(stone,1.2,.6,1);
  const pane=(name,color,amount,height,pitch,extra={})=>{
    const m=mat(color,.2,.2,{side:T.DoubleSide,...extra});hk.glass("hang-seng_"+name,m,amount,height,pitch);return m;
  };
  // The tower's coated glass mirrors open sky; only the lowest floors catch the neighbours, softly,
  // and the shaded Connaught Road face is a dark green. The shared glass paints a skyline on it.
  const coated=(color,low,high,share)=>{
    const m=mat(color,.2,.2,{side:T.DoubleSide});
    hk.shader(m,"hang-seng-mirror",`
      vec3 mn=inverseTransformDirection(normal,viewMatrix);
      vec3 ray=isOrthographic?-vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]):normalize(hkWorld-cameraPosition);
      vec3 r=reflect(ray,mn);
      vec2 cell=vec2(hkPos.x/2.157,hkPos.y/2.37),span=fwidth(cell);
      float seed=mix(hkNoise(floor(cell)+7.),.5,smoothstep(.3,.9,max(span.x,span.y)));
      float rise=smoothstep(.24,.5,hkPos.y/137.+.08*r.y+.05*(seed-.5));
      float block=.5+.3*sin(hkPos.x*.31+r.x*5.+1.3)+.2*sin(hkPos.x*.83+r.x*9.);
      block*=1.-smoothstep(.12,.4,hkPos.y/137.+.05*sin(hkPos.x*.31));
      vec3 open=mix(hsLow,hsHigh,rise)*(.88+.24*seed)*(1.-.3*block);
      if(hkPos.z<0.)open*=vec3(.15,.2,.15);
      outgoingLight=mix(outgoingLight,open,hsShare);
    `,{hsLow:{value:new T.Color(low)},hsHigh:{value:new T.Color(high)},hsShare:{value:share}},"uniform vec3 hsLow,hsHigh;uniform float hsShare;");
    return m;
  };
  const glass=coated("#2a4a52","#3f524c","#5f9fd2",.9),light=coated("#a3bfbf","#93aeb0","#9fcbd8",.7);
  const screen=pane("screen","#bcd6d8",.24,17,1.5,{transparent:true,opacity:far?.5:.3,depthWrite:false});
  // Ceramic dots, fading out upward, on the lowest panes of the podium screen.
  const frit=mat("#d3e5e4",.45,.05,{side:T.DoubleSide,transparent:true,opacity:.82,depthWrite:false});
  if(!far){
    frit.defines={...frit.defines,USE_UV:""};
    hk.shader(frit,"hang-seng-frit",`
      vec2 c=vUv/.075;c.x+=.5*mod(floor(c.y),2.);
      float blur=max(fwidth(c.x),fwidth(c.y)),rise=clamp(vUv.y/hsRise,0.,1.);
      float dotted=1.-smoothstep(.47-.22*rise,.55-.22*rise+blur*.5,length(fract(c)-.5));
      dotted=mix(dotted,.78-.55*rise,smoothstep(.35,1.1,blur));
      float seam=1.-smoothstep(.0,fwidth(vUv.x)+.012,min(fract(vUv.x/1.5),1.-fract(vUv.x/1.5))*1.5);
      diffuseColor.a=mix(.62-.36*rise,.97,dotted);
      outgoingLight=mix(outgoingLight*vec3(.8,.95,.95),outgoingLight*1.04,dotted)*(1.-.4*seam);
    `,{hsRise:{value:2.2}},"uniform float hsRise;");
  }

  // Sheets swept along a line on plan. A profile is [outward, height]; walking the plan with
  // the building on the left hand puts "outward" on the right side of the wall.
  const bins=new Map();
  function sweep(g,m,line,profile){
    if(!bins.has(g))bins.set(g,new Map());
    const byMat=bins.get(g);if(!byMat.has(m))byMat.set(m,[]);
    const p=[],uv=[],index=[],n=line.length,k=profile.length;let u=0;
    for(let i=0;i<n;i++){
      const a=line[Math.max(i-1,0)],b=line[Math.min(i+1,n-1)],c=line[i];
      const d=(q,w)=>{const l=Math.hypot(w[0]-q[0],w[1]-q[1])||1;return [(w[0]-q[0])/l,(w[1]-q[1])/l]};
      const s=i?d(a,c):d(c,b),t=i<n-1?d(c,b):s,mx=-(s[1]+t[1]),mz=s[0]+t[0],l=2/(mx*mx+mz*mz);
      if(i)u+=Math.hypot(c[0]-a[0],c[1]-a[1]);
      let w=0;
      profile.forEach(([out,y],j)=>{
        if(j)w+=Math.hypot(out-profile[j-1][0],y-profile[j-1][1]);
        p.push(c[0]+mx*l*out,y+(c[2]??0),c[1]+mz*l*out);uv.push(u,w);
        if(i&&j){const e=i*k+j;index.push(e-k-1,e-1,e,e-k-1,e,e-k)}
      });
    }
    const geo=new T.BufferGeometry();
    geo.setAttribute("position",new T.Float32BufferAttribute(p,3));
    geo.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    geo.setIndex(index);geo.computeVertexNormals();byMat.get(m).push(geo);
  }
  const arc=(x,z,r,from,to,n=far?6:16)=>Array.from({length:n+1},(_,i)=>{
    const a=from+(to-from)*i/n;return [x+Math.cos(a)*r,z+Math.sin(a)*r];
  });
  const flat=(line,y0,y1,out=0)=>[line,[[out,y0],[out,y1]]];

  // --- Tower ---------------------------------------------------------------------------------
  const [hx,hz]=S.half,r=S.radius,gx=S.glassHalf,cx=hx-r,cz=hz-r;
  const cap=[[0,0],[0,S.top-.5],[-.16,S.top-.14],[-.5,S.top]];
  const east=[[gx,hz],...arc(cx,cz,r,pi/2,0),...arc(cx,-cz,r,0,-pi/2),[gx,-hz]];
  const west=[[-gx,-hz],...arc(-cx,-cz,r,-pi/2,-pi),...arc(-cx,cz,r,pi,pi/2),[-gx,hz]];
  const slit=[-2.4,-1.6],cut=west.findIndex(([,z],i)=>i&&z>slit[1]);
  // At the Queen Victoria Street front the tower stands on columns and the ground is open.
  const foot=S.soffit+.2,raised=cap.map(([o,y])=>[o,Math.max(y,foot)]);
  const turnE=east.findIndex(([,z])=>z<slit[1]);
  sweep(body,silver,[...east.slice(0,turnE),[hx,slit[1]]],raised);
  sweep(body,silver,[[hx,slit[0]],...east.slice(turnE)],raised);
  box(body,slot,hx-.45,(S.top+foot)/2-.3,(slit[0]+slit[1])/2,.3,S.top-foot-.6,.9);
  sweep(body,silver,[[hx,0],...east.filter(([,z])=>z<0)],[[0,0],[0,foot]]);
  sweep(body,silver,[...west.slice(0,cut),[-hx,slit[0]]],cap);
  sweep(body,silver,[[-hx,slit[1]],...west.slice(cut)],cap);
  box(body,slot,-hx+.45,S.top/2-.3,(slit[0]+slit[1])/2,.3,S.top-.6,.9);
  for(const x of [-gx,gx])for(const s of [-1,1])box(body,silver,x,(S.terrace+S.top)/2,s*(hz-.3),.12,S.top-S.terrace,.6);
  const sill=[];for(let i=0;i<S.storeys;i++)sill.push(S.base+i*S.storey);
  for(const s of [1,-1]){
    const at=(x,y,z=0)=>[x*s,y,s*(hz-.42+z)],sheet=(m,y0,y1,z=0)=>face(body,m,at(-gx,y0,z),at(gx,y0,z),at(gx,y1,z),at(-gx,y1,z));
    const line=[[-gx*s,s*(hz-.3)],[gx*s,s*(hz-.3)]];
    // A storey is 3.28 m of glass in two panes under a 1.45 m grey spandrel.
    if(far)sheet(glass,S.base,S.light);
    for(const y of sill){
      if(far)sheet(spandrel,y+S.pane,y+S.storey,.05);
      else{
        sheet(glass,y,y+S.pane);sheet(spandrel,y+S.pane,y+S.storey,.04);
        box(body,joint,0,y+S.pane/2,s*(hz-.4),gx*2,.05,.06);
        for(const h of [0,S.pane])box(body,joint,0,y+h,s*(hz-.37),gx*2,.06,.1);
      }
    }
    const low=S.base-1.45;
    sheet(spandrel,low,S.base,.05);sheet(light,S.light,S.crown);
    // Behind the terrace: one tall sheet of pale glass under a dark strip.
    if(s>0){sheet(light,S.terrace,low-1.1,-.5);sheet(slot,low-1.1,low,-.45)}
    if(!far)for(const h of [.95,6.6])box(body,joint,0,S.light+h,s*(hz-.4),gx*2,.05,.06);
    sweep(roof,crownSkin,line,[[0,S.crown],[0,S.top-.35],[-.35,S.top-.1]]);
    box(body,fin,0,low-.1,s*(hz-.25),gx*2,.2,.5);
    // Slim white fins at every bay. They stand clear of the wall and run past the parapet.
    for(let i=1;i<S.bays;i++){
      const x=-gx+i*2*gx/S.bays,h=S.top+.5-low+(s<0?.5:0);
      box(body,fin,x,S.top+.5-h/2,s*(hz+.3),.25,h,1.3);
      
    }
  }
  slab(roof,deckTop,[...east,...west].map(([x,z])=>[x*.985,z*.98]),S.top-1.5,.3);

  // --- Podium --------------------------------------------------------------------------------
  const F=S.front,drum=[[-hx,22],...arc(-14.75,F-7,7,pi,pi/2)],[bw,be]=S.bridges,bh=S.bridgeHalf;
  const mid=[[bw+bh,F],[be-bh,F]],turn=[...arc(15.25,F-6.5,6.5,pi/2,0),[hx,hz-1]];
  const skin=[[-hx,hz-4],...drum],all=[...skin,...turn];
  slab(base,soffit,[[-hx+.3,-cz],[-hx+.3,hz-1],[hx-.3,hz-1],[hx-.3,-cz],[cx,-hz+.3],[-cx,-hz+.3]],S.soffit,.3);
  slab(base,soffit,[[-12.95,hz-1],[-12.95,F-1.2],[-12.6,F-.9],...arc(15.25,F-6.5,5.6,pi/2,0),[hx-.9,hz-1]],S.soffit,.35);
  sweep(base,greyWall,[[-hx,hz-4],[-hx,22]],[[0,0],[0,11.2]]);
  sweep(base,roll,drum,[[-2.4,6.1],[-1.1,6.1],[-.45,6.26],[-.1,6.65],[0,7.3],[0,9.35],[-.1,9.42]]);
  sweep(base,roll,drum,[[-.1,9.4],[.1,9.6],[.17,10.1],[.12,10.7],[-.06,11.2],[-.5,11.22]]);
  // The lower volume at Jubilee Street turns a rounded corner back under the footbridge.
  sweep(base,roll,[[-14.75,F],...arc(-14,F-1.2,1.2,pi/2,0),[-12.8,hz]],[[-1.1,6.1],[-.45,6.26],[-.1,6.65],[0,7.3],[0,S.soffit+.3]]);
  slab(base,soffit,[[-hx+2.2,hz],[-hx+2.2,22],...arc(-14.75,F-7,5.8,pi,pi/2),[-14.6,F-1.25],[-13.9,F-2.4],[-13.85,hz]],6.14,.25);
  const edge=[[-.95,S.soffit],[-.42,S.soffit+.02],[-.1,S.soffit+.2],[.05,S.soffit+.6],[-.02,S.soffit+1],[-.2,S.screen],[-.7,S.screen+.02]];
  sweep(base,roll,[[-14.75,F],...turn],edge);
  const over=S.deck+4.65,topOf=(line,from)=>sweep(base,screen,...flat(line,from,S.rail));
  sweep(base,frit,...flat(skin,11.2,13.8));topOf(skin,13.8);
  sweep(base,frit,...flat(mid,S.screen,S.frit));topOf(mid,S.frit);
  sweep(base,frit,...flat([[be+bh,F],...turn],S.screen,S.frit));topOf([[be+bh,F],...turn],S.frit);
  for(const x of S.bridges)topOf([[x-bh,F],[x+bh,F]],over);
  sweep(base,louvre,all,[[-.7,S.band],[-.7,S.terrace+.1],[-1,S.terrace+.12]]);
  sweep(base,greyWall,skin,[[-1.5,11.2],[-1.5,S.band]]);
  sweep(base,white,[[be+bh,F],...turn],[[-3.6,S.screen],[-3.6,S.band]]);
  slab(base,deckTop,[[-hx+.8,hz-1],[-hx+.8,F-7],...arc(-14.75,F-7,6.1,pi,pi/2),...arc(15.25,F-6.5,5.6,pi/2,0),[hx-.8,hz-1]],S.terrace-.3,.3);
  // Upright glass fins hold the screen at every pane; their heads show against the hedge.
  function along(line,step,put){
    let left=step/2;
    for(let i=1;i<line.length;i++){
      const [a,b]=line[i-1],[c,d]=line[i],l=Math.hypot(c-a,d-b),t=Math.atan2(b-d,c-a);
      while(left<l){const k=left/l;put(a+(c-a)*k,b+(d-b)*k,t,-(d-b)/l,(c-a)/l);left+=step}
      left-=l;
    }
  }
  const post=pane("fins","#dfeceb",.12,17,1.5);
  const stand=(line,from,step=1.5)=>along(line,far?step*2:step,(x,z,t,nx,nz)=>
    box(base,post,x-nx*.17,(from+S.band+.6)/2,z-nz*.17,.05,S.band+.6-from,.3,t));
  stand(skin,11.2);stand([mid[0],[mid[1][0]+.01,F]],S.screen);stand([[be+bh,F],...turn],S.screen);
  // Along the terrace the fins give way to white metal posts with a rail between them.
  for(const line of [skin,[drum.at(-1),[turn[0][0]+.01,F]],turn]){
    along(line,far?3:1.5,(x,z,t,nx,nz)=>box(base,fin,x-nx*.2,S.terrace+.8,z-nz*.2,.14,2,.2,t));
    sweep(base,fin,line,[[-.27,16.85],[-.13,16.85],[-.13,16.95],[-.27,16.95],[-.27,16.85]]);
  }
  // Round the Queen Victoria Street corner a video screen stands behind the glass. What it shows
  // changes; this pattern is our own.
  {
    const line=[[15.2,F-.4],...arc(15.25,F-6.5,6.1,pi/2,0),[21.35,F-9]],y0=S.frit+.15,y1=S.rail+.1,long=9.6+2.5;
    const map=hk.canvas(1024,612,(c,w,q)=>{
      const g=c.createLinearGradient(0,0,w,q);g.addColorStop(0,"#0c5b4c");g.addColorStop(.55,"#2f9a72");g.addColorStop(1,"#c9e08a");
      c.fillStyle=g;c.fillRect(0,0,w,q);
      for(let i=0;i<7;i++){c.globalAlpha=.16;c.fillStyle=i%2?"#f2f7d8":"#08443c";c.beginPath();c.ellipse(w*(.1+i*.15),q*(.75-.07*i),w*.2,q*.42,-.5,0,7);c.fill()}
    });
    map.wrapS=map.wrapT=T.RepeatWrapping;map.repeat.set(1/long,1/(y1-y0));
    sweep(base,mat("#ffffff",.5,0,{map,emissive:"#ffffff",emissiveMap:map,emissiveIntensity:.35}),line,[[0,y0],[0,y1]]);
    sweep(base,mat("#d5d3cd",.7,.05),line,[[0,y1],[-.3,y1],[-.3,y0],[0,y0]]);
  }
  // Clipped hedge just inside the terrace rail.
  if(far)sweep(base,hedge,[[-20.4,17],[-20.4,F-7],...arc(-14.75,F-7,5.6,pi,pi/2),...arc(15.25,F-6.5,5.1,pi/2,0),[20.4,17]],
    [[0,S.terrace],[0,S.terrace+1],[-.9,S.terrace+1.05],[-.9,S.terrace]]);
  // First floor: the glazed gallery that links the two footbridges.
  const granite=mat("#85817a",.78,.02);hk.masonry(granite,.9,.6,1);
  if(!far)hk.shader(granite,"hang-seng-granite",`
    vec2 gg=hkWorld.xz*70.;float still=smoothstep(.4,1.3,max(fwidth(gg.x),fwidth(gg.y)));
    outgoingLight*=mix(.62+.76*hkNoise(floor(gg)),1.,still)*(.9+.2*hkNoise(floor(hkWorld.xz*vec2(1.11,1.66))));
  `);
  slab(base,granite,[[-19,F-5],[-14,F-.4],[15,F-.4],[20.6,F-6.5],[20.6,F-8],[-19,F-8]],S.deck-.2,.2);
  // The cash-machine gallery: white ceiling, a green wall to head height and white above it.
  box(base,mat("#ebe7de",.7,0,{emissive:"#b0a693",emissiveIntensity:.45}),0,13.8,F-2.6,34,.24,4.6);
  box(base,mat("#2a5547",.6,0),0,S.deck+1.25,F-4.75,17.4,2.5,.16);
  box(base,mat("#c2c0ba",.7,0),0,S.deck+3.45,F-4.85,17.4,1.9,.16);
  for(const x of [-15,15])box(base,mat("#c2c0ba",.7,0),x,11.5,F-4.75,12.6,4.7,.2);

  // --- Ground floor ---------------------------------------------------------------------------
  const plot=(grow=0,left=-hx+.35)=>[[left,-15],[left,30.3+grow],...arc(12.4,22.4,7.9+grow,pi/2,0,far?6:20),[20.3+grow,5],[20.3+Math.min(grow,.9),-15]];
  for(let i=0;i<5;i++){
    const h=S.kerb+(S.floor-S.kerb)*(5-i)/5;
    if(!i)slab(base,stone,plot(),0,h);else slab(base,stone,plot(i*.6,-2.4),0,h);
  }
  // West of the lobby a stone-clad core; east of it one walks straight through to Connaught Road.
  const h0=S.soffit-S.floor,yc=S.floor+h0/2;
  box(base,dark,-12.4,yc,.2,9.6,h0,25);box(base,dark,0,yc,-10.4,16,h0,.5);
  const pier=(g,x,z,rad,y0,y1)=>sweep(g,column,arc(x,z,rad,2*pi,0,far?12:40),[[0,y0],[0,y1]]);
  for(const x of [-8.8,8.8,14.9])pier(base,x,23.4,1.05,S.floor,S.soffit);
  pier(base,-14.9,23.4,1.05,S.floor,S.floor+5.4);
  for(const x of [-9,0,9])pier(base,x,-14.2,1.05,S.floor,S.soffit);
  sweep(base,greyWall,[[-21.4,22],...arc(-14.75,F-7,5.95,pi,pi*.74)],[[0,0],[0,6.3]]);sweep(base,greyWall,[...arc(-14.75,F-7,5.65,pi,pi*.74).reverse(),[-20.4,22]],[[0,0],[0,6.3]]);
  // Seen from Connaught Road the ground floor is dark, behind thin posts.
  box(base,mat("#2a2d2c",.8,.05),4.2,yc,-11.1,31,h0,.1);
  box(base,greyWall,-20.2,5.6,12.6,2.8,11.2,3);
  box(base,mat("#d3c6b2",.8,0),-19.2,3.3,19.5,2.2,5.2,8);

  // --- Footbridges ----------------------------------------------------------------------------
  // One rounded section for all of them. The pair to Central Market rise .9 m on the way.
  const mirror=half=>[...half,...half.slice(0,-1).reverse().map(([a,b])=>[-a,b])];
  const trough=mirror([[bh-.24,.79],[bh-.05,.8],[bh+.03,.72],[bh+.04,.6],[bh+.04,.5],[bh+.04,-1],[bh+.04,-1.12],[bh-.01,-1.42],[bh-.16,-1.68],[bh-.4,-1.85],[bh-.7,-1.9],[bh-.82,-1.9],[0,-1.9]]);
  const hood=mirror([[bh-.3,2.86],[bh-.05,2.87],[bh+.03,2.95],[bh+.04,3.06],[bh+.04,3.16],[bh+.04,3.8],[bh+.04,3.9],[bh-.03,4.2],[bh-.2,4.43],[bh-.46,4.56],[bh-.76,4.6],[bh-.88,4.6],[0,4.62]]);
  const railGlass=pane("rail","#a9c6c4",.2,17,2.3,{transparent:true,opacity:.42,depthWrite:false});
  function bridge(line,deck){
    const at=line.map(([x,z,y=0])=>[x,z,deck+y]);
    sweep(bridges,white,at,trough);sweep(bridges,white,at,hood);
    if(!far)for(const s of [-1,1])sweep(bridges,joint,at,[[s*(bh-.8)-.03,-1.915],[s*(bh-.8)+.03,-1.915]].reverse());
    sweep(bridges,inner,at,[[bh-.1,0],[-bh+.1,0]]);sweep(bridges,inner,at,[[-bh+.3,2.86],[bh-.3,2.86]]);
    for(const s of [-1,1]){
      sweep(bridges,railGlass,at,[[s*(bh-.12),.78],[s*(bh-.12),1.34]]);
      sweep(bridges,steel,at,[[s*(bh-.17),1.34],[s*(bh-.12),1.39],[s*(bh-.07),1.34]]);
    }
  }
  const [mz,my]=S.market;
  for(const x of S.bridges)bridge([[x,F-.2],[x,mz,my-S.deck]],S.deck);
  const nz=-hz-2.9;
  const back=S.deck;
  bridge([[-14.2,nz],[36.4,nz]],back);
  for(const x of [-11.8,10.4])bridge([[x,nz-bh+.1],[x,-59+bh-.1]],back);
  bridge([[14,-59],[-14.4,-59]],back);
  // Each walk ends in a rounded corner that turns into the building beside it.
  // On the map the one towards Exchange Square stays open: the district's walkway goes on from it.
  for(const [x,z,s] of [[-14.2,nz,-1],[36.4,nz,1],[14,-59,1],[-14.4,-59,-1]]){
    const open=x===14&&detail?.startsWith?.("map");
    const end=[[x,z+bh*s,0],...arc(x+s*.5,z+(bh-.9)*s,.9,s>0?pi/2:-pi/2,s>0?0:-pi,far?2:8),...arc(x+s*.5,z-(bh-.9)*s,.9,s>0?0:pi,s>0?-pi/2:pi/2,far?2:8),[x,z-bh*s,0]].map(([a,b])=>[a,b]);
    sweep(bridges,white,end,[[-.35,back-1.9],[-.1,back-1.8],[.03,back-1.45],[.04,back-1.1],...(open?[[.04,back-.04],[-.3,back-.04]]:[[.04,back+.7],[0,back+.8],[-.3,back+.8]])]);
    sweep(bridges,white,end,[[-.3,back+2.86],[0,back+2.9],[.04,back+3.1],[.04,back+3.9],[-.1,back+4.35],[-.4,back+4.58]]);
    for(const y of [-1.9,4.58])slab(bridges,white,end.map(([a,b])=>[x+(a-x)*.8,z+(b-z)*.94]),back+y,.06);
    slab(bridges,inner,end.map(([a,b])=>[x+(a-x)*.9,z+(b-z)*.94]),back-.05,.05);
    for(const k of [-1,1])box(bridges,white,x+s*.35,back+1.84,z+k*(bh-.45),.9,2.1,.7);
    if(z>-30)box(bridges,inner,x+s*.4,back+1.84,z+1.2,.9,2.1,1.6);
  }
  for(const x of [-11.8,10.4])for(const z of [-24,-57.4])pier(bridges,x,z,.7,0,back-1.9);
  // Square openings with broad posts in the length that crosses Queen Victoria Street.
  for(let x=13;x<37;x+=4)for(const s of [-1,1])box(bridges,white,x,back+1.84,nz+s*(bh-.08),.95,2.1,.14);

  // --- Names ----------------------------------------------------------------------------------
  const kai='"Kaiti TC","STKaiti","Kaiti SC",serif',din='"DIN Alternate","DIN Condensed","Helvetica Neue",Arial,sans-serif',grotesk='"Arial Black","Helvetica Neue",Arial,sans-serif';
  function plate(w,h,x,y,z,turned,depth,paint,px=1024,side="#8f8f8f"){
    const map=hk.canvas(px,Math.max(16,Math.round(px*h/w)),paint);map.anisotropy=8;
    const geo=new T.PlaneGeometry(w,h),n=far?1:4;
    for(let i=0;i<n;i++){
      const m=new T.MeshStandardMaterial({map,transparent:true,alphaTest:.35,roughness:.6,color:i===n-1?"#ffffff":side});
      const o=new T.Mesh(geo,m);o.position.set(x,y,z+(turned?-1:1)*depth*(i+1)/n);if(turned)o.rotation.y=pi;signs.add(o);
    }
  }
  function words(text,font,color,weight="",edge=""){
    return (c,W,H)=>{
      c.fillStyle=color;c.textAlign="center";c.textBaseline="alphabetic";
      const size=H*1.02;c.font=`${weight} ${size}px ${font}`;
      const q=c.measureText(text),w=q.width,up=q.actualBoundingBoxAscent,down=q.actualBoundingBoxDescent;
      // Keep each character's own proportions; the measured length sets the gaps between them.
      const k=H*(edge?.84:.94)/(up+down)||1,list=[...text],own=list.map(t=>c.measureText(t).width*k),sum=own.reduce((a,b)=>a+b,0);
      const wide=W*(edge?.95:.985),squeeze=Math.min(1,wide/sum),gap=(wide-sum*squeeze)/Math.max(1,list.length-1);
      c.textAlign="left";c.lineJoin="round";let x=(W-wide)/2;
      const put=draw=>{x=(W-wide)/2;list.forEach((t,i)=>{c.save();c.translate(x,H/2);c.scale(k*squeeze,k);draw(t,(up-down)/2);c.restore();x+=own[i]*squeeze+gap})};
      if(edge){c.strokeStyle=edge;c.lineWidth=size*.17;put((t,y)=>c.strokeText(t,0,y))}
      c.fillStyle=color;put((t,y)=>c.fillText(t,0,y));
      if(font===kai||font===din){c.strokeStyle=color;c.lineWidth=size*(font===kai?.055:.05);put((t,y)=>c.strokeText(t,0,y))}
    };
  }
  // The bank's round badge: a white ring and an old spade coin on red.
  function badge(c,W){
    const u=W/200;c.scale(u,u);
    c.fillStyle="#c62f3c";c.beginPath();c.arc(100,100,99,0,7);c.fill();
    c.strokeStyle="#f4f1ee";c.lineWidth=5;c.beginPath();c.arc(100,100,88,0,7);c.stroke();
    // Traced from the 2024 and 2025 photographs: a tall old spade coin with a forked head and long legs.
    const shape=pts=>{c.beginPath();for(const [x,y] of pts)c.lineTo(x,y);c.closePath()};
    c.fillStyle="#f4f1ee";
    shape([[83,31],[118,31],[114,58],[130,58],[131,108],[143,152],[122,152],[100,107],[78,152],[55,152],[69,108],[69,58],[87,58]]);c.fill();
    c.strokeStyle="#c62f3c";c.lineWidth=4.6;
    c.beginPath();c.moveTo(100.5,31);c.lineTo(100.5,107);c.moveTo(91,52);c.lineTo(110,52);c.moveTo(90,89);c.lineTo(111,89);c.stroke();
    c.lineWidth=4;c.beginPath();c.moveTo(75,118);c.lineTo(75,80);c.arc(79,80,4,Math.PI,0);c.lineTo(83,118);c.moveTo(75,96);c.lineTo(83,96);c.moveTo(75,109);c.lineTo(83,109);c.stroke();
    shape([[117,79],[122,90],[117,101],[112,90]]);c.moveTo(117,101);c.lineTo(117,119);c.stroke();
  }
  const ink="#33343a";
  const crownZ=hz+.32;
  plate(7,7,-9.9,131.2,crownZ,false,.42,badge,512);
  const metal="#a7acb4";
  plate(17.9,3.55,4.65,131.9,crownZ,false,.5,words("恒生銀行",kai,metal),1024,"#3a3d49");
  plate(17.9,1.75,4.65,128.5,crownZ,false,.4,words("HANG SENG BANK",grotesk,metal,"900"),1024,"#3a3d49");
  const low=F+.16;
  plate(1.4,1.4,-6.1,13.2,low,false,.2,badge,512);
  plate(4.4,1.2,-3.15,13.2,low,false,.2,words("恒生銀行",kai,ink,"","#f7f6f3"),512);
  plate(7,.74,2.65,13.2,low,false,.2,words("HANG SENG BANK",din,ink,"700","#f7f6f3"),1024);
  // Connaught Road: a blank panel over the footbridge carries the same line.
  sweep(roof,crownSkin,[[gx,-hz-.02],[-gx,-hz-.02]],[[0,15],[0,S.base-1.7],[-.4,S.base-1.6]]);
  plate(2.6,2.6,11,19.3,-hz-.05,true,.16,badge,512);
  plate(8.2,2.1,5.1,19.3,-hz-.05,true,.16,words("恒生銀行",kai,ink),512);
  plate(11.9,1.2,-5.6,19.2,-hz-.05,true,.16,words("HANG SENG BANK",din,ink,"700"),1024);

  // --- Street ---------------------------------------------------------------------------------
  const kit=far?null:window.hangSengRoadKit({hk,ground});
  window.buildHangSengRoad({P,S,ground,stone,steel,far,kit});
  if(!far)window.buildHangSengStreet({arc,sweep,white,clad,din,P,S,kit,ground,base,along,skin,turn,mid,stone,steel,black,joint,soffit,greyWall,plate,words,badge,kai,grotesk,detail});

  for(const [g,byMat] of bins)for(const [m,list] of byMat){
    const n=list.reduce((a,q)=>a+q.attributes.position.count,0),geo=new T.BufferGeometry(),index=[];let shift=0;
    for(const key of ["position","normal","uv"]){
      const size=key==="uv"?2:3,data=new Float32Array(n*size);let o=0;
      for(const q of list){data.set(q.attributes[key].array,o);o+=q.attributes[key].array.length}
      geo.setAttribute(key,new T.BufferAttribute(data,size));
    }
    for(const q of list){for(const i of q.index.array)index.push(i+shift);shift+=q.attributes.position.count}
    geo.setIndex(index);g.add(new T.Mesh(geo,m));
  }
  // P.done() places the last parts and then calls hk.finish(). The weathering needs every part in
  // place first. The tower's coated glass shows no rooms by day on any photograph, so it only
  // reflects; the lobby and the gallery behind the clear screen are modelled.
  if(!far){
    const aged=window.HK_PROPS.weather({hk,seed:"hang-seng"}),finish=hk.finish;
    aged(white,"paint",{runs:.2,broad:.05,top:.35});aged(roll,"paint",{runs:.12,broad:.04,top:.3});
    aged(silver,"paint",{runs:.05,broad:.03,foot:.1});aged(stone,"stone",{runs:.1,foot:.1,broad:.05,patch:.1});
    aged(dark,"paint",{runs:.04,foot:.12,broad:.05});aged(kit.bed,"stone",{runs:0,foot:0,broad:.07,patch:.16});aged(kit.far,"stone",{runs:0,foot:0,broad:.1,patch:.2});
    hk.finish=()=>{aged.finish(root);finish()};
  }
  // A view is written as where the camera stands, what it looks at and its field of view.
  const from=([x,y,z],[a,b,c],fieldOfView)=>{
    const d=[x-a,y-b,z-c],distance=Math.hypot(...d);
    return {target:[a,b,c],theta:Math.atan2(d[0],d[2]),phi:Math.acos(d[1]/distance),distance,fieldOfView};
  };
  const views={
    orbit:{target:[0,66,0],theta:.62,phi:1.3,span:158,frameWidth:104},
    street:from([25,2.4,57],[-3,9,24],58),
    front:from([0,2.2,48.4],[0,9.6,24],70),
    drum:from([-37,2.4,50],[-10,8,28],56),
    tram:from([-34,2.8,50],[14,6,38],56),
    crown:from([28,112,92],[0,124,10],32),
    connaught:from([52,10,-72],[-2,17,-8],50)
  };
  return P.done(views);
};
// The road: one surface with trams in the middle. Lane, crossing and box markings are in
// close/street.js; from afar the tracks and the kerbs are enough.
window.buildHangSengRoad=({P,S,ground,stone,steel,far,kit})=>{
  const {T,mat,box,slab}=P,[a,b]=S.road,[jw,je]=S.jubilee,[vw,ve]=S.victoria,end=62;
  const asphalt=kit?.asphalt??mat("#5b5a58",.95,0),side=kit?.side??asphalt,bed=mat("#8a7c6c",.95,0),pave=kit?.pave??mat("#6e4c42",.93,0);
  const plate=(m,x0,z0,x1,z1,y,h=.02)=>box(ground,m,(x0+x1)/2,y-h/2,(z0+z1)/2,x1-x0,h,z1-z0);
  plate(asphalt,-end,a,end,b,.03);
  plate(side,jw,-24.5,je,a,.03);plate(side,vw,-14,ve,a,.03);
  if(kit)kit.bed=bed;
  // Road under the rounded kerbs of the corners.
  plate(asphalt,jw-3,31.5,je+4,a,.028);plate(asphalt,vw-5,31.5,ve+3,a,.028);
  plate(bed,-end,S.tracks[0]-1.35,end,S.tracks[1]+1.35,.04);
  for(const z of S.tracks)for(const s of [-1,1])plate(steel,-end,z+s*S.gauge/2-.035,end,z+s*S.gauge/2+.035,.052);
  // Queen Victoria Street opens out where it meets Connaught Road; its kerbs swing wide.
  const sweepOut=(x0,z0,x1,z1,n=far?3:9)=>Array.from({length:n+1},(_,i)=>{const t=Math.PI/2*i/n;return [x0+(x1-x0)*(1-Math.cos(t)),z0+(z1-z0)*Math.sin(t)]});
  const mouthE=sweepOut(ve,-14,ve+5.6,-24.5),mouthW=sweepOut(vw,-14,vw-4.4,-24.5);
  slab(ground,side,[...mouthW,...mouthE.slice().reverse()],0,.03);
  slab(ground,pave,[...mouthE,[44,-24.5],[44,-14]],0,S.kerb);
  // The far pavements of the two side streets, as wide as the map draws them.
  plate(pave,ve,-14,ve+3,33.3,S.kerb,S.kerb);plate(pave,jw-3,-24.5,jw,32,S.kerb,S.kerb);
  // Pavements, with the corners rounded as on the photographs.
  const rounded=(x0,z0,x1,z1,[p,q])=>{
    const n=far?4:10,out=[[x0,z0]];
    for(let i=0;i<=n;i++){const t=Math.PI*(1-i/n/2);out.push([x0+p+Math.cos(t)*p,z1-p+Math.sin(t)*p])}
    for(let i=0;i<=n;i++){const t=Math.PI/2*(1-i/n);out.push([x1-q+Math.cos(t)*q,z1-q+Math.sin(t)*q])}
    out.push([x1,z0]);return out;
  };
  slab(ground,pave,[...rounded(je,-24.5,vw,a,[3,4]).slice(0,-1),...mouthW],0,S.kerb);
  slab(ground,pave,rounded(-end,32,jw,a,[.01,2]),0,S.kerb);
  slab(ground,pave,rounded(ve,33.3,end,a,[2,.01]),0,S.kerb);
  plate(pave,-end,b,-32.8,56,S.kerb,S.kerb);plate(pave,32.8,b,end,55.8,S.kerb,S.kerb);
};
