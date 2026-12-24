// The sitting-out area and the planted ledges, close tier: dense layered shrubs, clipped hedges, leaning
// airy trees and worn grass, after the photographs of 2026-06-25, 2022-09 and the 2013 aerial.
window.langhamPlacePlanting=(kit,S)=>{
  const {T,hk,body,base,ground,box}=kit,V=(x,y,z)=>new T.Vector3(x,y,z),r=hk.rng(20260625);
  const G=window.HK_PROPS.garden({group:ground,seed:"langham"}),R=window.HK_PROPS.garden({group:body,seed:"langham-roof"});
  // A bed: big glossy leaves and lance leaves mixed, taller at the back, ferns and low cover at the edge.
  const bed=(P,x0,z0,x1,z1,y,h,per,{mix=[.45,.30,.25],tint=[.58,.54,.52]}={})=>{
    const n=Math.round(Math.abs((x1-x0)*(z1-z0))*per);
    for(let i=0;i<n;i++){const x=x0+(x1-x0)*r(),z=z0+(z1-z0)*r(),k=r(),q=.78+.4*r(),t=tint.map(v=>v*q),s=h*(.62+.6*r());
      if(k<mix[0]) P.clump(x,y-.04,z,"big",s,{count:3,tint:t,seed:i,wide:1.15});
      else if(k<mix[0]+mix[1]) P.clump(x,y-.04,z,"lance",s*1.1,{count:3,tint:t.map((v,j)=>v*[1.05,1.08,.9][j]),seed:i});
      else if(k<.93) P.clump(x,y-.03,z,"grass",s*.7,{count:2,tint:[.6,.68,.5].map(v=>v*q),seed:i});
      else P.fern(x,y,z,s*.9,{fronds:7,seed:i});}
  };
  // A clipped hedge: a dark core with leaves on every face; the corners are a little rounded.
  const core=S.shrubBaseMat;
  const hedge=(P,parent,x0,z0,x1,z1,w,y,h,{purple=false,density=62}={})=>{
    const l=Math.hypot(x1-x0,z1-z0),dx=(x1-x0)/l,dz=(z1-z0)/l,ry=Math.atan2(-dz,dx);
    box(parent,core,(x0+x1)/2,y+h*.46,(z0+z1)/2,l-.14,h*.88,w-.16,ry);
    const area=l*w+2*l*h+2*w*h,n=Math.round(area*density);
    for(let i=0;i<n;i++){const k=r()*area;let u=r()*l,v=(r()-.5)*w,t=y+h,N=V(0,1,0);
      if(k<l*w){}else if(k<l*w+2*l*h){const s=r()<.5?-1:1;v=s*w/2;t=y+r()*h;N=V(-dz*s,.15,dx*s);}else{const s=r()<.5?0:1;u=s*l;t=y+r()*h;N=V(dx*(s*2-1),.15,dz*(s*2-1));}
      const at=V(x0+dx*u-dz*v,t+(r()-.5)*.05,z0+dz*u+dx*v),q=.55+.55*Math.min(1,(t-y)/h+.25);
      if(purple){const f=V(r()-.5,.6+r()*.5,r()-.5).normalize(),up=V(r()-.5,r()-.5,r()-.5).cross(f).normalize(),k=.22+.1*r();P.card(at,f,up,k,k,"box",N,[.62*q,.24*q,.42*q],r);}
      else P.clip(at,N,.22+.11*r(),.66*q,r,.25);}
  };
  // ---- Shanghai Street edge: a dense bed behind the low railing, trees leaning over the pavement (2022-09-05, 2026-06-25).
  bed(G,18.5,-91.5,20.2,-57.4,.1,1.0,6.2);
  for(const [x,z,h,s] of [[19.7,-62.0,8.6,1],[20.1,-69.5,9.4,2],[19.6,-77.5,8.8,3],[20.4,-86.0,9.0,4]]) G.broadleaf(x,.05,z,h,{kind:s%2?"olive":"airy",spread:h*.82,base:.36,seed:s,stems:s%2?1:2});
  G.broadleaf(24.0,.05,-88.2,8.2,{kind:"airy",spread:6.8,base:.34,seed:7});G.broadleaf(31.2,.05,-88.8,7.4,{kind:"olive",spread:5.0,base:.26,seed:8});
  G.broadleaf(23.2,.05,-72.2,4.2,{kind:"airy",spread:3.6,base:.30,seed:9,stems:3});
  // Hedges round the lawns; the purple one runs beside the path.
  hedge(G,ground,24.9,-58.2,24.9,-67.8,.62,.05,.66);hedge(G,ground,20.9,-57.6,24.4,-57.6,.6,.05,.6);
  hedge(G,ground,20.7,-74.9,25.2,-74.9,.8,.05,.55,{purple:true});hedge(G,ground,25.4,-58.6,25.4,-67.4,.5,.05,.42,{purple:true});hedge(G,ground,19.4,-91.0,30.0,-91.0,.7,.05,.8);
  hedge(G,ground,30.1,-78.4,30.1,-90.4,.7,.05,.9);
  bed(G,28.4,-90.2,29.7,-80.5,.08,.8,5.0);bed(G,27.0,-73.2,32.4,-70.6,1.32,.9,6);
  for(const [x,z,h] of [[20.6,-79.4,1.3],[28.9,-79.8,1.2],[22.4,-58.8,.9]]) G.broadleaf(x,.05,z,h,{kind:"shrub",spread:h*1.5,seed:x*3|0});
  // The deep undergrowth at the Shantung Street end, knee to chest high (2026-06-25).
  bed(G,20.3,-92.4,30.0,-89.4,.05,.72,22,{mix:[.34,.50,.10],tint:[.50,.43,.46]});
  // Longer tufts where the mower does not reach.
  for(let i=0;i<260;i++){const a=r()<.45,x=a?20.4+4.2*r():20.6+9*r(),z=a?-74.6+16.6*r():-90.4+12*r();if(Math.abs(x-20.6)<.6||z<-89.4) G.clump(x,.08,z,"grass",.13+.14*r(),{count:2,tint:[.62,.66,.44].map(v=>v*(.8+.4*r())),seed:i});}
  G.plant("lawns");
  // ---- Raised beds: playground parapets, planter bridge, west terrace, Mongkok Complex and the entrance canopy.
  bed(G,18.6,-56.0,19.6,-44.6,6.76,.85,9);bed(G,19.6,-56.5,33.6,-55.75,6.55,.8,8);
  for(let i=0;i<70;i++){const t=r(),v=(r()-.5)*1.7;G.clump(24.6+t*9.3+v*.38,4.6,-69.1+t*3.8-v*.92,r()<.6?"big":"lance",.7+.5*r(),{count:3,tint:[.6,.74,.5].map(q=>q*(.75+.4*r())),seed:i});}
  bed(G,44.1,-71.4,45.2,-45.0,5.7,.95,7);hedge(G,ground,35.0,-71.2,43.4,-71.2,.8,4.65,.8);
  bed(G,34.2,-71.0,36.0,-57.5,4.68,.9,5);bed(G,38.0,-65.6,41.2,-58.6,4.68,.8,4);bed(G,36.4,-50.4,43.0,-46.0,4.68,.9,4);hedge(G,ground,36.6,-56.4,43.4,-56.4,.7,4.65,.7);
  G.broadleaf(21.6,4.7,-46.4,6.6,{kind:"airy",spread:6.6,base:.34,seed:21});G.broadleaf(39.0,4.65,-67.6,8.0,{kind:"feather",spread:8.0,base:.30,seed:22});G.broadleaf(41.2,4.65,-54.6,7.0,{kind:"olive",spread:6.2,base:.24,seed:23});
  bed(G,19.4,-40.6,23.0,-19.4,15.45,.7,3.4);G.plant("terraces");
  bed(R,18.4,40.0,19.6,68.4,13.3,.9,4.5);bed(R,25.6,59.6,43.4,65.6,13.0,1.0,2.4);
  // The planted ledge along the top of the Portland Street wedge, and the one over Shanghai Street.
  const {P,NT}=S.MALL;for(let i=0;i<70;i++){const t=.05+.9*r(),b=.4+1.8*r();R.clump(P[0]+(NT[0]-P[0])*t+b,P[1]+(NT[1]-P[1])*t-b*.55,P[2]+(NT[2]-P[2])*t,r()<.5?"big":"lance",.6+.5*r(),{count:2,tint:[.6,.7,.5],seed:i});}
  for(let i=0;i<34;i++){const z=26+15*r();R.clump(-9.5+.4*r(),15.2,z,"big",.5+.4*r(),{count:2,tint:[.6,.7,.5],seed:i});}
  bed(R,18.6,28.5,20.4,35.0,12.4,.7,5);
  R.plant("roofs");
  for(const z of [56.8,59.6,62.4,-40,-46,-52,-58,-64,-70]) G.broadleaf(-1.9,.66,z,z<0?1.9:1.25,{kind:"shrub",spread:1.3,seed:z|0});
  G.plant("planters");
  // Dark, rough bark, as in the shade of the photographs.
  ground.traverse(o=>{if(/^garden_.*_wood$/.test(o.name)){o.material=o.material.clone();o.material.color.set(0x7d6a5c);o.material.bumpScale=4;}});
};
