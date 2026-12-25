// Verandah arch of the Red Brick House, laid out from the photographs of 17 February 2012 and 26 October 2022: a flat
// segmental opening 1.83 m wide that rises .40 m, one ring of bricks on edge, a thin label over it, and a pointed
// granite stone that two neighbouring arches share. y = 0 is the springing, z = 0 the face of the wall.
window.ymtBrickArch=T=>{
  const H=.915,RISE=.40,R=(H*H+RISE*RISE)/(2*RISE),YC=RISE-R,A=Math.asin(H/R),E=1.165,TOP=.74,DEEP=.46,RING=.225;
  const at=(r,a)=>[r*Math.sin(a),YC+r*Math.cos(a)],join=list=>{const p=[],n=[];for(const g of list){const q=g.index?g.toNonIndexed():g;p.push(...q.attributes.position.array);n.push(...q.attributes.normal.array);}
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("normal",new T.Float32BufferAttribute(n,3));return g;};
  const cut=(pts,z0,z1)=>{const s=new T.Shape(pts.map(p=>new T.Vector2(...p))),g=new T.ExtrudeGeometry(s,{depth:z1-z0,bevelEnabled:false,curveSegments:1});g.translate(0,0,z0);return g;};
  const inner=Array.from({length:25},(_,i)=>at(R,-A+2*A*i/24));
  const wall=cut([[-E,0],...inner,[E,0],[E,TOP],[-E,TOP]],-DEEP,0),n=25,ring=[],label=[];
  for(let i=0;i<n;i++){const a=-A+2*A*i/n+.0035,b=-A+2*A*(i+1)/n-.0035;ring.push(cut([at(R,a),at(R,b),at(R+RING,b),at(R+RING,a)],-.02,.010));}
  for(let i=0;i<16;i++){const a=-A+2*A*i/16,b=-A+2*A*(i+1)/16;label.push(cut([at(R+RING+.006,a),at(R+RING+.006,b),at(R+RING+.062,b),at(R+RING+.062,a)],-.02,.034));}
  const k=E-H,q=at(R+RING,A),t=E-q[0];
  const stone=cut([[-k,-.17],[k,-.17],[k,0],[t,q[1]],[0,q[1]+.07],[-t,q[1]],[-k,0]],-DEEP+.02,.014);
  return{wall,ring:join(ring),label:join(label),stone,R,YC,H,RISE};
};
