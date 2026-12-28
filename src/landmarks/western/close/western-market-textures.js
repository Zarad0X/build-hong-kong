// Drawn surfaces for the rooms: the bare old brick of the inner walls and the boards of floors and joinery.
window.makeWesternMarketTextures=(tile,random)=>{
  const tau=2*Math.PI;
  function brickMap(bump){
    return tile(512,320,(g,w,h)=>{
      const r=random(4421),rows=10,cols=4,dw=w/cols,dh=h/rows;
      const colors=["#94735a","#89664f","#a08367","#76574a","#917059","#9c7c62","#7f5f50","#8b6a55"];
      g.fillStyle=bump?"#3c3c3c":"#8c7a62";g.fillRect(0,0,w,h);
      for(let row=0;row<rows;row++)for(let column=-1;column<cols;column++){
        const stretcher=(row%4!==3);
        const x=(column+(row%2)*.5)*dw,y=row*dh;
        g.fillStyle=bump?"#b8b8b8":colors[Math.floor(r()*colors.length)];
        if(bump)r();
        g.fillRect(x+2,y+2,dw-4,dh-4);
        if(!stretcher){
          g.fillStyle=bump?"#454545":"#7b6960";g.fillRect(x+dw/2-1,y+2,2,dh-4);
        }
        g.fillStyle=bump?"#d6d6d6":"#b684742c";g.fillRect(x+3,y+2,dw-6,2);
        g.fillStyle=bump?"#7f7f7f":"#381d185d";g.fillRect(x+4,y+dh-4,dw-8,1.8);
      }
      for(let i=0;i<9000;i++){
        g.fillStyle=i%2?"#e7d9c222":"#37252427";g.fillRect(r()*w,r()*h,.5+r()*2,r()*1.8+.3);
      }
    });
  }
  const wood=tile(512,512,(g,w,h)=>{
    const r=random(232),planks=["#967459","#856149","#8e6b51","#967052","#9b7758","#87684e"];
    for(let row=0;row<12;row++){
      const y=row*h/12,step=h/12;
      g.fillStyle=planks[Math.floor(r()*planks.length)];g.fillRect(0,y,w,step);
      for(let j=0;j<400;j++){
        g.fillStyle=j%2?"#503a2f36":"#d8ab7a29";g.fillRect(r()*w,y+r()*step,9+r()*94,.43+r()*.5);
      }
      g.fillStyle="#48342785";g.fillRect(0,y,w,.85);
      g.fillStyle="#d1a4814a";g.fillRect(0,y+1,w,.60);
      const join=r()*w;
      g.fillStyle="#4e382a85";g.fillRect(join,y,1.1,step);
      if(row%3===0){
        g.strokeStyle="#62453255";
        for(let j=0;j<3;j++){g.beginPath();g.ellipse(join*.78,y+step/2,9+j*6,1.1+j*1.5,0,0,tau);g.stroke();}
      }
    }
  });
  return {brick:brickMap(false),brickBump:brickMap(true),wood};
};

// Placeholder displays for the shop windows of Morrison Street: what stood there in 2022-09 in general terms, no brands.
window.makeWesternMarketShops=({tile,random,mat,T})=>{
  const back=[0,1,2,3,4].map(i=>{const map=tile(512,280,(g,w,h)=>{
    const r=random(900+i),wall=["#1f1d1f","#4a3a30","#2b2627","#3a2d2a","#d9d2c8"][i];
    g.fillStyle=wall;g.fillRect(0,0,w,h);
    if(i===4){
      // A dim showroom: a paler back wall, soft shapes of more clothes and warm ceiling spots.
      const soft=(x,y,a,b,c)=>{g.save();g.translate(x,y);g.scale(a,b);const s=g.createRadialGradient(0,0,0,0,0,1);s.addColorStop(0,c);s.addColorStop(.55,c+"88");s.addColorStop(1,c+"00");g.fillStyle=s;g.fillRect(-1,-1,2,2);g.restore();};
      const s=g.createLinearGradient(0,0,0,h);s.addColorStop(0,"#3a322b");s.addColorStop(.35,"#6a5d50");s.addColorStop(.8,"#463b33");s.addColorStop(1,"#1e1916");g.fillStyle=s;g.fillRect(0,0,w,h);
      for(let k=0;k<9;k++)soft(20+k*60+r()*24,h*.62,20+r()*16,h*.3,["#2a2422","#8b7c6c","#4b3f45","#6d5a4c"][k%4]);
      soft(w*.56,h*.5,26,h*.34,"#a89a86");for(let k=0;k<6;k++)soft(40+k*88+r()*20,20+r()*12,26,16,"#ffdf9e");return;
    }
    g.fillStyle="#7a5a3e";g.fillRect(0,h*.62,w,h*.05);
    for(let k=0;k<7;k++){const x=30+k*70+r()*20;g.fillStyle=k%3?"#e0b572":"#f3dcae";g.beginPath();g.arc(x,40+r()*26,6+r()*5,0,7);g.fill();g.strokeStyle="#00000066";g.beginPath();g.moveTo(x,0);g.lineTo(x,36);g.stroke();}
    for(let k=0;k<14;k++){g.fillStyle=["#8a3b30","#5b6a55","#a58a5a","#6d5a78"][k%4];const b=16+r()*22,t=14+r()*26;g.fillRect(12+k*36,h*.62-t,b,t);}
    if(i%2){g.fillStyle="#b9a88a";g.fillRect(w*.62,h*.18,w*.26,h*.34);g.fillStyle="#6a4a38";g.fillRect(w*.64,h*.21,w*.22,h*.28);}
    g.fillStyle="#1512128c";g.fillRect(0,h*.72,w,h*.28);
  });return mat("#ffffff",.8,{map,emissive:"#ffffff",emissiveMap:map,emissiveIntensity:i===4?.34:.2});});
  // Cloth that hangs: rows of points round an axis, or across a strip, pushed in and out in folds and darker in the hollows.
  const cloth=(cols,rows,at)=>{
    const p=[],c=[],q=[];
    for(let j=0;j<=rows;j++)for(let i=0;i<=cols;i++){const [x,y,z,k]=at(i/cols,j/rows);p.push(x,y,z);c.push(k,k,k);if(i<cols&&j<rows){const a=j*(cols+1)+i,b=a+cols+1;q.push(a,a+1,b,b,a+1,b+1);}}
    const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("color",new T.Float32BufferAttribute(c,3));g.setAttribute("uv",new T.Float32BufferAttribute(new Array(p.length/3*2).fill(0),2));g.setIndex(q);g.computeVertexNormals();return g;
  };
  const along=(list,t)=>{let i=1;while(i<list.length-1&&list[i][0]<t)i++;const [a,x]=list[i-1],[b,y]=list[i],k=(t-a)/(b-a),e=k*k*(3-2*k);return x+(y-x)*e;};
  const turned=(list,y0,y1,folds,deep)=>cloth(folds?44:16,folds?14:18,(u,t)=>{
    const a=u*Math.PI*2,y=y0+(y1-y0)*t,R=along(list,y),k=folds?deep*Math.max(0,1-(y-y0)/.75):0,f=Math.sin(a*folds)+.5*Math.sin(a*(folds-4)+1.3);
    return [Math.sin(a)*R*(1+k*f),y,Math.cos(a)*R*(1+k*f)*.78,.8+.2*Math.max(-1,Math.min(1,f*(k/deep||0)))];});
  // Heights from the shop floor: hem, knee, hip, waist, bust; then shoulders, neck and head of the mannequin.
  const gown=turned([[0,.34],[.45,.22],[.80,.175],[1.0,.125],[1.18,.165],[1.27,.15]],0,1.27,11,.13);
  const figure=turned([[1.2,.15],[1.30,.175],[1.355,.10],[1.39,.047],[1.45,.045],[1.49,.07],[1.57,.092],[1.64,.075],[1.68,.01]],1.2,1.68,0,0);
  const arm=cloth(6,8,(u,t)=>{const a=u*Math.PI*2,R=.036-.016*t;return [.02+.10*Math.sin(t*2.2)+Math.cos(a)*R,.16-.62*t,.10*t*t+Math.sin(a)*R,.95];});arm.setIndex([...arm.index.array].reverse());arm.computeVertexNormals();
  const drape=[3,4,5].map((n,s)=>cloth(20,8,(u,t)=>{
    const wide=along([[0,.03],[.06,.13],[.32,.09],[1,.19]],t),f=Math.sin(u*Math.PI*2*n+s*1.7+t*.9),x=(u-.5)*2;
    return [x*wide,-t,f*.035*(.25+t)+.02*(1-x*x),.76+.24*f*(.35+.65*t)];}));
  const fabric=(c,more)=>mat(c,.72,{vertexColors:true,side:T.DoubleSide,...more});
  const notice=tile(256,256,(g,w,h)=>{g.fillStyle="#a9a8a2";g.fillRect(0,0,w,h);g.fillStyle="#8b8983";for(let k=0;k<9;k++)g.fillRect(34+(k%3)*14,40+k*20,150-(k*37%70),5);g.strokeStyle="#9c6a68";g.lineWidth=4;g.strokeRect(12,12,w-24,h-24);});
  const poster=[0,1].map(i=>{const map=tile(256,256,(g,w,h)=>{
    const r=random(970+i);g.fillStyle=i?"#4a1a1e":"#3a1a20";g.fillRect(0,0,w,h);
    for(let k=0;k<26;k++){const a=r()*w,b=r()*h,s=8+r()*34;g.fillStyle=["#8c2f33aa","#c08a4a88","#d9b98a66","#5c3a2ecc"][k%4];g.beginPath();g.ellipse(a,b,s,s*.55,r()*3,0,7);g.fill();}
    g.fillStyle="#1d1214aa";g.fillRect(0,h*.78,w,h*.22);
  });return mat("#ffffff",.6,{map});});
  return {back,poster,gown,figure,arm,drape,notice:mat("#8f8f8c",.8,{map:notice}),skin:fabric("#d9ceb2"),boards:mat("#5a4a3d",.6),
    cloth:["#b79f86","#a98878","#bfae93","#9a865f","#6d7378","#8d1a2a","#761422","#6f9a92","#36454f"].map(c=>fabric(c))};
};
