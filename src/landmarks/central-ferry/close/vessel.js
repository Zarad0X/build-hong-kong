// The green and white double-ended ferry at the east berth of Pier 7, after the photographs of Day Star of
// 2017, 2022, 2023 and 2025. Heights and half-breadths are shared with the vessel at the Tsim Sha Tsui pier.
window.centralFerryVessel=k=>{
  const{T,S,m,v,PI,put,box,post,beam,face,rod,cube,boat:p,half,sheer,strake,deckPlate,bx,bz,hk,mat}=k;
  const hull=new T.Mesh(window.makeCentralFerryVesselHull(T),m.hull);hull.position.set(bx,0,bz);p.add(hull);
  const cream=new T.MeshStandardMaterial({color:"#d8cda6",roughness:.75}),raft=new T.MeshStandardMaterial({color:"#b13a35",roughness:.7}),pane=new T.MeshStandardMaterial({color:"#1f2a2a",roughness:.18,transparent:true,opacity:.70,depthWrite:false,side:T.DoubleSide});
  mat.shade(cream,"cabin","outgoingLight*=.62+.10*hsValue(q*2.);if(cfNight>.5)outgoingLight+=diffuseColor.rgb*vec3(1.,.88,.62)*.5;",{end:""});
  mat.shade(raft,"raft","outgoingLight*=.85+.2*hsValue(q*3.);",{end:""});
  const at=(s,z,y,inset=0)=>v(bx+s*(half(z)-inset),y+sheer(z),bz+z);
  // Turn of the side at a station.
  const lay=(s,z)=>Math.atan2(s,-(half(z+.4)-half(z-.4))/.8);
  // ---- Lower deck: open between green posts, a cream engine casing amidships, green doors at the gangway.
  strake(m.hull,3.35,3.82,-.02,-16.9,16.9,.6);strake(m.boatWhite,3.82,3.90,-.05,-16.9,16.9,.6);
  deckPlate(m.boatWhite,3.40,.05,16.9,1.2,-1);deckPlate(m.timber,3.84,.1,16.6,1.2,1);
  for(const s of[-1,1]){
    for(let z=-14.4;z<14.5;z+=1.92){if(Math.abs(z)<1.2)continue;const a=at(s,z,2.38,.12),b=at(s,z,3.4,.12);beam(p,m.hull,a,b,.09,.11);}
    if(s>0){
      // Closed green doors amidships with ribs, plated green quarters, and a cream bulkhead before the fore deck.
      strake(m.hull,2.38,3.36,.0,-1.75,1.75,.7);
      for(const z of[-1.7,-.9,-.05,.05,.9,1.7])for(const g of[-1,1])beam(p,m.hull,at(g,z,2.42,-.04),at(g,z,3.34,-.04),.07,.07);
      for(const e of[-1,1]){
        strake(m.hull,2.38,3.36,.01,e>0?13.3:-14.2,e>0?14.2:-13.3,.45);strake(m.hull,2.38,2.86,.01,e>0?6.6:-13.3,e>0?13.3:-6.6,.7);
        const z=e*12.4,w=half(z)-.35,y=sheer(z);box(p,cream,bx,2.52+y,bz+z,w*2,1.86,.09);
        for(const g of[-1,1]){box(p,m.boatDark,bx+g*w*.5,2.75+y,bz+z+e*.05,.9,.62,.03);box(p,m.timber,bx+g*w*.12,2.45+y,bz+z+e*.05,.62,1.6,.04);}
        for(let i=0;i<3;i++)put(p,new T.TorusGeometry(.27,.1,7,14).rotateX(PI/2),m.timber,bx+(i-1)*1.1,1.70+sheer(14),bz+e*(13.7+.25*(i%2)),1,1,1);
      }
    }
    for(const e of[-1,1])strake(m.hull,2.62,2.70,.12,e>0?1.5:-14.4,e>0?14.4:-1.5,1.9);
    // Upper deck: solid white side, long openings amidships, nine square windows towards each end.
    strake(m.boatWhite,3.9,4.66,0,-16.5,16.5,.55);strake(m.boatWhite,5.44,5.92,0,-16.5,16.5,.55);
    strake(m.boatWhite,4.62,5.48,-.02,-1.15,1.15,.6);
    for(const e of[-1,1]){
      const wall=(a,b,y0=4.62,y1=5.48,i=0)=>strake(m.boatWhite,y0,y1,i,Math.min(e*a,e*b),Math.max(e*a,e*b),.6);
      wall(5.75,6.35);for(let i=0;i<=9;i++)wall(7.12+i*.98-.0,7.12+i*.98+.21);
      strake(pane,4.66,5.44,.07,Math.min(e*6.3,e*16.3),Math.max(e*6.3,e*16.3),.6);
      // Rounded lower corners and thin rails in the long openings.
      for(const[z,g,r]of[[1.15,1,.34],[5.75,-1,.84]])for(let i=0;i<9;i++){const u=1-(i+.5)/9;wall(z+g*i*r/9,z+g*(i+1)*r/9,4.62,4.62+r*(1-Math.sqrt(1-u*u))+.01);
        if(g>0)wall(z+g*i*r/9,z+g*(i+1)*r/9,5.47-r*(1-Math.sqrt(1-u*u)),5.48);}
      for(const z of[2.7,4.25])beam(p,m.boatWhite,at(s,e*z,4.6,.05),at(s,e*z,5.5,.05),.07,.07);
      beam(p,m.boatWhite,at(s,e*1.2,4.93,.05),at(s,e*5.7,4.93,.05),.035,.035,rod);
    }
    // White rings under the windows, tyres on the fender.
    const ring=new T.TorusGeometry(.31,.072,7,18),tyre=new T.TorusGeometry(.40,.15,9,20);
    for(let i=0;i<35;i++){const z=-16+i*.941;if(Math.abs(z)<1.2)continue;const a=at(s,z,4.27,-.09);put(p,ring,m.boatWhite,a.x,a.y,a.z,1,1,1,lay(s,z));}
    for(const z of[-6.3,-4.7,4.7,6.3]){const a=at(s,z,1.12,-.24);put(p,tyre,m.iron,a.x,a.y,a.z,1,1,1,lay(s,z));beam(p,m.iron,a.clone().add(v(0,.4,0)),at(s,z,2.35,-.03),.025,.025,rod);}
    // Port holes and vents along the hull.
    for(const z of[-12.6,-9.4,9.4,12.6]){const a=at(s,z,.98,.09);put(p,new T.CylinderGeometry(1,1,1,14).rotateX(PI/2),m.boatDark,a.x,a.y,a.z,.13,.13,.06,lay(s,z));}
    // Slatted benches in rows on both decks, seen through the openings.
    for(const[y,w,x]of[[1.56,2.3,2.35],[3.86,2.4,2.3]])for(let i=0;i<13;i++){
      const z=-12+i*2;if(Math.abs(z)<1)continue;const width=Math.min(w,half(z)*2-x-.9),yy=y+sheer(z);
      for(const d of[-.17,0,.17])box(p,m.timber,bx+s*x,yy+.43,bz+z+d,width,.03,.13);
      for(const h of[.62,.76,.9])box(p,m.timber,bx+s*x,yy+h,bz+z,width,.10,.03);
      for(const u of[-.48,.48])box(p,m.frame,bx+s*(x+u*width),yy+.45,bz+z,.04,.9,.42);
    }
  }
  box(p,cream,bx,2.5,bz,2.1,1.75,8.4);box(p,cream,bx,4.9,bz,1.5,1.95,3.2);
  for(const e of[-1,1]){
    // Curved ends of the upper deck, with the wheelhouse windows facing the way ahead.
    const z=16.5,w=half(z),y=sheer(z),q=(x,h)=>v(bx+x,h+y,bz+e*(z+.35*(1-(x/w)**2)));
    for(let i=0;i<6;i++){const a=-w+2*w*i/6,b=-w+2*w*(i+1)/6;for(const[h0,h1,mm]of[[3.82,4.72,m.boatWhite],[4.72,5.42,pane],[5.42,5.92,m.boatWhite]])face(p,mm,[q(a,h0),q(b,h0),q(b,h1),q(a,h1)],v(0,0,e));beam(p,m.boatWhite,q(a,4.7),q(a,5.45),.10,.08);}
    box(p,m.boatWhite,bx,4.9+y*.6,bz+e*13.4,3.6,1.9,.08);box(p,m.timber,bx,4.55+y,bz+e*15.4,.9,.9,.5);
    // Tripod masts with a cross-arm, black searchlights.
    const h=5.95+sheer(12.2),f=v(bx,h,bz+e*12.2);
    beam(p,m.boatWhite,f,f.clone().setY(10.9),.11,.11,rod);for(const u of[-1,1])beam(p,m.boatWhite,v(bx+u*1.3,h,bz+e*10.4),f.clone().setY(9.1),.055,.055,rod);
    beam(p,m.boatWhite,v(bx-.75,9.2,f.z),v(bx+.75,9.2,f.z),.05,.05,rod);beam(p,m.boatWhite,v(bx,8.5,f.z),v(bx,8.5,f.z+e*.7),.05,.05,rod);box(p,m.boatWhite,bx,9.62,f.z,.42,.16,.3);
    box(p,m.iron,bx+e*1.1,h+.35,bz+e*8.6,.55,.55,.5);post(p,m.boatWhite,bx-e*1.5,bz+e*8.9,h-.2,h+.7,.2);
    // Mooring ropes to the bollards on the pier, slack in the middle.
    const a=v(bx+.9,2.35+sheer(15),bz+e*15),b=v(S.px-13.75,2.95,bz+e*(e>0?22.6:21));let last=a;
    for(let i=1;i<=9;i++){const t=i/9,c=a.clone().lerp(b,t);c.y-=.55*4*t*(1-t);beam(p,m.coping,last,c,.045,.045,rod);last=c;}
  }
  // Roof: white sheet with a lip, liferafts under red covers, funnel with a black top and star.
  deckPlate(m.boatWhite,5.98,-.12,16.6,1.2,1);deckPlate(m.boatWhite,5.90,-.10,16.6,1.2,-1);strake(m.boatWhite,5.89,5.99,-.12,-16.6,16.6,.6);
  for(const s of[-1,1])for(const z of[-8.2,-4.2,4.2,8.2]){const y=6.02+sheer(z),x=bx+s*2.45,lean=new T.Quaternion().setFromAxisAngle(v(0,0,1),-s*.21),o=(dx,dy)=>[x+dx*Math.cos(.21)+s*dy*Math.sin(.21),y+.42+dy*Math.cos(.21)-s*dx*Math.sin(.21)];
    // Buoyant boxes two feet deep on sloping cradles, banded red and white.
    for(const d of[-.95,.95])box(p,m.greySteel,x,y+.12,bz+z+d,1.5,.24,.08);
    for(const[dy,h,w]of[[-.10,.30,1.5],[.20,.28,1.34]]){const[X,Yy]=o(0,dy);put(p,cube,m.boatWhite,X,Yy,bz+z,w,h,2.75,lean);for(const d of[-.86,0,.86])put(p,cube,raft,X,Yy,bz+z+d,w+.02,h+.015,.42,lean);}
    for(const d of[-1.38,1.38]){const[X,Yy]=o(0,.05);put(p,cube,m.boatWhite,X,Yy,bz+z+d,1.2,.4,.04,lean);}}
  post(p,m.boatWhite,bx,bz,5.9,7.35,.74);post(p,m.boatDark,bx,bz,7.33,7.86,.76);post(p,m.boatDark,bx,bz,7.86,8.02,.5);
  const star=new T.Shape();for(let i=0;i<10;i++){const a=PI/2+i*PI/5,r=i%2?.115:.30;star[i?"lineTo":"moveTo"](Math.cos(a)*r,Math.sin(a)*r);}
  for(const s of[-1,1]){const g=new T.Mesh(new T.ShapeGeometry(star),m.boatDark);g.position.set(bx+s*.755,6.86,bz);g.rotation.y=s*PI/2;p.add(g);}
  for(const[x,z]of[[-1.5,1.6],[1.4,-1.8],[-.6,-6.4],[.8,6.2]])box(p,m.boatWhite,bx+x,6.3,bz+z,.8,.5,.95);
  // Planks at both levels of the berth.
  for(const y of[2.45,4.55])box(p,m.greySteel,bx+4.5,y,bz,1.2,.07,2.1);
};
