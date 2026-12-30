// The Mira, near: the swaying fins one by one.
window.TheMiraClose=k=>{
  const {M,face,K,podium,FIN,sway}=k;
  // Each fin is a plate 40 mm thick, cut in waves along its outer edge.
  for(const [a,b,y0,y1,low] of FIN){const n=Math.round((b-a)/.23),ny=low?9:28,h=.021;
    for(let i=0;i<=n;i++){const u=a+(b-a)*i/n;for(let j=0;j<ny;j++){const p=y0+(y1-y0)*j/ny,q=y0+(y1-y0)*(j+1)/ny,d0=sway(u,p,low),d1=sway(u,q,low);
      face(podium,M.fin,[K.at(u+h,p,d0),K.at(u-h,p,d0),K.at(u-h,q,d1),K.at(u+h,q,d1)]);
      face(podium,M.fin,[K.at(u-h,p,d0),K.at(u-h,p,0),K.at(u-h,q,0),K.at(u-h,q,d1)]);face(podium,M.fin,[K.at(u+h,p,0),K.at(u+h,p,d0),K.at(u+h,q,d1),K.at(u+h,q,0)]);}}}
};
