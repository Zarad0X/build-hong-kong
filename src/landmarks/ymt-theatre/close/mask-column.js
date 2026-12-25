// Entrance column of Yau Ma Tei Theatre: a smooth cream shaft cut with four masks, one above the other. The lines
// were traced from the photographs of 1 September 2026 (Sing Tao Headline) and 13 April 2012, unrolled to a flat
// sheet: x in pixels from the axis of the faces (1023 px to half a turn), y in pixels down the shaft (1900 px).
// Each face is even, so one half is drawn and mirrored; the back of the shaft cannot be seen and repeats the front.
window.ymtMaskColumn=T=>{
  const HALF=[
    // Laughing eyes, the bridge of the nose running into the cheeks, a smile under it.
    [[0,287],[45,291],[82,309]],
    [[0,345],[22,357],[85,415],[180,455],[290,467],[380,460],[432,438],[472,396],[511,366]],
    [[145,360],[172,332],[230,321],[300,327],[346,350],[350,376],[320,402],[280,416],[220,412],[170,393],[145,360]],
    [[186,391],[222,378],[268,376],[312,391]],[[192,398],[240,408],[306,398]],
    [[0,501],[36,495],[68,477]],
    // Lines of the mouth, square cheeks.
    [[0,568],[60,565],[110,555]],
    [[0,652],[70,650],[120,640],[141,625],[125,603]],
    [[511,524],[440,528],[395,541],[330,545],[250,535],[186,518],[200,565],[216,610],[300,612],[380,618],[440,622],[511,620]],
    // Second mask: heavy lids that meet over a heart-shaped nose.
    [[0,752],[50,730],[110,708],[190,690],[290,679],[380,680],[450,684],[511,690]],
    [[105,786],[130,765],[200,742],[290,730],[370,733],[412,745],[402,766],[340,790],[238,812]],
    [[105,786],[130,798],[182,800],[206,784],[192,767]],[[511,742],[470,752],[455,772],[511,790]],
    [[25,820],[70,838],[160,850],[240,852],[315,855]],
    [[0,884],[40,871],[86,874],[106,892],[80,917],[40,935],[0,946]],
    // Wide lips that fold back on themselves, two hollows, a grin.
    [[0,991],[60,981],[150,950],[240,915],[300,899],[370,905],[415,921],[420,950],[370,990],[300,1030],[238,1060],[228,1085],[268,1105],[320,1108],[358,1099]],
    [[236,990],[170,1000],[100,1035],[70,1080],[62,1134],[110,1137],[162,1132],[160,1080],[186,1040],[236,990]],
    [[122,1121],[96,1123],[112,1078],[140,1046],[164,1026]],
    [[0,1208],[80,1206],[170,1191],[230,1161],[276,1130]],
    [[511,1144],[470,1152],[420,1165],[344,1185],[384,1203],[430,1206],[511,1192]],
    // Third mask: sleepy eyes under long brows.
    [[105,1320],[150,1295],[230,1262],[320,1248],[400,1244],[468,1245]],
    [[190,1356],[220,1325],[290,1304],[370,1292],[440,1291],[472,1300],[420,1330],[330,1355],[250,1371],[205,1371],[190,1356]],
    [[285,1320],[284,1342],[318,1349],[342,1336],[332,1318]],[[350,1316],[370,1336],[406,1325]],
    [[0,1469],[60,1466],[110,1449],[146,1420]],
    // The beard, one winding line down both sides, and a long mouth.
    [[511,1392],[430,1410],[340,1418],[250,1422],[212,1435],[240,1456],[320,1485],[400,1515],[426,1550],[400,1590],[320,1612],[200,1622],[120,1635],[113,1652],[160,1652],[240,1660],[340,1672],[430,1692],[472,1716],[455,1741],[400,1745],[300,1732],[180,1715],[90,1712],[0,1714]],
    [[0,1532],[80,1525],[180,1514],[240,1521],[279,1538],[265,1565],[210,1585],[120,1595],[0,1600]],
    // Fourth: cut off by the base.
    [[166,1720],[150,1755],[165,1800],[210,1840],[280,1865],[322,1870]],[[320,1868],[336,1830],[375,1818],[420,1822],[444,1836]],[[340,1876],[400,1889],[511,1884]],
    [[0,1809],[98,1809],[50,1836],[8,1857],[0,1857]],
  ];
  const HB=.22,HS=2.60,H=2.99,R0=.262,R1=.25,TURN=Math.PI*.256,W=640,Y=1536;
  const cut=(c,list,width,style)=>{c.lineCap=c.lineJoin="round";c.lineWidth=width;c.strokeStyle=style;
    for(const s of[-1,1])for(const pts of list){c.beginPath();const q=pts.map(([x,y])=>[s*x*TURN/1023,y*HS/1900]);c.moveTo(...q[0]);
      for(let i=1;i<q.length-1;i++){const m=i===q.length-2?q[i+1]:[(q[i][0]+q[i+1][0])/2,(q[i][1]+q[i+1][1])/2];c.quadraticCurveTo(...q[i],...m);}
      if(q.length===2)c.lineTo(...q[1]);c.stroke();}};
  const sheet=(w,h,ground,passes)=>{const v=document.createElement("canvas");v.width=w;v.height=h;const c=v.getContext("2d",{willReadFrequently:true});c.fillStyle=ground;c.fillRect(0,0,w,h);
    for(const[width,style]of passes)for(const k of[-1,0,1]){c.setTransform(w/TURN,0,0,h/HS,w/2+k*w,0);cut(c,HALF,width,style);}c.setTransform(1,0,0,1,0,0);return[v,c];};
  // Depth: a round-bottomed groove 21 mm wide and 11 mm deep, laid as nested strokes; then its slopes as a normal map.
  const steps=Array.from({length:9},(_,i)=>{const d=Math.round(255*(1-Math.pow((i+1)/9,.8)));return[.024-.0024*i,`rgb(${d},${d},${d})`];}),[v,c]=sheet(W,Y,"#fff",steps);
  const img=c.getImageData(0,0,W,Y),d=img.data,z=new Float32Array(W*Y);for(let i=0;i<z.length;i++)z[i]=d[i*4]/255*.016;
  // One soft pass takes the steps out.
  const s=new Float32Array(W*Y);for(let y=0;y<Y;y++)for(let x=0;x<W;x++){let t=0,n=0;for(let b=-1;b<=1;b++)for(let a=-1;a<=1;a++){const yy=y+b;if(yy<0||yy>=Y)continue;t+=z[yy*W+(x+a+W)%W];n++;}s[y*W+x]=t/n;}
  const kx=W/TURN/2,ky=Y/HS/2;
  for(let y=0;y<Y;y++)for(let x=0;x<W;x++){const nx=-(s[y*W+(x+1)%W]-s[y*W+(x+W-1)%W])*kx,ny=(s[Math.min(Y-1,y+1)*W+x]-s[Math.max(0,y-1)*W+x])*ky,l=Math.hypot(nx,ny,1),i=(y*W+x)*4;
    d[i]=127.5+127.5*nx/l;d[i+1]=127.5+127.5*ny/l;d[i+2]=127.5+127.5/l;d[i+3]=255;}
  c.putImageData(img,0,0);
  const[dirt]=sheet(W/2,Y/2,"#fff",[[.030,"#f7f4ee"],[.021,"#dedad2"],[.011,"#bdb8af"]]);
  const tex=(canvas,colour)=>{const t=new T.CanvasTexture(canvas);t.wrapS=T.RepeatWrapping;t.repeat.x=2;t.offset.x=.5;t.anisotropy=8;if(colour)t.colorSpace=T.SRGBColorSpace;return t;};
  const shaft=new T.CylinderGeometry(R1,R0,HS,56,1,true);shaft.translate(0,HB+HS/2,0);
  // Two rounds and a fillet at the foot; the square cap in two steps is laid in front.js.
  const p=[[.0,.255]];const round=(y,r,t)=>{for(let i=0;i<=8;i++){const a=-Math.PI/2+Math.PI*i/8;p.push([y+t*Math.sin(a),r+t*Math.cos(a)]);}};
  round(.050,.285,.048);p.push([.108,.272],[.118,.272]);round(.156,.268,.036);p.push([.200,.268],[.222,R0]);
  const foot=new T.LatheGeometry(p.map(([y,r])=>new T.Vector2(r,y)),48);
  return{shaft,foot,normal:tex(v),dirt:tex(dirt,true),top:HB+HS,height:H};
};
