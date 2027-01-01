// The canopies in front near to: plates and lamps under the green glass, warning stripes, purple fish-scale tiles round the posts.
// The purple tiles were last photographed on 13 October 2022; no later picture of them was found.
window.WAN_CHAI_PIER_SHORE=(K,detail)=>{
  const {T,hk,S,m,mat,X,both,B,line,beam,box,tube,face,slab,emit,shore,rod,rods,lamps}=K,G=S.glass,[x0,x1]=G.x,[a,b]=G.posts,pi=Math.PI;
  const bolt=mat("#9aa5a1",.35,.7),plate=mat("#6c7875",.5,.35),yellow=mat("#d9b52c",.6,0),black=mat("#1d1e20",.6,.1),alu=mat("#d9dcda",.5,.3),drain=mat("#d6d4cc",.5,.05);
  // Scales of purple and violet glass, each row half a scale along; a few blue and silver ones among them.
  hk.shader(m.purple,"wan-chai-scales-purple",`vec3 pn=abs(normalize(cross(dFdx(hkPos),dFdy(hkPos))));vec2 pc=vec2((pn.x>pn.z?hkPos.z:hkPos.x)/.075,hkPos.y/.06),pw=fwidth(pc);float prow=floor(pc.y),pd=1.,pt=0.;for(int i=0;i<2;i++){float rr=prow-float(i);vec2 q=vec2(pc.x+.5*mod(rr,2.),pc.y-rr);float cx=fract(q.x)-.5,d=length(vec2(cx,(q.y-.0)*.55));if(d<.56){pd=d;pt=wpHash(vec2(floor(q.x),rr));break;}}
    vec3 tint=mix(vec3(.5,.45,.55),vec3(1.5,1.2,1.45),pt*pt);if(pt>.95)tint=vec3(2.3,2.,2.2);float pf=1.-smoothstep(.3,.9,max(pw.x,pw.y));outgoingLight*=mix(vec3(1.08,.82,.95),tint*(1.-.5*smoothstep(.5-pw.x,.52,pd)),pf);`,{},K.noise);
  // Glass: a dark line where two sheets meet, every 1.25 m along, dust gathered toward it.
  hk.shader(m.glass,"wan-chai-canopy-glass",`float gz=(hkPos.z-42.9)/1.25,gw=fwidth(gz),ge=abs(fract(gz)-.5);outgoingLight*=.93+.14*wpNoise(hkPos.xz*.8)-.10*smoothstep(.3,.5,ge);outgoingLight*=.94+.12*wpHash(vec2(floor(gz),floor(hkPos.x*.55)));`,{},K.noise);

  const arch=(x,tip)=>x<a?G.edge+.15+(a-x)/(a-x0)*(.1+tip):x>b?G.edge+.15+(x-b)/(x1-b)*(.1+tip):G.edge+.15+.45*Math.sin((x-a)/(b-a)*pi);
  for(const [z0,z1,tip] of [[G.z[0],G.cut-.25,.55],[G.cut+.25,G.z[1],0]]){
    for(const x of [x0,x1]){beam(shore,plate,[x,arch(x,tip)-.03,z0],[x,arch(x,tip)-.03,z1],.05,.09);}
    for(const x of [(a+b)/2-1.3,(a+b)/2+1.3])beam(shore,plate,[x,arch(x,tip)-.1,z0],[x,arch(x,tip)-.1,z1],.05,.07);
    // Each fin sits between two bolted plates on the main beams.
    for(let z=z0+.1;z<z1;z+=1.25)for(const x of [a,b])for(const e of [-1,1]){B(shore,plate,x+e*.2-.1,x+e*.2+.1,G.edge-.1,G.edge+.16,z-.055,z+.055);for(const h of [-.03,.08])B(shore,bolt,x+e*.22-.015,x+e*.22+.015,G.edge+h-.015,G.edge+h+.015,z-.07,z+.07);}
    // Two rows of white strip lamps under the arch.
    for(let z=z0+.9;z<z1-.5;z+=2.5)for(const x of [a+.75,b-.75]){const y=arch(x,tip)-.3;B(shore,alu,x-.06,x+.06,y,y+.09,z-.65,z+.65);B(shore,lamps,x-.045,x+.045,y-.03,y,z-.6,z+.6);}
  }
  // Masts: a tie from head to head and stays down to the outer edges of the roof.
  for(const [x,z] of G.masts){B(shore,plate,x-.34,x+.34,6.7,6.95,z-.05,z+.05);for(const e of [-1,1]){const u=e<0?x0+.3:x1-.3;if(Math.abs(u-x)<4.2)rod(shore,bolt,[x,6.85,z],[u,arch(u,0)+.05,z],.028);rod(shore,bolt,[x,6.85,z],[x,G.edge+.2,z+e*2.4],.022);}}
  // Hazard tape on the posts of the pedestrians' way; flanges at their feet.
  for(const x of G.posts)for(const z of G.rows){if(z>G.clad)continue;tube(shore,black,x,1.36,z,.277,.16,.277,16);for(let k=0;k<8;k++){const t=k/8*pi*2;box(shore,yellow,x+Math.sin(t)*.276,1.36,z+Math.cos(t)*.276,.1,.155,.01,t);}tube(shore,plate,x,.03,z,.36,.06,.36,16);for(let k=0;k<6;k++){const t=k/6*pi*2;B(shore,bolt,x+Math.sin(t)*.32-.018,x+Math.sin(t)*.32+.018,.06,.1,z+Math.cos(t)*.32-.018,z+Math.cos(t)*.32+.018);}}
  // Low canopies beside the stairs: bars under the glass, a strip lamp in every bay, white rainwater pipes.
  both(s=>{const [p,q]=G.low.map(l=>K.side(s,l)),mix=(u,v,t)=>[u[0]+(v[0]-u[0])*t,u[1]+(v[1]-u[1])*t];
    for(const [i,j] of [[1,1],[2,3]]){const P0=p[i-1],P1=p[i],Q0=i===1?q[0]:q[1],Q1=q[j],l=Math.hypot(P1[0]-P0[0],P1[1]-P0[1]),n=Math.max(2,Math.round(l/.9));
      for(let k=0;k<=n;k++){const u=mix(P0,P1,k/n),v=mix(Q0,Q1,k/n);beam(shore,m.steel,[u[0],3.12,u[1]],[v[0],3.12,v[1]],.05,.1);}
      for(const t of [.2,.5,.8]){const u=mix(P0,P1,t),v=mix(Q0,Q1,t),c=mix(u,v,.5),r=Math.atan2(-(P1[1]-P0[1]),P1[0]-P0[0]);box(shore,alu,c[0],3.0,c[1],1.3,.08,.11,r);box(shore,lamps,c[0],2.945,c[1],1.2,.03,.09,r);}}
    const c=q[2];rods(shore,drain,[[c[0]+.14,3.05,c[1]],[c[0]+.14,.15,c[1]]],.05);});
  // Covered way: cross bars between the glass, lamps along the middle, steel feet inside the purple casings.
  {const W=G.wayWidth/2,y=G.wayTop;G.way.slice(1).forEach((q,i)=>{const p=G.way[i],l=q[1]-p[1],at=t=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];
      for(let d=.65;d<l;d+=1.3){const [x,z]=at(d/l);B(shore,m.steel,x-W,x+W,y-.05,y-.01,z-.025,z+.025);}for(const e of [-.95,.95]){const u=at(0),v=at(1);beam(shore,m.steel,[u[0]+e,y-.05,u[1]],[v[0]+e,y-.05,v[1]],.04,.05);}
      for(let d=1.4;d<l;d+=2.6){const [x,z]=at(d/l);B(shore,alu,x-.06,x+.06,y-.34,y-.25,z-.62,z+.62);B(shore,lamps,x-.045,x+.045,y-.37,y-.34,z-.58,z+.58);}
      const n=Math.round(l/2.6);for(let k=0;k<=n;k++){const [x,z]=at(k/n);for(const e of [-1,1])B(shore,plate,x+e*G.wayPost-.17,x+e*G.wayPost+.17,0,.03,z-.17,z+.17);}});}
  // Under the large canopy, between the purple posts: a wide net hung with clear balls and dark discs (13 October 2022). Count and
  // places are near, not exact; no later photograph of it was found.
  {const r=hk.rng(343),cord=mat("#55645c",.9,0),ball=mat("#c9d6cd",.15,.1,{transparent:true,opacity:.72}),disc=mat("#3f2c4c",.55,.05),bulb=new T.SphereGeometry(1,5,3),plateG=new T.CylinderGeometry(1,1,1,16),z0=57.2,z1=72.2,sag=(x,z)=>4.42-.16*Math.sin((x-a)/(b-a)*pi)+.07*Math.sin(z*1.3);
    for(let x=a+.35;x<b-.2;x+=.55)for(let z=z0;z<z1-.1;z+=1.5)beam(shore,cord,[x,sag(x,z),z],[x,sag(x,z+1.5),z+1.5],.012,.012);for(let z=z0;z<=z1;z+=.55)for(let x=a+.35;x<b-.8;x+=.99)beam(shore,cord,[x,sag(x,z),z],[x+.99,sag(x+.99,z),z],.012,.012);
    for(let i=0;i<620;i++){const x=a+.4+r()*(b-a-.8),z=z0+r()*(z1-z0),q=.035+r()*.03;emit(shore,ball,bulb,x,sag(x,z)-.03-r()*.16,z,q,q,q);}
    for(let i=0;i<22;i++){const x=a+.8+r()*(b-a-1.6),z=z0+.6+(i+r()*.6)/22.6*(z1-z0-1),q=.24+r()*.3;emit(shore,disc,plateG,x,sag(x,z)-.12-r()*.12,z,q,.025,q,new T.Quaternion().setFromEuler(new T.Euler((r()-.5)*.14,0,(r()-.5)*.14)));}}
};
