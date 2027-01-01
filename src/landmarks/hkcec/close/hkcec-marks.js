// What stands for itself close by: the centre's bird on two stone walls, the restaurant's name on the lowest terrace, and
// 香港回歸祖國紀念碑, the monument on the west side of the promenade.
((window.HKCEC_WING=window.HKCEC_WING||{}).close=window.HKCEC_WING.close||{}).marks=K=>{
  const{T,hk,mat,body,box,tube,square:g,pi}=K;
  // ---- the bird: two thin curved wings over three bars, in metal, held off the stone. One unit is its whole width.
  // Places and sizes from the official 3D model; the shape from photographs of March 2021 and February 2026.
  const metal=mat("#c3c8c8",.32,.55),back=mat("#4b4e4f",.7,.1);
  const wing=draw=>{const s=new T.Shape();draw(s);return s;},wings=[
    wing(s=>{s.moveTo(0,-.006);s.bezierCurveTo(.10,.015,.19,.128,.31,.128);s.bezierCurveTo(.41,.128,.465,.07,.515,-.022);s.bezierCurveTo(.455,.045,.40,.078,.31,.078);s.bezierCurveTo(.20,.078,.11,.002,0,-.006);}),
    wing(s=>{s.moveTo(.50,-.035);s.bezierCurveTo(.545,.13,.63,.262,.745,.262);s.bezierCurveTo(.88,.262,.965,.15,1,.015);s.bezierCurveTo(.945,.13,.87,.198,.765,.198);s.bezierCurveTo(.66,.198,.58,.09,.50,-.035);})];
  const bird=(path,start,width,y)=>{const q=K.along(path,.4),place=(u,v,d)=>{const s=start+u*width;let i=1;while(i<q.length-1&&q[i][2]<s)i++;const[a,b]=[q[i-1],q[i]],l=b[2]-a[2]||1,f=(s-a[2])/l,nx=-(b[1]-a[1])/l,nz=(b[0]-a[0])/l;return[a[0]+(b[0]-a[0])*f+nx*d,y+v*width,a[1]+(b[1]-a[1])*f+nz*d];};
    const bend=(geo,k)=>{const p=geo.getAttribute("position");for(let i=0;i<p.count;i++)p.setXYZ(i,...place(p.getX(i),p.getY(i),p.getZ(i)));const o=geo.index?geo.toNonIndexed():geo;o.computeVertexNormals();const t=new T.Mesh(o,k);t.castShadow=true;body.add(t);};
    for(const w of wings){const o=new T.ExtrudeGeometry(w,{depth:.2,bevelEnabled:false,curveSegments:22});o.translate(0,0,.14);bend(o,metal);}
    for(const v of[-.085,-.115,-.145]){const o=new T.BoxGeometry(.80,.019,.14,24,1,1);o.translate(.51,v,.22);bend(o,metal);}
    for(const u of[.16,.38,.62,.86]){const o=new T.BoxGeometry(.012,.085,.1);o.translate(u,-.115,.1);bend(o,back);}};
  bird([[-92.3,54.5],[-91.1,59],[-89.2,62.3],[-86.3,65.3],[-80.9,68.9]],3.5,10.9,23);
  bird([[-73.9,-79.9],[-77.5,-79.5],[-85.1,-77.7]],3.3,6.6,22.6);

  // ---- the restaurant, February 2026: white on green. Its seal is left out.
  {const a=Math.atan2(-.53,.85),L=window.HK_PROPS.lettering({hk,seed:"hkcec-marks"},K.detail),o=new T.Group();o.position.set(-73.75+Math.sin(a)*.062,9.7,75.72+Math.cos(a)*.062);o.rotation.y=a;body.add(o);
    L({text:"江南川",font:"'PingFang HK','Noto Sans TC',sans-serif",weight:500,at:[.42,.22,0],height:.5,width:1.52,depth:.03,off:.01,colour:"#f2f3ea",turn:0});
    L({text:"LOTUS & SPICE",font:"'Gill Sans','Trebuchet MS',sans-serif",weight:600,at:[.42,-.36,0],height:.17,width:1.5,depth:.03,off:.01,colour:"#f2f3ea",turn:0});L.finish(o);}

  // ---- the monument. Where it stands: its square head on the satellite picture, within 2 m of rays from three photographs. A round shaft of thin rings of
  // dark stone, a plain foot, a few pale rings, and a wide head of green bronze with leaves.
  const X=41.7,Z=131.4,dark=mat("#2b2a2b",.55,.05),foot=mat("#242324",.35,.05),light=mat("#8c8a84",.6,.05),green=mat("#7ea394",.6,.25);
  const lathe=(pts,k,n=40)=>{const o=new T.Mesh(new T.LatheGeometry(pts.map(q=>new T.Vector2(...q)),n),k);o.position.set(X,0,Z);o.castShadow=o.receiveShadow=true;g.add(o);return o;};
  lathe([[0,0],[1.12,0],[1.12,.35],[1.0,.42],[.98,2.5],[0,2.5]],foot);
  {const q=[];for(let i=0;i<150;i++){const y=2.5+i*.1227,r=.95-.11*i/150;q.push([r,y],[r,y+.085],[r-.035,y+.09],[r-.035,y+.12]);}lathe(q,dark,32);}
  for(const y of[14.5,15.3,15.62,15.94])lathe([[.84,y],[.895,y],[.895,y+.07],[.84,y+.07]],light);
  {const nu=96,nv=18,p=[],ix=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const v=j/nv,a=i/nu*2*pi,e=.35+.65*Math.min(1,v*1.3),sq=1/(Math.abs(Math.cos(a))**4+Math.abs(Math.sin(a))**4)**.25,r=(v<.7?.84+.5*(v/.7)**1.7:1.34+(v-.7)*.1)*(1+(sq-1)*e*.8)*(1+.035*Math.abs(Math.sin(a*8))*Math.sin(Math.min(1,v/.85)*pi)),c=a+.45;p.push(X+Math.sin(c)*r,20.9+v*1.9,Z+Math.cos(c)*r);}
    for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i;ix.push(a,a+1,a+nu+2,a,a+nu+2,a+nu+1);}const o=new T.BufferGeometry();o.setAttribute("position",new T.Float32BufferAttribute(p,3));o.setIndex(ix);o.computeVertexNormals();const t=new T.Mesh(o,green);t.castShadow=true;g.add(t);}
  box(g,green,X,22.76,Z,2.3,.1,2.3,.45);box(g,dark,X,22.95,Z,.8,.28,.5,.4);
  // The name runs down the side that faces the square (east-north-east). Set in a Kai face; the real one is handwriting.
  {const a=Math.atan2(-.974,.225),L=window.HK_PROPS.lettering({hk,seed:"hkcec-stele"},K.detail),o=new T.Group();o.position.set(X+Math.sin(a)*.95,8.3,Z+Math.cos(a)*.95);o.rotation.y=a;g.add(o);
    L({text:"香港回歸祖國紀念碑",font:"'Kaiti TC','STKaiti','BiauKai','KaiTi',serif",weight:700,vertical:true,spacing:.1,at:[0,0,0],height:6.6,width:.62,depth:.03,off:.0,colour:"#d9b04a",turn:0});L.finish(o);}
};
