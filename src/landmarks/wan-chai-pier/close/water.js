// Only the single model has its own harbour and a plain floor ashore; on the map both belong to the districts.
window.WAN_CHAI_PIER_WATER=({T,hk,S,sea})=>{
  const quay=new T.Group();quay.name="wan-chai-pier_studio_only_ground";sea.add(quay);
  const put=(k,x0,x1,y0,y1,z0,z1)=>{const q=new T.Mesh(new T.BoxGeometry(x1-x0,y1-y0,z1-z0),k);q.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);quay.add(q);};
  const stone=new T.MeshStandardMaterial({color:"#77746f",roughness:.95,transparent:true}),wall=new T.MeshStandardMaterial({color:"#77746c",roughness:.95});
  hk.shader(stone,"wan-chai-quay",`vec2 qp=hkPos.xz/vec2(.9,.45);qp.x+=.5*mod(floor(qp.y),2.);vec2 qw=fwidth(qp),qe=min(fract(qp),1.-fract(qp));float qf=1.-smoothstep(.3,.9,qw.y);outgoingLight*=.82+.34*mix(.5,hkNoise(floor(qp)),qf);outgoingLight*=1.-.3*qf*max(1.-smoothstep(.01,.01+qw.x,qe.x),1.-smoothstep(.02,.02+qw.y,qe.y));diffuseColor.a*=1.-smoothstep(38.,62.,max(abs(hkPos.x),(hkPos.z-60.)));`);
  put(stone,-64,64,-.5,-.02,43.2,124);put(wall,-64,64,-4.2,-.03,43.2,43.7);
  // The harbour off Wan Chai: short green chop that mirrors the piles and the boat.
  return window.taiOReflectiveWater(T,sea,S.sea,1400,760,{center:[0,-337],resolution:[1024,640],shoreline:false,bodyTint:"#a9d3c4",reflectionStrength:.85,rippleStrength:1.7}).surface.material.uniforms;
};
