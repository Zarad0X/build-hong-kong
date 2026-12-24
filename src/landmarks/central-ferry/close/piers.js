// Piers 7 and 8 close to: what stands behind the columns and hangs from the slabs, the berths, the glazed north
// ends, the museum's blue walls and the fittings on the roofs. Photographs of 2014, 2019, 2023 and 2026.
window.centralFerryPiers=k=>{
  const{T,S,m,v,PI,put,span,box,post,beam,face,alongX,mould,rail,rod,cube,flare,feet,hk}=k,{deck,l2,l3,l4,hw,col,gable,gableW,cols,slope,ridge}=S;
  const foot=window.makeCentralFerryColumnCapital(T);
  for(const[p,x,y,z,r,h]of feet)put(p,foot,m.sage,x,y,z,r,h,r);
  const roofY=u=>ridge-Math.abs(u)*slope;
  const clear=new T.MeshStandardMaterial({color:"#33473f",roughness:.18,transparent:true,opacity:.24,depthWrite:false,side:T.DoubleSide});
  const orange=new T.MeshStandardMaterial({color:"#c4552a",roughness:.7}),yellow=new T.MeshStandardMaterial({color:"#b9992e",roughness:.7}),
    dullRed=new T.MeshStandardMaterial({color:"#7c332d",roughness:.7}),red=new T.MeshStandardMaterial({color:"#b5342a",roughness:.6}),
    tube=new T.MeshStandardMaterial({color:"#fbf8ee",roughness:.5,emissive:"#fff6e2",emissiveIntensity:.95}),deckRed=new T.MeshStandardMaterial({color:"#8d2f2c",roughness:.75});
  // Gangway boards: ribbed red plates every 0.3 m with a yellow walking edge.
  k.mat.shade(deckRed,"gangway",`float u=abs(abs(hkPos.x)-${S.px.toFixed(2)}),l=fract(hkPos.z/.3);vec3 yellow=vec3(.60,.46,.06)/vec3(.266,.028,.025);
    outgoingLight*=mix(vec3(1.),yellow,step(11.15,u)*step(u,11.75))*(.80+.3*hsValue(hkPos.xz*vec2(1.3,2.7)));outgoingLight*=1.-.5*(1.-smoothstep(.02,.05,min(l,1.-l)))*(1.-smoothstep(.02,.1,fw));`);
  for(const[key,mat]of[["orange",orange],["yellow",yellow],["dullred",dullRed],["reddoor",red]])k.mat.shade(mat,key,"outgoingLight*=.86+.2*hsValue(q*6.);");
  const ring=new T.TorusGeometry(.36,.075,8,22);
  // Star and dots cut into the dark green beams between the columns.
  const pierced=hk.canvas(1024,96,(c,w,h)=>{
    c.fillStyle="#3b4f47";c.fillRect(0,0,w,h);c.fillStyle="#26352f";c.fillRect(0,0,w,7);c.fillRect(0,h-9,w,9);
    const star=(x,y,r)=>{c.beginPath();for(let i=0;i<10;i++){const a=-PI/2+i*PI/5,q=i%2?r*.42:r;c.lineTo(x+q*Math.cos(a),y+q*Math.sin(a));}c.fill();};
    for(const x of[60,w-60]){c.fillStyle="#cfd6cf";c.beginPath();c.arc(x,h/2,30,0,7);c.fill();c.fillStyle="#3b4f47";star(x,h/2,25);}
    c.fillStyle="#d2dad3";for(let x=118;x<w-110;x+=39){c.beginPath();c.arc(x,h/2,8,0,7);c.fill();}
  });
  const fascia=new T.MeshStandardMaterial({map:pierced,roughness:.65,side:T.DoubleSide}),panel=new T.PlaneGeometry(1,1);
  fascia.userData={};k.fascia=fascia;k.panel=panel;k.tube=tube;

  function dress(p,cx,museum){
    const X=u=>cx+u,zs=S.zs,end=S.end;
    // ---- Floors and ceilings
    span(p,m.tile,X(-13.15),X(13.15),deck,deck+.014,-20.2,55.6);
    if(museum)span(p,m.tile,X(-13.1),X(13.1),l2-.03,l2+.026,zs-1.1,end-.9);else{const{z0,z1,u0,u1}=S.slot;span(p,m.tile,X(-13.1),X(13.1),l2-.03,l2+.026,zs-1.1,z0);span(p,m.tile,X(-13.1),X(13.1),l2-.03,l2+.026,z1,end-.9);span(p,m.tile,X(-u0),X(u0),l2-.03,l2+.026,z0,z1);for(const s of[-1,1])for(const[a,b]of[[z0,gable-2.4],[gable+2.4,z1]])span(p,m.tile,X(s*u1),X(s*13.1),l2-.03,l2+.026,a,b);}
    for(const s of[-1,1])span(p,m.tile,X(s*2.85),X(s*(museum?12:12.9)),l3-.02,l3+.014,zs-1.1,end-1);
    span(p,m.tile,X(-2.85),X(2.85),l3-.02,l3+.014,museum?zs-1.1:-1.5,end-1);
    span(p,m.tile,X(-6.8),X(6.8),l3-.02,l3+.013,-39.4,museum?zs:-21.4);
    span(p,m.tile,X(-6.85),X(6.85),l4-.02,l4+.014,-39.4,-18.4);
    for(const z of cols)for(const[y,h]of[[l2-.5,.34],[l3-.62,.30],[l4-.35,.42]]){
      if(museum&&y>l3)continue;
      const w=y>l3?12.9:y>l2?11.6:!museum&&z>S.slot.z0&&z<S.slot.z1?S.slot.u0:12.6;
      span(p,!museum&&z>48?m.deck:m.white,X(-w),X(w),y-h,y+.02,z-.19,z+.19);
    }
    for(const u of[-6.45,6.45])for(const[y,h]of[[l2-.5,.26],[l3-.62,.24]])span(p,m.white,X(u-.16),X(u+.16),y-h,y+.02,zs,end-1);
    // Inner columns.
    for(let i=1;i<cols.length;i+=2)for(const u of[-6.45,6.45]){post(p,m.white,X(u),cols[i],deck,l2-.5,.36);if(!museum)post(p,m.white,X(u),cols[i],l2,l3-.6,.34);}
    // Tube lights on rods, in rows along the pier.
    for(let i=0;i<cols.length-1;i++){
      const z=(cols[i]+cols[i+1])/2;
      for(const u of[-10,-3.6,3.6,10])for(const y of museum?[l2-.95]:[l2-.95,l3-1.05]){
        if(!museum&&Math.abs(u)<4&&y>l2&&z<0)continue;
        box(p,m.greySteel,X(u),y,z,.24,.07,1.35);box(p,tube,X(u),y-.05,z,.14,.05,1.25);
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
      for(const y of museum?[deck,...(s>0?[l2]:[])]:[deck,l2,l3])for(let i=0;i<cols.length-1;i++){
        const x=X(s*(y===l3?hw-.62:hw-.28));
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
    // ---- The berths: gates of dark steel, red-edged platforms, and gangways that climb both ways from each berth.
    for(const s of[-1,1]){
      const gate=!museum||s>0;
      const x=X(s*(hw+.35)),q=(u,y,z)=>v(X(s*u),y,z);
      span(p,m.void,X(s*6.2),X(s*6.3),deck,9.1,gable-2.4,gable+2.4);
      if(gate)for(const z of[-1.75,1.75])for(const u of[12,14.35])span(p,m.frame,X(s*(u-.11)),X(s*(u+.11)),.8,8.9,gable+z-.11,gable+z+.11);
      if(gate)for(const y of[7.3,8.8]){beam(p,m.frame,q(12,y,gable-1.75),q(12,y,gable+1.75),.18);beam(p,m.frame,q(14.35,y,gable-1.75),q(14.35,y,gable+1.75),.18);}
      if(gate)for(const[a,b]of[[7.4,8.7]])for(const g of[-1,1])beam(p,m.frame,q(14.35,a,gable+g*1.6),q(14.35,b,gable-g*1.6),.06);
      if(gate)for(const[y,u]of[[2.35,14.6],[4.55,14.6]]){
        span(p,m.greySteel,X(s*9.5),X(s*u),y-.16,y,gable-1.55,gable+1.55);span(p,dullRed,X(s*(u-.04)),X(s*(u+.06)),y-.2,y+.05,gable-1.6,gable+1.6);
        for(const g of[-1,1])rail(p,q(9.6,y,gable+g*1.5),q(u-.3,y,gable+g*1.5),{h:1,mat:m.frame});
      }
      // Gangways climb inside the column line both ways from the berth.
      if(gate)for(const g of[-1,1]){
        const o=(z,y)=>[gable+g*z,y],top=museum?5.3:l2;
        // Upper gangway: from the floor at 5.95 down to the platform at 4.55, red boards between tubular rails.
        alongX(p,m.white,[o(1.6,4.5),o(1.6,4.15),o(14.5,top-.4),o(14.5,top-.05)],X(s*9.4),X(s*11.7));
        alongX(p,deckRed,[o(1.6,4.52),o(1.6,4.5),o(14.5,top-.05),o(14.5,top-.0)],X(s*9.42),X(s*11.7));
        for(const u of[9.46,11.68]){
          const at=(t,h)=>q(u,4.5+(top-4.5)*t+h,gable+g*(1.7+12.8*t));
          beam(p,m.frame,at(0,1.05),at(1,1.05),.05,.05,rod);beam(p,m.frame,at(0,.82),at(1,.82),.022,.022,rod);beam(p,m.frame,at(0,.12),at(1,.12),.05,.05,rod);
          for(let i=0;i<=8;i++){beam(p,m.frame,at(i/8,0),at(i/8,1.05),.035,.035,rod);if(i<8)beam(p,m.frame,at(i/8,.12),at((i+1)/8,.82),.022,.022,rod);}
        }
        // Its deep side plate, painted cream, is what one sees from the water.
        alongX(p,m.coping,[o(1.6,4.55),o(1.6,3.95),o(14.5,top-.75),o(14.5,top-.02)],X(s*11.72),X(s*11.84));
        if(!museum)for(const u of[S.slot.u0-.08,S.slot.u1+.12])rail(p,q(u,l2,gable+g*3.4),q(u,l2,gable+g*14.4),{posts:2.6});
        alongX(p,deckRed,[o(2.2,2.78),o(2.2,2.75),o(9.6,3.65),o(9.6,3.68)],X(s*9.75),X(s*11.35));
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

  // ---- Pier 7 inside. The lower hall follows the photograph of June 2026: a long tiled aisle under rows of tubes and
  // pipes, a ticket booth, a glass lift, a red door, tables towards the water. Rooms further in are plain and inferred.
  function starFerry(p,cx){
    const X=u=>cx+u,bench=(x,y,z,l,yaw=0)=>{
      const c=Math.cos(yaw),s=Math.sin(yaw);
      for(const d of[-.2,0,.2])box(p,m.steel,x+d*c,y+.44,z-d*s,.13,.035,l,yaw);
      for(const e of[-l*.4,l*.4])box(p,m.steel,x+e*s,y+.22,z+e*c,.42,.44,.05,yaw);
    };
    const lit=(map,glow=.55)=>new T.MeshStandardMaterial({map,roughness:.5,emissive:"#fff",emissiveMap:map,emissiveIntensity:glow});
    const sheet=(mat,x,y,z,w,h,yaw)=>put(p,panel,mat,x,y,z,w,h,1,new T.Quaternion().setFromAxisAngle(v(0,1,0),yaw));
    // Aisle between two rows of rooms, open at both ends.
    const door=(x,z,s,mat)=>{span(p,m.greySteel,X(x),X(x+s*.03),deck,deck+2.2,z-.52,z+.52);span(p,mat,X(x),X(x+s*.05),deck,deck+2.12,z-.45,z+.45);};
    for(const[a,b,z0,z1]of[[2.6,8.2,10.5,16],[2.6,8.2,24,41],[-2.6,-8.2,7.2,16],[-2.6,-8.2,24,41]])span(p,m.white,X(a),X(b),deck,l2-.5,z0,z1);
    for(const z of[12,26.5,31,37.4]){door(2.6,z,-1,m.greySteel);door(-2.6,z+1.2,1,z===12?dullRed:m.greySteel);}
    span(p,m.greySteel,X(-2.72),X(-3.76),deck,deck+2.22,7.16,7.2);span(p,red,X(-2.8),X(-3.68),deck,deck+2.14,7.1,7.2);
    // Plain notice boards, no words.
    const paper=hk.canvas(256,256,(c,w)=>{c.fillStyle="#e9e7de";c.fillRect(0,0,w,w);const r=hk.rng(7);for(const[x,y,a,b,q]of[[14,16,104,150,"#cfe0d8"],[134,16,108,70,"#dcd2b4"],[134,98,108,68,"#c8d6e2"],[14,180,228,62,"#f7f5ee"]]){c.fillStyle=q;c.fillRect(x,y,a,b);c.fillStyle="#6d7470";for(let i=0;i<b/11-2;i++)c.fillRect(x+9,y+10+i*11,(a-18)*(.45+.55*r()),3);}});
    const board=new T.MeshStandardMaterial({map:paper,roughness:.8,side:T.DoubleSide});
    for(const z of[14.2,29,34.4,39.6]){sheet(board,X(2.56),deck+1.55,z,1.1,1.3,-PI/2);sheet(board,X(-2.56),deck+1.55,z-.9,1.1,1.3,PI/2);}
    // The booth: white box, a counter window with someone's papers, a light box below.
    {
      const x0=X(-6.1),x1=X(-3.3),z0=-5.4,z1=-2.7,cxx=(x0+x1)/2;
      span(p,m.white,x0,x1,deck,deck+2.55,z0+.35,z1);span(p,m.white,x0,x1,deck,deck+1.02,z0,z0+.36);span(p,m.white,x0,x1,deck+2,deck+2.55,z0+.05,z0+.36);
      for(const x of[x0,x1])span(p,m.white,x-(x===x1?.14:0),x+(x===x0?.14:0),deck,deck+2.1,z0+.05,z0+.36);
      span(p,m.greySteel,x0-.05,x1+.05,deck+1.02,deck+1.07,z0-.12,z0+.4);
      const inside=hk.canvas(512,192,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,"#e8c98e");g.addColorStop(1,"#8c6a44");c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle="#5a4632";c.fillRect(300,30,140,162);c.fillStyle="#c9b28a";for(let i=0;i<4;i++)c.fillRect(306,50+i*34,128,5);
        for(const[x,y,a,b,q]of[[20,96,64,96,"#d8d6cc"],[30,104,44,20,"#39c0a0"],[96,96,64,96,"#cfcdc4"],[106,104,44,20,"#39c0a0"],[180,90,54,60,"#f0eee6"],[240,120,48,72,"#f0eee6"],[452,60,40,60,"#a8cfe0"]]){c.fillStyle=q;c.fillRect(x,y,a,b);}});
      sheet(lit(inside,.35),cxx,deck+1.54,z0+.33,2.5,.94,PI);
      const front=hk.canvas(1024,336,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,"#f4f7ea");g.addColorStop(.45,"#c9d9c4");g.addColorStop(.75,"#e9f0e2");g.addColorStop(1,"#b06a52");c.fillStyle=g;c.fillRect(0,0,w,h);
        // A small ferry in the operator's green and white.
        c.fillStyle="#3f7f59";c.beginPath();c.moveTo(330,205);c.quadraticCurveTo(600,238,890,196);c.lineTo(860,262);c.quadraticCurveTo(600,280,372,262);c.fill();c.fillStyle="#fbfbf6";c.fillRect(392,150,430,52);c.fillStyle="#2f4c44";for(let i=0;i<15;i++)c.fillRect(404+i*28,163,18,20);c.fillStyle="#fbfbf6";c.fillRect(585,104,44,46);c.fillStyle="#23292a";c.fillRect(585,92,44,18);c.fillRect(455,70,4,80);c.fillRect(765,70,4,80);
        c.fillStyle="#fffdf2";c.strokeStyle="#7d7440";c.lineWidth=15;c.lineJoin="round";c.textBaseline="middle";c.font='900 84px "PingFang TC","Noto Sans CJK TC",sans-serif';c.strokeText("天星海港遊",44,62);c.fillText("天星海港遊",44,62);c.lineWidth=9;c.font='700 40px "Avenir Next","Helvetica Neue",Arial,sans-serif';c.strokeText("Star Ferry's Water Tour",48,130);c.fillText("Star Ferry's Water Tour",48,130);});
      span(p,m.greySteel,x0+.16,x1-.16,deck+.14,deck+.98,z0-.03,z0+.02);sheet(lit(front,.7),cxx,deck+.56,z0-.045,2.3,.76,PI);
      sheet(board,x1+.012,deck+1.6,z1-.9,1.0,1.1,PI/2);
      // Round yellow sign on the corner of the booth.
      const round=hk.canvas(256,256,(c,w)=>{c.fillStyle="#4b4a2c";c.beginPath();c.arc(128,128,127,0,7);c.fill();c.fillStyle="#e4d95a";c.beginPath();c.arc(128,128,112,0,7);c.fill();c.fillStyle="#6b6528";c.textAlign="center";c.font='700 25px Georgia,serif';c.fillText("STAR FERRY'S",128,140);c.fillText("WATER TOUR",128,166);c.font='600 21px "PingFang TC","Noto Sans CJK TC",sans-serif';c.fillText("天 星 海 港 遊",128,194);c.fillRect(66,106,124,6);c.fillRect(92,86,72,14);c.fillRect(120,62,14,24);}),
        disc=new T.CircleGeometry(.36,28);
      for(const yaw of[0,PI]){const o=new T.Mesh(disc,lit(round,.6));o.position.set(x1+.40,deck+2.28,z0+.3+(yaw?-.07:.07));o.rotation.y=yaw;p.add(o);}
      put(p,k.cyl,m.greySteel,x1+.40,deck+2.28,z0+.3,.38,.12,.38,new T.Quaternion().setFromAxisAngle(v(1,0,0),PI/2));
      // Notice on a stand: boarding is to the left.
      const way=hk.canvas(384,320,(c,w,h)=>{c.fillStyle="#2c3532";c.fillRect(0,0,w,h);c.fillStyle="#f3f3ec";c.fillRect(14,14,w-28,h-28);c.fillStyle="#22443a";c.fillRect(14,14,w-28,22);c.fillRect(14,h-40,w-28,26);c.textAlign="center";c.font='600 54px "Kaiti TC","BiauKai",serif';c.fillText("往 尖 沙 咀",218,92);c.font='600 30px Arial,sans-serif';c.fillText("to Tsim Sha Tsui",218,136);c.font='600 50px "Kaiti TC","BiauKai",serif';c.fillText("登 船",218,204);c.font='600 30px Arial,sans-serif';c.fillText("Boarding",218,244);c.beginPath();c.moveTo(26,160);c.lineTo(70,128);c.lineTo(70,150);c.lineTo(104,150);c.lineTo(104,172);c.lineTo(70,172);c.lineTo(70,192);c.fill();});
      post(p,m.steel,X(-2.75),-5.7,deck,deck+1.0,.025,rod);post(p,m.steel,X(-2.75),-5.7,deck,deck+.04,.2);box(p,m.frame,X(-2.75),deck+1.22,-5.7,.62,.52,.04);sheet(lit(way,.12),X(-2.75),deck+1.22,-5.725,.58,.48,PI);
    }
    // Glass lift in a green steel frame.
    {
      const a=X(-5.4),b=X(-3.4),z0=1.6,z1=3.6;
      for(const x of[a,b])for(const z of[z0,z1])span(p,m.frame,x-.06,x+.06,deck,l2-.3,z-.06,z+.06);
      for(const y of[deck+.05,deck+2.3,l2-.4]){for(const z of[z0,z1])span(p,m.frame,a,b,y,y+.1,z-.05,z+.05);for(const x of[a,b])span(p,m.frame,x-.05,x+.05,y,y+.1,z0,z1);}
      for(const[x,z,yaw,w]of[[(a+b)/2,z0,PI,2],[(a+b)/2,z1,0,2],[a,2.6,PI/2,2],[b,2.6,PI/2,2]])sheet(clear,x,deck+1.6,z,w,3.1,yaw);
      span(p,m.steel,a+.2,b-.2,deck+.05,deck+2.2,z0+.3,z1-.3);span(p,red,b+.05,b+.09,deck+.2,deck+2.3,z1+.15,z1+.45);
    }
    // Bar along the west side of the aisle: dark counter, stools, lit shelves behind it.
    const shelves=hk.canvas(1024,256,(c,w,h)=>{c.fillStyle="#2b2622";c.fillRect(0,0,w,h);const r=hk.rng(11),q=["#c8a15a","#7d9a6a","#b85a3c","#d9d3bc","#5b7f93","#8c5a34"];for(let y=0;y<3;y++){const yy=72+y*70;c.fillStyle="#ffdf9e";c.fillRect(0,yy-66,w,5);for(let x=8;x<w-20;x+=16+r()*9){const hh=26+r()*28;c.fillStyle=q[Math.floor(r()*6)];c.fillRect(x,yy-hh,11,hh);}c.fillStyle="#6b5238";c.fillRect(0,yy,w,6);}});
    span(p,m.charcoal,X(2.9),X(3.5),deck,deck+1.06,-7,7.5);span(p,m.timber,X(2.75),X(3.6),deck+1.06,deck+1.12,-7.1,7.6);span(p,m.white,X(5.3),X(5.5),deck,l2-.5,-7,8);sheet(lit(shelves,.45),X(5.28),deck+1.5,.4,14,1.7,-PI/2);span(p,m.charcoal,X(2.9),X(5.4),deck+2.45,deck+2.9,-7,7.5);
    for(let z=-6;z<7;z+=1.5){post(p,m.iron,X(2.25),z,deck,deck+.70,.03,rod);post(p,dullRed,X(2.25),z,deck+.70,deck+.76,.19);post(p,m.iron,X(2.25),z,deck,deck+.03,.2);}
    // Tables and chairs by the water.
    const table=(x,y,z)=>{box(p,m.timber,x,y+.73,z,.9,.05,.9);post(p,m.iron,x,z,y,y+.7,.04,rod);box(p,m.iron,x,y+.02,z,.5,.04,.5);
      for(const[a,b]of[[.75,0],[-.75,0],[0,.78],[0,-.78]]){box(p,m.iron,x+a,y+.44,z+b,.42,.05,.42);box(p,m.iron,x+a*1.27,y+.72,z+b*1.27,a?.04:.42,.34,b?.04:.42);for(const[i,j]of[[-.17,-.17],[.17,.17],[-.17,.17],[.17,-.17]])box(p,m.iron,x+a+i,y+.22,z+b+j,.03,.44,.03);}};
    for(const[u,z]of[[-8.4,-7],[-10.8,-5.2],[-8.6,-3.2],[-10.9,-1],[-8.7,1.4],[-10.7,3.2],[8.2,-1.2],[10.6,.8],[8.4,3],[-10.4,41.5],[-7,45],[7.4,45.5],[10.6,43]])table(X(u),deck,z);
    // Turnstiles at the head of the way to the west berth.
    for(let i=0;i<6;i++){const x=X(6.4+i*.98);span(p,m.steel,x-.12,x+.12,deck,deck+.98,-9.9,-8.6);span(p,m.charcoal,x-.13,x+.13,deck+.98,deck+1.03,-9.9,-8.6);box(p,tube,x,deck+1.04,-9.7,.09,.03,.16);if(i<5)box(p,m.steel,x+.42,deck+.78,-9.25,.56,.035,.035);}
    // Pipes and trays under the ceiling, a dark drain along the aisle.
    for(const[u,r,y]of[[-1.7,.07,.78],[-1.5,.035,.80],[1.9,.06,.74],[5.1,.05,.8],[-6.0,.055,.8],[-9.2,.04,.76],[9.4,.045,.78]])beam(p,m.white,v(X(u),l2-y,-13),v(X(u),l2-y,55),r,r,rod);
    for(const z of[-7.3,-1.1,4.2,9.9,27,33,44])beam(p,m.white,v(X(-11.6),l2-.92,z),v(X(11.6),l2-.92,z),.045,.045,rod);
    for(const z of[-9.4,2.4,30]){box(p,m.greySteel,X(-2.9),l2-.86,z,1.5,.5,.5);for(const d of[-.5,.5])post(p,m.iron,X(-2.9+d),z,l2-1.1,l2-.5,.03,rod);}
    // Over the way in: two long tubes in metal trays and the box they are fed from.
    for(const[u,z,yaw]of[[-1.2,-8.2,PI/2],[-4.6,-7.6,PI/2],[.9,-4.6,PI/2],[-1.0,-1.4,PI/2]]){box(p,m.greySteel,X(u),l2-.80,z,.22,.06,1.6,yaw);box(p,tube,X(u),l2-.86,z,.10,.06,1.5,yaw);for(const e of[-.6,.6])post(p,m.iron,X(u+e),z,l2-.8,l2-.5,.012,rod);}
    box(p,m.white,X(-2.9),l2-.84,-8.2,1.0,.42,.3);beam(p,m.iron,v(X(-2.6),l2-.5,-8.2),v(X(-2.6),l2-.84,-8.2),.03,.03,rod);
    span(p,m.charcoal,X(1.15),X(1.5),deck+.012,deck+.02,-13,55);
    for(const z of[25.5,31,37,48.6])for(const s of[-1,1]){bench(X(s*12.2),deck,z,2.1);bench(X(s*8.6),l2,z,2.1);}
    for(const z of[27.9,40])post(p,dullRed,X(12.3),z,deck,deck+.85,.21);
    // Upper hall: glass-sided rooms down the middle.
    span(p,m.white,X(-5),X(5),l2,l3-.6,8,30);
    for(const s of[-1,1]){span(p,m.inner,X(s*5.02),X(s*5.05),l2+.9,l2+2.2,9,14.5);span(p,m.inner,X(s*5.02),X(s*5.05),l2+.9,l2+2.2,24,29);for(const z of[34,38,42,46])bench(X(s*4.5),l2,z,2.4);}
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

    // ---- The open terrace over the bridge (6 March 2026): round shrubs in pale pots along the rails, folded wine-red
    // parasols, a string of lamps, a green board and a star on the gable.
    const shrub=window.HK_PROPS.garden({group:p,seed:"terrace"}),rnd=shrub.near("pots"),wine=new T.MeshStandardMaterial({color:"#5b2630",roughness:.85}),ball=new T.IcosahedronGeometry(1,1),fold=new T.LatheGeometry([[.03,0],[.17,.12],[.15,.5],[.10,.86],[.02,1]].map(([a,b])=>new T.Vector2(a,b)),9);
    k.mat.shade(wine,"wine","outgoingLight*=.72+.5*hsValue(vec2(atan(n.x,n.z)*5.,hkPos.y*1.5));");
    for(const s of[-1,1])for(let z=-38.2;z<-21.4;z+=1.62){
      const x=X(s*6.18),r=.36+.07*rnd();post(p,m.slab,x,z,l4,l4+.42,.25);post(p,m.leafDark,x,z,l4+.4,l4+.62,.16);put(p,ball,m.leafDark,x,l4+.42+r,z,r*.8,r*.8,r*.8);
      for(let i=0;i<46;i++){const y=1-1.75*(i+.5)/46,q=Math.sqrt(1-y*y),a=i*2.4,o=v(Math.cos(a)*q,y,Math.sin(a)*q),t=.62+.5*(y+1)/2+.2*rnd();shrub.card(v(x+o.x*r,l4+.42+r+o.y*r,z+o.z*r),o,v(rnd()-.5,1,rnd()-.5).normalize(),.30,.30,"box",o,[1.7*t,1.6*t,.72*t],rnd);}
    }
    shrub.plant("pots");
    const poles=[];
    for(const s of[-1,1])for(const[i,z]of[-36.6,-31.8,-27,-22.4].entries()){
      const x=X(s*(i%2?4.4:4.9));post(p,m.greySteel,x,z,l4,l4+3.1,.03,rod);put(p,fold,wine,x,l4+1.25,z,1,1.75,1,i);box(p,m.greySteel,x,l4+.06,z,.7,.1,.7);
      post(p,m.timber,x+.95,z,l4+.70,l4+.74,.38);post(p,m.iron,x+.95,z,l4,l4+.7,.035,rod);for(const d of[-.62,.62]){box(p,m.iron,x+.95,l4+.44,z+d,.4,.04,.4);box(p,m.iron,x+.95,l4+.68,z+d*1.3,.4,.42,.04);}
    }
    const bulb=new T.SphereGeometry(1,6,4);
    for(const s of[-1,1]){const pts=[-39,-33.8,-28.6,-23.4,-18.7].map(z=>v(X(s*6.5),l4+3.0,z));
      for(let i=0;i<4;i++){post(p,m.greySteel,pts[i].x,pts[i].z,l4,l4+3.05,.022,rod);let last=pts[i];for(let j=1;j<=8;j++){const q=pts[i].clone().lerp(pts[i+1],j/8);q.y-=.42*4*(j/8)*(1-j/8);beam(p,m.iron,last,q,.012,.012,rod);if(j<8)put(p,bulb,tube,q.x,q.y-.09,q.z,.06,.075,.06);last=q;}}}
    span(p,m.timber,X(-5.2),X(-3.55),12.95,14.55,-18.42,-18.34);span(p,m.leafDark,X(-5.08),X(-3.67),13.07,14.43,-18.48,-18.41);
    const star=new T.Shape();for(let i=0;i<10;i++){const a=PI/2+i*PI/5,r=i%2?.17:.42;star[i?"lineTo":"moveTo"](Math.cos(a)*r,Math.sin(a)*r);}
    for(const[u,y,q]of[[-3.35,15.35,1],[-2.75,15.75,.55]]){const o=new T.Mesh(new T.ShapeGeometry(star),m.roofBox);o.scale.setScalar(q);o.position.set(X(u),y,-18.36);o.rotation.y=PI;p.add(o);}
  }

  // ---- Pier 8: dark walls with cobalt panels. East and north sides as in 2023, west side as in 2014.
  function museum(p,cx){
    const X=u=>cx+u,back=55.5;
    span(p,m.charcoal,X(-12),X(10.4),deck,l2-.5,zs0,54);span(p,m.charcoal,X(-12.55),X(9.2),l2,12.25,zs0,back);span(p,m.charcoal,X(-12.3),X(12.2),l3,12.25,zs0,back);
    for(let i=0;i<cols.length-1;i++){
      const a=cols[i],b=cols[i+1],c=(a+b)/2,w=b-a-1.75;
      if(i===5)continue;
      // Two leaves to a bay: blue below, a paler band, dark glass above.
      for(const g of[-1,1]){
        const z0=c+g*.02,z1=c+g*w/2,x=X(-12.62);
        span(p,m.cobalt,x-.08,x,l2+.12,8.82,z0,z1);span(p,m.paleBlue,x-.08,x,8.86,9.35,z0,z1);span(p,m.glassMuseum,x-.08,x,9.39,12.1,z0,z1);
      }
      for(const z of[c-w/2-.09,c+w/2+.09])span(p,m.greySteel,X(-12.72),X(-12.55),l2,12.2,z-.05,z+.05);
      // Louvred plant doors and units at quay level.
      span(p,m.charcoal,X(-12.12),X(-12),deck+.2,5.2,c-w/2,c+w/2);
      if(i%2){span(p,m.greySteel,X(-12.9),X(-12.15),deck+.1,deck+1.5,c-1.2,c+.6);span(p,m.steel,X(-12.95),X(-12.1),deck+1.5,deck+1.56,c-1.25,c+.65);}
      // West: open walk on the first floor, a glazed gallery with a pale blue foot above.
      const x=X(12.22);
      span(p,m.paleBlue,x,x+.07,l3+.12,l3+.72,c-w/2,c+w/2);span(p,m.glassMuseum,x,x+.07,l3+.76,12.1,c-w/2,c+w/2);span(p,m.cobalt,X(9.2),X(9.27),l2+.15,8.2,c-w/2,c+w/2);
    }
    // East berth: the gate has gone (2023). A blue window under the gable, a small white-framed glass room on the quay.
    for(const[a,b]of[[-1.9,-.66],[-.62,.62],[.66,1.9]])span(p,m.cobalt,X(-12.72),X(-12.6),l2+.14,8.95,gable+a,gable+b);
    for(const z of[-1.98,1.98])span(p,m.greySteel,X(-12.78),X(-12.55),l2+.05,9.05,gable+z-.06,gable+z+.06);
    span(p,m.slab,X(-14),X(-11.9),deck-.5,deck+.06,gable-2.35,gable+2.35);span(p,m.white,X(-13.5),X(-12),l2-.75,l2-.3,gable-2.1,gable+2.1);
    span(p,m.glassMuseum,X(-13.34),X(-13.3),deck+.1,l2-.7,gable-2,gable+2);
    for(let i=0;i<=5;i++)span(p,m.white,X(-13.42),X(-13.28),deck,l2-.7,gable-2+i*.8-.05,gable-2+i*.8+.05);
    for(const y of[deck+.1,deck+1.1,deck+2.1])span(p,m.white,X(-13.42),X(-13.28),y-.04,y+.04,gable-2,gable+2);
    for(let i=0;i<5;i++)span(p,m.paleBlue,X(-13.36),X(-13.34),deck+1.2,deck+2.0,gable-1.92+i*.8,gable-1.28+i*.8);
    // A long gallery of glass hangs on the north face only, clear of the round corner columns. It stands on a band of
    // blue enamel; seventeen narrow lights, and a dim room behind them.
    const out=12.35,g0=back-.1,g1=57.78,y0=l3-.32,y1=l3+.44,y2=12.24;
    const room=hk.canvas(1536,176,(c,w,h)=>{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,"#6d8280");g.addColorStop(.25,"#93a6a1");g.addColorStop(1,"#5e716e");c.fillStyle=g;c.fillRect(0,0,w,h);const r=hk.rng(5);
      c.fillStyle="#4c5d5b";for(let i=0;i<9;i++)c.fillRect(i*171+40*r(),44,9,h);for(let i=0;i<16;i++){const x=r()*w,a=20+50*r(),b=20+55*r();c.fillStyle=r()<.5?"#53625f":"#76867f";c.fillRect(x,h-b,a,b);}c.fillStyle="#d8d6bd";for(let i=0;i<34;i++)c.fillRect(i*46+8,14+(i%3)*7,13,3);});
    const glass=new T.MeshStandardMaterial({map:room,roughness:.2,side:T.DoubleSide,emissive:"#fff",emissiveMap:room,emissiveIntensity:0});hk.glass("gallery8",glass,.12,16,1.45);k.lit.push([glass,.6]);
    const long=new T.Mesh(new T.PlaneGeometry(out*2,y2-y1),glass);long.position.set(cx,(y1+y2)/2,g1-.03);p.add(long);
    for(const s of[-1,1]){span(p,m.glassMuseum,X(s*(out-.04)),X(s*out),y1,y2,g0,g1-.04);span(p,m.paleBlue,X(s*(out-.02)),X(s*(out+.03)),y0,y1,g0,g1+.02);}
    for(let i=0;i<17;i++){const a=-out+2*out*i/17,b=-out+2*out*(i+1)/17;span(p,m.paleBlue,X(a+.015),X(b-.015),y0,y1,g1-.05,g1+.03);}
    for(let i=0;i<=17;i++)span(p,m.greySteel,X(-out+2*out*i/17-.025),X(-out+2*out*i/17+.025),y1,y2,g1-.04,g1+.02);
    span(p,m.charcoal,X(-out),X(out),y0-.05,y0,g0,g1);span(p,m.charcoal,X(-out),X(out),y2,12.4,g0,g1);span(p,m.greySteel,X(-out),X(out),y1-.03,y1+.02,g1-.05,g1+.03);
    // Blue windows continue round the corner on the first floor, then clear screens.
    for(const[a,b]of[[-12.1,-10.2],[-10.15,-8.2],[-5.1,-3.6],[-3.55,-2.05],[-2,-.6]])span(p,m.cobalt,X(a),X(b),l2+.12,y0-.1,back,back+.08);
    span(p,m.glassMuseum,X(.8),X(9),l2+.1,y0-.1,back,back+.05);span(p,m.charcoal,X(-12),X(0),deck,l2-.5,54,54.1);
    // The gable board: rough brown-grey render, sunk between raised edges.
    for(const s of[-1,1]){const x=X(s*(hw+.72));// Five-sided, held inside the sloping copings, and in front of the eaves line that runs behind it.
      const five=(w,y0,d,top)=>[[gable-w,y0],[gable+w,y0],[gable+w,top-.668*w],[gable,top],[gable-w,top-.668*w]];
      alongX(p,m.disc,five(2.74,9.42,0,15.20),x-s*.02,x+s*.24);alongX(p,m.board,five(2.56,9.58,0,15.02),x+s*.2,x+s*.27);}
    // Sheets laid over the glazing of the roof monitor. East slope as in 2023: unbroken over the northern third, none in
    // the middle, a few in the south. No photograph shows the west slope, which stays plain glass.
    const foil=new T.MeshStandardMaterial({color:"#c3c6c4",roughness:.5,side:T.DoubleSide});k.mat.shade(foil,"foil","outgoingLight*=.80+.34*hsValue(vec2(hkPos.z*1.9,hkPos.y*2.3))-.10*hsValue(q*9.);");
    for(let i=0;i<27;i++){if(i<17&&![0,1,3,4,6].includes(i))continue;const z=-11.4+i*2.215,e=i<17?.1:.02,q=(t,dz)=>v(X(-6.25*(1-t)),17.03+2.09*t,z+dz);face(p,foil,[q(.03,e),q(.03,2.2-e),q(.97,2.2-e),q(.97,e)],v(-1,3,0));}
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
