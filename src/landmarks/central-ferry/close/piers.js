// Piers 7 and 8 close to: what stands behind the columns and hangs from the slabs, the berths, the glazed north
// ends, the museum's blue walls and the fittings on the roofs. Photographs of 2014, 2019, 2023 and 2026.
window.centralFerryPiers=k=>{
  const{T,S,m,v,PI,put,span,box,post,beam,face,alongX,mould,rail,rod,cube,flare,feet,hk}=k,{deck,l2,l3,l4,hw,col,gable,gableW,cols,slope,ridge}=S;
  const foot=window.makeCentralFerryColumnCapital(T);
  for(const[p,x,y,z,r,h]of feet)put(p,foot,m.sage,x,y,z,r,h,r);
  const roofY=u=>ridge-Math.abs(u)*slope;
  const clear=new T.MeshStandardMaterial({color:"#a9c4bf",roughness:.12,transparent:true,opacity:.26,depthWrite:false,side:T.DoubleSide});
  const orange=new T.MeshStandardMaterial({color:"#c4552a",roughness:.7}),yellow=new T.MeshStandardMaterial({color:"#b9992e",roughness:.7}),
    dullRed=new T.MeshStandardMaterial({color:"#7c332d",roughness:.7});
  for(const[key,mat]of[["orange",orange],["yellow",yellow],["dullred",dullRed]])k.mat.shade(mat,key,"outgoingLight*=.86+.2*hsValue(q*6.);");
  const ring=new T.TorusGeometry(.36,.075,8,22);
  // Star and dots cut into the dark green beams between the columns.
  const pierced=hk.canvas(1024,96,(c,w,h)=>{
    c.fillStyle="#3b4f47";c.fillRect(0,0,w,h);c.fillStyle="#26352f";c.fillRect(0,0,w,7);c.fillRect(0,h-9,w,9);
    const star=(x,y,r)=>{c.beginPath();for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,q=i%2?r*.42:r;c.lineTo(x+q*Math.cos(a),y+q*Math.sin(a));}c.fill();};
    for(const x of[60,w-60]){c.fillStyle="#cfd6cf";c.beginPath();c.arc(x,h/2,30,0,7);c.fill();c.fillStyle="#3b4f47";star(x,h/2,25);}
    c.fillStyle="#d2dad3";for(let x=118;x<w-110;x+=39){c.beginPath();c.arc(x,h/2,8,0,7);c.fill();}
  });
  const fascia=new T.MeshStandardMaterial({map:pierced,roughness:.65,side:T.DoubleSide}),panel=new T.PlaneGeometry(1,1);
  fascia.userData={};

  function dress(p,cx,museum){
    const X=u=>cx+u,zs=S.zs,end=S.end;
    // ---- Floors and ceilings
    span(p,m.tile,X(-13.15),X(13.15),deck,deck+.014,-20.2,55.6);
    span(p,m.tile,X(-13.1),X(13.1),l2-.03,l2+.026,zs-1.1,end-.9);
    for(const s of[-1,1])span(p,m.tile,X(s*2.85),X(s*(museum?12:13)),l3-.02,l3+.014,zs-1.1,end-1);
    span(p,m.tile,X(-2.85),X(2.85),l3-.02,l3+.014,museum?zs-1.1:-1.5,end-1);
    span(p,m.tile,X(-6.8),X(6.8),l3-.02,l3+.013,-39.4,museum?zs:-21.4);
    span(p,m.tile,X(-6.85),X(6.85),l4-.02,l4+.014,-39.4,-18.4);
    for(const z of cols)for(const[y,h]of[[l2-.5,.34],[l3-.62,.30],[l4-.35,.42]]){
      if(museum&&y>l3)continue;
      span(p,m.white,X(-12.9),X(12.9),y-h,y+.02,z-.19,z+.19);
    }
    for(const u of[-6.45,6.45])for(const[y,h]of[[l2-.5,.26],[l3-.62,.24]])span(p,m.white,X(u-.16),X(u+.16),y-h,y+.02,zs,end-1);
    // Inner columns.
    for(let i=1;i<cols.length;i+=2)for(const u of[-6.45,6.45]){post(p,m.white,X(u),cols[i],deck,l2-.5,.36);if(!museum)post(p,m.white,X(u),cols[i],l2,l3-.6,.34);}
    // Tube lights on rods, in rows along the pier.
    for(let i=0;i<cols.length-1;i++){
      const z=(cols[i]+cols[i+1])/2;
      for(const u of[-10,-3.6,3.6,10])for(const y of museum?[l2-.95]:[l2-.95,l3-1.05]){
        if(!museum&&Math.abs(u)<4&&y>l2&&z<0)continue;
        box(p,m.greySteel,X(u),y,z,.24,.07,1.35);box(p,m.lamp,X(u),y-.05,z,.13,.05,1.25);
        for(const d of[-.45,.45])put(p,rod,m.greySteel,X(u),y+.22,z+d,.012,.42,.012);
      }
    }
    // ---- Fascia with stars, and brackets under the cornice
    for(const s of[-1,1])for(let i=0;i<cols.length-1;i++){
      if(i===5)continue;
      const a=cols[i]+.42,b=cols[i+1]-.42;
      put(p,panel,fascia,X(s*(hw-.31)),12.07,(a+b)/2,b-a,.44,1,new T.Quaternion().setFromAxisAngle(v(0,1,0),s*PI/2));
      for(const[z,d]of[[a,1],[b,-1]])alongX(p,m.frame,[[z,11.86],[z,11.25],[z+d*.10,11.45],[z+d*.62,11.86]],X(s*(hw-.36)),X(s*(hw-.27)));
    }
    // White rain pipes that dodge every ledge.
    for(const s of[-1,1])for(const i of[1,2,4,7,9,11]){
      const x=X(s*(hw-.22)),z=cols[i]+.52,seg=(a,b)=>beam(p,m.white,a,b,.055,.055,rod),q=(y,dz=0,dx=0)=>v(x+s*dx,y,z+dz);
      seg(q(8.55),q(7.25));seg(q(7.25),q(7.0,.18,.3));seg(q(7.0,.18,.3),q(6.0,.18,.3));seg(q(5.5),q(4.0));seg(q(4),q(3.75,.18,.3));seg(q(3.75,.18,.3),q(2.75,.18,.3));seg(q(2.75,.18,.3),q(2.7,.6,.3));
    }
    // ---- Railings on every open floor
    const north=[cols[10],cols[11]];
    for(const s of[-1,1]){
      const x=X(s*(hw-.28));
      for(const y of museum?[deck,...(s>0?[l2]:[])]:[deck,l2,l3])for(let i=0;i<cols.length-1;i++){
        if(i===5)continue;
        rail(p,v(x,y,cols[i]+.42),v(x,y,cols[i+1]-.42),{posts:2.4});
      }
      for(const[a,b]of[[s*.4,s*6.05],[s*6.85,s*12.6]])for(const y of museum?[deck,l2]:[deck,l2,l3])rail(p,v(X(a),y,S.zn+.3),v(X(b),y,S.zn+.3),{posts:2.4});
    }
    // Glass windscreens on tapering fins round the seaward end.
    const levels=museum?[deck]:[deck,l2,l3],pane=(x,z,yaw,y,w,h)=>{
      const g=new T.Quaternion().setFromAxisAngle(v(0,1,0),yaw);
      put(p,panel,clear,x,y+.35+h/2,z,w,h,1,g);
      const dx=Math.cos(yaw)*w/2,dz=-Math.sin(yaw)*w/2,ix=Math.sin(yaw),iz=Math.cos(yaw);
      put(p,rod,m.steel,x-dx,y+h/2+.2,z-dz,.028,h+.4,.028);
      box(p,m.concrete,x-dx-ix*.34,y+h*.42,z-dz-iz*.34,.12,h*.84,.34,yaw);
      for(const e of[.7,1.5,2.2])if(e<h)for(const t of[-.09,.09])put(p,cube,m.steel,x-dx+Math.cos(yaw)*t,y+.3+e,z-dz-Math.sin(yaw)*t,.055,.055,.055,yaw);
    };
    for(const y of levels){
      const h=(y===deck?l2-.5:y===l2?l3-.62:12)-y-.55;
      for(const s of[-1,1])for(let z=cols[9]+1;z<cols[12]-.8;z+=1.42)pane(X(s*(hw-.02)),z,s*PI/2+.12*s,y,1.3,h);
      for(let u=-12;u<12.2;u+=1.5)pane(X(u),S.zn+.62,.12*Math.sign(u||1),y,1.36,h);
    }
    // ---- The berths: gates of dark steel, red-edged platforms and long white gangway slabs below the first floor.
    for(const s of[-1,1]){
      const x=X(s*(hw+.35)),q=(u,y,z)=>v(X(s*u),y,z);
      span(p,m.void,X(s*6.2),X(s*6.3),deck,9.1,gable-2.4,gable+2.4);
      for(const z of[-1.75,1.75])for(const u of[12,14.35])span(p,m.frame,X(s*(u-.11)),X(s*(u+.11)),.8,8.9,gable+z-.11,gable+z+.11);
      for(const y of[4.9,8.8]){beam(p,m.frame,q(12,y,gable-1.75),q(12,y,gable+1.75),.18);beam(p,m.frame,q(14.35,y,gable-1.75),q(14.35,y,gable+1.75),.18);}
      for(const[a,b]of[[5,8.7]])for(const g of[-1,1])beam(p,m.frame,q(14.35,a,gable+g*1.6),q(14.35,b,gable-g*1.6),.06);
      for(const[y,u]of[[2.35,14.6],[5.55,14.6]]){
        span(p,m.greySteel,X(s*9.5),X(s*u),y-.16,y,gable-1.55,gable+1.55);span(p,dullRed,X(s*(u-.04)),X(s*(u+.06)),y-.2,y+.05,gable-1.6,gable+1.6);
        for(const g of[-1,1])rail(p,q(9.6,y,gable+g*1.5),q(u-.3,y,gable+g*1.5),{h:1,mat:m.frame});
      }
      // Gangways climb inside the column line both ways from the berth.
      for(const g of[-1,1]){
        const o=(z,y)=>[gable+g*z,y];
        alongX(p,m.white,[o(2.6,4.3),o(2.6,3.95),o(14.5,5.0),o(14.5,5.35)],X(s*9.4),X(s*11.7));
        for(const u of[9.5,11.6])rail(p,q(u,4.3,gable+g*2.6),q(u,5.35,gable+g*14.5),{h:1,pitch:.34});
        alongX(p,m.frame,[o(2.2,2.75),o(2.2,2.6),o(9.6,3.5),o(9.6,3.65)],X(s*9.7),X(s*11.4));
        for(let i=0;i<6;i++){const a=2.4+i*1.2,y=2.85+i*.146;beam(p,m.frame,q(11.4,y,gable+g*a),q(11.4,y+.95,gable+g*(a+1.2)),.05);beam(p,m.frame,q(11.4,y+.0,gable+g*a),q(11.4,y+.95,gable+g*a),.05);}
        beam(p,m.frame,q(11.4,3.8,gable+g*2.4),q(11.4,4.68,gable+g*9.6),.07);
      }
      // Bollards, lifebuoys, a yellow ladder.
      for(const z of[-8.5,-6.2,1.6,6.6,28,33,42,47.5]){post(p,m.iron,X(s*13.75),z,deck,deck+.34,.17);post(p,m.iron,X(s*13.75),z,deck+.34,deck+.42,.25);}
      for(const z of[-3.8,13.8,31.1,48.7])put(p,ring,orange,X(s*(hw-.16)),deck+.72,z,1,1,1,PI/2);
      for(const z of[4.8,30]){for(const d of[-.22,.22])post(p,yellow,X(s*14.52),z+d,-.2,3.3,.03,rod);for(let y=.1;y<3;y+=.32)box(p,yellow,X(s*14.52),y,z,.035,.035,.44);}
      // ---- Side gable
      if(!museum){
        const face0=hw+.78,A=(a,r)=>v(X(s*(face0+.04)),11.95+Math.sin(a)*r,gable+Math.cos(a)*r),n=22;
        for(let i=0;i<n;i++)beam(p,m.sage,A(PI*i/n,1.98),A(PI*(i+1)/n,1.98),.2,.16);
        for(const u of[-1.15,-.4,.4,1.15])beam(p,m.frame,v(X(s*face0),11.95,gable+u),v(X(s*face0),11.95+Math.sqrt(1.9**2-u*u),gable+u),.05);
        for(const y of[.6,1.2]){const w=Math.sqrt(1.9**2-y*y);beam(p,m.frame,v(X(s*face0),11.95+y,gable-w),v(X(s*face0),11.95+y,gable+w),.05);}
        const bars=(w,h,cy,t)=>{for(const g of[-1,1]){box(p,m.sage,X(s*(face0+.03)),cy+g*h/2,gable,.08,t,w+t);box(p,m.sage,X(s*(face0+.03)),cy,gable+g*w/2,.08,h,t);}};
        bars(3.9,1.86,10.75,.13);bars(2.3,.86,10.75,.09);span(p,m.sage,X(s*face0),X(s*(face0+.18)),11.72,11.92,gable-2.1,gable+2.1);
      }
      for(const z of[gable-gableW,gable+gableW])span(p,m.sage,X(s*(hw+.68)),X(s*(hw+.86)),9.35,9.6,Math.min(z,gable),Math.max(z,gable));
    }
    // ---- Roof fittings: snow guards, glazing bars of the monitor, rails along its ridge, the maintenance gantry.
    for(const s of[-1,1]){
      const at=(u,y,z)=>v(X(s*u),y,z);
      for(let i=0;i<22;i++)for(const u of[8.6,11.6]){const z=-10+i*3.05+(u>9?1.4:0);if(Math.abs(z-gable)<3.6)continue;box(p,m.white,X(s*u),roofY(u)+.07,z,.10,.10,.62);}
      for(let i=0;i<=28;i++){const z=-11.6+i*2.215;beam(p,m.steel,at(6.28,17,z),at(.05,19.07,z),.045,.05,cube);}
      for(const t of[.25,.5,.75])beam(p,m.steel,at(6.3*(1-t),16.97+2.1*t,-11.7),at(6.3*(1-t),16.97+2.1*t,50.5),.04,.04,cube);
      beam(p,m.steel,at(.55,19.35,-11.5),at(.55,19.35,50.3),.045,.045,rod);
      for(let z=-11;z<50.5;z+=3.07)post(p,m.steel,X(s*.55),z,18.85,19.35,.02,rod);
      // Louvres in the gap below the glazing.
      for(let y=16.42;y<16.9;y+=.16)beam(p,m.roofBox,at(6.03,y,-11.3),at(6.03,y,50.1),.04,.10,cube);
    }
    const gz=museum?-9.4:26.2;
    for(const d of[-.42,.42]){
      beam(p,m.steel,v(X(-7.6),16.5,gz+d),v(X(0),19.75,gz+d),.06);beam(p,m.steel,v(X(7.6),16.5,gz+d),v(X(0),19.75,gz+d),.06);
      beam(p,m.steel,v(X(-7.6),17.1,gz+d),v(X(0),20.4,gz+d),.06);beam(p,m.steel,v(X(7.6),17.1,gz+d),v(X(0),20.4,gz+d),.06);
      for(let i=-7;i<=7;i++){const y=19.75-Math.abs(i)*.45;post(p,m.steel,X(i*1.05),gz+d,y,y+.65,.025,rod);}
    }
    for(let i=-7;i<=7;i++)box(p,m.steel,X(i*1.05),19.78-Math.abs(i)*.45,gz,.05,.05,.84);
    if(!museum)for(const s of[-1,1]){const y=roofY(10.6);span(p,m.roofBox,X(s*10),X(s*11.3),y-.35,y+.85,27.6,29);}

    // ---- End gables
    const eastWest=[-1,1];
    if(!museum){
      for(const[z,s]of[[S.end,1],[-18.3,-1]]){
        const y0=s>0?14:14.3,r=s>0?2.9:2.45,q=(a,rr,d)=>v(X(rr*Math.cos(a)),y0+rr*Math.sin(a),z+s*d),fan=new T.Mesh(new T.CircleGeometry(r,30,0,PI),m.glassPier);
        fan.position.set(cx,y0,z+s*.03);if(s<0)fan.rotation.y=PI;p.add(fan);
        if(s<0)span(p,m.glassPier,X(-r),X(r),12.35,14.3,z-.03,z+.03);
        for(let i=0;i<26;i++)beam(p,m.sage,q(PI*i/26,r+.1,.1),q(PI*(i+1)/26,r+.1,.1),.22,.2);
        for(let i=-3;i<=3;i++){const u=i*r/3.6;beam(p,m.frame,v(X(u),s>0?y0:12.4,z+s*.06),v(X(u),y0+Math.sqrt(r*r-u*u),z+s*.06),.055);}
        for(const y of s>0?[.75,1.5,2.2]:[-1.3,-.65,0,.75,1.5]){const w=y>0?Math.sqrt(r*r-y*y):r;beam(p,m.frame,v(X(-w),y0+y,z+s*.06),v(X(w),y0+y,z+s*.06),.055);}
        for(const u of[-10,-6.45,6.45,10])span(p,m.sage,X(u-.14),X(u+.14),s>0?13.5:12.35,roofY(u)+.05,z,z+s*.07);
      }
    }else{
      // Since the 2020s the seaward gable of Pier 8 has a house-shaped window of five lights and no lettering.
      const z=S.end+.02,o=[[-2.9,14.15],[2.9,14.15],[2.9,15.75],[0,16.75],[-2.9,15.75]],g=o.map(([x,y])=>v(X(x),y,z+.02));
      face(p,m.glassPier,g,v(0,0,1));
      for(let i=0;i<5;i++)beam(p,m.cream,v(X(o[i][0]),o[i][1],z+.05),v(X(o[(i+1)%5][0]),o[(i+1)%5][1],z+.05),.22,.14);
      for(const x of[-1.74,-.58,.58,1.74])beam(p,m.charcoal,v(X(x),14.15,z+.05),v(X(x),16.75-Math.abs(x)*.345,z+.05),.09);
    }
  }

  // ---- Pier 7 inside: turnstiles, a ticket desk, benches, waiting halls and the restaurant floor
  function starFerry(p,cx){
    const X=u=>cx+u,bench=(x,y,z,l,yaw=0)=>{
      const c=Math.cos(yaw),s=Math.sin(yaw);
      for(const d of[-.2,0,.2])box(p,m.steel,x+d*c,y+.44,z-d*s,.13,.035,l,yaw);
      for(const e of[-l*.4,l*.4])box(p,m.steel,x+e*s,y+.22,z+e*c,.42,.44,.05,yaw);
    };
    // Rooms down the middle of the lower hall leave a passage on both sides.
    span(p,m.white,X(-4.2),X(4.2),deck,5.35,22,40);span(p,m.white,X(-3.4),X(3.4),deck,5.35,-4.5,10.5);
    for(const s of[-1,1]){for(const z of[-2,3.5,8.2])span(p,m.cobalt,X(s*3.4),X(s*3.44),deck,4.7,z-.5,z+.5);for(const z of[25,30.5,36.5])span(p,m.greySteel,X(s*4.2),X(s*4.24),deck,4.7,z-.5,z+.5);}
    for(let i=0;i<7;i++){const x=X(-9.6+i*1.05);span(p,m.steel,x-.13,x+.13,deck,deck+1,-8.4,-7);span(p,m.charcoal,x-.14,x+.14,deck+1,deck+1.05,-8.4,-7);if(i<6)box(p,m.steel,x+.45,deck+.8,-7.7,.62,.035,.035);}
    span(p,m.white,X(6.6),X(9.2),deck,5,-9.4,-6.8);span(p,m.inner,X(6.8),X(9),deck+1.05,deck+2,-9.44,-9.38);span(p,m.greySteel,X(6.5),X(9.3),deck+.95,deck+1.03,-9.7,-9.3);
    for(const z of[25.5,31,37,42.8,48.6])for(const s of[-1,1]){bench(X(s*11.9),deck,z,2.1);bench(X(s*11.9),l2,z,2.1);}
    for(const z of[27.9,40])post(p,dullRed,X(12.3),z,deck,deck+.85,.21);
    // Upper hall: glass-sided rooms, a partition behind the berth.
    span(p,m.white,X(-5),X(5),l2,l3-.6,8,30);
    for(const s of[-1,1]){span(p,m.inner,X(s*5.02),X(s*5.05),l2+.9,l2+2.2,9,14.5);span(p,m.inner,X(s*5.02),X(s*5.05),l2+.9,l2+2.2,24,29);
      span(p,m.white,X(s*8.6),X(s*8.75),l2,l3-.6,gable-3.4,gable-1.9);span(p,m.white,X(s*8.6),X(s*8.75),l2,l3-.6,gable+1.9,gable+3.4);}
    // Third floor: dining rooms behind dark green frames, set back from the gallery.
    for(const s of[-1,1]){
      const x=X(s*9.6);
      span(p,m.inner,x-.03,x+.03,l3,l3+2.65,2,14);span(p,m.inner,x-.03,x+.03,l3,l3+2.65,25,54);
      for(let z=2;z<=54;z+=1.75){if(z>14&&z<25)continue;span(p,m.frame,x-.06,x+.06,l3,l3+2.65,z-.05,z+.05);}
      span(p,m.white,x-.08,x+.08,l3+2.6,l4-.3,2,54);span(p,m.white,x-.1,x+.1,l3,l4-.3,14,25);
      // Folded blinds and square planters along the gallery.
      for(const i of[6,7,8,9]){const a=cols[i]+.6,b=cols[i+1]-.6;for(let j=0;j<4;j++)box(p,m.white,X(s*(hw-1.1)),11.55,a+(b-a)*(j+.5)/4,.5,.55,(b-a)/4-.12);}
      for(const z of[24.9,30.8,36.4,42.4,48.3]){box(p,dullRed,X(s*12.2),l3+.3,z,.5,.6,.5);}
      for(let z=27;z<53;z+=2.6){post(p,m.timber,X(s*11.2),z,l3+.70,l3+.74,.4);post(p,m.frame,X(s*11.2),z,l3,l3+.7,.04,rod);for(const d of[-.75,.75]){box(p,m.timber,X(s*11.2),l3+.45,z+d,.42,.05,.42);box(p,m.timber,X(s*11.2),l3+.72,z+d*1.25,.42,.5,.05);}}
    }
    span(p,m.cream,X(-9.4),X(9.4),l3,l4-.3,24.8,25);span(p,m.cream,X(-9.4),X(9.4),l3,l4-.3,2,2.2);span(p,m.white,X(-3),X(3),l3,l4-.3,8,50);
    // The ramp from the bridge to the upper hall, with its gates.
    for(const s of[-1,1]){rail(p,v(X(s*2.75),l3,-21.2),v(X(s*2.75),l2,-1.6));rail(p,v(X(s*3),l3,-21),v(X(s*3),l3,-1.4));}
    rail(p,v(X(-3),l3,-1.4),v(X(3),l3,-1.4));
    for(let i=0;i<60;i++){const t=(i+.5)/60;box(p,m.greySteel,cx,l3+(l2-l3)*t+.012,-21.3+19.6*t,5.3,.016,.05);}
  }

  // ---- Pier 8: dark walls with cobalt panels. East side as in 2023, west side as in 2014.
  function museum(p,cx){
    const X=u=>cx+u,wall=11.9;
    span(p,m.charcoal,X(-12),X(10.4),deck,l2-.5,zs0,54);span(p,m.charcoal,X(-12.55),X(9.2),l2,12.25,zs0,52.5);span(p,m.charcoal,X(-12.3),X(12.2),l3,12.25,zs0,52.5);
    for(let i=0;i<cols.length-1;i++){
      const a=cols[i],b=cols[i+1],c=(a+b)/2,w=b-a-1.75;
      if(i!==5&&i<11){
        // Two leaves to a bay: blue below, a paler band, dark glass above.
        for(const g of[-1,1]){
          const z0=c+g*.02,z1=c+g*w/2,x=X(-12.62);
          span(p,m.cobalt,x-.08,x,l2+.12,8.82,z0,z1);span(p,m.paleBlue,x-.08,x,8.86,9.35,z0,z1);span(p,m.glassMuseum,x-.08,x,9.39,12.1,z0,z1);
        }
        for(const z of[c-w/2-.09,c+w/2+.09])span(p,m.greySteel,X(-12.72),X(-12.55),l2,12.2,z-.05,z+.05);
        // Louvred plant doors and units at quay level.
        span(p,m.charcoal,X(-12.12),X(-12),deck+.2,5.2,c-w/2,c+w/2);
        if(i%2)span(p,m.greySteel,X(-12.9),X(-12.15),deck+.1,deck+1.5,c-1.2,c+.6);
        // West: open walk on the first floor, a glazed gallery with a pale blue foot above.
        const x=X(12.22);
        span(p,m.paleBlue,x,x+.07,l3+.12,l3+.72,c-w/2,c+w/2);span(p,m.glassMuseum,x,x+.07,l3+.76,12.1,c-w/2,c+w/2);span(p,m.cobalt,X(9.2),X(9.27),l2+.15,8.2,c-w/2,c+w/2);
      }
    }
    // The gallery that juts out over the seaward end.
    const g0=50.2,g1=58.1,out=hw+.35;
    span(p,m.white,X(-out),X(out),l3-.5,l3-.05,g0,g1);span(p,m.white,X(-out),X(out),12.1,12.4,g0,g1);
    for(const s of[-1,1]){
      span(p,m.paleBlue,X(s*(out-.06)),X(s*out),l3-.05,l3+.62,g0,g1);span(p,m.glassClerestory,X(s*(out-.05)),X(s*(out-.01)),l3+.62,12.12,g0,g1);
      for(let z=g0;z<=g1+.01;z+=(g1-g0)/6)span(p,m.white,X(s*(out-.04)),X(s*(out+.03)),l3-.05,12.12,z-.035,z+.035);
    }
    span(p,m.paleBlue,X(-out),X(out),l3-.05,l3+.62,g1-.06,g1);span(p,m.glassClerestory,X(-out),X(out),l3+.62,12.12,g1-.05,g1-.01);
    for(let i=0;i<=20;i++){const x=X(-out+2*out*i/20);span(p,m.white,x-.035,x+.035,l3-.05,12.12,g1-.04,g1+.03);}
    span(p,m.tile,X(-out+.1),X(out-.1),l3-.05,l3,g0,g1-.1);
    for(const x of[-9.5,-3.2])span(p,m.cobalt,X(x),X(x+5.6),l2+.1,l3-.6,52.52,52.6);
    span(p,m.glassMuseum,X(3),X(9),l2+.1,l3-.6,52.52,52.6);
    // Sheets laid over the glazing of the roof monitor.
    for(const s of[-1,1])for(let i=0;i<27;i++){if((i*7+(s>0?3:0))%9<3)continue;const z=-11.4+i*2.215,q=(t,dz)=>v(X(s*6.25*(1-t)),17.03+2.09*t,z+dz);face(p,m.steel,[q(.03,.1),q(.03,2.1),q(.97,2.1),q(.97,.1)],v(s,3,0));}
  }
  const zs0=S.zs-1;
  dress(k.pier7,S.px,false);dress(k.pier8,-S.px,true);
  starFerry(k.pier7,S.px);museum(k.pier8,-S.px);

  // ---- Under the bridges and by the entrance
  for(const[p,cx,seven]of[[k.pier7,S.px,true],[k.pier8,-S.px,false]]){
    const X=u=>cx+u;
    for(const s of[-1,1]){
      span(p,m.white,X(s*5.1),X(s*7.75),deck,5.45,-21.6,-19.7);span(p,m.stone,X(s*5.05),X(s*7.8),deck,deck+.14,-21.65,-19.65);
      if(seven)span(p,m.greySteel,X(s*5.4),X(s*7.7),5.45,6.35,-21.4,-19.9);
    }
    for(const u of[-4.4,0,4.4])for(const z of[-36.5,-33,-29.5,-26,-23])put(p,rod,m.lamp,X(u),l3-(z<-35?1.2:z>-24.4?1.24:.92)-.0,z,.11,.05,.11);
    for(const u of[-4.8,-1.6,1.6,4.8])for(const z of[-35.6,-31.5,-27.3,-23.2]){box(p,m.lamp,X(u),l4-.6,z,1.2,.06,.14);box(p,m.greySteel,X(u),l4-.55,z,1.3,.05,.2);}
    // Round lamps and pipes under the corridor ceiling, benches on the terrace above.
    for(const s of[-1,1])beam(p,m.white,v(X(s*6.1),l4-.68,-39),v(X(s*6.1),l4-.68,-20.5),.05,.05,rod);
    post(p,m.white,X(0),-18.8,deck,l2-.5,.62);
    // A white board hangs from the bridge over the way in; what it advertises is left out.
    span(p,m.white,X(-5.1),X(5.1),4.95,8.2,-19.8,-19.5);
    for(const y of[5.35,7.75])span(p,m.greySteel,X(-4.75),X(4.75),y-.05,y+.05,-19.86,-19.78);
    for(const u of[-4.7,4.7])span(p,m.greySteel,X(u-.05),X(u+.05),5.35,7.75,-19.86,-19.78);
  }
};
