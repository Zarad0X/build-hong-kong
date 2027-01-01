// The shore end near to: treads and rails of the stairs, fixings of the green glass, the slanting slate walls with their lamps.
// Counted and cut from the photographs of 13 October 2022, taken from both sides at 17:45 to 17:47.
window.WAN_CHAI_PIER_SOUTH=(K,detail)=>{
  const {T,hk,S,m,mat,X,both,B,band,line,beam,box,face,slab,emit,base,lamps}=K,pi=Math.PI;
  const steel=mat("#aeb3b4",.32,.75),nosing=mat("#7d6a54",.85,0,{polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-4}),tactile=mat("#a9a39a",.9,0,{polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-4}),stud=mat("#b9c0c2",.3,.7),seam=mat("#6f8d86",.4,.2),dome=mat("#737b85",.35,.5),hood=mat("#8d7d66",.6,.2),inner=mat("#77868f",.4,.4);
  const cyl=new T.CylinderGeometry(1,1,1,8),round=new T.CylinderGeometry(1,1,1,8),up=new T.Vector3(0,1,0),ball=new T.SphereGeometry(1,5,3),thin=new T.CylinderGeometry(1,1,1,5,1,true),wire=new T.CylinderGeometry(1,1,1,4,1,true);
  // A round bar from one point to another.
  const rod=K.rod=(g,k,a,b,r)=>{const p=new T.Vector3(...a),d=new T.Vector3(...b).sub(p),l=d.length();if(l<1e-4)return;emit(g,k,r<.016?wire:r<.035?thin:cyl,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,r,l,r,new T.Quaternion().setFromUnitVectors(up,d.multiplyScalar(1/l)));};
  const rods=K.rods=(g,k,pts,r)=>{for(let i=1;i<pts.length;i++)rod(g,k,pts[i-1],pts[i],r);};
  // A round button on an upright face; n is the outward direction in plan.
  const button=K.button=(g,k,x,y,z,n,r=.034,t=.04)=>emit(g,k,round,x+n[0]*t/2,y,z+n[1]*t/2,r,t,r,new T.Quaternion().setFromUnitVectors(up,new T.Vector3(n[0],0,n[1])));
  const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],away=(a,b,c)=>{const l=Math.hypot(b[0]-a[0],b[1]-a[1]);let n=[(b[1]-a[1])/l,-(b[0]-a[0])/l];if((a[0]-c[0])*n[0]+(a[1]-c[1])*n[1]<0)n=[-n[0],-n[1]];return n;};

  // Slate: sheets 0.6 m wide standing upright, each a shade apart, a joint across at every 2.4 m.
  hk.shader(m.slate,"wan-chai-slate",`vec2 wu=vec2(abs(hkPos.x+.15)*.781+hkPos.z*.625,hkPos.y);vec2 wc=vec2(wu.x/.6,(wu.y+.35)/2.4),ww=fwidth(wc);float wf=1.-smoothstep(.25,.7,max(ww.x,ww.y*4.));
    vec2 we=min(fract(wc),1.-fract(wc));float wj=max(1.-smoothstep(.012,.012+ww.x,we.x),1.-smoothstep(.004,.004+ww.y,we.y));outgoingLight*=.9+.18*wpHash(floor(wc)+3.)+.08*wpNoise(wu*3.);outgoingLight*=1.-.55*wj*wf;
    outgoingLight=mix(outgoingLight,vec3(.20,.19,.165),.10*smoothstep(.62,.8,wpNoise(vec2(wu.x*5.,wu.y*.5))));`,{},K.noise);

  // Steps: water has run down the risers and the middle of every tread is trodden darker.
  hk.shader(m.step,"wan-chai-steps",`vec3 tn=abs(normalize(cross(dFdx(hkPos),dFdy(hkPos))));float tu=hkPos.x*.78+abs(hkPos.z)*.62,tq=wpNoise(vec2(tu*6.,hkPos.y*1.2)),tw=wpNoise(vec2(tu*1.1,hkPos.y*.9+4.));if(tn.y<.6){outgoingLight*=.74+.2*tw;outgoingLight*=1.-.4*smoothstep(.55,.8,tq);outgoingLight=mix(outgoingLight,vec3(.27,.26,.24),.35*smoothstep(.78,.9,wpNoise(vec2(tu*9.,hkPos.y*1.6+7.))));}else outgoingLight*=.8+.3*wpNoise(hkPos.xz*2.2);`,{},K.noise);

  both(s=>{
    const p=([d,z],y)=>[X(s,d),y,z],at=(a,b,c,d,t,f)=>mix(mix(a,b,t),mix(c,d,t),f);
    S.stairs.forEach(([a,b,y0,c,d,y1,n],i)=>{
      const rise=(y1-y0)/n,A=p(a,0),E=p(b,0),w=Math.hypot(a[0]-b[0],a[1]-b[1]),r=Math.atan2(A[2]-E[2],E[0]-A[0]);
      // A worn orange-brown strip on the edge of every step.
      for(let k=0;k<n;k++){const q=at(a,b,c,d,.5,k/n+.1/n);box(base,nosing,X(s,q[0]),y0+rise*(k+1)+.003,q[1],w-.3,.012,.055,r);}
      // Handrails: two in the middle and one along each side of the great flights, one each side above. They stop at the landing and turn down.
      for(const t of i<2?[.035,.36,.64,.965]:[.06,.94]){
        const q=(f,h)=>{const u=at(a,b,c,d,t,f);return p(u,y0+(y1-y0)*Math.max(0,Math.min(1,f))+rise*.5+h);},e=.22/n*3;
        rods(base,steel,[q(-e,.02),q(-e,.88),q(0,.92),q(1,.92),q(1+e*.7,.88),q(1+e*.7,.02)],.023);
        for(let k=1;k<n;k+=3)rod(base,steel,q((k+.5)/n,0),q((k+.5)/n,.92),.018);
      }
      // Buttons that hold the glass to the pale band, two rows; a joint between sheets every 1.2 m.
      for(const [u,v] of i<2?[[b,d]]:i<4?[[a,c]]:[[b,d]]){const other=i<2||i>3?mix(a,c,.5):mix(b,d,.5),P0=p(u,0),P1=p(v,0),o=p(other,0),N=away([P0[0],P0[2]],[P1[0],P1[2]],[o[0],o[2]]),l=Math.hypot(P1[0]-P0[0],P1[2]-P0[2]),k=Math.max(2,Math.round(l/.6));
        for(let j=0;j<k;j++){const f=(j+.5)/k,g=mix(u,v,f),y=y0+(y1-y0)*f,q=p(g,y);if(y<.5)continue;for(const h of [-.22,-.62])button(base,stud,q[0],y+h,q[2],N);}
        for(let j=1;j<k;j+=2){const q=p(mix(u,v,j/k),y0+(y1-y0)*j/k);beam(base,seam,[q[0],q[1]+.04,q[2]],[q[0],q[1]+1.14,q[2]],.014,.014);}
        rods(base,seam,[p(u,y0+1.15),p(v,y1+1.15)],.014);
        // The white edge of the flight below the band.
        if(i>1)beam(base,m.fascia,p(u,y0-.98),p(v,y1-.98),.16,.2);}
    });
    // Warning studs across the landing and at the foot and head of the great stair.
    for(const [q,y] of [[[[17.75,44.5],[14.5,48.15],[14.75,48.4],[18,44.75]],.012],[[[14.72,41.95],[11.5,45.75],[11.3,45.55],[14.5,41.75]],1.722]])slab(base,tactile,K.side(s,q),y-.01,.012);

    // Slate wall: paired domes on every sheet joint, oblong lamps over the stair, a coping.
    {const a=[10.85,38.1],b=[16.85,42.9],c=[14.45,41],l=Math.hypot(6,4.8),u=[6/l,4.8/l],lean=q=>1-(1-3.6/6)*q/12.5,top=12.5;
      for(const [off,n] of [[[0,0],[u[1],-u[0]]],[[-.38,.5],[-u[1],u[0]]]])for(let t=.6;t<l-.2;t+=1.2)for(let y=1;y<12;y+=1.2){if(t>l*lean(y)-.3||off[0]&&y<(4.6-t*.55))continue;
        for(const e of [-.06,.06]){const d=a[0]+u[0]*(t+e)+off[0],z=a[1]+u[1]*(t+e)+off[1];emit(base,dome,ball,X(s,d+n[0]*.01),y,z+n[1]*.01,.035,.035,.035);}}
      const r=Math.atan2(-u[1],s*u[0]);for(const [t,y] of [[5.9,2.6],[3.6,4.2],[2.2,8.3],[3.9,10.6]]){const d=a[0]+u[0]*t-.47,z=a[1]+u[1]*t+.6;box(base,hood,X(s,d),y,z,.72,.13,.13,r);box(base,lamps,X(s,d),y-.07,z,.6,.02,.1,r);}
      beam(base,m.slateEdge,p([10.66,38.35],12.53),p([14.26,41.25],12.53),.62,.06);}

    // Look-out: joints and buttons of its glass, the tube rail with upright bars that stands inside it, pipes under the slab.
    const out=K.smooth(S.platform.slice(0,10)),centre=[16.4,42.7],ring=out.map(q=>{const l=Math.hypot(q[0]-centre[0],q[1]-centre[1]);return [q[0]+(q[0]-centre[0])/l*.09,q[1]+(q[1]-centre[1])/l*.09];});
    // Even steps round the curve: a button every 0.6 m, a joint every second one.
    const walk=[0];for(let i=1;i<ring.length;i++)walk.push(walk[i-1]+Math.hypot(ring[i][0]-ring[i-1][0],ring[i][1]-ring[i-1][1]));
    const whole=walk.at(-1),spot=q=>{let i=1;while(i<ring.length-1&&walk[i]<q)i++;const a=ring[i-1],b=ring[i],P0=p(a,0),P1=p(b,0),o=p(centre,0);return [mix(a,b,(q-walk[i-1])/(walk[i]-walk[i-1])),away([P0[0],P0[2]],[P1[0],P1[2]],[o[0],o[2]])];};
    const n=Math.round(whole/.6);for(let j=0;j<n;j++){const [g,N]=spot((j+.5)*whole/n),q=p(g,0);for(const y of [5.88,6.38])button(base,stud,q[0],y,q[2],N);if(j%2){const [h,M]=spot((j+1)*whole/n),e=p(h,0);beam(base,seam,[e[0]+M[0]*.006,5.56,e[2]+M[1]*.006],[e[0]+M[0]*.006,7.85,e[2]+M[1]*.006],.014,.014);}}
    const inn=q=>mix(centre,q,1-.34/Math.hypot(q[0]-centre[0],q[1]-centre[1])),path=ring.map(inn);for(const [y,r] of [[7.66,.035],[7.48,.016],[6.72,.016]])rods(base,inner,path.map(q=>p(q,y)),r);
    const bars=Math.round(whole/.14);for(let j=0;j<=bars;j++){const q=inn(spot(j*whole/bars)[0]);beam(base,inner,p(q,6.6),p(q,7.66),j%9?.016:.04,j%9?.016:.04);}
    beam(base,m.fascia,p([13.3,44.95],5.5),p([15.2,42.55],5.5),.2,.5);
    const pipe=mat("#cfcdc4",.5,.05);rods(base,pipe,[p([17.05,42.1],5.12),p([16.75,41.5],4.96),p([16.4,40.65],4.62),p([16.1,40.98],4.62),p([15.85,40.4],4.36)],.03);
    // Grille and white electrical box in the wall beside the entrance, as on the east side in 2022.
    B(base,m.grey,X(s,8.42),X(s,8.38),.35,1.15,42.3,43.3);
  });
  // Gallery over the entrance: buttons along its pale band and the steel handrail inside.
  for(let x=-8.1;x<7.9;x+=.62)for(const y of [3.08,3.45])button(base,stud,x,y,Math.abs(x+.15)>7.3?43.8:43.67,[0,1]);
  for(let x=-7.4;x<7.2;x+=1.24)beam(base,seam,[x,3.65,43.67],[x,4.75,43.67],.014,.014);rods(base,steel,[[X(-1,8.2),4.6,43.45],[X(1,8.2),4.6,43.45]],.03);
  for(let x=-8;x<8;x+=1.6)rod(base,steel,[x,3.6,43.45],[x,4.6,43.45],.02);
  // Pipes, cable trays and two round lamps under the big curved roof.
  const pipe=mat("#c9c7be",.55,.05),tray=mat("#8f9391",.6,.3);
  for(const [z,y] of [[38.9,9.85],[40.6,9.9]])rods(base,pipe,[[-9,y,z],[9,y,z]],.06);beam(base,tray,[-8,9.7,39.9],[8,9.7,39.9],.3,.07);const dark=mat("#3f4443",.7,.2);for(const [z,y,w] of [[38.15,9.5,.34],[38.6,9.62,.26],[39.05,9.48,.3]]){for(const e of [-w/2,w/2])beam(base,dark,[-6.9,y,z+e],[6.6,y,z+e],.03,.09);for(let x=-6.8;x<6.6;x+=.42)beam(base,dark,[x,y-.02,z-w/2],[x,y-.02,z+w/2],.03,.03);for(let x=-6;x<6.6;x+=2.4)rod(base,dark,[x,y,z],[x,10.08,z],.012);}for(const x of [-4.6,3.4])rods(base,pipe,[[x,9.9,38.6],[x,9.9,42.4]],.05);
  for(const x of [-4.1,3.7]){emit(base,m.grey,round,x,9.95,42,.16,.14,.16);emit(base,lamps,round,x,9.87,42,.13,.03,.13);}
  // White strip lamps along the underside of the gallery, over the entrance.
  for(let x=-6;x<7;x+=2.9){B(base,m.panel,x-.72,x+.72,3.02,3.12,43.1,43.24);B(base,lamps,x-.68,x+.68,2.98,3.03,43.12,43.22);}
};
