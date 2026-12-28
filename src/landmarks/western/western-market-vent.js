// The MTR ventilation shaft in the forecourt, as photographed between 2020 and 2025: maroon
// render over a grey foot, a low plant room, three upright drums, two horizontal ducts with
// louvred ends and two mesh boxes turned to the south-west. Positions, radii and heights are
// fitted to the photographs of 2023-05-13 and 2025-10-18 through their solved cameras (about
// 5 px); the north-west drum and the north side are estimates. Built in all three details,
// because on the map it stands in for the grey block the base map would otherwise draw here.
window.buildWesternMarketVent=({T,hk,map,base,group,m,mat,tile,v,box,beam,instance})=>{
  const shaft=group("western_mtr_vent_shaft",base);
  const round=map?20:48,drum=new T.CylinderGeometry(1,1,1,round),disc=new T.CircleGeometry(1,round),lip=new T.RingGeometry(.88,1,round);
  const render=mat("#825d60",.9),paint=mat("#b9b8b4",.88),cream=mat("#d9cda9",.8),mesh=mat("#2e3230",.7,{metalness:.3});
  const slats=tile(256,256,(g,w,h)=>{
    g.fillStyle="#14171a";g.fillRect(0,0,w,h);
    for(let row=0;row<30;row++){
      const y=row*h/30;
      g.fillStyle="#b7b4aa";g.fillRect(0,y+1,w,h/30*.3);
      g.fillStyle="#74726b";g.fillRect(0,y+1+h/30*.3,w,1.4);
    }
    g.fillStyle="#17191b";
    for(const x of [.25,.5,.75])g.fillRect(w*x-1.2,0,2.4,h);
    g.fillStyle="#d9cda9";g.fillRect(0,h*.86,w,h*.14);
  });
  const louvre=mat("#ffffff",.62,{metalness:.15,map:slats});
  const foot=1.63;
  function upright(x,z,r,top){
    instance(shaft,drum,paint,v(x,foot/2,z),v(r,foot,r));
    instance(shaft,drum,render,v(x,(foot+top)/2,z),v(r,top-foot,r));
    if(map)return;
    instance(shaft,drum,render,v(x,foot-.16,z),v(r+.007,.05,r+.007));
    instance(shaft,drum,cream,v(x,top-.01,z),v(r+.035,.1,r+.035));
    instance(shaft,drum,render,v(x,top+.07,z),v(r-.1,.1,r-.1));
  }
  // A horizontal duct along Z. Each end named in `faces` gets a cream ring; `open` ends are louvred.
  function duct(x,y,r,from,to,open,rim=cream){
    beam(shaft,render,v(x,y,from),v(x,y,to),r,r,drum);
    for(const [z,turn,louvred] of [[Math.max(from,to),0,open.includes("south")],[Math.min(from,to),Math.PI,open.includes("north")]]){
      const out=turn?-1:1;
      const edge=turn?cream:rim;instance(shaft,lip,edge,v(x,y,z+out*.10),v(r,r,1),turn);if(!map)beam(shaft,edge,v(x,y,z),v(x,y,z+out*.095),r*1.004,r*1.004,drum);
      instance(shaft,disc,louvred?louvre:render,v(x,y,z+out*(map?.06:.15)),v(r*.89,r*.89,1),turn);
    }
  }
  // A cantilevered intake box; its mesh looks 25 degrees south of west.
  const cube=new T.BoxGeometry(1,1,1),turn=-65*Math.PI/180,sin=Math.sin(turn),cos=Math.cos(turn);
  function intake(x,z,bottom,top){
    const at=(out,side,y)=>v(x+sin*out+cos*side,y,z+cos*out-sin*side),h=(top-bottom)/2;
    instance(shaft,cube,render,at(1.6,0,bottom+h),v(2.2,2*h,1.5),turn);
    for(const row of [0,1])for(const side of [-1,1])instance(shaft,cube,mesh,at(2.4,side*.52,bottom+(row+.5)*h),v(.98,h-.12,.05),turn);
  }
  box(shaft,paint,.65,foot/2,30.5,7.7,foot,5.6);
  box(shaft,render,.65,(foot+3.2)/2,30.5,7.7,3.2-foot,5.6);
  upright(-3.08,32.66,1.65,9.2);
  upright(-3.08,29.4,1.65,8.7);
  upright(2.72,32.11,2.24,8.15);
  duct(1.7,5.47,2.27,31.5,34.6,["south"]);
  duct(3.42,5.5,2.27,29.3,33.05,["south"],render);
  intake(-3.08,32.66,3.4,8.85);
  intake(-3.08,29.4,3.2,8.35);
  if(map)return;
  const aged=window.HK_PROPS.weather({hk,seed:"western-shaft"});
  aged(render,"paint",{runs:.35,broad:.08,patch:.05,foot:.2,top:.4});aged(paint,"concrete",{runs:.35,foot:.5,broad:.1,patch:.08});aged(cream,"paint",{runs:.4,top:.3});  box(shaft,render,-.5,foot-.16,33.305,2,.05,.02);
  // Brushed steel doors with their handles and three notices; the lettering is left out.
  const steel=mat("#a9a9a4",.34,{metalness:.55}),notice=[mat("#e4e2da",.7),mat("#2f6fb0",.6),mat("#d9b23a",.6)];hk.satin(steel,.3);
  for(const s of [-1,1]){box(shaft,steel,-.5+s*.352,1.5,33.34,.69,2.08,.06);box(shaft,m.steel,-.5+s*.09,1.42,33.40,.03,.34,.05);}
  box(shaft,m.steel,-.5,2.58,33.34,1.5,.07,.1);for(const s of [-1,1])box(shaft,m.steel,-.5+s*.735,1.5,33.34,.06,2.2,.1);
  for(const [x,y,w,h,k] of [[-.92,2.05,.38,.3,0],[-.98,2.3,.14,.16,2],[-.12,2.05,.36,.28,1],[-.02,2.32,.13,.16,0]])box(shaft,notice[k],x,y,33.375,w,h,.012);
  // Casting joints round the drums and the fresher band of paint low down.
  const seam=mat("#6d4b4f",.95),fresh=mat("#885350",.9);
  for(const [x,z,r,ys] of [[-3.08,32.66,1.65,[4.6,7.0]],[-3.08,29.4,1.65,[4.6,7.0]],[2.72,32.11,2.24,[3.3]]]){for(const y of ys)instance(shaft,drum,seam,v(x,y,z),v(r+.016,.02,r+.016));instance(shaft,drum,fresh,v(x,foot+.5,z),v(r+.03,.86,r+.03));}
  aged(fresh,"paint",{runs:.5,broad:.12,patch:.1,foot:.2,top:.4});
  for(let i=0;i<3;i++)box(shaft,paint,-.5,.075+i*.15,33.3+(3-i)*.15,1.9,.15,(3-i)*.3);
  aged.finish(shaft);
};
