// The podium with its road passage, the car park between the towers, the deck and the red footbridge at the west end.
(window.SHUN_TAK=window.SHUN_TAK||{}).podium=K=>{
  const {T,hk,far,pi,m,B,post,bar,quad,prism,holed,sign,box,ground,body,viewer}=K,x0=-114.9,x1=124.6,z0=-14.4,z1=39.9,top=17.7,low=7.3,under=6.5;
  // Ground of the block. The street around it belongs to the district.
  B(m.brickPave,x0-.6,x1+.6,-.3,.05,12.4,z1+4.4,ground);B(m.paving,x0-.6,x1+.6,-.3,.05,z0-2.6,-9.4,ground);B(m.roadIn,x0-.4,x1+.4,-.3,.03,-9.4,12.4,ground);
  B(m.roadIn,27,37.5,.05,.09,12.4,z1-1,ground);B(m.road,27,37.5,.05,.09,z1-1,z1+4.4,ground);
  // In the viewer the block stands in a plain piece of its street; on the map the district draws that.
  if(viewer){const w=-176,e=x1+16,s=z1+16;B(m.road,w,e,-.34,-.02,z1+4.4,s,ground);B(m.road,x1+.4,e,-.34,.02,-9.4,z1+4.4,ground);
    K.S.plaza?.(K);B(m.paving,x1+.6,e,-.34,.1,z0-2.6,-9.4,ground);
    K.street?.fade([[-160,-38.6],[w,-38.6],[w,s],[e,s],[e,z0-2.6]],{surface:K.S.tarmac(hk,1.001),side:1,width:14,out:12,ends:.5,y:-.03});}
  // Sea wall under the north side.
  B(m.coping,x0-.6,x1+.6,-.05,.3,z0-3.2,z0-2.6);if(viewer){B(m.wet,x0-.6,x1+16,-6,-.3,z0-3,z0-2);B(m.coping,x1+.6,x1+16,-.05,.3,z0-3.2,z0-2.6);for(let x=x1+.4;x<x1+16;x+=1.9){B(m.rail,x-.05,x+.05,.05,1.15,z0-2.35,z0-2.25);}B(m.rail,x1,x1+16,1.1,1.2,z0-2.36,z0-2.24);}
  // ---- Upper storeys: metal panels with round windows, their lower edge folded in
  const rings=(M,list)=>list.forEach(([a,b,r,blind])=>{
    const o=new T.Matrix4().copy(M).multiply(new T.Matrix4().makeTranslation(a,b,0)),n=far?20:48,ring=(r0,r1,z)=>{const g=new T.RingGeometry(r0,r1,n,1);g.translate(0,0,z);return g;};
    K.geo(m.rim,ring(r-.02,r+.38,.12),o);const c=new T.CylinderGeometry(r+.38,r+.38,.14,n,1,true);c.rotateX(pi/2);c.translate(0,0,.05);K.geo(m.rim,c,o);
    const d=new T.CircleGeometry(r,n);d.translate(0,0,-.4);K.geo(blind?m.column:m.glassGreen,d,o);
    if(r>1){const p=new T.BoxGeometry(.42,2*r,.5);p.translate(0,0,-.15);K.geo(m.rim,p,o);}
    if(blind)for(const[u,v]of[[-1.45,1.35],[1.45,1.35],[-1.45,-1.45],[1.45,-1.45]]){const q=new T.CircleGeometry(.42,14);q.translate(u,v,-.33);K.geo(m.dark,q,o);}
  });
  {const h=[[70.2,12.6,2.95,1],[95.4,12.6,2.95],[16.2,10.5,.5]].map(([x,...q])=>[x-x0,...q]);rings(holed(m.panel,{x:x0,z:z1,w:x1-x0,y0:low,y1:top},h),h);}
  {const h=[94.5,69.4,-60.6,-98.3].map(x=>[x1-x,12.6,2.95]);rings(holed(m.panelSea,{x:x1,z:z0,turn:pi,w:x1-x0,y0:low,y1:top},h),h);}
  K.quad(m.panel,[x1,low,z1],[x1,low,z0],[x1,top,z0],[x1,top,z1]);
  const i=.75;K.quad(m.panel,[x0,under,z1-i],[x1-i,under,z1-i],[x1,low,z1],[x0,low,z1]);K.quad(m.panelSea,[x1-i,under,z0+i],[x0,under,z0+i],[x0,low,z0],[x1,low,z0]);K.quad(m.panel,[x1-i,under,z1-i],[x1-i,under,z0+i],[x1,low,z0],[x1,low,z1]);
  // Solid boxes with rooms cut out of them: the escalator hall behind the main entrance, the arcade behind the bridge door.
  const carve=(k,b,voids)=>{let list=[b];for(const v of voids)list=list.flatMap(c=>{if([0,2,4].some(a=>v[a+1]<=c[a]||v[a]>=c[a+1]))return[c];const out=[],q=[...c];for(const a of[0,2,4]){if(v[a]>q[a]){const p=[...q];p[a+1]=v[a];out.push(p);}if(v[a+1]<q[a+1]){const p=[...q];p[a]=v[a+1];out.push(p);}q[a]=Math.max(q[a],v[a]);q[a+1]=Math.min(q[a+1],v[a+1]);}return out;});for(const p of list)B(k,...p);};
  const V=K.voids={hall:[40.2,48.2,4.3,10.5,17.5,33.5],arcade:[x0+1,-93.9,6.6,10.4,29.1,32.6],turn:[-97.4,-93.9,6.6,10.4,17,29.1]},holes=Object.values(V);
  carve(m.concrete,[x0+.4,x1-i,under-.15,under+.05,z0+i,z1-i],[V.hall]);
  // A dark lining behind the wall, for the round windows and the west glass.
  carve(m.core,[x0+6,x1-1,under+.1,17,z0+4,z1-4],holes);
  // ---- West front, north to south: two bays of glass over louvres, the stone wall, glass again. Round columns
  // stand on the line of the tower's, every 12.6 m (measured on the photograph of 2013-04-25).
  const W=(k,a,b,y0,y1,za,zb)=>B(k,x0+a,x0+b,y0,y1,za,zb);
  W(m.band,0,.9,15.7,top,z0+.08,z1-.08);W(m.band,-.05,.9,6,7.2,z0,z1);W(m.band,0,.45,7.2,15.7,z0+.02,z0+.47);W(m.band,0,.9,7.2,15.7,z1-1.1,z1-.08);
  // The north end is a deep recess, open to the west only: panelled walls, dark glass at the back on both storeys, a white
  // column beside the louvres and a beam across at half height (2020-03, 2026-11).
  const back=-10.7,in_=z0+.47;W(m.panelSea,.45,3.7,7.1,15.75,z0+.1,in_);W(m.panelSea,3.6,3.8,7.1,15.75,z0+.1,back);W(m.shade,.35,3.8,7.1,15.75,back-.2,back);W(m.concreteDark,.1,3.6,7.1,7.24,in_,back);W(m.concreteDark,.1,3.6,15.6,15.75,in_,back);
  for(const[a,b]of[[7.24,10.3],[11.5,14.6]]){W(m.glassDark,3.5,3.6,a,b,in_+1.1,back-.2);for(const z of[in_+1.1,in_+2.1])W(m.shade,3.44,3.6,a,b,z-.05,z+.05);W(m.shade,3.44,3.6,b,b+.1,in_+1.05,back-.2);}
  post(m.column,x0+.95,7.2,15.7,back-.72,.5);W(m.band,.35,.85,11.02,11.5,in_,back-1.2);
  for(const[a,b]of[[-10.6,-.5],[.3,12]]){const p=[[.3,a],[.3,b-3],[1.7,b]];p.slice(1).forEach(([d,z],i)=>{const[c,y]=p[i],f=(k,o,lo,hi)=>quad(k,[x0+c+o,lo,y],[x0+d+o,lo,z],[x0+d+o,hi,z],[x0+c+o,hi,y]);f(m.glassDark,.08,11.4,15.7);f(m.louvre,0,7.2,11.15);f(m.band,-.12,11.05,11.45);quad(m.band,[x0+c-.12,11.45,y],[x0+d-.12,11.45,z],[x0+d+.1,11.45,z],[x0+c+.1,11.45,y]);});W(m.band,.3,1.6,7.2,15.7,a-.02,a+.05);W(m.dark,2.2,2.4,7.2,15.7,a,b);}
  W(m.band,.1,.9,7.2,15.7,-.5,.3);
  prism(m.stone,[[x0+1.6,12.4],[x0-.35,13.9],[x0-.35,22.4],[x0+1.6,24.3],[x0+4,24.3],[x0+4,12.4]],.05,15.75);
  prism(m.band,[[x0+1.4,12.2],[x0-.5,13.8],[x0-.5,22.5],[x0+1.4,24.5],[x0+3,24.5],[x0+3,12.2]],6,7.15);
  // The stone rises through the deck in a slope.
  prism(m.stone,[[x0-.1,13.8],[x0-.1,16],[x0+4,16],[x0+4,13.8]],top,20);prism(m.stone,[[x0-.1,16],[x0-.1,20.2],[x0+4,20.2],[x0+4,16]],top,(x,z)=>20+(z-16)*.93);prism(m.stone,[[x0-.1,20.2],[x0-.1,22.4],[x0+1.8,24.3],[x0+4,24.3],[x0+4,20.2]],top,23.9);
  const eye=(z,y,r,out=.35)=>{for(const[k,q,d]of[[m.frame,r+.07,.05],[m.eye,r,.12]]){const g=new T.CylinderGeometry(q,q,.12,far?14:30);g.rotateZ(pi/2);g.translate(x0-out-d+.06,y,z);K.geo(k,g);}};
  for(const z of[15.9,20.3]){eye(z,14.75,.56);eye(z,9.45,.56);eye(z,4.45,.56);}eye(20.3,21,.56,.1);
  const green="#2f9c8a";
  sign(6.9,2.7,[x0-.42,12.2,18],-pi/2,(c,w,h)=>{c.fillStyle=green;c.textAlign="center";c.textBaseline="middle";c.font=`600 ${h*.36}px "Songti TC","Noto Serif TC",serif`;"信德中心".split("").forEach((t,j)=>c.fillText(t,w*(.23+.18*j),h*.22));c.font=`bold ${h*.32}px "Times New Roman",serif`;c.fillText("Shun Tak Centre",w/2,h*.6,w*.97);c.strokeStyle="#4a5a68";c.lineWidth=h*.03;c.beginPath();for(let x=0;x<=w;x+=3)c.lineTo(x,h*.87+Math.sin(x/w*2*pi*21)*h*.03);c.stroke();},{px:90});
  for(const z of[0,12.6,25.5,38.4])post(m.column,x0+1.1,.05,15.7,z-.1,.6);
  // The glass south of the stone stands forward in a bay with slanting returns, two storeys with a pale band between.
  {const p=[[2.9,26.2],[.15,27.7],[.15,29.2],[.15,32.5],[.15,35.7],[2.9,37.2]];p.slice(1).forEach(([d,z],i)=>{const[c,y]=p[i],f=(k,o,lo,hi)=>quad(k,[x0+c+o,lo,y],[x0+d+o,lo,z],[x0+d+o,hi,z],[x0+c+o,hi,y]);if(i!==2)f(m.bay,0,7.2,10.4);f(m.bay,0,10.95,15.7);f(m.white,-.2,10.3,11);quad(m.white,[x0+c-.2,11,y],[x0+d-.2,11,z],[x0+d,11,z],[x0+c,11,y]);quad(m.white,[x0+c,10.3,y],[x0+d,10.3,z],[x0+d-.2,10.3,z],[x0+c-.2,10.3,y]);
      const l=Math.hypot(d-c,z-y),n=Math.max(1,Math.round(l/1.25));for(let j=0;j<=n;j++){const t=j/n,x=x0+c+(d-c)*t-.04,q=y+(z-y)*t;B(m.shade,x-.025,x+.025,11,15.7,q-.02,q+.02);if(i!==2)B(m.shade,x-.025,x+.025,7.2,10.35,q-.02,q+.02);}});}
  W(m.dark,3.2,3.4,10.3,15.7,24.3,z1-1);W(m.dark,3.2,3.4,7.2,10.3,24.3,29.1);W(m.dark,3.2,3.4,7.2,10.3,32.7,z1-1);
  // Louvres in the white return at the south-west corner.
  for(const[a,b]of[[11.6,14.8],[7.9,11.2]])B(m.louvre,-107.4,-105.2,a,b,z1+.02,z1+.14);
  // Road entrance with its two boards.
  // Above, between and behind the boards it is black: the first hangs well under the waist band.
  W(m.dark,1.22,1.3,4.2,6.05,z0+.7,12.3);W(m.dark,1.75,1.85,3.9,5.7,.5,12.3);W(m.dark,.9,1.3,6,6.06,z0+.7,12.3);
  W(m.board,.5,.8,4.27,5.5,z0+.7,12.3);W(m.board,1.3,1.6,3.15,4.05,.5,12.3);
  sign(25.6,1.14,[x0+.47,4.89,-.9],-pi/2,(c,w,h)=>{
    c.textBaseline="middle";const t=(s,x,y,q,k="#37a0a2")=>{c.fillStyle=k;c.font=`${/[a-z]/.test(s)?400:500} ${h*q}px Arial,"PingFang TC","Noto Sans TC",sans-serif`;c.fillText(s,w*x,h*y);};
    const arrow=(x,a)=>{c.save();c.translate(w*x,h*.5);c.rotate(a);c.strokeStyle="#4a63a8";c.lineWidth=h*.09;c.beginPath();c.moveTo(0,h*.3);c.lineTo(0,-h*.3);c.moveTo(-h*.2,-h*.08);c.lineTo(0,-h*.3);c.lineTo(h*.2,-h*.08);c.stroke();c.restore();},rule=x=>{c.fillStyle="#4a63a8";c.fillRect(w*x,h*.2,h*.05,h*.6);};
    c.fillStyle="rgba(70,80,86,.45)";for(let j=1;j<11;j++)c.fillRect(w*j/11,0,h*.012,h);arrow(.025,0);t("招商局大廈",.05,.36,.4);t("China Merchants Tower",.05,.75,.23);rule(.205);t("卸貨區",.25,.36,.4);t("Loading & Unloading Bay",.25,.75,.23);arrow(.42,0);rule(.45);t("旅遊巴上落客區",.47,.36,.4);t("Coach Pick Up / Drop Off",.47,.75,.23);arrow(.63,0);rule(.655);t("的士",.675,.36,.4);t("Taxi",.675,.75,.23);arrow(.735,pi/4);rule(.76);t("西座/私家車",.785,.36,.4);t("West Tower / Private Car",.785,.75,.23);
    c.fillStyle="#f2f4f4";c.strokeStyle="#4a63a8";c.lineWidth=h*.06;c.beginPath();c.roundRect(w*.94,h*.14,h*.74,h*.72,h*.1);c.fill();c.stroke();c.fillStyle="#4a63a8";c.font=`bold ${h*.62}px sans-serif`;c.fillText("P",w*.94+h*.16,h*.52);
  },{px:80});
  sign(11.2,.86,[x0+1.27,3.6,6.4],-pi/2,(c,w,h)=>{c.fillStyle="rgba(70,80,86,.4)";for(let j=1;j<5;j++)c.fillRect(w*j/5,0,h*.012,h);c.textBaseline="middle";
    // Raised letters: their side, then their face.
    for(const[o,k]of[[.035,"#0f6a70"],[.018,"#147a80"],[0,"#23a0a5"]]){c.fillStyle=k;c.font=`900 ${h*.7}px "Songti TC","Noto Serif TC",serif`;c.fillText("港澳碼頭",w*.02+h*o,h*(.53+o),w*.27);c.font=`bold ${h*.7}px Arial,sans-serif`;c.fillText("Macau Ferry Terminal",w*.32+h*o,h*(.54+o),w*.66);}});
  // ---- Street level: the road runs through from west to east, taxis and coaches on its south side
  B(m.ceiling,x0+2,x1-1.5,5.55,5.7,z0+1.6,11);
  for(let x=x0+4;x<x1-4;x+=far?9:4.5)for(const z of[-7.6,-3.4,2.2,6.2,9.8]){
    // At the west mouth the tubes lie across the road (November 2026).
    if(x<-62&&!far){if(z!==9.8)B(m.lamp,x-.05+z%2,x+.05+z%2,5.34,5.42,z-.7,z+.7);}else B(m.lamp,x-1.2,x+1.2,5.4,5.5,z-.07,z+.07);}
  // The far end closes: a dropped beam and the wall where the road bends away.
  B(m.shade,112,112.4,3.9,5.6,z0+2,12.4);B(m.shade,112,112.4,.05,5.6,3.2,12.4);B(m.core,x1-2.2,x1-2,.05,5.6,-9.4,3.2);
  for(let x=63.6;x>x0+8;x-=12.6)post(m.column,x,.05,under,-10.6,.5);for(const x of[76.2,88.8,101.4,113.5])post(m.column,x,.05,under,-10.6,.5);post(m.column,x0+1.2,.05,under,z0+1.4,.62);
  for(const x of[-103.7,-91.3,-83.1,-74.8,-66.6,-54.5])for(const z of[.2,12.8])B(m.redIn,x-.6,x+.6,.05,5.6,z-.6,z+.6);
  for(const x of[63.6,76.2,88.8,101.4])for(const z of[-.2,12.8])B(m.redIn,x-.6,x+.6,.05,5.6,z-.6,z+.6);
  // North side: ribbed wall with gaps to the water.
  {const a=x0+2.5,b=-101,k=m.ribWest;B(k,a,a+.2,.05,5.6,z0+1.7,-9.5);B(k,a,b,.05,5.6,-9.7,-9.5);B(m.frame,a-.04,a,.05,2.3,-12.35,-10.65);for(const z of[-12.27,-11.48])B(m.doorWest,a-.07,a-.03,.08,2.22,z,z+.76);}
  for(const[a,b]of[[-112,-101],[-92,-68],[-60,-47],[-38,-14],[-6,14],[22,46],[52,74],[84,120]])B(m.ribbed,a,b,.05,5.6,z0+1.7,z0+1.9);
  for(let x=x0+4;x<x1;x+=far?8.4:4.2)B(m.rail,x-.05,x+.05,.05,1.15,z0-2.35,z0-2.25);B(m.rail,x0,x1,1.1,1.2,z0-2.36,z0-2.24);
  // South side of the road: lit shopfronts and lift lobbies between white walls.
  for(const[a,b,k]of[[-112,-96,m.hall],[-96,-70,m.shop],[-70,-52,m.hall],[-52,-18,m.shop],[-18,-4,m.hall],[-4,26,m.shop],[39,52,m.hall],[52,78,m.shop],[78,98,m.hall],[98,122,m.shop]]){B(k,a,b,.05,k===m.shop?3.05:5.6,14.8,15.1);if(k===m.shop){B(m.hall,a,b,3.05,5.6,14.7,15.1);for(let x=a;x<=b+.1;x+=(b-a)/Math.round((b-a)/4.2)){B(m.hall,x-.3,x+.3,.05,3.05,14.6,14.85);}}}
  B(m.core,x0+2,26.6,.05,5.6,15.1,34.6);B(m.core,63,x1-2,.05,5.6,15.1,34.6);B(m.core,38.4,63,.05,5.6,15.1,24);
  for(const x of[26.6,38.4])B(m.ribbed,x-.12,x+.12,.05,5.6,15,38.4);
  // ---- South front at street level
  const south=(k,a,b,y0,y1,z=35.4,d=.3)=>B(k,a,b,y0,y1,z-d,z);
  south(m.brickWhite,x0+3.4,-98,.05,under,38.7,.4);{const g=new T.CylinderGeometry(.95,.95,.1,far?16:32);g.rotateX(pi/2);g.translate(-106,2.6,38.74);K.geo(m.frame,g);const q=new T.CylinderGeometry(.82,.82,.1,far?16:32);q.rotateX(pi/2);q.translate(-106,2.6,38.78);K.geo(m.porthole,q);B(m.frame,-106.05,-105.95,1.8,3.4,38.78,38.86);}
  for(const x of[-91.3,-83.1,-74.8,-66.6,-54.5,63.6,76.2,88.8,101.4])B(m.red,x-.6,x+.6,.05,under+.05,37.3,38.7);
  for(const x of[-42,-29.4,-16.8,-4.2,50.9,113.8,121])post(m.column,x,.05,under,38,.45);
  south(m.glassDark,-98,-56,.05,4.4);south(m.white,-98,-56,4.4,under);south(m.shop,-55,-20,.05,3.6);south(m.white,-55,-20,3.6,under);south(m.white,-20,14.6,.05,under);
  B(m.white,14.6,26.6,.05,under,37.6,38.9);{const g=new T.CylinderGeometry(.55,.55,.1,far?14:28);g.rotateX(pi/2);g.translate(20.2,3.9,38.95);K.geo(m.porthole,g);}
  B(m.pierGrey,27.4,37.4,3.9,5.8,38.4,38.6);for(let x=27.4;x<37.5;x+=1)B(m.shade,x-.03,x+.03,3.9,5.8,38.6,38.63);B(m.shade,27.4,37.4,4.82,4.88,38.6,38.63);for(let x=28;x<37.5;x+=1.5)B(m.lamp,x-.09,x+.09,6.02,6.2,38.5,38.68);
  // Main entrance, open to a lit hall.
  B(m.board,38.2,62.8,4.45,6,38.45,38.8);
  sign(12.4,1.35,[50.4,5.22,38.84],0,(c,w,h)=>{c.fillStyle=green;c.textBaseline="middle";c.font=`600 ${h*.52}px "Songti TC","Noto Serif TC",serif`;"信德中心".split("").forEach((t,j)=>c.fillText(t,w*(.01+.095*j),h*.4));c.font=`bold ${h*.5}px "Times New Roman",serif`;c.letterSpacing=h*.085+"px";c.fillText("Shun Tak Centre",w*.4,h*.42,w*.6);c.letterSpacing="0px";c.strokeStyle="#56616b";c.lineWidth=h*.035;c.beginPath();for(let x=0;x<=w;x+=3)c.lineTo(x,h*.84+Math.sin(x/w*2*pi*40)*h*.035);c.stroke();});
  carve(m.ceiling,[38.6,62.8,4.4,4.5,24,38.4],[V.hall]);B(m.glassGreen,39,45,.05,4.3,24,24.2);B(m.shop,45.5,57,.05,4.3,24.05,24.25);B(m.glassGreen,57.5,62.6,.05,4.3,24,24.2);
  // Escalators up through an opening to the second storey, a lit gallery with shops at the back (their fittings: close/).
  {const[a,b,,h,c,e]=V.hall,t=.12;B(m.white,a-t,a,4.4,h,c,e);B(m.white,b,b+t,4.4,h,c,e);B(m.white,a,b,4.5,h,e,e+t);B(m.white,a,b,3,h,c-t,c);B(m.ceiling,a,b,h-.1,h,c,e);B(m.deckTile,a,b,6.9,7.2,c,22.7);B(m.concrete,a,b,5.5,6.9,22.4,22.7);B(m.shop,a+.4,b-.4,7.2,9.9,c,c+.06);for(let x=a+.4;x<b;x+=2.4)B(m.frame,x-.06,x+.06,7.2,9.9,c+.06,c+.14);for(let z=c+1.5;z<e;z+=2.6)B(m.lamp,a+1,b-1,h-.2,h-.12,z-.06,z+.06);
    for(const x of[42.1,45.4]){K.bar(m.steel,[x,.0,35.9],[x,6.85,23.6],1.5,.5);}}
  south(m.white,64.2,75.6,.05,under);south(m.ribbed,76.8,88.2,.05,3.4);south(m.white,76.8,88.2,3.4,under);south(m.glassGreen,89.4,100.8,.05,3.2);south(m.white,89.4,100.8,3.2,under);south(m.glassDark,102,121.8,.05,3.3);south(m.shop,102,121.8,4.5,under);
  B(m.white,74.6,122.4,3.4,4.45,34.9,38.9);
  B(m.white,x1-1.4,x1-.8,.05,under,12,z1-1);B(m.ribbed,x1-1.2,x1-1,.05,under,z0+2,-9.6);
  // ---- Deck
  const d=17.4;B(m.deckTile,x0+.9,x1-.4,d-.35,d,z0+.4,z1-.4);
  for(const[z,s]of[[z0,1],[z1,-1]]){B(m.band,x0,x1,top-.02,top+.06,z,z+.5*s);B(m.steel,x0,x1,top+.92,top+1,z+.2*s,z+.27*s);for(let x=x0+1;x<x1;x+=far?6:2)B(m.steel,x-.03,x+.03,top,top+.95,z+.2*s,z+.27*s);}
  B(m.band,x1-.5,x1,top-.02,top+.06,z0,z1);
  for(let z=z0+.6;z<z1-1;z+=2.7){if(z>12&&z<24)continue;W(z>24||z>-2?m.edge:m.rail,.25,.33,top+.12,top+.9,z,z+2.3);W(m.steel,.22,.36,top,top+1,z+2.42,z+2.56);}W(m.steel,.22,.36,top+.95,top+1.03,z0,z1);
  for(let x=-50;x<62;x+=far?7:3.5)for(const z of[-11,-6.8,31,35.4])B(m.deckLine,x,x+1.6,d+.0,d+.05,z,z+1.6);
  for(const[a,b,c,e]of[[-50,-38,37,38.6],[-24,-10,37,38.6],[10,24,37,38.6],[40,58,37,38.6],[-112,-107,-11,-4],[-112,-107,24,34]]){B(m.concrete,a,b,d,d+.55,c,e);K.beds=(K.beds||[]).concat([[a,b,c,e,d+.55]]);}
  B(m.concrete,103.4,122.6,d,d+.6,-12.4,.8);B(m.pool,104.6,121.4,d+.6,d+.66,-11.4,-.4);
  B(m.white,106,121,d,20.6,6,20);B(m.glassGreen,105.9,106.05,d+.3,20,8,18);
  // ---- Car park between the towers: bands of concrete, open decks between them
  const cx0=-54,cx1=63,cz0=-2.7,cz1=28.7;
  for(const[a,b]of[[18.8,20.4],[21.7,23.3],[24.6,26.2],[27.5,29.2]]){for(const z of[cz0,cz1-.35])B(m.concrete,cx0,cx1,a,b,z,z+.35);B(m.concreteDark,cx0+.2,cx1-.2,a,a+.35,cz0+.3,cz1-.3);}
  B(m.core,cx0+4,cx1-4,d,29,cz0+6.5,cz1-6.5);B(m.roof,cx0,cx1,28.9,29.1,cz0+.3,cz1-.3);
  for(let x=cx0+5;x<cx1;x+=8.4)for(const z of[cz0+1.2,cz1-1.2])B(m.concreteDark,x-.35,x+.35,d,28.9,z-.35,z+.35);
  for(let x=cx0+9;x<cx1;x+=16.8)for(const y of[21.5,24.4,27.3])for(const z of[cz0+3,cz1-3])B(m.lamp,x-.8,x+.8,y-.06,y,z-.05,z+.05);
  // Ball courts on its roof, one under a pale canopy.
  B(m.court,-43,-7.2,29.1,29.25,4.2,19.7);B(m.courtPale,-37,-13.2,29.25,29.32,6.6,17.4);B(m.court,-6.6,47,29.1,29.25,4.2,19.7);for(const x of[-25.2,-7,25.2])B(m.steel,x-.05,x+.05,29.2,x<-20?30.2:32.6,4.2,19.7);
  {const n=far?6:14;for(let j=0;j<n;j++){const a=j/n,b=(j+1)/n,p=t=>[4.2+15.5*t,32+1.1*Math.sin(pi*t)];const[u,y]=p(a),[v,w]=p(b);quad(m.shed,[-6.4,y,u],[-6.4,w,v],[24.8,w,v],[24.8,y,u]);}for(let x=-6.2;x<25;x+=6.18)for(const z of[4.4,19.5])B(m.steel,x-.08,x+.08,29.2,32.1,z-.08,z+.08);}
  for(const z of[4,19.9])for(let x=-43;x<=47;x+=far?9.3:4.65)B(m.steel,x-.04,x+.04,29.2,32.6,z-.04,z+.04);for(const z of[4,19.9])B(m.steel,-43,47,32.52,32.6,z-.03,z+.03);
  // ---- Landing of the Morrison Street footbridge: the district brings its bridge to (-127.27, 34.85) in these axes,
  // deck 5.6 m, 3.4 m wide, heading (.80, -.60). From there on it is ours: landing, stair, lift, short steps, door.
  // Rail, vault and colours follow the same design (docs/walkways.md).
  const way=(pts,{w=3.4,steps}={})=>{
    // Sides meet at each bend: the normal there halves the angle and is lengthened to keep the width.
    const side=j=>{const[a,,b]=pts[j-1],[c,,e]=pts[j],l=Math.hypot(c-a,e-b);return[-(e-b)/l,(c-a)/l];},bend=pts.map((_,j)=>{const p=side(Math.max(1,j)),q=side(Math.min(pts.length-1,j+1)),k=1+p[0]*q[0]+p[1]*q[1];return[(p[0]+q[0])/k,(p[1]+q[1])/k];});
    for(let j=1;j<pts.length;j++){
      const[a,y,b]=pts[j-1],[c,v,e]=pts[j],l=Math.hypot(c-a,e-b),at=(x,y,z,s)=>{const t=((x-a)*(c-a)+(z-b)*(e-b))/(l*l),p=bend[j-1],q=bend[j];return[x+(p[0]+(q[0]-p[0])*t)*s,y,z+(p[1]+(q[1]-p[1])*t)*s];},h=w/2;
      const strip=(k,lo,hi,s0,s1)=>{const p=(x,yy,z,t,s)=>at(x,yy+t,z,s),A=[p(a,y,b,lo,s0),p(c,v,e,lo,s0),p(c,v,e,hi,s0),p(a,y,b,hi,s0)],Q=[p(a,y,b,lo,s1),p(c,v,e,lo,s1),p(c,v,e,hi,s1),p(a,y,b,hi,s1)];quad(k,...A);quad(k,Q[1],Q[0],Q[3],Q[2]);quad(k,A[3],A[2],Q[2],Q[3]);quad(k,A[1],A[0],Q[0],Q[1]);quad(k,A[0],A[3],Q[3],Q[0]);quad(k,A[2],A[1],Q[1],Q[2]);};
      strip(m.concreteDark,-.3,0,-h+.1,h-.1);for(const s of[-1,1]){strip(m.vermilion,-.75,.12,s*h,s*(h-.18));strip(m.handrail,1.02,1.12,s*(h-.12),s*(h-.2));strip(m.railing,.2,.26,s*(h-.13),s*(h-.19));strip(m.vermilion,2.62,2.8,s*(h-.05),s*(h-.2));}
      const n=Math.max(1,Math.round(l/3));for(let q=j>1?1:0;q<=n;q++)for(const s of[-1,1]){const t=q/n,x=a+(c-a)*t,yy=y+(v-y)*t,z=b+(e-b)*t,p=at(x,yy,z,s*(h-.12));B(m.vermilion,p[0]-.08,p[0]+.08,yy-.1,yy+2.7,p[2]-.08,p[2]+.08);}
      const bars=far?0:Math.round(l/.16);for(let q=0;q<bars;q++)for(const s of[-1,1]){const t=(q+.5)/bars,x=a+(c-a)*t,yy=y+(v-y)*t,z=b+(e-b)*t,p=at(x,yy,z,s*(h-.16));B(m.railing,p[0]-.012,p[0]+.012,yy+.22,yy+1.03,p[2]-.012,p[2]+.012);}
      // Curved canopy, higher in the middle.
      const c5=(far?[-1,-.5,0,.5,1]:[-1,-.8,-.55,-.28,0,.28,.55,.8,1]).map(t=>t*(h+.35)),r=s=>2.78+.62*(1-(s/(h+.35))**2);for(const s of[-h-.35,h+.35])quad(m.canopy,at(a,y+2.7,b,s),at(c,v+2.7,e,s),at(c,v+2.8,e,s),at(a,y+2.8,b,s));
      if(!far){const q=Math.max(1,Math.round(l/1.25));for(let i=0;i<q;i++){const t=(i+.5)/q,x=a+(c-a)*t,g=y+(v-y)*t,z=b+(e-b)*t;let o;for(let j=0;j<=6;j++){const w=(h+.33)*(j/3-1),p=at(x,g+r(w)-.07,z,w);if(o)bar(m.rib,o,p,.07,.12);o=p;}if(i%3===1){const f=1.3/l;bar(m.lamp,at(a+(c-a)*(t-f/2),y+(v-y)*(t-f/2)+3.1,b+(e-b)*(t-f/2),h*.45),at(a+(c-a)*(t+f/2),y+(v-y)*(t+f/2)+3.1,b+(e-b)*(t+f/2),h*.45),.09);}}}
      if(steps){
        if(!far){const q=Math.max(1,Math.round(Math.abs(v-y)/.165)),turn=Math.atan2(b-e,c-a);for(let i=0;i<q;i++){const t=(i+.5)/q,g=y+(v-y)*(i+1)/q;box(body,m.concreteDark,a+(c-a)*t,g-.12,b+(e-b)*t,l/q+.02,.24,w-.3,turn);box(body,m.linePaint,a+(c-a)*(i+.1)/q,g+.004,b+(e-b)*(i+.1)/q,.05,.01,w-.3,turn);}}}for(let q=1;q<c5.length;q++){const s=c5[q-1],t=c5[q];quad(m.canopy,at(a,y+r(s),b,s),at(c,v+r(s),e,s),at(c,v+r(t),e,t),at(a,y+r(t),b,t));}
    }
  };
  const y=5.6,up=7.2;
  // In the viewer a piece of the bridge itself, on the district's own line, with its stair to the street.
  if(viewer){way([[-143.2,y,39.9],[-141.5,y,39.7],[-131.58,y,38.07],[-127.27,y,34.85]]);way([[-159.3,.1,39.7],[-143.2,y,39.9]],{w:2,steps:1});
    for(const[x,z]of[[-133,38.4],[-142.2,39.8]]){post(m.white,x,.05,4.9,z,.72);for(let v=.4;v<4.4;v+=1.5)post(m.vermilion,x,v,v+.75,z,.76);}post(m.column,-150.8,.05,2.2,39.8,.4);}
  // Stair on its curve down to the street (map record 805804608).
  way([[-123,.1,21],[-124.6,.75,21.4],[-126.1,1.4,22.1],[-127.1,1.95,23.1],[-127.9,2.6,24.5],[-128.2,3.3,26.3],[-128,4,28],[-126.9,4.8,29.7],[-125.3,y,31]],{w:2,steps:1});post(m.column,-128,.05,2.9,25.6,.34);
  // Landing at the bridge's level, open to bridge, stair, lift and steps, railed elsewhere.
  const land=[[-128.23,33.56],[-125.93,31.78],[-124.67,30.22],[-123.9,29.5],[-121.3,29.5],[-121.3,32.8],[-121.8,34.4],[-121.8,37.4],[-125.4,37.4],[-126.32,36.14]];
  const rail=(a,b,Y,q=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/1.3)))=>{const at=t=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t],l=Math.hypot(b[0]-a[0],b[1]-a[1]);bar(m.handrail,[a[0],Y+1.07,a[1]],[b[0],Y+1.07,b[1]],.12,.1);bar(m.railing,[a[0],Y+.2,a[1]],[b[0],Y+.2,b[1]],.05);
    if(!far)for(let i=0,n=Math.round(l/.16);i<n;i++){const p=at((i+.5)/n);B(m.railing,p[0]-.012,p[0]+.012,Y+.2,Y+1.03,p[1]-.012,p[1]+.012);}for(let i=0;i<=q;i++){const p=at(i/q);B(m.vermilion,p[0]-.07,p[0]+.07,Y-.1,Y+2.8,p[1]-.07,p[1]+.07);}bar(m.vermilion,[a[0],Y+2.74,a[1]],[b[0],Y+2.74,b[1]],.14);bar(m.vermilion,[a[0],Y-.3,a[1]],[b[0],Y-.3,b[1]],.14,.6);};
  prism(m.concreteDark,land,y-.5,y);for(const[a,b]of[[0,1],[2,3],[3,4],[5,6],[7,8],[8,9]])rail(land[a],land[b],y);
  prism(m.canopy,land.map(([x,z])=>[-124.8+(x+124.8)*1.09,33.4+(z-33.4)*1.09]),y+2.9,y+2.98);if(!far)for(let z=29.6;z<37.4;z+=1.2)B(m.rib,-127+Math.max(0,31.8-z)*.9+Math.max(0,z-35)*.8,-121,y+2.78,y+2.9,z-.04,z+.04);for(const[x,z]of[[-124.6,33.6],[-123,35.9]])if(!far)B(m.lamp,x-.6,x+.6,y+2.76,y+2.84,z-.06,z+.06);
  post(m.column,-124.4,.05,y-.5,33.6,.42);
  // Lift: from the street to both levels.
  // A white block cut on a slant, one blue pane to the west, black louvres on its sides.
  prism(m.white,[[-121.7,34.7],[-118.5,34.7],[-118.5,38.2],[-121.7,38.2]],.05,(x,z)=>14.9-(z-34.7)*.42+(x+121.7)*.1);B(m.liftGlass,-121.79,-121.68,8.9,13,35.05,37.7);B(m.dark,-121.76,-121.69,8.8,13.1,34.95,37.8);
  B(m.steel,-121.82,-121.68,y,y+2.2,35.5,37);B(m.steel,-118.52,-118.38,up,up+2.2,35.2,36.5);for(const z of[34.62,38.2])B(m.louvre,-121.5,-120.3,8.9,13,z,z+.08);B(m.dark,-121.55,-120.2,8.8,13.1,34.66,34.69);
  // Ten short steps up to the level of the second storey, and the walk to the door.
  for(let i=0;i<10;i++)B(m.concrete,-121.3+i*.31,-118.2,y+i*.16-.2,y+(i+1)*.16,29.6,32.7);
  for(const z of[29.5,32.8]){bar(m.vermilion,[-121.3,y-.2,z],[-118.2,up-.2,z],.14,.6);bar(m.handrail,[-121.3,y+1.07,z],[-118.2,up+1.07,z],.1);for(const[x,v]of[[-121.3,y],[-119.7,y+.8],[-118.2,up]])B(m.vermilion,x-.07,x+.07,v-.1,v+2.8,z-.07,z+.07);}
  const n5=[29.1,30.1,31.15,32.2,33.2],rise=[0,.46,.62,.46,0];for(let q=1;q<5;q++){const a=n5[q-1],b=n5[q],A=rise[q-1]+2.78,C=rise[q]+2.78;quad(m.canopy,[-121.7,y+A,a],[-118.2,up+A,a],[-118.2,up+C,b],[-121.7,y+C,b]);quad(m.canopy,[-118.2,up+A,a],[-114.6,up+A,a],[-114.6,up+C,b],[-118.2,up+C,b]);}
  B(m.concreteDark,-118.4,-114.9,up-.4,up,29.4,36.6);B(m.canopy,-118.4,-114.8,up+2.78,up+2.9,33.2,36.9);rail([-118.2,29.5],[-115.1,29.5],up);rail([-118.2,32.8],[-118.2,34.6],up);rail([-118.2,36.6],[-115.1,36.6],up);post(m.column,-116.8,.05,up-.4,33,.38);
  // The door: a gap in the west glass, an arcade with shops on both sides, then a turn to the north.
  {const[a,b,,h,c,e]=V.arcade,[p,,,,q]=V.turn,H=up+3;B(m.deckTile,x0-.06,b,up-.2,up+.02,c,e);B(m.deckTile,p,b,up-.2,up+.02,q,c);B(m.ceiling,x0+.2,b,H,H+.12,c,e);B(m.ceiling,p,b,H,H+.12,q,c);
    B(m.hall,x0+.2,-108.4,up,H,c-.1,c+.05);B(m.hall,x0+.2,-108.4,up,H,e-.05,e+.1);B(m.hall,b-.06,b,up,H,q,e);
    const shop=(x,w,z,s)=>{B(m.shop,x,x+w,up,up+2.6,z,z+s*.05);B(m.hall,x,x+w,up+2.6,H,z,z+s*.08);for(let i=0;i<=2;i++)B(m.frame,x+w*i/2-.05,x+w*i/2+.05,up,up+2.6,z,z+s*.12);};
    for(let x=-108.4;x<-98;x+=3.65){shop(x,3.6,c,1);shop(x,3.6,e,-1);}shop(-97.4,3.4,e,-1);
    for(const[x,s]of[[p,1],[b-.06,-1]])for(let z=q+1;z<c-2;z+=3.6){B(m.shop,x,x+s*.05,up,up+2.6,z,z+3.2);for(const v of[z,z+1.6,z+3.2])B(m.frame,x,x+s*.12,up,up+2.6,v-.05,v+.05);}B(m.hall,p,p+.06,up+2.6,H,q,c);B(m.shop,p+.3,b-.3,up,up+2.6,q,q+.06);B(m.hall,p,b,up+2.6,H,q,q+.08);B(m.frame,(p+b)/2-.05,(p+b)/2+.05,up,up+2.6,q+.06,q+.14);
    for(let x=x0+2;x<b;x+=2.2)B(m.lamp,x-.6,x+.6,H-.08,H,30.75,30.95);for(let z=q+1.5;z<c;z+=2.4)B(m.lamp,-95.75,-95.55,H-.08,H,z-.6,z+.6);
    for(const z of[29.2,32.5])B(m.frame,x0+.06,x0+.24,up,10.35,z-.08,z+.08);B(m.frame,x0+.06,x0+.24,10.2,10.35,29.2,32.5);}
};
