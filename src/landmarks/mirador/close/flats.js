// Finer shapes for what the flats of Mirador Mansion hang outside, used instead of the plain boxes when one looks closely.
// Drawn after photographs of the front of August 2017 and December 2014. Back against the wall at z 0, looking out along +z.
window.miradorFlats=({T,shape})=>{
  const W="#ffffff",D="#34363a",S="#8d8a82",G="#77736a",R="#8a7a66",cloth=new T.MeshStandardMaterial({color:"#ffffff",roughness:.95,side:T.DoubleSide});
  const casing=new T.MeshStandardMaterial({color:"#ffffff",roughness:.62,metalness:.05,vertexColors:true}),sheet=new T.MeshStandardMaterial({color:"#ffffff",roughness:.85,metalness:.08,side:T.DoubleSide,vertexColors:true});
  // a thin strip seen from one side only: [x0,x1,y0,y1,z] facing out, or on the cheek x facing sideways
  const strip=(x0,x1,y0,y1,z)=>{const g=new T.PlaneGeometry(x1-x0,y1-y0);g.translate((x0+x1)/2,(y0+y1)/2,z);return g;},cheek=(x,y0,y1,z0,z1)=>{const g=new T.PlaneGeometry(z1-z0,y1-y0);g.rotateY(Math.sign(x)*Math.PI/2);g.translate(x,(y0+y1)/2,(z0+z1)/2);return g;};
  const row=(n,f)=>Array.from({length:n},(_,i)=>f(i,n));
  const bend=(points,r,seg=14,round=7)=>new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),seg,r,round,false);
  const rod=(a,b,r)=>{const p=new T.Vector3(...a),q=new T.Vector3(...b),g=new T.CylinderGeometry(r,r,p.distanceTo(q),3,1,true);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),q.clone().sub(p).normalize()));g.translate(...p.lerp(q,.5).toArray());return g;};

  // Window unit: louvres in both cheeks and the top, the coil behind a grid at the outer end.
  // Nothing is drawn on the side against the wall. [x0,x1,y0,y1,z0,z1,colour] without its back:
  const lid=(x0,x1,y0,y1,z0,z1,c)=>{const up=(y,s)=>{const g=new T.PlaneGeometry(x1-x0,z1-z0);g.rotateX(-s*Math.PI/2);g.translate((x0+x1)/2,y,(z0+z1)/2);return [g,c];},side=(x,s)=>{const g=new T.PlaneGeometry(z1-z0,y1-y0);g.rotateY(s*Math.PI/2);g.translate(x,(y0+y1)/2,(z0+z1)/2);return [g,c];};return [[strip(x0,x1,y0,y1,z1),c],up(y1,1),up(y0,-1),side(x0,-1),side(x1,1)];};
  const ac=()=>shape([
    ...lid(-.31,.31,-.21,.21,-.1,.52,W),[strip(-.285,.285,-.165,.165,.524),"#55544f"],...row(6,i=>[strip(-.285,.285,-.15+i*.054,-.12+i*.054,.529),"#a5a298"]),...row(3,i=>[strip(-.16+i*.15,-.145+i*.15,-.165,.165,.533),S]),
    ...[-1,1].flatMap(s=>row(4,i=>[cheek(s*.314,-.11+i*.06,-.08+i*.06,.14,.44),"#6b6962"]))]);
  // Condenser: a round fan behind a wire guard, louvred cheek, two steel angles under it.
  const split=(arms=true)=>{
    const cx=-.09,round=(a,b,z)=>new T.RingGeometry(a,b,14,1).translate(cx,0,z);
    return shape([...lid(-.41,.41,-.28,.28,.1,.415,W),[new T.CircleGeometry(.225,14).translate(cx,0,.42),D],[round(.21,.238,.43),"#d9d6cc"],[round(.12,.128,.428),S],[new T.CircleGeometry(.05,6).translate(cx,0,.434),S],
      ...row(3,i=>[new T.PlaneGeometry(.44,.009).rotateZ(i*Math.PI/3+.2).translate(cx,0,.43),S]),[strip(.2,.36,.12,.2,.42),"#bfbcb2"],...row(4,i=>[cheek(.414,-.2+i*.09,-.165+i*.09,.16,.36),"#6b6962"]),
      ...lid(-.36,-.31,-.33,-.29,0,.52,G),...lid(.31,.36,-.33,-.29,0,.52,G),...arms?[-.335,.335].map(x=>[rod([x,-.62,.01],[x,-.32,.46],.014),G]):[]]);
  };
  // Corrugated sheets side by side, each its own shade, with rust creeping in from the edges.
  const awn=()=>{
    const n=36,m=2,p=[],c=[],q=(x,z)=>{const k=Math.floor((x+.5)*6);return .78+.22*Math.abs(Math.sin(k*12.9))-.24*Math.pow(z,3)*Math.abs(Math.sin(x*23+k))-.12*Math.abs(Math.sin(x*61+z*7));},y=x=>.008*Math.cos((x+.5)*Math.PI*18)+.006*Math.sin(x*40);
    for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=-.5+i/n,b=-.5+(i+1)/n,z0=j/m,z1=(j+1)/m;for(const [x,z] of [[a,z0],[a,z1],[b,z1],[a,z0],[b,z1],[b,z0]]){p.push(x,y(x)-.03*z*z,z);const v=q(x,z);c.push(v,v*(.94-.1*z),v*(.88-.2*z));}}
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("color",new T.Float32BufferAttribute(c,3));g.computeVertexNormals();return g;
  };
  // One steel arm under an awning, with a tie back to the wall below.
  const strut=()=>shape([[-.02,.02,-.055,-.02,0,1,W],[rod([0,-.62,.02],[0,-.05,.85],.014),W]]);
  const elbow=()=>shape([[bend([[0,0,-.06],[0,0,.1],[0,-.03,.19],[0,-.12,.23],[0,-.36,.23]],.056,7,7),W],[new T.CylinderGeometry(.063,.063,.03,8,1,true).translate(0,-.35,.23),"#cfcfca"]]);
  const rack=()=>shape([...[-1.48,0,1.48].flatMap(x=>[[rod([x,0,0],[x,0,1.1],.014),G],[rod([x,-.45,0],[x,-.02,.8],.01),G]]),...[.3,.62,.95,1.08].map((z,i)=>[rod([-1.7+i*.05,.02,z],[1.7-i*.09,.02+(i%2)*.02,z],.013),i%2?"#a58f62":"#b9bab8"])]);
  // A cloth that hangs in folds; a shirt and a pair of trousers cut from the same.
  const fold=(outline)=>{const p=[],n=6,m=3;const q=(u,v)=>{const [l,r]=outline(v);const x=l+(r-l)*u;return [x,-v+.02*Math.sin(u*9),.035*Math.sin(u*14+v*2)*(0.3+v)];};
    for(let i=0;i<n;i++)for(let j=0;j<m;j++){const a=i/n,b=(i+1)/n,c=j/m,d=(j+1)/m;p.push(...q(a,c),...q(a,d),...q(b,d),...q(a,c),...q(b,d),...q(b,c));}
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.computeVertexNormals();return g;};
  const cage=()=>shape([...row(15,i=>[rod([-1.4+i*.2,-1,.8],[-1.4+i*.2,.78,.8],.012),W]),...[-1,-.4,.2,.78].flatMap(y=>[[rod([-1.42,y,.8],[1.42,y,.8],.016),W],[rod([-1.4,y,0],[-1.4,y,.8],.014),W],[rod([1.4,y,0],[1.4,y,.8],.014),W]]),[-1.4,1.4,-1.05,-1,0,.8,W],[-1.5,1.5,.78,.81,-.05,.98,"#d8dcd6"],[-.9,-.3,-1,-.62,.2,.6,"#b7a58a"],[.2,.55,-1,-.5,.15,.6,"#7f98ad"]]);
  const leaf=()=>{const p=[];for(let i=0;i<26;i++){const a=i*2.4,h=(i/26-.3)*.5,r=.12+.2*((i*7)%5)/5,x=Math.cos(a)*r,z=Math.sin(a)*r,w=.07;p.push(x-w,h,z,x+w,h+.03,z+.03,x*1.7,h+.12-r*.3,z*1.7);}const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("color",new T.Float32BufferAttribute(p.map((_,i)=>.7+.3*((Math.floor(i/9)*5)%7)/7),3));g.computeVertexNormals();return g;};
  const sash=()=>shape([[0,.045,-.62,.62,-.02,.02,W],[.475,.52,-.62,.62,-.02,.02,W],[.045,.475,.575,.62,-.02,.02,W],[.045,.475,-.62,-.575,-.02,.02,W],[.045,.475,-.575,.575,-.003,.003,"#7e9596"],[.4,.44,-.05,.05,.02,.05,D]]);
  const dish=()=>shape([[new T.SphereGeometry(.62,16,5,0,Math.PI*2,0,.72).rotateX(-Math.PI/2).translate(0,0,-.05),W],[rod([0,-.4,.02],[0,0,.42],.02),G],[rod([0,-.3,.55],[0,0,1],.01),G],[-.04,.04,-.04,.04,.96,1.06,D]]);
  // Shapes that stand behind lit glass: their light and shade is painted on, lighter above and in front.
  const lamplit=new T.MeshBasicMaterial({color:"#ffffff",vertexColors:true}),baked=parts=>{const g=shape(parts),n=g.attributes.normal,c=g.attributes.color;for(let i=0;i<n.count;i++){const k=Math.min(1,.7+.22*n.getY(i)+.14*n.getZ(i)-.1*Math.abs(n.getX(i)));c.setXYZ(i,c.getX(i)*k,c.getY(i)*k,c.getZ(i)*k);}return g;};
  const lathe=(points,seg,flat=1)=>new T.LatheGeometry(points.map(p=>new T.Vector2(...p)),seg).scale(1,1,flat);
  return {
    lit:[lamplit,()=>baked([[-.5,.5,-.5,.5,-.5,.5,W]])],bust:[lamplit,()=>baked([[lathe([[.1,0],[.135,.09],[.12,.145],[.05,.18],[.04,.255],[.001,.26]],8,.5),W]])],
    torso:[lamplit,()=>baked([[lathe([[.15,0],[.17,.08],[.135,.25],[.18,.48],[.19,.58],[.07,.65],[.05,.74],[.001,.76]],9,.66),W]])],bottle:[lamplit,()=>baked([[lathe([[.037,0],[.037,.18],[.014,.225],[.014,.3],[.001,.301]],6),W]])],
    ac:[casing,ac],split:[casing,split],awn:[sheet,awn],elbow:[casing,elbow],rack:[casing,rack],cage:[casing,cage],leaf:[sheet,leaf],sash:[casing,sash],dish:[casing,dish],
    strut:[casing,strut],
    // a tall condenser with two fans, 0.95 by 1.35 m
    still:[casing,()=>split(false)],                          // the same without arms, for a rack
    duo:[casing,()=>{const at=(g,y)=>g.translate(-.09,y,0),fan=y=>[[at(new T.CircleGeometry(.29,18),y).translate(0,0,.402),D],[at(new T.RingGeometry(.275,.305,18,1),y).translate(0,0,.41),"#dad7cd"],[at(new T.RingGeometry(.15,.16,18,1),y).translate(0,0,.408),S],[at(new T.CircleGeometry(.06,8),y).translate(0,0,.409),"#8f8c84"],...row(4,i=>[at(new T.PlaneGeometry(.57,.01).rotateZ(i*Math.PI/4+.2),y).translate(0,0,.41),S])];
      return shape([...lid(-.475,.475,-.675,.675,.03,.4,W),...fan(.33),...fan(-.31),[strip(.27,.43,.42,.54,.403),"#bfbcb2"],...row(9,i=>[cheek(.479,-.55+i*.13,-.5+i*.13,.08,.34),"#6b6962"])]);}],
    arm:[casing,()=>shape([[-.27,-.24,-.03,0,0,.55,W],[.24,.27,-.03,0,0,.55,W],[rod([-.255,-.34,.01],[-.255,-.02,.5],.011),W],[rod([.255,-.34,.01],[.255,-.02,.5],.011),W]])],
    // the white drain hose that hangs from a unit and curls back to the wall
    hose:[casing,()=>shape([[bend([[0,0,.38],[.02,-.12,.4],[.1,-.42,.3],[.18,-.72,.12],[.14,-.95,.04]],.011,7,3),W]])],
    trunk:[casing,()=>shape([[bend([[0,-.2,.25],[.12,-.1,.22],[.16,.1,.08],[.14,.5,.05],[.05,.95,.05]],.028,5,4),W]])],
    collar:[casing,()=>shape([[new T.CylinderGeometry(.1,.1,.05,6,1,true,-Math.PI/2,Math.PI),W],[strip(-.13,.13,-.02,.02,.02),W]])],
    branch:[casing,()=>shape([[bend([[.42,.02,0],[.2,.01,0],[.08,-.05,.02],[.01,-.2,.04]],.036,5,4),W]])],
    // a cable that sags along the wall, one metre wide
    wire:[casing,()=>shape([[bend([[0,0,0],[.25,-.18,.02],[.5,-.24,.02],[.8,-.12,.02],[1,.05,0]],.009,7,3),W]])],
    shirt:[cloth,()=>fold(v=>v<.3?[-.5,.5]:[-.31,.31])],trouser:[cloth,()=>fold(v=>[-.26-.04*v,.26+.04*v])],
    wear:[cloth,()=>fold(()=>[-.5,.5])]
  };
};
